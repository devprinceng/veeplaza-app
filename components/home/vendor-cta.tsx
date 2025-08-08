import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Store, TrendingUp, Users, DollarSign, Shield, Headphones } from "lucide-react"

export function VendorCTA() {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Grow Your Business",
      description: "Reach thousands of customers worldwide",
    },
    {
      icon: DollarSign,
      title: "Low Commission",
      description: "Keep more of your profits with our competitive rates",
    },
    {
      icon: Users,
      title: "Built-in Audience",
      description: "Access our established customer base",
    },
    {
      icon: Shield,
      title: "Secure Platform",
      description: "Safe and reliable payment processing",
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Get help whenever you need it",
    },
    {
      icon: Store,
      title: "Easy Setup",
      description: "Get your store online in minutes",
    },
  ]

  return (
    <section className="py-16 bg-gradient-to-br from-purple-600 to-indigo-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold leading-tight">
                Ready to Start Selling?
                <span className="block text-yellow-300">Join Our Marketplace</span>
              </h2>
              <p className="text-xl text-purple-100">
                Turn your passion into profit. Join thousands of successful vendors already selling on MyCommerce.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-yellow-300 rounded-full"></div>
                <span className="text-purple-100">Free to join - no setup fees</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-yellow-300 rounded-full"></div>
                <span className="text-purple-100">Start selling in under 24 hours</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-yellow-300 rounded-full"></div>
                <span className="text-purple-100">Access to marketing tools and analytics</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/vendor/register">
                <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 w-full sm:w-auto">
                  <Store className="mr-2 h-5 w-5" />
                  Start Selling Today
                </Button>
              </Link>
              <Link href="/vendor/help">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-purple-600 w-full sm:w-auto bg-transparent"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Content - Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-colors"
              >
                <div className="w-12 h-12 bg-yellow-300 rounded-lg flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                <p className="text-purple-100 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
