import { NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/db"
import Vendor from "@/lib/models/Vendor"
import { signToken, setAuthCookie } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    await dbConnect()

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get("page") || "1")
    const limit = parseInt(searchParams.get("limit") || "12")
    const category = searchParams.get("category")
    const search = searchParams.get("search")
    const sort = searchParams.get("sort") || "createdAt"
    const order = searchParams.get("order") || "desc"

    // Build query
    const query: any = { isActive: true, verificationStatus: "approved" }

    if (category && category !== "all") {
      query.businessCategory = category
    }

    if (search) {
      query.$or = [
        { businessName: { $regex: search, $options: "i" } },
        { storeName: { $regex: search, $options: "i" } },
        { storeDescription: { $regex: search, $options: "i" } },
      ]
    }

    // Build sort object
    const sortObj: any = {}
    if (sort === "rating") {
      sortObj["stats.rating"] = order === "desc" ? -1 : 1
    } else if (sort === "sales") {
      sortObj["stats.totalSales"] = order === "desc" ? -1 : 1
    } else {
      sortObj[sort] = order === "desc" ? -1 : 1
    }

    // Execute query with pagination
    const skip = (page - 1) * limit
    const vendors = await Vendor.find(query)
      .sort(sortObj)
      .skip(skip)
      .limit(limit)
      .select("-bankInfo -taxId -password") // Exclude sensitive information
      .lean()

    const total = await Vendor.countDocuments(query)

    return NextResponse.json({
      vendors,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error("Error fetching vendors:", error)
    return NextResponse.json({ error: "Failed to fetch vendors" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect()

    const body = await request.json()
    const {
      firstName,
      lastName,
      email,
      password,
      phone,
      businessName,
      businessType,
      businessDescription,
      businessCategory,
      taxId,
      storeName,
      address,
      bankInfo,
    } = body

    // Validate required fields
    const requiredFields = [
      "firstName",
      "lastName",
      "email",
      "password",
      "phone",
      "businessName",
      "businessType",
      "businessDescription",
      "businessCategory",
      "taxId",
      "storeName",
    ]

    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json({ error: `${field} is required` }, { status: 400 })
      }
    }

    // Check if vendor already exists
    const existingVendor = await Vendor.findOne({ email: email.toLowerCase() })
    if (existingVendor) {
      return NextResponse.json({ error: "Vendor with this email already exists" }, { status: 400 })
    }

    // Create new vendor
    const vendor = new Vendor({
      firstName,
      lastName,
      email: email.toLowerCase(),
      password,
      phone,
      businessName,
      businessType,
      businessDescription,
      businessCategory,
      taxId,
      storeName: storeName || businessName,
      address,
      bankInfo,
      verificationStatus: "pending",
    })

    await vendor.save()

    // Generate token for auto-login
    const token = signToken({
      id: vendor._id.toString(),
      email: vendor.email,
      role: "vendor",
      firstName: vendor.firstName,
      lastName: vendor.lastName,
    })

    // Set cookie
    await setAuthCookie(token)

    // Remove sensitive information from response
    const vendorResponse = vendor.toObject()
    delete vendorResponse.password
    delete vendorResponse.bankInfo
    delete vendorResponse.taxId

    return NextResponse.json(
      {
        message: "Vendor registered successfully",
        vendor: vendorResponse,
      },
      { status: 201 }
    )
  } catch (error: any) {
    console.error("Error creating vendor:", error)
    return NextResponse.json({ error: error.message || "Failed to create vendor" }, { status: 400 })
  }
}
