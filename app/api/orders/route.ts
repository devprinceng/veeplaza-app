import { NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/db"
import Order from "@/lib/models/Order"
import Product from "@/lib/models/Product"
import { getCurrentUser } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    await dbConnect()
    const currentUser = await getCurrentUser()

    if (!currentUser) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get("page") || "1")
    const limit = parseInt(searchParams.get("limit") || "10")
    const status = searchParams.get("status")

    // Build query based on user role
    let query: any = {}

    if (currentUser.role === "admin") {
      // Admin can see all orders
      if (status) query.status = status
    } else if (currentUser.role === "vendor") {
      // Vendor can only see orders containing their products
      query["items.vendor"] = currentUser.id
      if (status) query.status = status
    } else {
      // Regular user can only see their own orders
      query.user = currentUser.id
      if (status) query.status = status
    }

    const skip = (page - 1) * limit
    const orders = await Order.find(query)
      .populate("user", "firstName lastName email")
      .populate("items.product", "name images")
      .populate("items.vendor", "storeName storeSlug")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean()

    const total = await Order.countDocuments(query)

    return NextResponse.json({
      orders,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error("Error fetching orders:", error)
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect()
    const currentUser = await getCurrentUser()

    if (!currentUser) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 })
    }

    const body = await request.json()
    const { items, shippingAddress, billingAddress, paymentMethod } = body

    // Validate items
    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Order items are required" }, { status: 400 })
    }

    // Calculate totals and validate stock
    let subtotal = 0
    const orderItems = []

    for (const item of items) {
      const product = await Product.findById(item.productId)
      if (!product) {
        return NextResponse.json({ error: `Product ${item.productId} not found` }, { status: 400 })
      }

      if (product.stock < item.quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for ${product.name}` },
          { status: 400 }
        )
      }

      const itemSubtotal = product.price * item.quantity
      subtotal += itemSubtotal

      orderItems.push({
        product: product._id,
        vendor: product.vendor,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
        image: product.images[0]?.url || "",
        sku: product.sku,
        subtotal: itemSubtotal,
      })

      // Update product stock
      await Product.findByIdAndUpdate(product._id, {
        $inc: { stock: -item.quantity, salesCount: item.quantity },
      })
    }

    const tax = subtotal * 0.08 // 8% tax
    const shipping = subtotal > 50 ? 0 : 9.99
    const total = subtotal + tax + shipping

    // Create order
    const order = new Order({
      user: currentUser.id,
      items: orderItems,
      shippingAddress,
      billingAddress: billingAddress || shippingAddress,
      orderSummary: {
        subtotal,
        tax,
        shipping,
        total,
      },
      payment: {
        method: paymentMethod || "paystack",
        status: "pending",
      },
      status: "pending",
      statusHistory: [
        {
          status: "pending",
          date: new Date(),
          note: "Order created",
          updatedBy: "system",
        },
      ],
    })

    await order.save()

    return NextResponse.json(order, { status: 201 })
  } catch (error: any) {
    console.error("Error creating order:", error)
    return NextResponse.json({ error: error.message || "Failed to create order" }, { status: 400 })
  }
}
