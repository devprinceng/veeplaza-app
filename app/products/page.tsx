"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, ShoppingCart, Heart, Grid, List, Loader2 } from 'lucide-react'
import { useCart } from "@/components/providers"
import { useToast } from "@/hooks/use-toast"

interface Product {
  _id: string
  name: string
  price: number
  originalPrice?: number
  images: Array<{ url: string; alt: string }>
  rating: number
  reviewCount: number
  slug: string
  category: string
  isNew?: boolean
  isSale?: boolean
  description: string
  stock: number
  vendor: {
    _id: string
    businessName: string
    storeSlug: string
    storeLogo?: string
    stats: {
      rating: number
    }
  }
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("createdAt")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    total: 0,
    pages: 0
  })

  const { addToCart } = useCart()
  const { toast } = useToast()

  const categories = [
    "all",
    "electronics",
    "fashion", 
    "home-garden",
    "sports",
    "arts-crafts",
    "automotive",
    "baby-kids",
    "books-media"
  ]

  useEffect(() => {
    fetchProducts()
  }, [searchTerm, selectedCategory, sortBy, pagination.page])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
        sort: sortBy,
        order: "desc"
      })

      if (searchTerm) params.append("search", searchTerm)
      if (selectedCategory !== "all") params.append("category", selectedCategory)

      const response = await fetch(`/api/products?${params}`)
      const data = await response.json()

      if (response.ok) {
        setProducts(data.products)
        setPagination(data.pagination)
      } else {
        toast({
          title: "Error",
          description: "Failed to fetch products",
          variant: "destructive"
        })
      }
    } catch (error) {
      toast({
        title: "Error", 
        description: "Failed to fetch products",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = (product: Product) => {
    if (product.stock === 0) {
      toast({
        title: "Out of stock",
        description: "This product is currently out of stock",
        variant: "destructive"
      })
      return
    }

    addToCart({
      id: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0]?.url || "/placeholder.svg?height=300&width=300",
      slug: product.slug,
      vendorId: product.vendor._id,
      vendorName: product.vendor.businessName,
      maxStock: product.stock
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

  if (loading && products.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">All Products</h1>
          <p className="text-gray-600">Discover our complete collection of premium products</p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <Input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category === "all" ? "All Categories" : category.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort by</label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="createdAt">Newest</SelectItem>
                  <SelectItem value="price">Price: Low to High</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="sales">Best Selling</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* View Mode */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">View</label>
              <div className="flex space-x-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="flex-1"
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="flex-1"
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            Showing {products.length} of {pagination.total} products
          </p>
        </div>

        {/* Products Grid/List */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <Card
                key={product._id}
                className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md overflow-hidden"
              >
                <div className="relative overflow-hidden">
                  <Link href={`/products/${product.slug}`}>
                    <Image
                      src={product.images[0]?.url || "/placeholder.svg?height=300&width=300"}
                      alt={product.name}
                      width={300}
                      height={300}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {product.isNew && <Badge className="bg-green-500 text-white">New</Badge>}
                    {product.isSale && <Badge className="bg-red-500 text-white">Sale</Badge>}
                    {product.stock === 0 && <Badge className="bg-gray-500 text-white">Out of Stock</Badge>}
                  </div>

                  {/* Favorite Button */}
                  <button
                    onClick={() => toggleFavorite(product._id)}
                    className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
                  >
                    <Heart
                      className={`w-4 h-4 ${favorites.has(product._id) ? "fill-red-500 text-red-500" : "text-gray-600"}`}
                    />
                  </button>

                  {/* Quick Add to Cart */}
                  <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Button
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock === 0}
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white disabled:bg-gray-400"
                      size="sm"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                    </Button>
                  </div>
                </div>

                <CardContent className="p-4">
                  <div className="space-y-2">
                    <div className="text-sm text-purple-600 font-medium">
                      {product.category.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
                    </div>
                    <Link href={`/products/${product.slug}`}>
                      <h3 className="font-semibold text-gray-900 hover:text-purple-600 transition-colors line-clamp-2">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="text-sm text-gray-600">
                      by <Link href={`/vendors/${product.vendor.storeSlug}`} className="hover:text-purple-600">
                        {product.vendor.businessName}
                      </Link>
                    </div>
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
                    <div className="text-sm text-gray-600">
                      {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {products.map((product) => (
              <Card key={product._id} className="overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  <div className="relative md:w-48 h-48 md:h-auto">
                    <Link href={`/products/${product.slug}`}>
                      <Image
                        src={product.images[0]?.url || "/placeholder.svg?height=300&width=300"}
                        alt={product.name}
                        width={300}
                        height={200}
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-2">
                      {product.isNew && <Badge className="bg-green-500 text-white">New</Badge>}
                      {product.isSale && <Badge className="bg-red-500 text-white">Sale</Badge>}
                      {product.stock === 0 && <Badge className="bg-gray-500 text-white">Out of Stock</Badge>}
                    </div>
                  </div>

                  <CardContent className="flex-1 p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between h-full">
                      <div className="space-y-2 flex-1">
                        <div className="text-sm text-purple-600 font-medium">
                          {product.category.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
                        </div>
                        <Link href={`/products/${product.slug}`}>
                          <h3 className="text-xl font-semibold text-gray-900 hover:text-purple-600 transition-colors">
                            {product.name}
                          </h3>
                        </Link>
                        <div className="text-sm text-gray-600">
                          by <Link href={`/vendors/${product.vendor.storeSlug}`} className="hover:text-purple-600">
                            {product.vendor.businessName}
                          </Link>
                        </div>
                        <p className="text-gray-600">{product.description}</p>
                        <div className="flex items-center space-x-2">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-gray-600">
                            {product.rating} ({product.reviewCount} reviews)
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end space-y-4 mt-4 md:mt-0">
                        <div className="text-right">
                          <div className="text-2xl font-bold text-gray-900">${product.price}</div>
                          {product.originalPrice && (
                            <div className="text-sm text-gray-500 line-through">${product.originalPrice}</div>
                          )}
                          <div className="text-sm text-gray-600 mt-1">
                            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                          </div>
                        </div>

                        <div className="flex space-x-2">
                          <button
                            onClick={() => toggleFavorite(product._id)}
                            className="p-2 border border-gray-300 rounded-lg hover:border-purple-600 transition-colors"
                          >
                            <Heart
                              className={`w-5 h-5 ${favorites.has(product._id) ? "fill-red-500 text-red-500" : "text-gray-600"}`}
                            />
                          </button>
                          <Button
                            onClick={() => handleAddToCart(product)}
                            disabled={product.stock === 0}
                            className="bg-purple-600 hover:bg-purple-700 text-white disabled:bg-gray-400"
                          >
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* No Results */}
        {products.length === 0 && !loading && (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg mb-4">No products found</div>
            <p className="text-gray-400">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="flex justify-center mt-8">
            <div className="flex space-x-2">
              <Button
                variant="outline"
                disabled={pagination.page === 1}
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
              >
                Previous
              </Button>
              
              {[...Array(pagination.pages)].map((_, i) => (
                <Button
                  key={i + 1}
                  variant={pagination.page === i + 1 ? "default" : "outline"}
                  onClick={() => setPagination(prev => ({ ...prev, page: i + 1 }))}
                >
                  {i + 1}
                </Button>
              ))}
              
              <Button
                variant="outline"
                disabled={pagination.page === pagination.pages}
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
