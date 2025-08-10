import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { compare } from "bcryptjs"
import { User } from "@/lib/models/User"
import dbConnect from "@/lib/db"

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        await dbConnect()
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Invalid credentials")
        }
        const user = await User.findOne({ email: credentials.email })
        if (!user || !user.password) {
          throw new Error("Invalid credentials")
        }
        const isValid = await compare(credentials.password, user.password)
        if (!isValid) {
          throw new Error("Invalid credentials")
        }
        return {
          id: user._id.toString(),
          email: user.email,
          name: user.firstName + " " + user.lastName,
          role: user.role,
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/auth/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id
        session.user.role = token.role
      }
      return session
    },
  },
})

export { handler as GET, handler as POST }
