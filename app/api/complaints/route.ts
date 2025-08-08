import { type NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/db"
import Contact from "@/lib/models/Contact"

export async function POST(request: NextRequest) {
  try {
    await dbConnect()

    const body = await request.json()
    const {
      name,
      email,
      phone,
      complaintType,
      orderId,
      vendorId,
      productId,
      subject,
      description,
      priority = "medium",
    } = body

    // Validate required fields
    if (!name || !email || !complaintType || !subject || !description) {
      return NextResponse.json(
        { error: "Name, email, complaint type, subject, and description are required" },
        { status: 400 },
      )
    }

    // Create complaint submission
    const complaint = new Contact({
      name,
      email,
      phone,
      subject,
      message: description,
      type: "complaint",
      status: "new",
      priority,
      metadata: {
        complaintType,
        orderId,
        vendorId,
        productId,
      },
      submittedAt: new Date(),
    })

    await complaint.save()

    // Send notification email to admin and relevant vendor
    // await sendComplaintNotificationEmail(complaint)

    return NextResponse.json({
      success: true,
      message: "Your complaint has been submitted successfully. We'll investigate and get back to you within 24 hours.",
      complaintId: complaint._id,
      ticketNumber: `COMP-${complaint._id.toString().slice(-8).toUpperCase()}`,
    })
  } catch (error) {
    console.error("Error submitting complaint:", error)
    return NextResponse.json({ error: "Failed to submit complaint" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    await dbConnect()

    const { searchParams } = new URL(request.url)
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "20")
    const status = searchParams.get("status")
    const priority = searchParams.get("priority")
    const complaintType = searchParams.get("complaintType")

    // Build query
    const query: any = { type: "complaint" }
    if (status) query.status = status
    if (priority) query.priority = priority
    if (complaintType) query["metadata.complaintType"] = complaintType

    // Execute query with pagination
    const skip = (page - 1) * limit
    const complaints = await Contact.find(query).sort({ submittedAt: -1 }).skip(skip).limit(limit).lean()

    const total = await Contact.countDocuments(query)

    return NextResponse.json({
      complaints,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error("Error fetching complaints:", error)
    return NextResponse.json({ error: "Failed to fetch complaints" }, { status: 500 })
  }
}
