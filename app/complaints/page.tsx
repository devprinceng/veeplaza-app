"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle, FileText, CheckCircle, Clock, Phone, Mail } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function ComplaintsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    complaintType: "",
    orderId: "",
    vendorId: "",
    productId: "",
    subject: "",
    description: "",
    priority: "medium",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [ticketNumber, setTicketNumber] = useState("")
  const { toast } = useToast()

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/complaints", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setIsSubmitted(true)
        setTicketNumber(data.ticketNumber)
        setFormData({
          name: "",
          email: "",
          phone: "",
          complaintType: "",
          orderId: "",
          vendorId: "",
          productId: "",
          subject: "",
          description: "",
          priority: "medium",
        })
        toast({
          title: "Complaint submitted successfully!",
          description: `Your ticket number is ${data.ticketNumber}. We'll investigate and respond within 24 hours.`,
        })
      } else {
        toast({
          title: "Error",
          description: data.error || "Failed to submit complaint. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit complaint. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">File a Complaint</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We take all complaints seriously. Please provide detailed information about your issue so we can investigate
            and resolve it quickly.
          </p>
        </div>

        {/* Emergency Contact */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-800 mb-1">Urgent Issues?</h3>
              <p className="text-red-700 text-sm mb-2">
                For urgent matters requiring immediate attention, please contact us directly:
              </p>
              <div className="flex flex-col sm:flex-row gap-2 text-sm">
                <div className="flex items-center space-x-1">
                  <Phone className="w-4 h-4" />
                  <span className="font-medium">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Mail className="w-4 h-4" />
                  <span className="font-medium">urgent@mycommerce.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Complaint Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="w-5 h-5" />
                  <span>Complaint Details</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isSubmitted ? (
                  <div className="text-center py-8">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Complaint Submitted Successfully!</h3>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                      <p className="text-green-800 font-medium mb-1">Your Ticket Number:</p>
                      <p className="text-2xl font-bold text-green-600">{ticketNumber}</p>
                    </div>
                    <p className="text-gray-600 mb-6">
                      We've received your complaint and will investigate the matter. You'll receive updates via email
                      and we'll resolve this within 24 hours.
                    </p>
                    <Button onClick={() => setIsSubmitted(false)} variant="outline">
                      Submit Another Complaint
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            required
                            value={formData.name}
                            onChange={(e) => handleInputChange("name", e.target.value)}
                            placeholder="Your full name"
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            placeholder="your@email.com"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                    </div>

                    {/* Complaint Details */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900">Complaint Details</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="complaintType">Complaint Type *</Label>
                          <Select
                            value={formData.complaintType}
                            onValueChange={(value) => handleInputChange("complaintType", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select complaint type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="product-quality">Product Quality Issue</SelectItem>
                              <SelectItem value="shipping-delay">Shipping Delay</SelectItem>
                              <SelectItem value="wrong-item">Wrong Item Received</SelectItem>
                              <SelectItem value="damaged-item">Damaged Item</SelectItem>
                              <SelectItem value="vendor-issue">Vendor Issue</SelectItem>
                              <SelectItem value="payment-issue">Payment Issue</SelectItem>
                              <SelectItem value="refund-request">Refund Request</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="priority">Priority Level</Label>
                          <Select
                            value={formData.priority}
                            onValueChange={(value) => handleInputChange("priority", value)}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="low">Low</SelectItem>
                              <SelectItem value="medium">Medium</SelectItem>
                              <SelectItem value="high">High</SelectItem>
                              <SelectItem value="urgent">Urgent</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="orderId">Order ID (if applicable)</Label>
                          <Input
                            id="orderId"
                            value={formData.orderId}
                            onChange={(e) => handleInputChange("orderId", e.target.value)}
                            placeholder="Your order ID"
                          />
                        </div>
                        <div>
                          <Label htmlFor="vendorId">Vendor ID (if applicable)</Label>
                          <Input
                            id="vendorId"
                            value={formData.vendorId}
                            onChange={(e) => handleInputChange("vendorId", e.target.value)}
                            placeholder="Your vendor ID"
                          />
                        </div>
                        <div>
                          <Label htmlFor="productId">Product ID (if applicable)</Label>
                          <Input
                            id="productId"
                            value={formData.productId}
                            onChange={(e) => handleInputChange("productId", e.target.value)}
                            placeholder="Your product ID"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        <div>
                          <Label htmlFor="subject">Subject *</Label>
                          <Input
                            id="subject"
                            required
                            value={formData.subject}
                            onChange={(e) => handleInputChange("subject", e.target.value)}
                            placeholder="Subject of your complaint"
                          />
                        </div>
                        <div>
                          <Label htmlFor="description">Description *</Label>
                          <Textarea
                            id="description"
                            required
                            value={formData.description}
                            onChange={(e) => handleInputChange("description", e.target.value)}
                            placeholder="Describe your complaint in detail"
                            className="resize-none"
                          />
                        </div>
                      </div>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Submission Status */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>Submission Status</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isSubmitting ? (
                  <div className="text-center py-8">
                    <AlertTriangle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Submitting Your Complaint...</h3>
                    <p className="text-gray-600 mb-6">
                      Please wait while we process your complaint. You'll receive updates via email shortly.
                    </p>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Ready to Submit</h3>
                    <p className="text-gray-600 mb-6">Fill out the form above to submit your complaint.</p>
                    <Button type="submit" form="complaintForm">
                      Submit Complaint
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
