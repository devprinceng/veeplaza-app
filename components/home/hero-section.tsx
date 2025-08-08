import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, ShoppingBag, Store, Users, TrendingUp } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 text-white">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Discover Amazing Products from
                <span className="text-yellow-300"> Trusted Vendors</span>
              </h1>
              <p className="text-xl text-purple-100 max-w-lg">
                Join thousands of customers shopping from verified vendors worldwide. Find unique products, great deals,
                and exceptional service.
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative max-w-md">
              <Input
                type="search"
                placeholder="Search for products..."
                className="w-full pl-12 pr-4 py-4 text-gray-900 bg-white border-0 rounded-lg text-lg"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Button className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-purple-600 hover:bg-purple-700">
                Search
              </Button>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/products">
                <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 w-full sm:w-auto">
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Shop Now
                </Button>
              </Link>
              <Link href="/vendor/register">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-purple-600 w-full sm:w-auto bg-transparent"
                >
                  <Store className="mr-2 h-5 w-5" />
                  Become a Vendor
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Store className="h-6 w-6 text-yellow-300" />
                </div>
                <div className="text-2xl font-bold">10K+</div>
                <div className="text-sm text-purple-200">Active Vendors</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Users className="h-6 w-6 text-yellow-300" />
                </div>
                <div className="text-2xl font-bold">500K+</div>
                <div className="text-sm text-purple-200">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <TrendingUp className="h-6 w-6 text-yellow-300" />
                </div>
                <div className="text-2xl font-bold">1M+</div>
                <div className="text-sm text-purple-200">Products Sold</div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="/placeholder.svg?height=600&width=600"
                alt="Shopping illustration"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
            {/* Floating Cards */}
            <div className="absolute -top-4 -left-4 bg-white text-gray-900 p-4 rounded-lg shadow-lg z-20">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium">Free Shipping</span>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-white text-gray-900 p-4 rounded-lg shadow-lg z-20">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span className="text-sm font-medium">24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
