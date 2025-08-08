import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Smartphone, Shirt, Home, Dumbbell, Palette, Car, Baby, BookOpen, ArrowRight } from "lucide-react"

export function CategorySection() {
  const categories = [
    {
      name: "Electronics",
      href: "/categories/electronics",
      icon: Smartphone,
      description: "Latest gadgets and tech",
      color: "bg-blue-500",
      count: "2,500+ products",
    },
    {
      name: "Fashion",
      href: "/categories/fashion",
      icon: Shirt,
      description: "Trendy clothing & accessories",
      color: "bg-pink-500",
      count: "3,200+ products",
    },
    {
      name: "Home & Garden",
      href: "/categories/home-garden",
      icon: Home,
      description: "Everything for your home",
      color: "bg-green-500",
      count: "1,800+ products",
    },
    {
      name: "Sports & Fitness",
      href: "/categories/sports",
      icon: Dumbbell,
      description: "Gear for active lifestyle",
      color: "bg-orange-500",
      count: "1,200+ products",
    },
    {
      name: "Arts & Crafts",
      href: "/categories/arts-crafts",
      icon: Palette,
      description: "Creative supplies & tools",
      color: "bg-purple-500",
      count: "950+ products",
    },
    {
      name: "Automotive",
      href: "/categories/automotive",
      icon: Car,
      description: "Car parts & accessories",
      color: "bg-gray-600",
      count: "750+ products",
    },
    {
      name: "Baby & Kids",
      href: "/categories/baby-kids",
      icon: Baby,
      description: "Products for little ones",
      color: "bg-yellow-500",
      count: "1,100+ products",
    },
    {
      name: "Books & Media",
      href: "/categories/books-media",
      icon: BookOpen,
      description: "Books, movies & music",
      color: "bg-indigo-500",
      count: "2,000+ products",
    },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Shop by Category</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our wide range of categories and find exactly what you're looking for
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link key={category.name} href={category.href}>
              <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md overflow-hidden cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div
                    className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <category.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">{category.description}</p>
                  <p className="text-xs text-purple-600 font-medium">{category.count}</p>
                  <div className="mt-4 flex items-center justify-center text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-sm font-medium mr-1">Shop Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
