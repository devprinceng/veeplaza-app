// lib/auth.ts
import CredentialsProvider from "next-auth/providers/credentials"
import { NextAuthOptions } from "next-auth"
import dbConnect from "@/lib/db"
import User from "@/lib/models/User"
import Vendor from "@/lib/models/Vendor"

export const authOptions: NextAuthOptions = {
    session: {
        strategy: "jwt",
    },

    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
                userType: { label: "User Type", type: "text" },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    throw new Error("Email and password are required")
                }

                await dbConnect()

                const { email, password, userType = "user" } = credentials
                let userDoc

                if (userType === "vendor") {
                    userDoc = await Vendor.findOne({ email: email.toLowerCase() }).select("+password")
                    if (!userDoc) throw new Error("Invalid credentials")

                    const isPasswordValid = await userDoc.comparePassword(password)
                    if (!isPasswordValid) throw new Error("Invalid credentials")

                    if (!userDoc.isActive) throw new Error("Your account has been deactivated")
                    if (userDoc.verificationStatus !== "approved") {
                        throw new Error("Your vendor account is pending approval")
                    }

                    userDoc.lastLoginAt = new Date()
                    await userDoc.save()

                    return {
                        id: userDoc._id.toString(),
                        email: userDoc.email,
                        role: "vendor",
                        firstName: userDoc.firstName,
                        lastName: userDoc.lastName,
                        storeName: userDoc.storeName,
                        storeSlug: userDoc.storeSlug,
                        verificationStatus: userDoc.verificationStatus,
                    }
                } else {
                    userDoc = await User.findOne({ email: email.toLowerCase() }).select("+password")
                    if (!userDoc) throw new Error("Invalid credentials")

                    const isPasswordValid = await userDoc.comparePassword(password)
                    if (!isPasswordValid) throw new Error("Invalid credentials")

                    if (!userDoc.isActive) throw new Error("Your account has been deactivated")

                    return {
                        id: userDoc._id.toString(),
                        email: userDoc.email,
                        role: userDoc.role ?? "user",
                        firstName: userDoc.firstName,
                        lastName: userDoc.lastName,
                    }
                }
            },
        }),
    ],

    pages: {
        signIn: "/auth/login",
    },

    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                // user is the object returned from authorize()
                const u: any = user
                token.id = u.id
                token.role = u.role
                token.firstName = u.firstName
                token.lastName = u.lastName
                if (u.role === "vendor") {
                    token.storeName = u.storeName
                    token.storeSlug = u.storeSlug
                    token.verificationStatus = u.verificationStatus
                }
            }
            return token
        },

        async session({ session, token }) {
            if (!session.user) session.user = {} as any
            session.user.id = token.id as any
            session.user.role = token.role as any
            session.user.firstName = token.firstName as any
            session.user.lastName = token.lastName as any
            if (token.role === "vendor") {
                session.user.storeName = token.storeName as any
                session.user.storeSlug = token.storeSlug as any
                session.user.verificationStatus = token.verificationStatus as any
            }
            return session
        },
    },

    secret: process.env.NEXTAUTH_SECRET,
    debug: process.env.NODE_ENV === "development",
}
