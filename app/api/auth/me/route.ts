import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import dbConnect from "@/lib/db"
import User from "@/lib/models/User"
import Vendor from "@/lib/models/Vendor"

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    const currentUser = session?.user
    if (!currentUser) {
      return NextResponse.json(
        { error: "Not authenticated" },
        { status: 401 }
      )
    }

    await dbConnect()

    if (currentUser.role === "vendor") {
      const vendor = await Vendor.findById(currentUser.id).select("-password -bankInfo")
      if (!vendor) {
        return NextResponse.json(
          { error: "Vendor not found" },
          { status: 404 }
        )
      }
      return NextResponse.json({
        user: {
          id: vendor._id,
          firstName: vendor.firstName,
          lastName: vendor.lastName,
          email: vendor.email,
          role: "vendor",
          storeName: vendor.storeName,
          storeSlug: vendor.storeSlug,
          verificationStatus: vendor.verificationStatus,
          isActive: vendor.isActive,
        },
      })
    } else {
      const user = await User.findById(currentUser.id).select("-password")
      if (!user) {
        return NextResponse.json(
          { error: "User not found" },
          { status: 404 }
        )
      }
      return NextResponse.json({
        user: {
          id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          role: user.role,
          isActive: user.isActive,
        },
      })
    }
  } catch (error: any) {
    console.error("Get current user error:", error)
    return NextResponse.json(
      { error: "Failed to get user information" },
      { status: 500 }
    )
  }
}
