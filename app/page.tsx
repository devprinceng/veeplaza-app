import { HeroSection } from "@/components/home/hero-section"
import { TrustIndicators } from "@/components/home/trust-indicators"
import { FeaturedProducts } from "@/components/home/featured-products"
import { CategorySection } from "@/components/home/category-section"
import { FeaturedVendors } from "@/components/home/featured-vendors"
import { VendorCTA } from "@/components/home/vendor-cta"
import { NewsletterSection } from "@/components/home/newsletter-section"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <TrustIndicators />
      <FeaturedProducts />
      <CategorySection />
      <FeaturedVendors />
      <VendorCTA />
      <NewsletterSection />
    </div>
  )
}
