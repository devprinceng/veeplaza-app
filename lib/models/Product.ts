import mongoose from "mongoose"

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      maxlength: [100, "Product name cannot exceed 100 characters"],
    },
    description: {
      type: String,
      required: [true, "Product description is required"],
      maxlength: [2000, "Description cannot exceed 2000 characters"],
    },
    shortDescription: {
      type: String,
      maxlength: [200, "Short description cannot exceed 200 characters"],
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Price cannot be negative"],
    },
    originalPrice: {
      type: Number,
      min: [0, "Original price cannot be negative"],
    },
    category: {
      type: String,
      required: [true, "Product category is required"],
      enum: [
        "electronics",
        "fashion",
        "home-garden",
        "sports",
        "arts-crafts",
        "automotive",
        "baby-kids",
        "books-media",
      ],
    },
    subcategory: {
      type: String,
      trim: true,
    },
    images: [
      {
        url: { type: String, required: true },
        alt: { type: String, default: "" },
        isPrimary: { type: Boolean, default: false },
      },
    ],
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    sku: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
    },

    // Inventory
    stock: {
      type: Number,
      required: [true, "Stock quantity is required"],
      min: [0, "Stock cannot be negative"],
      default: 0,
    },
    lowStockThreshold: {
      type: Number,
      default: 5,
      min: [0, "Low stock threshold cannot be negative"],
    },
    trackInventory: {
      type: Boolean,
      default: true,
    },

    // Vendor Information
    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
      required: true,
    },
    vendorName: {
      type: String,
      required: true,
    },
    vendorSlug: {
      type: String,
      required: true,
    },

    // Product Status
    isActive: {
      type: Boolean,
      default: true,
    },
    isNew: {
      type: Boolean,
      default: false,
    },
    isSale: {
      type: Boolean,
      default: false,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },

    // Product Details
    features: [
      {
        type: String,
      },
    ],
    specifications: {
      type: Map,
      of: String,
    },
    tags: [
      {
        type: String,
        lowercase: true,
        trim: true,
      },
    ],

    // Dimensions & Weight
    dimensions: {
      length: Number,
      width: Number,
      height: Number,
      unit: { type: String, default: "inches" },
    },
    weight: {
      value: Number,
      unit: { type: String, default: "lbs" },
    },

    // Shipping
    shippingInfo: {
      freeShipping: { type: Boolean, default: false },
      shippingCost: { type: Number, default: 0 },
      processingTime: { type: String, default: "1-2 business days" },
      shippingClass: { type: String, default: "standard" },
    },

    // SEO
    seo: {
      metaTitle: String,
      metaDescription: String,
      keywords: [String],
    },

    // Reviews & Ratings
    rating: {
      type: Number,
      default: 0,
      min: [0, "Rating cannot be less than 0"],
      max: [5, "Rating cannot be more than 5"],
    },
    reviewCount: {
      type: Number,
      default: 0,
      min: [0, "Review count cannot be negative"],
    },

    // Sales Stats
    salesCount: {
      type: Number,
      default: 0,
      min: [0, "Sales count cannot be negative"],
    },
    viewCount: {
      type: Number,
      default: 0,
      min: [0, "View count cannot be negative"],
    },

    // Variants (for products with different sizes, colors, etc.)
    variants: [
      {
        name: String, // e.g., "Size", "Color"
        value: String, // e.g., "Large", "Red"
        price: Number,
        stock: Number,
        sku: String,
        image: String,
      },
    ],

    // Dates
    publishedAt: {
      type: Date,
    },
    lastModifiedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
)

// Generate slug before saving
ProductSchema.pre("save", async function (next) {
  if (!this.slug && this.name) {
    let baseSlug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
    
    let slug = baseSlug
    let counter = 1
    
    while (await mongoose.models.Product?.findOne({ slug })) {
      slug = `${baseSlug}-${counter}`
      counter++
    }
    
    this.slug = slug
  }

  if (!this.sku) {
    const count = await mongoose.models.Product?.countDocuments() || 0
    this.sku = `PRD-${Date.now()}-${(count + 1).toString().padStart(4, "0")}`
  }

  this.lastModifiedAt = new Date()
  next()
})

// Create indexes
ProductSchema.index({ name: "text", description: "text", tags: "text" })
ProductSchema.index({ vendor: 1 })
ProductSchema.index({ category: 1 })
ProductSchema.index({ price: 1 })
ProductSchema.index({ rating: -1 })
ProductSchema.index({ salesCount: -1 })
ProductSchema.index({ createdAt: -1 })
ProductSchema.index({ isActive: 1 })
ProductSchema.index({ isFeatured: 1 })
ProductSchema.index({ slug: 1 }, { unique: true })
ProductSchema.index({ sku: 1 }, { unique: true })

export default mongoose.models.Product || mongoose.model("Product", ProductSchema)
