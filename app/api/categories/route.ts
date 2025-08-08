import { NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/db"
import Product from "@/lib/models/Product"

export async function GET(request: NextRequest) {
  try {
    await dbConnect()

    // Get all unique categories from products
    const categories = await Product.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 },
          name: { $first: "$category" }
        }
      },
      { $sort: { count: -1 } }
    ])

    // Format categories with proper names
    const formattedCategories = categories.map(cat => ({
      id: cat._id,
      name: cat.name,
      slug: cat._id,
      count: cat.count,
      displayName: cat._id.charAt(0).toUpperCase() + cat._id.slice(1).replace('-', ' ')
    }))

    return NextResponse.json({
      categories: formattedCategories
    })
  } catch (error) {
    console.error("Error fetching categories:", error)
    return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 })
  }
}
