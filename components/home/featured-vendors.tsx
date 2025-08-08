"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Store, Package, Users, ArrowRight } from "lucide-react"

interface Vendor {
  id: string
  businessName: string
  storeSlug: string
  storeDescription: string
  storeLogo: string
  businessCategory: string
  stats: {
    rating: number
    reviewCount: number
    totalProducts: number
    totalSales: number
  }
  isVerified: boolean
}

export function FeaturedVendors() {
  const [vendors, setVendors] = useState<Vendor[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data - replace with actual API call
    const mockVendors: Vendor[] = [
      {
        id: "1",
        businessName: "TechGear Pro",
        storeSlug: "techgear-pro",
        storeDescription: "Premium electronics and gadgets for tech enthusiasts",
        storeLogo: "/placeholder.svg?height=100&width=100",
        businessCategory: "electronics",
        stats: {
          rating: 4.8,
          reviewCount: 1250,
          totalProducts: 156,
          totalSales: 5420,
        },
        isVerified: true,
      },
      {
        id: "2",
        businessName: "Fashion Forward",
        storeSlug: "fashion-forward",
        storeDescription: "Trendy clothing and accessories for modern lifestyle",
        storeLogo: "/placeholder.svg?height=100&width=100",
        businessCategory: "fashion",
        stats: {
          rating: 4.9,
          reviewCount: 890,
          totalProducts: 234,
          totalSales: 3210,
        },
        isVerified: true,
      },
      {
        id: "3",
        businessName: "Home Essentials",
        storeSlug: "home-essentials",
        storeDescription: "Everything you need to make your house a home",
        storeLogo: "/placeholder.svg?height=100&width=100",
        businessCategory: "home-garden",
        stats: {
          rating: 4.7,
          reviewCount: 670,
          totalProducts: 189,
          totalSales: 2890,
        },
        isVerified: true,
      },
      {
        id: "4",
        businessName: "Sports Zone",
        storeSlug: "sports-zone",
        storeDescription: "Quality sports equipment and fitness gear",
        storeLogo: "/placeholder.svg?height=100&width=100",
        businessCategory: "sports",
        stats: {
          rating: 4.6,
          reviewCount: 445,
          totalProducts: 98,
          totalSales: 1560,
        },
        isVerified: true,
      },
    ]

    setTimeout(() => {
      setVendors(mockVendors)
      setLoading(false)
    }, 1000)
  }, [])

  if (loading) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Vendors</h2>
            <p className="text-lg text-gray-600">Discover top-rated vendors in our marketplace</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-200 rounded"></div>
                    <div className="h-3 bg-gray-200 rounded"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Vendors</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover top-rated vendors in our marketplace. Each vendor is verified and committed to quality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {vendors.map((vendor) => (
            <Card key={vendor.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md">
              <CardContent className="p-6 text-center">
                {/* Vendor Logo */}
                <div className="relative mb-4">
                  <Image
                    src={vendor.storeLogo || "/placeholder.svg"}
                    alt={vendor.businessName}
                    width={64}
                    height={64}
                    className="w-16 h-16 rounded-full mx-auto object-cover border-2 border-gray-200"
                  />
                  {vendor.isVerified && (
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Vendor Info */}
                <div className="space-y-2 mb-4">
                  <h3 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                    {vendor.businessName}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{vendor.storeDescription}</p>
                  <Badge variant="secondary" className="text-xs">
                    {vendor.businessCategory.replace("-", " ")}
                  </Badge>
                </div>

                {/* Stats */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{vendor.stats.rating}</span>
                    <span className="text-xs text-gray-500">({vendor.stats.reviewCount})</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                    <div className="flex items-center justify-center space-x-1">
                      <Package className="w-3 h-3" />
                      <span>{vendor.stats.totalProducts}</span>
                    </div>
                    <div className="flex items-center justify-center space-x-1">
                      <Users className="w-3 h-3" />
                      <span>{vendor.stats.totalSales}</span>
                    </div>
                  </div>
                </div>

                {/* Visit Store Button */}
                <Link href={`/vendors/${vendor.storeSlug}`}>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full group-hover:bg-purple-600 group-hover:text-white group-hover:border-purple-600 transition-colors bg-transparent"
                  >
                    <Store className="w-4 h-4 mr-2" />
                    Visit Store
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Vendors */}
        <div className="text-center">
          <Link href="/vendors">
            <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
              View All Vendors
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
