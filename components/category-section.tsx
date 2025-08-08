import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

const categories = [
  {
    id: 1,
    name: "Electronics",
    description: "Latest gadgets and tech",
    image: "/placeholder.svg?height=200&width=300",
    href: "/categories/electronics",
    color: "from-blue-500 to-purple-600",
  },
  {
    id: 2,
    name: "Fashion",
    description: "Trendy clothing and accessories",
    image: "/placeholder.svg?height=200&width=300",
    href: "/categories/fashion",
    color: "from-pink-500 to-purple-600",
  },
  {
    id: 3,
    name: "Home & Garden",
    description: "Everything for your home",
    image: "/placeholder.svg?height=200&width=300",
    href: "/categories/home-garden",
    color: "from-green-500 to-purple-600",
  },
  {
    id: 4,
    name: "Sports & Fitness",
    description: "Gear for active lifestyle",
    image: "/placeholder.svg?height=200&width=300",
    href: "/categories/sports-fitness",
    color: "from-orange-500 to-purple-600",
  },
]

export function CategorySection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our diverse range of categories and find exactly what you're looking for
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link key={category.id} href={category.href}>
              <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md overflow-hidden cursor-pointer">
                <div className="relative overflow-hidden">
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-60 group-hover:opacity-70 transition-opacity duration-300`}
                  />

                  <CardContent className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                    <h3 className="text-xl font-bold mb-2 group-hover:transform group-hover:translate-y-[-4px] transition-transform duration-300">
                      {category.name}
                    </h3>
                    <p className="text-sm opacity-90">{category.description}</p>
                  </CardContent>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
