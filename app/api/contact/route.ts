import { type NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/db"
import Contact from "@/lib/models/Contact"

export async function POST(request: NextRequest) {
  try {
    await dbConnect()

    const body = await request.json()
    const { name, email, subject, message, phone } = body

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "Name, email, subject, and message are required" }, { status: 400 })
    }

    // Create contact submission
    const contact = new Contact({
      name,
      email,
      phone,
      subject,
      message,
      type: "contact",
      status: "new",
      submittedAt: new Date(),
    })

    await contact.save()

    // Send notification email to admin (implement email service)
    // await sendContactNotificationEmail(contact)

    return NextResponse.json({
      success: true,
      message: "Your message has been sent successfully. We'll get back to you soon!",
      contactId: contact._id,
    })
  } catch (error) {
    console.error("Error submitting contact form:", error)
    return NextResponse.json({ error: "Failed to submit contact form" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    await dbConnect()

    const { searchParams } = new URL(request.url)
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "20")
    const status = searchParams.get("status")
    const type = searchParams.get("type") || "contact"

    // Build query
    const query: any = { type }
    if (status) {
      query.status = status
    }

    // Execute query with pagination
    const skip = (page - 1) * limit
    const contacts = await Contact.find(query).sort({ submittedAt: -1 }).skip(skip).limit(limit).lean()

    const total = await Contact.countDocuments(query)

    return NextResponse.json({
      contacts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error("Error fetching contacts:", error)
    return NextResponse.json({ error: "Failed to fetch contacts" }, { status: 500 })
  }
}
