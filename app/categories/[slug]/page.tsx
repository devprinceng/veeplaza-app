"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { useCart } from "@/components/providers"
import { Search, Filter, Grid, List, Star, ShoppingCart, Eye, Package, ArrowLeft } from 'lucide-react'

interface Product {
  _id: string
  name: string
  description: string
  shortDescription: string
  price: number
  originalPrice?: number
  images: Array<{ url: string; alt: string; isPrimary: boolean }>
  slug: string
  stock: number
  vendor: {
    _id: string
    businessName: string
    storeSlug: string
    storeLogo: string
    stats: { rating: number }
  }
  rating: number
  reviewCount: number
  salesCount: number
  isSale: boolean
  isNew: boolean
  isFeatured: boolean
}

export default function CategoryPage() {
  const params = useParams()
  const slug = params.slug as string
  const { addToCart } = useCart()

  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('createdAt')
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const categoryName = slug?.charAt(0).toUpperCase() + slug?.slice(1).replace('-', ' ')

  useEffect(() => {
    fetchProducts()
  }, [slug, sortBy, searchTerm, currentPage])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        category: slug,
        sort: sortBy,
        page: currentPage.toString(),
        limit: '12'
      })

      if (searchTerm) {
        params.append('search', searchTerm)
      }

      const response = await fetch(`/api/products?${params}`)
      const data = await response.json()
      
      setProducts(data.products || [])
      setTotalPages(data.pagination?.pages || 1)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0]?.url || '/placeholder.svg?height=200&width=200',
      slug: product.slug,
      vendorId: product.vendor._id,
      vendorName: product.vendor.businessName,
      maxStock: product.stock
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-80 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <Link href="/" className="hover:text-purple-600">Home</Link>
          <span>/</span>
          <Link href="/categories" className="hover:text-purple-600">Categories</Link>
          <span>/</span>
          <span className="text-gray-900">{categoryName}</span>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{categoryName}</h1>
            <p className="text-gray-600 mt-2">{products.length} products found</p>
          </div>
          <Link href="/categories">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Categories
            </Button>
          </Link>
        </div>

        {/* Filters and Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="createdAt">Newest First</SelectItem>
              <SelectItem value="price">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="sales">Best Selling</SelectItem>
              <SelectItem value="name">Name: A to Z</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex border rounded-lg">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
              className="rounded-r-none"
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="rounded-l-none"
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Products */}
        {products.length === 0 ? (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        ) : (
          <>
            <div className={viewMode === 'grid' 
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              : "space-y-4"
            }>
              {products.map((product) => (
                <Card key={product._id} className="group hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    {viewMode === 'grid' ? (
                      <div>
                        <div className="relative aspect-square overflow-hidden rounded-t-lg">
                          <Image
                            src={product.images[0]?.url || '/placeholder.svg?height=300&width=300'}
                            alt={product.images[0]?.alt || product.name}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform"
                          />
                          {product.isSale && (
                            <Badge className="absolute top-2 left-2 bg-red-500">Sale</Badge>
                          )}
                          {product.isNew && (
                            <Badge className="absolute top-2 right-2 bg-green-500">New</Badge>
                          )}
                          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                            <div className="flex space-x-2">
                              <Link href={`/products/${product.slug}`}>
                                <Button size="sm" variant="secondary">
                                  <Eye className="w-4 h-4" />
                                </Button>
                              </Link>
                              <Button 
                                size="sm" 
                                onClick={() => handleAddToCart(product)}
                                disabled={product.stock === 0}
                              >
                                <ShoppingCart className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                        <div className="p-4">
                          <Link href={`/products/${product.slug}`}>
                            <h3 className="font-medium text-gray-900 hover:text-purple-600 transition-colors line-clamp-2">
                              {product.name}
                            </h3>
                          </Link>
                          <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                            {product.shortDescription}
                          </p>
                          <div className="flex items-center mt-2">
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-yellow-400 fill-current" />
                              <span className="text-sm text-gray-600 ml-1">
                                {product.rating} ({product.reviewCount})
                              </span>
                            </div>
                            <span className="text-sm text-gray-500 ml-auto">
                              {product.salesCount} sold
                            </span>
                          </div>
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center space-x-2">
                              <span className="text-lg font-bold text-gray-900">
                                ${product.price}
                              </span>
                              {product.originalPrice && (
                                <span className="text-sm text-gray-500 line-through">
                                  ${product.originalPrice}
                                </span>
                              )}
                            </div>
                            <Link href={`/vendors/${product.vendor.storeSlug}`}>
                              <Badge variant="outline" className="text-xs">
                                {product.vendor.businessName}
                              </Badge>
                            </Link>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex p-4">
                        <div className="relative w-32 h-32 flex-shrink-0 overflow-hidden rounded-lg">
                          <Image
                            src={product.images[0]?.url || '/placeholder.svg?height=128&width=128'}
                            alt={product.images[0]?.alt || product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="ml-4 flex-1">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <Link href={`/products/${product.slug}`}>
                                <h3 className="font-medium text-gray-900 hover:text-purple-600 transition-colors">
                                  {product.name}
                                </h3>
                              </Link>
                              <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                                {product.description}
                              </p>
                              <div className="flex items-center mt-2">
                                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                <span className="text-sm text-gray-600 ml-1">
                                  {product.rating} ({product.reviewCount} reviews)
                                </span>
                                <span className="text-sm text-gray-500 ml-4">
                                  {product.salesCount} sold
                                </span>
                              </div>
                            </div>
                            <div className="text-right ml-4">
                              <div className="flex items-center space-x-2 mb-2">
                                <span className="text-lg font-bold text-gray-900">
                                  ${product.price}
                                </span>
                                {product.originalPrice && (
                                  <span className="text-sm text-gray-500 line-through">
                                    ${product.originalPrice}
                                  </span>
                                )}
                              </div>
                              <Button 
                                size="sm"
                                onClick={() => handleAddToCart(product)}
                                disabled={product.stock === 0}
                                className="w-full"
                              >
                                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-12">
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </Button>
                  {[...Array(totalPages)].map((_, i) => (
                    <Button
                      key={i + 1}
                      variant={currentPage === i + 1 ? "default" : "outline"}
                      onClick={() => setCurrentPage(i + 1)}
                    >
                      {i + 1}
                    </Button>
                  ))}
                  <Button
                    variant="outline"
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
