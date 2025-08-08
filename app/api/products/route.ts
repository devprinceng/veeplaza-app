import { NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/db"
import Product from "@/lib/models/Product"

export async function GET(request: NextRequest) {
  try {
    await dbConnect()

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get("page") || "1")
    const limit = parseInt(searchParams.get("limit") || "12")
    const category = searchParams.get("category")
    const vendor = searchParams.get("vendor")
    const search = searchParams.get("search")
    const sort = searchParams.get("sort") || "createdAt"
    const order = searchParams.get("order") || "desc"
    const minPrice = searchParams.get("minPrice")
    const maxPrice = searchParams.get("maxPrice")
    const featured = searchParams.get("featured")

    // Build query
    const query: any = { isActive: true }

    if (category && category !== "all") {
      query.category = category
    }

    if (vendor) {
      query.vendorSlug = vendor
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { tags: { $in: [new RegExp(search, "i")] } },
      ]
    }

    if (minPrice || maxPrice) {
      query.price = {}
      if (minPrice) query.price.$gte = parseFloat(minPrice)
      if (maxPrice) query.price.$lte = parseFloat(maxPrice)
    }

    if (featured === "true") {
      query.isFeatured = true
    }

    // Build sort object
    const sortObj: any = {}
    if (sort === "price") {
      sortObj.price = order === "desc" ? -1 : 1
    } else if (sort === "rating") {
      sortObj.rating = order === "desc" ? -1 : 1
    } else if (sort === "sales") {
      sortObj.salesCount = order === "desc" ? -1 : 1
    } else if (sort === "name") {
      sortObj.name = order === "desc" ? -1 : 1
    } else {
      sortObj[sort] = order === "desc" ? -1 : 1
    }

    // Execute query with pagination
    const skip = (page - 1) * limit
    const products = await Product.find(query)
      .populate("vendor", "businessName storeSlug storeLogo stats.rating")
      .sort(sortObj)
      .skip(skip)
      .limit(limit)
      .lean()

    const total = await Product.countDocuments(query)

    return NextResponse.json({
      products,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error("Error fetching products:", error)
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect()

    const body = await request.json()
    
    // Validate required fields
    const requiredFields = ["name", "description", "price", "category", "vendor"]
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `${field} is required` },
          { status: 400 }
        )
      }
    }

    const product = new Product(body)
    await product.save()

    return NextResponse.json(product, { status: 201 })
  } catch (error: any) {
    console.error("Error creating product:", error)
    return NextResponse.json(
      { error: error.message || "Failed to create product" },
      { status: 400 }
    )
  }
}
