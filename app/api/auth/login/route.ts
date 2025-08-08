import { NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/db"
import User from "@/lib/models/User"
import Vendor from "@/lib/models/Vendor"
import { signToken, setAuthCookie } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    await dbConnect()

    const body = await request.json()
    const { email, password, userType = "user" } = body

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      )
    }

    let user: any

    if (userType === "vendor") {
      // Find vendor
      user = await Vendor.findOne({ email: email.toLowerCase() }).select("+password")
      if (!user) {
        return NextResponse.json(
          { error: "Invalid credentials" },
          { status: 401 }
        )
      }

      // Check password
      const isPasswordValid = await user.comparePassword(password)
      if (!isPasswordValid) {
        return NextResponse.json(
          { error: "Invalid credentials" },
          { status: 401 }
        )
      }

      // Check if vendor is active and verified
      if (!user.isActive) {
        return NextResponse.json(
          { error: "Your account has been deactivated" },
          { status: 401 }
        )
      }

      if (user.verificationStatus !== "approved") {
        return NextResponse.json(
          { error: "Your vendor account is pending approval" },
          { status: 401 }
        )
      }

      // Update last login
      user.lastLoginAt = new Date()
      await user.save()

      // Generate token
      const token = signToken({
        id: user._id.toString(),
        email: user.email,
        role: "vendor",
        firstName: user.firstName,
        lastName: user.lastName,
      })

      // Set cookie
      await setAuthCookie(token)

      return NextResponse.json({
        message: "Login successful",
        user: {
          id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          role: "vendor",
          storeName: user.storeName,
          storeSlug: user.storeSlug,
          verificationStatus: user.verificationStatus,
        },
      })

    } else {
      // Find regular user
      user = await User.findOne({ email: email.toLowerCase() }).select("+password")
      if (!user) {
        return NextResponse.json(
          { error: "Invalid credentials" },
          { status: 401 }
        )
      }

      // Check password
      const isPasswordValid = await user.comparePassword(password)
      if (!isPasswordValid) {
        return NextResponse.json(
          { error: "Invalid credentials" },
          { status: 401 }
        )
      }

      // Check if user is active
      if (!user.isActive) {
        return NextResponse.json(
          { error: "Your account has been deactivated" },
          { status: 401 }
        )
      }

      // Generate token
      const token = signToken({
        id: user._id.toString(),
        email: user.email,
        role: user.role,
        firstName: user.firstName,
        lastName: user.lastName,
      })

      // Set cookie
      await setAuthCookie(token)

      return NextResponse.json({
        message: "Login successful",
        user: {
          id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          role: user.role,
        },
      })
    }

  } catch (error: any) {
    console.error("Login error:", error)
    return NextResponse.json(
      { error: error.message || "Login failed" },
      { status: 500 }
    )
  }
}
