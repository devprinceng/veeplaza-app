import jwt, { SignOptions, VerifyOptions, JwtPayload } from "jsonwebtoken"
import { cookies } from "next/headers"

const JWT_SECRET = process.env.JWT_SECRET!
if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not set in environment variables")
}

export interface UserPayload {
  id: string
  email: string
  role: "user" | "vendor" | "admin"
  firstName: string
  lastName: string
}

/**
 * Create a signed JWT
 */
export const signToken = (payload: UserPayload, options?: SignOptions): string => {
  try {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d", ...options })
  } catch (error) {
    console.error("Error signing token:", error)
    throw new Error("Could not sign token")
  }
}

/**
 * Verify and decode a JWT
 */
export const verifyToken = (token: string, options?: VerifyOptions): UserPayload => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET, options) as JwtPayload & UserPayload
    if (!decoded || !decoded.id) {
      throw new Error("Token payload is invalid")
    }
    return decoded
  } catch (error) {
    console.error("Error verifying token:", error)
    throw new Error("Invalid or expired token")
  }
}

/**
 * Set JWT in cookies
 */
export const setAuthCookie = async (token: string) => {
  const cookieStore = await cookies()
  cookieStore.set("auth-token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
  })
}

/**
 * Remove auth cookie
 */
export const removeAuthCookie = async () => {
  const cookieStore = await cookies()
  cookieStore.delete("auth-token")
}

/**
 * Get auth token from cookies
 */
export const getAuthToken = async (): Promise<string | null> => {
  const cookieStore = await cookies()
  const token = cookieStore.get("auth-token")
  return token?.value || null
}

/**
 * Get currently logged-in user
 */
export const getCurrentUser = async (): Promise<UserPayload | null> => {
  try {
    const token = await getAuthToken()
    if (!token) return null
    return verifyToken(token)
  } catch {
    return null
  }
}
