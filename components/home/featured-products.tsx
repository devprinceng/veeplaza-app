"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart, Heart, ArrowRight } from "lucide-react"
import { useCart } from "@/components/providers"
import { useToast } from "@/hooks/use-toast"

interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  images: { url: string; alt: string }[]
  rating: number
  reviewCount: number
  slug: string
  category: string
  isNew?: boolean
  isSale?: boolean
  vendor: {
    businessName: string
    storeSlug: string
    storeLogo: string
  }
}

export function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [favorites, setFavorites] = useState<Set<string>>(new Set())

  const { addToCart } = useCart()
  const { toast } = useToast()

  useEffect(() => {
    // Mock data - replace with actual API call
    const mockProducts: Product[] = [
      {
        id: "1",
        name: "Premium Wireless Headphones",
        price: 199.99,
        originalPrice: 299.99,
        images: [{ url: "/placeholder.svg?height=300&width=300", alt: "Wireless Headphones" }],
        rating: 4.8,
        reviewCount: 124,
        slug: "premium-wireless-headphones",
        category: "electronics",
        isSale: true,
        vendor: {
          businessName: "TechGear Pro",
          storeSlug: "techgear-pro",
          storeLogo: "/placeholder.svg?height=50&width=50",
        },
      },
      {
        id: "2",
        name: "Minimalist Watch Collection",
        price: 149.99,
        images: [{ url: "/placeholder.svg?height=300&width=300", alt: "Minimalist Watch" }],
        rating: 4.9,
        reviewCount: 89,
        slug: "minimalist-watch-collection",
        category: "fashion",
        isNew: true,
        vendor: {
          businessName: "Fashion Forward",
          storeSlug: "fashion-forward",
          storeLogo: "/placeholder.svg?height=50&width=50",
        },
      },
      {
        id: "3",
        name: "Organic Cotton T-Shirt",
        price: 29.99,
        originalPrice: 39.99,
        images: [{ url: "/placeholder.svg?height=300&width=300", alt: "Cotton T-Shirt" }],
        rating: 4.7,
        reviewCount: 203,
        slug: "organic-cotton-t-shirt",
        category: "fashion",
        isSale: true,
        vendor: {
          businessName: "Fashion Forward",
          storeSlug: "fashion-forward",
          storeLogo: "/placeholder.svg?height=50&width=50",
        },
      },
      {
        id: "4",
        name: "Smart Fitness Tracker",
        price: 89.99,
        images: [{ url: "/placeholder.svg?height=300&width=300", alt: "Fitness Tracker" }],
        rating: 4.6,
        reviewCount: 156,
        slug: "smart-fitness-tracker",
        category: "electronics",
        isNew: true,
        vendor: {
          businessName: "TechGear Pro",
          storeSlug: "techgear-pro",
          storeLogo: "/placeholder.svg?height=50&width=50",
        },
      },
      {
        id: "5",
        name: "Leather Crossbody Bag",
        price: 79.99,
        originalPrice: 99.99,
        images: [{ url: "/placeholder.svg?height=300&width=300", alt: "Leather Bag" }],
        rating: 4.8,
        reviewCount: 92,
        slug: "leather-crossbody-bag",
        category: "fashion",
        isSale: true,
        vendor: {
          businessName: "Fashion Forward",
          storeSlug: "fashion-forward",
          storeLogo: "/placeholder.svg?height=50&width=50",
        },
      },
      {
        id: "6",
        name: "Wireless Charging Pad",
        price: 39.99,
        images: [{ url: "/placeholder.svg?height=300&width=300", alt: "Wireless Charger" }],
        rating: 4.5,
        reviewCount: 78,
        slug: "wireless-charging-pad",
        category: "electronics",
        vendor: {
          businessName: "TechGear Pro",
          storeSlug: "techgear-pro",
          storeLogo: "/placeholder.svg?height=50&width=50",
        },
      },
      {
        id: "7",
        name: "Designer Sunglasses",
        price: 129.99,
        originalPrice: 179.99,
        images: [{ url: "/placeholder.svg?height=300&width=300", alt: "Designer Sunglasses" }],
        rating: 4.7,
        reviewCount: 145,
        slug: "designer-sunglasses",
        category: "fashion",
        isSale: true,
        vendor: {
          businessName: "Fashion Forward",
          storeSlug: "fashion-forward",
          storeLogo: "/placeholder.svg?height=50&width=50",
        },
      },
      {
        id: "8",
        name: "Bluetooth Speaker",
        price: 69.99,
        images: [{ url: "/placeholder.svg?height=300&width=300", alt: "Bluetooth Speaker" }],
        rating: 4.4,
        reviewCount: 112,
        slug: "bluetooth-speaker",
        category: "electronics",
        vendor: {
          businessName: "TechGear Pro",
          storeSlug: "techgear-pro",
          storeLogo: "/placeholder.svg?height=50&width=50",
        },
      },
    ]

    setTimeout(() => {
      setProducts(mockProducts)
      setLoading(false)
    }, 1000)
  }, [])

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0]?.url || "",
      slug: product.slug,
      vendorId: product.vendor.storeSlug,
      vendorName: product.vendor.businessName,
    })

    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    })
  }

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId)
      } else {
        newFavorites.add(productId)
      }
      return newFavorites
    })
  }

  if (loading) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
            <p className="text-lg text-gray-600">Discover the best products from our top vendors</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <div className="w-full h-64 bg-gray-200"></div>
                <CardContent className="p-4">
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded mb-4"></div>
                  <div className="h-6 bg-gray-200 rounded"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover the best products from our top vendors. Handpicked for quality and value.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <Link href={`/products/${product.slug}`}>
                  <Image
                    src={product.images[0]?.url || "/placeholder.svg"}
                    alt={product.images[0]?.alt || product.name}
                    width={300}
                    height={300}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </Link>

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {product.isNew && <Badge className="bg-green-500 text-white">New</Badge>}
                  {product.isSale && <Badge className="bg-red-500 text-white">Sale</Badge>}
                </div>

                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
                >
                  <Heart
                    className={`w-4 h-4 ${favorites.has(product.id) ? "fill-red-500 text-red-500" : "text-gray-600"}`}
                  />
                </button>

                {/* Quick Add to Cart */}
                <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button
                    onClick={() => handleAddToCart(product)}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                    size="sm"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>

              <CardContent className="p-4">
                <div className="space-y-2">
                  {/* Vendor Info */}
                  <div className="flex items-center space-x-2 mb-2">
                    <Image
                      src={product.vendor.storeLogo || "/placeholder.svg"}
                      alt={product.vendor.businessName}
                      width={20}
                      height={20}
                      className="w-5 h-5 rounded-full object-cover"
                    />
                    <Link
                      href={`/vendors/${product.vendor.storeSlug}`}
                      className="text-xs text-purple-600 hover:underline"
                    >
                      {product.vendor.businessName}
                    </Link>
                  </div>

                  <div className="text-sm text-purple-600 font-medium capitalize">
                    {product.category.replace("-", " ")}
                  </div>
                  <Link href={`/products/${product.slug}`}>
                    <h3 className="font-semibold text-gray-900 hover:text-purple-600 transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                        }`}
                      />
                    ))}
                    <span className="text-xs text-gray-600 ml-1">({product.reviewCount})</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-gray-900">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Products */}
        <div className="text-center">
          <Link href="/products">
            <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
              View All Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
