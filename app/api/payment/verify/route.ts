import { type NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/db"
import Order from "@/lib/models/Order"
import Product from "@/lib/models/Product"
import Vendor from "@/lib/models/Vendor"

export async function POST(request: NextRequest) {
  try {
    await dbConnect()

    const body = await request.json()
    const { reference } = body

    if (!reference) {
      return NextResponse.json({ error: "Payment reference is required" }, { status: 400 })
    }

    // Verify payment with Paystack
    const paystackResponse = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
      },
    })

    const paystackData = await paystackResponse.json()

    if (!paystackData.status) {
      return NextResponse.json({ error: paystackData.message || "Payment verification failed" }, { status: 400 })
    }

    const transaction = paystackData.data

    // Find the order
    const order = await Order.findOne({ paymentReference: reference })
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 })
    }

    // Check if payment was successful
    if (transaction.status === "success") {
      // Update order status
      order.paymentStatus = "completed"
      order.orderStatus = "confirmed"
      order.paidAt = new Date()
      order.paymentData = {
        gateway: "paystack",
        transactionId: transaction.id,
        amount: transaction.amount / 100, // Convert from kobo
        currency: transaction.currency,
        paidAt: transaction.paid_at,
      }
      await order.save()

      // Update product sales count and vendor stats
      for (const item of order.items) {
        // Update product sales count
        await Product.findByIdAndUpdate(item.productId, {
          $inc: { salesCount: item.quantity },
        })

        // Update vendor stats
        await Vendor.findByIdAndUpdate(item.vendorId, {
          $inc: {
            "stats.totalSales": item.quantity,
            "stats.totalRevenue": item.price * item.quantity,
          },
        })
      }

      // Send confirmation email (implement email service)
      // await sendOrderConfirmationEmail(order)

      return NextResponse.json({
        success: true,
        message: "Payment verified successfully",
        order: {
          id: order._id,
          status: order.orderStatus,
          paymentStatus: order.paymentStatus,
          total: order.total,
        },
      })
    } else {
      // Payment failed
      order.paymentStatus = "failed"
      order.orderStatus = "cancelled"
      await order.save()

      return NextResponse.json({ error: "Payment was not successful" }, { status: 400 })
    }
  } catch (error) {
    console.error("Error verifying payment:", error)
    return NextResponse.json({ error: "Failed to verify payment" }, { status: 500 })
  }
}
