import { getServerSession } from "next-auth"
import { authOptions } from "../api/auth/[...nextauth]/route"
import Link from "next/link"

export default async function VendorsPage() {
  const session = await getServerSession(authOptions)
  // You can fetch vendors from your API here if needed
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Vendors</h1>
      <p>Welcome, {session?.user?.role === "admin" ? "Admin" : "User"}!</p>
      <Link href="/vendor/dashboard" className="text-blue-600 underline">Go to Vendor Dashboard</Link>
    </main>
  )
}
