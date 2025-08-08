"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, CheckCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)
  const { toast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    // Simulate API call
    setTimeout(() => {
      setIsSubscribed(true)
      toast({
        title: "Successfully subscribed!",
        description: "Thank you for subscribing to our newsletter.",
      })
      setEmail("")
    }, 1000)
  }

  return (
    <section className="py-16 bg-gradient-to-br from-purple-600 to-purple-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          {/* Icon */}
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <Mail className="w-8 h-8 text-white" />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Stay in the Loop</h2>
            <p className="text-xl text-purple-100 max-w-2xl mx-auto">
              Subscribe to our newsletter and be the first to know about new products, exclusive deals, and special
              offers.
            </p>
          </div>

          {/* Newsletter Form */}
          {!isSubscribed ? (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-white border-0 text-gray-900 placeholder-gray-500"
                  required
                />
                <Button type="submit" className="bg-white text-purple-600 hover:bg-gray-100 font-semibold px-8">
                  Subscribe
                </Button>
              </div>
              <p className="text-sm text-purple-200 mt-4">No spam, unsubscribe at any time.</p>
            </form>
          ) : (
            <div className="flex items-center justify-center space-x-2 text-white">
              <CheckCircle className="w-6 h-6 text-green-400" />
              <span className="text-lg font-medium">Thank you for subscribing!</span>
            </div>
          )}

          {/* Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-2">20%</div>
              <div className="text-purple-200">Exclusive Discounts</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-2">First</div>
              <div className="text-purple-200">Access to Sales</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-2">Weekly</div>
              <div className="text-purple-200">Product Updates</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
