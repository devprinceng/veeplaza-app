import mongoose from "mongoose"
import bcrypt from "bcryptjs"

const VendorSchema = new mongoose.Schema(
  {
    // Personal Information
    firstName: {
      type: String,
      required: [true, "First name is required"],
      trim: true,
      maxlength: [50, "First name cannot exceed 50 characters"],
    },
    lastName: {
      type: String,
      required: [true, "Last name is required"],
      trim: true,
      maxlength: [50, "Last name cannot exceed 50 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, "Please enter a valid email"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      select: false,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },

    // Business Information
    businessName: {
      type: String,
      required: [true, "Business name is required"],
      trim: true,
      maxlength: [100, "Business name cannot exceed 100 characters"],
    },
    businessType: {
      type: String,
      required: [true, "Business type is required"],
      enum: ["individual", "llc", "corporation", "partnership"],
    },
    businessDescription: {
      type: String,
      required: [true, "Business description is required"],
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },
    businessCategory: {
      type: String,
      required: [true, "Business category is required"],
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
    businessWebsite: {
      type: String,
      trim: true,
    },
    taxId: {
      type: String,
      required: [true, "Tax ID is required"],
      trim: true,
    },

    // Store Information
    storeName: {
      type: String,
      required: [true, "Store name is required"],
      trim: true,
      maxlength: [100, "Store name cannot exceed 100 characters"],
    },
    storeSlug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    storeDescription: {
      type: String,
      maxlength: [500, "Store description cannot exceed 500 characters"],
    },
    storeLogo: {
      type: String,
      default: "",
    },
    storeBanner: {
      type: String,
      default: "",
    },

    // Address Information
    address: {
      street: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      zipCode: { type: String, required: true },
      country: { type: String, required: true, default: "US" },
    },

    // Banking Information
    bankInfo: {
      bankName: { type: String, required: true },
      accountNumber: { type: String, required: true },
      routingNumber: { type: String, required: true },
      accountHolderName: { type: String, required: true },
    },

    // Verification & Status
    isVerified: {
      type: Boolean,
      default: false,
    },
    verificationStatus: {
      type: String,
      enum: ["pending", "approved", "rejected", "suspended"],
      default: "pending",
    },
    verificationDate: {
      type: Date,
    },
    rejectionReason: {
      type: String,
    },

    // Store Stats
    stats: {
      totalProducts: { type: Number, default: 0 },
      totalSales: { type: Number, default: 0 },
      totalRevenue: { type: Number, default: 0 },
      totalViews: { type: Number, default: 0 },
      rating: { type: Number, default: 0, min: 0, max: 5 },
      reviewCount: { type: Number, default: 0 },
    },

    // Settings
    settings: {
      notifications: {
        email: { type: Boolean, default: true },
        sms: { type: Boolean, default: false },
        orderUpdates: { type: Boolean, default: true },
        marketingEmails: { type: Boolean, default: false },
      },
      shipping: {
        freeShippingThreshold: { type: Number, default: 50 },
        processingTime: { type: String, default: "1-2 business days" },
        returnPolicy: { type: String, default: "30 days" },
      },
    },

    // Commission & Fees
    commissionRate: {
      type: Number,
      default: 0.05, // 5% default commission
      min: 0,
      max: 1,
    },

    // Social Links
    socialLinks: {
      website: String,
      facebook: String,
      twitter: String,
      instagram: String,
      linkedin: String,
    },

    // Account Status
    isActive: {
      type: Boolean,
      default: true,
    },
    emailVerified: {
      type: Boolean,
      default: false,
    },
    lastLoginAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
)

// Hash password before saving
VendorSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next()

  try {
    const salt = await bcrypt.genSalt(12)
    this.password = await bcrypt.hash(this.password, salt)
  } catch (error: any) {
    return next(error)
  }
  next()
})

// Generate store slug before saving
VendorSchema.pre("save", async function (next) {
  if (!this.storeSlug && this.storeName) {
    let baseSlug = this.storeName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")

    let slug = baseSlug
    let counter = 1

    while (await mongoose.models.Vendor?.findOne({ storeSlug: slug })) {
      slug = `${baseSlug}-${counter}`
      counter++
    }

    this.storeSlug = slug
  }
  next()
})

// Compare password method
VendorSchema.methods.comparePassword = async function (candidatePassword: string) {
  return await bcrypt.compare(candidatePassword, this.password)
}

// Create indexes
// VendorSchema.index({ email: 1 }, { unique: true })
// VendorSchema.index({ storeSlug: 1 }, { unique: true })
VendorSchema.index({ businessCategory: 1 })
VendorSchema.index({ verificationStatus: 1 })
VendorSchema.index({ isActive: 1 })
VendorSchema.index({ "stats.rating": -1 })
VendorSchema.index({ createdAt: -1 })

export default mongoose.models.Vendor || mongoose.model("Vendor", VendorSchema)
