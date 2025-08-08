import jwt from "jsonwebtoken"
import { cookies } from "next/headers"

const JWT_SECRET = process.env.JWT_SECRET || "your-super-secret-jwt-key"

export interface UserPayload {
  id: string
  email: string
  role: "user" | "vendor" | "admin"
  firstName: string
  lastName: string
}

export const signToken = (payload: UserPayload): string => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" })
}

export const verifyToken = (token: string): UserPayload => {
  try {
    return jwt.verify(token, JWT_SECRET) as UserPayload
  } catch (error) {
    throw new Error("Invalid token")
  }
}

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

export const removeAuthCookie = async () => {
  const cookieStore = await cookies()
  cookieStore.delete("auth-token")
}

export const getAuthToken = async (): Promise<string | null> => {
  const cookieStore = await cookies()
  const token = cookieStore.get("auth-token")
  return token?.value || null
}

export const getCurrentUser = async (): Promise<UserPayload | null> => {
  try {
    const token = await getAuthToken()
    if (!token) return null
    return verifyToken(token)
  } catch (error) {
    return null
  }
}
