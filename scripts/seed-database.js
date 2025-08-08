const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// Connection string
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/vee-ecommerce-app";

// Connect to MongoDB
async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
}

// User Schema
const UserSchema = new mongoose.Schema(
  {
    firstName: String,
    lastName: String,
    email: String,
    password: String,
    role: String,
    isActive: { type: Boolean, default: true },
    emailVerified: { type: Boolean, default: true },
  },
  { timestamps: true }
);

UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Vendor Schema
const VendorSchema = new mongoose.Schema(
  {
    firstName: String,
    lastName: String,
    email: String,
    password: String,
    phone: String,
    businessName: String,
    businessType: String,
    businessDescription: String,
    businessCategory: String,
    taxId: String,
    storeName: String,
    storeSlug: String,
    storeDescription: String,
    storeLogo: String,
    storeBanner: String,
    address: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      country: String,
    },
    bankInfo: {
      bankName: String,
      accountNumber: String,
      routingNumber: String,
      accountHolderName: String,
    },
    isVerified: { type: Boolean, default: true },
    verificationStatus: { type: String, default: "approved" },
    stats: {
      totalProducts: { type: Number, default: 0 },
      totalSales: { type: Number, default: 0 },
      totalRevenue: { type: Number, default: 0 },
      totalViews: { type: Number, default: 0 },
      rating: { type: Number, default: 4.5 },
      reviewCount: { type: Number, default: 0 },
    },
    isActive: { type: Boolean, default: true },
    emailVerified: { type: Boolean, default: true },
  },
  { timestamps: true }
);

VendorSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Product Schema
const ProductSchema = new mongoose.Schema(
  {
    name: String,
    description: String,
    shortDescription: String,
    price: Number,
    originalPrice: Number,
    category: String,
    images: [
      {
        url: String,
        alt: String,
        isPrimary: Boolean,
      },
    ],
    slug: String,
    sku: String,
    stock: Number,
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor" },
    vendorName: String,
    vendorSlug: String,
    isActive: { type: Boolean, default: true },
    isNew: Boolean,
    isSale: Boolean,
    isFeatured: Boolean,
    features: [String],
    specifications: { type: Map, of: String },
    tags: [String],
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    salesCount: { type: Number, default: 0 },
    viewCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Models
const User = mongoose.model("User", UserSchema);
const Vendor = mongoose.model("Vendor", VendorSchema);
const Product = mongoose.model("Product", ProductSchema);

// Seed data
async function seedUsers() {
  console.log("🌱 Seeding users...");

  const users = [
    {
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      password: "password123",
      role: "user",
    },
    {
      firstName: "Jane",
      lastName: "Smith",
      email: "jane@example.com",
      password: "password123",
      role: "user",
    },
    {
      firstName: "Admin",
      lastName: "User",
      email: "admin@mycommerce.com",
      password: "admin123",
      role: "admin",
    },
  ];

  for (const userData of users) {
    const existingUser = await User.findOne({ email: userData.email });
    if (!existingUser) {
      await User.create(userData);
      console.log(`✅ Created user: ${userData.email}`);
    } else {
      console.log(`⚠️  User already exists: ${userData.email}`);
    }
  }
}

async function seedVendors() {
  console.log("🌱 Seeding vendors...");

  const vendors = [
    {
      firstName: "Tech",
      lastName: "Store",
      email: "vendor1@mycommerce.com",
      password: "vendor123",
      phone: "+2349067897770",
      businessName: "TechHub Electronics",
      businessType: "corporation",
      businessDescription:
        "Leading electronics retailer specializing in cutting-edge technology products.",
      businessCategory: "electronics",
      taxId: "EIN123456789",
      storeName: "TechHub",
      storeSlug: "techhub",
      storeDescription:
        "Your one-stop shop for the latest electronics and gadgets.",
      storeLogo: "/placeholder.svg?height=100&width=100&text=TechHub",
      storeBanner: "/placeholder.svg?height=300&width=800&text=TechHub+Banner",
      address: {
        street: "No. 12 Watt Market",
        city: "Calabar",
        state: "Cross River",
        zipCode: "540001",
        country: "NG",
      },
      bankInfo: {
        bankName: "Tech Bank",
        accountNumber: "1234567890",
        routingNumber: "987654321",
        accountHolderName: "TechHub Electronics",
      },
      stats: {
        totalProducts: 15,
        totalSales: 250,
        totalRevenue: 45000,
        totalViews: 12500,
        rating: 4.8,
        reviewCount: 124,
      },
    },
    {
      firstName: "Fashion",
      lastName: "Boutique",
      email: "vendor2@mycommerce.com",
      password: "vendor123",
      phone: "+1987654321",
      businessName: "Elegant Fashion Co.",
      businessType: "llc",
      businessDescription:
        "Premium fashion retailer offering trendy and elegant clothing for all occasions.",
      businessCategory: "fashion",
      taxId: "EIN987654321",
      storeName: "Elegant Fashion",
      storeSlug: "elegant-fashion",
      storeDescription:
        "Discover the latest fashion trends and timeless classics.",
      storeLogo: "/placeholder.svg?height=100&width=100&text=Elegant",
      storeBanner: "/placeholder.svg?height=300&width=800&text=Fashion+Banner",
      address: {
        street: "456 Fashion Avenue",
        city: "Calabar",
        state: "Cross River",
        zipCode: "540002",
        country: "NG",
      },
      bankInfo: {
        bankName: "Fashion Bank",
        accountNumber: "0987654321",
        routingNumber: "123456789",
        accountHolderName: "Elegant Fashion Co.",
      },
      stats: {
        totalProducts: 25,
        totalSales: 180,
        totalRevenue: 32000,
        totalViews: 8900,
        rating: 4.6,
        reviewCount: 89,
      },
    },
    {
      firstName: "Home",
      lastName: "Garden",
      email: "vendor3@mycommerce.com",
      password: "vendor123",
      phone: "+1555666777",
      businessName: "Green Thumb Gardens",
      businessType: "individual",
      businessDescription:
        "Specializing in home and garden products to beautify your living spaces.",
      businessCategory: "home-garden",
      taxId: "SSN555666777",
      storeName: "Green Thumb",
      storeSlug: "green-thumb",
      storeDescription:
        "Transform your home and garden with our premium products.",
      storeLogo: "/placeholder.svg?height=100&width=100&text=Green",
      storeBanner: "/placeholder.svg?height=300&width=800&text=Garden+Banner",
      address: {
        street: "789 Garden Lane",
        city: "Uyo",
        state: "Akwa Ibom",
        zipCode: "520001",
        country: "NG",
      },
      bankInfo: {
        bankName: "Garden Bank",
        accountNumber: "5556667777",
        routingNumber: "111222333",
        accountHolderName: "Green Thumb Gardens",
      },
      stats: {
        totalProducts: 18,
        totalSales: 120,
        totalRevenue: 18500,
        totalViews: 5600,
        rating: 4.4,
        reviewCount: 67,
      },
    },
  ];

  for (const vendorData of vendors) {
    const existingVendor = await Vendor.findOne({ email: vendorData.email });
    if (!existingVendor) {
      await Vendor.create(vendorData);
      console.log(`✅ Created vendor: ${vendorData.storeName}`);
    } else {
      console.log(`⚠️  Vendor already exists: ${vendorData.storeName}`);
    }
  }
}

async function seedProducts() {
  console.log("🌱 Seeding products...");

  const vendors = await Vendor.find();
  if (vendors.length === 0) {
    console.log("❌ No vendors found. Please seed vendors first.");
    return;
  }

  const techVendor = vendors.find((v) => v.storeSlug === "techhub");
  const fashionVendor = vendors.find((v) => v.storeSlug === "elegant-fashion");
  const gardenVendor = vendors.find((v) => v.storeSlug === "green-thumb");

  const products = [
    // TechHub Products
    {
      name: "Premium Wireless Headphones",
      description:
        "Experience superior sound quality with our premium wireless headphones. Featuring advanced noise cancellation technology, these headphones deliver crystal-clear audio for music, calls, and entertainment. With up to 30 hours of battery life and quick charge capability, they're perfect for long listening sessions.",
      shortDescription:
        "Premium wireless headphones with noise cancellation and 30-hour battery life.",
      price: 199.99,
      originalPrice: 299.99,
      category: "electronics",
      images: [
        {
          url: "/placeholder.svg?height=600&width=600&text=Headphones",
          alt: "Premium Wireless Headphones",
          isPrimary: true,
        },
        {
          url: "/placeholder.svg?height=600&width=600&text=Headphones+Side",
          alt: "Side view",
          isPrimary: false,
        },
      ],
      slug: "premium-wireless-headphones",
      sku: "PRD-HEADPHONES-001",
      stock: 15,
      vendor: techVendor._id,
      vendorName: techVendor.storeName,
      vendorSlug: techVendor.storeSlug,
      isNew: false,
      isSale: true,
      isFeatured: true,
      features: [
        "Active Noise Cancellation",
        "30-hour battery life",
        "Quick charge",
        "Premium leather cushions",
      ],
      specifications: new Map([
        ["Driver Size", "40mm"],
        ["Frequency Response", "20Hz - 20kHz"],
        ["Battery Life", "30 hours"],
        ["Weight", "250g"],
      ]),
      tags: ["headphones", "wireless", "noise-cancelling", "premium"],
      rating: 4.8,
      reviewCount: 124,
      salesCount: 45,
      viewCount: 1250,
    },
    {
      name: "Smart Fitness Tracker",
      description:
        "Advanced fitness tracker with heart rate monitoring, sleep tracking, and waterproof design. Perfect for fitness enthusiasts.",
      shortDescription:
        "Advanced fitness tracker with heart rate and sleep monitoring.",
      price: 89.99,
      category: "electronics",
      images: [
        {
          url: "/placeholder.svg?height=600&width=600&text=Fitness+Tracker",
          alt: "Smart Fitness Tracker",
          isPrimary: true,
        },
      ],
      slug: "smart-fitness-tracker",
      sku: "PRD-FITNESS-002",
      stock: 23,
      vendor: techVendor._id,
      vendorName: techVendor.storeName,
      vendorSlug: techVendor.storeSlug,
      isNew: true,
      isSale: false,
      isFeatured: true,
      features: [
        "Heart Rate Monitor",
        "Sleep Tracking",
        "Waterproof",
        "7-day battery",
      ],
      rating: 4.6,
      reviewCount: 156,
      salesCount: 32,
      viewCount: 890,
    },
    {
      name: "Wireless Charging Pad",
      description:
        "Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED indicator.",
      shortDescription: "Fast wireless charging pad with LED indicator.",
      price: 39.99,
      category: "electronics",
      images: [
        {
          url: "/placeholder.svg?height=600&width=600&text=Charging+Pad",
          alt: "Wireless Charging Pad",
          isPrimary: true,
        },
      ],
      slug: "wireless-charging-pad",
      sku: "PRD-CHARGER-003",
      stock: 0,
      vendor: techVendor._id,
      vendorName: techVendor.storeName,
      vendorSlug: techVendor.storeSlug,
      isNew: false,
      isSale: false,
      isFeatured: false,
      features: [
        "Fast Charging",
        "LED Indicator",
        "Anti-slip Surface",
        "Universal Compatibility",
      ],
      rating: 4.5,
      reviewCount: 78,
      salesCount: 19,
      viewCount: 450,
    },

    // Fashion Products
    {
      name: "Organic Cotton T-Shirt",
      description:
        "Comfortable organic cotton t-shirt in various colors. Made from 100% organic cotton for ultimate comfort and sustainability.",
      shortDescription: "Comfortable organic cotton t-shirt in various colors.",
      price: 29.99,
      originalPrice: 39.99,
      category: "fashion",
      images: [
        {
          url: "/placeholder.svg?height=600&width=600&text=T-Shirt",
          alt: "Organic Cotton T-Shirt",
          isPrimary: true,
        },
        {
          url: "/placeholder.svg?height=600&width=600&text=T-Shirt+Back",
          alt: "Back view",
          isPrimary: false,
        },
      ],
      slug: "organic-cotton-t-shirt",
      sku: "PRD-TSHIRT-004",
      stock: 50,
      vendor: fashionVendor._id,
      vendorName: fashionVendor.storeName,
      vendorSlug: fashionVendor.storeSlug,
      isNew: false,
      isSale: true,
      isFeatured: true,
      features: [
        "100% Organic Cotton",
        "Pre-shrunk",
        "Machine Washable",
        "Available in 8 colors",
      ],
      specifications: new Map([
        ["Material", "100% Organic Cotton"],
        ["Fit", "Regular"],
        ["Care", "Machine Wash Cold"],
        ["Origin", "Made in USA"],
      ]),
      tags: ["t-shirt", "organic", "cotton", "sustainable"],
      rating: 4.7,
      reviewCount: 203,
      salesCount: 128,
      viewCount: 2100,
    },
    {
      name: "Minimalist Watch Collection",
      description:
        "Elegant minimalist design meets precision timekeeping. This watch features a clean, sophisticated aesthetic that complements any outfit.",
      shortDescription: "Elegant minimalist watch with Swiss movement.",
      price: 149.99,
      category: "fashion",
      images: [
        {
          url: "/placeholder.svg?height=600&width=600&text=Watch",
          alt: "Minimalist Watch",
          isPrimary: true,
        },
      ],
      slug: "minimalist-watch-collection",
      sku: "PRD-WATCH-005",
      stock: 8,
      vendor: fashionVendor._id,
      vendorName: fashionVendor.storeName,
      vendorSlug: fashionVendor.storeSlug,
      isNew: true,
      isSale: false,
      isFeatured: true,
      features: [
        "Swiss Quartz Movement",
        "Sapphire Crystal",
        "Water Resistant",
        "Genuine Leather Strap",
      ],
      rating: 4.9,
      reviewCount: 89,
      salesCount: 67,
      viewCount: 1450,
    },
    {
      name: "Designer Sunglasses",
      description:
        "Stylish designer sunglasses with UV protection. Perfect for any outdoor activity or fashion statement.",
      shortDescription: "Stylish designer sunglasses with UV protection.",
      price: 129.99,
      originalPrice: 179.99,
      category: "fashion",
      images: [
        {
          url: "/placeholder.svg?height=600&width=600&text=Sunglasses",
          alt: "Designer Sunglasses",
          isPrimary: true,
        },
      ],
      slug: "designer-sunglasses",
      sku: "PRD-SUNGLASSES-006",
      stock: 25,
      vendor: fashionVendor._id,
      vendorName: fashionVendor.storeName,
      vendorSlug: fashionVendor.storeSlug,
      isNew: false,
      isSale: true,
      isFeatured: false,
      features: [
        "UV Protection",
        "Polarized Lenses",
        "Lightweight Frame",
        "Scratch Resistant",
      ],
      rating: 4.7,
      reviewCount: 145,
      salesCount: 89,
      viewCount: 980,
    },

    // Home & Garden Products
    {
      name: "Indoor Plant Collection",
      description:
        "Beautiful collection of low-maintenance indoor plants perfect for beginners. Includes care instructions and decorative pots.",
      shortDescription: "Low-maintenance indoor plants with decorative pots.",
      price: 59.99,
      category: "home-garden",
      images: [
        {
          url: "/placeholder.svg?height=600&width=600&text=Plants",
          alt: "Indoor Plant Collection",
          isPrimary: true,
        },
      ],
      slug: "indoor-plant-collection",
      sku: "PRD-PLANTS-007",
      stock: 30,
      vendor: gardenVendor._id,
      vendorName: gardenVendor.storeName,
      vendorSlug: gardenVendor.storeSlug,
      isNew: true,
      isSale: false,
      isFeatured: true,
      features: [
        "Low Maintenance",
        "Air Purifying",
        "Decorative Pots Included",
        "Care Guide Included",
      ],
      rating: 4.4,
      reviewCount: 67,
      salesCount: 45,
      viewCount: 750,
    },
    {
      name: "Garden Tool Set",
      description:
        "Complete garden tool set with everything you need for gardening. Includes spade, rake, pruning shears, and more.",
      shortDescription: "Complete garden tool set with essential tools.",
      price: 79.99,
      originalPrice: 99.99,
      category: "home-garden",
      images: [
        {
          url: "/placeholder.svg?height=600&width=600&text=Garden+Tools",
          alt: "Garden Tool Set",
          isPrimary: true,
        },
      ],
      slug: "garden-tool-set",
      sku: "PRD-TOOLS-008",
      stock: 15,
      vendor: gardenVendor._id,
      vendorName: gardenVendor.storeName,
      vendorSlug: gardenVendor.storeSlug,
      isNew: false,
      isSale: true,
      isFeatured: false,
      features: [
        "Ergonomic Handles",
        "Rust Resistant",
        "Storage Bag Included",
        "10-piece Set",
      ],
      rating: 4.6,
      reviewCount: 92,
      salesCount: 34,
      viewCount: 680,
    },
  ];

  for (const productData of products) {
    const existingProduct = await Product.findOne({ sku: productData.sku });
    if (!existingProduct) {
      await Product.create(productData);
      console.log(`✅ Created product: ${productData.name}`);
    } else {
      console.log(`⚠️  Product already exists: ${productData.name}`);
    }
  }

  // Update vendor stats
  for (const vendor of vendors) {
    const productCount = await Product.countDocuments({ vendor: vendor._id });
    const products = await Product.find({ vendor: vendor._id });
    const totalSales = products.reduce((sum, p) => sum + p.salesCount, 0);
    const totalViews = products.reduce((sum, p) => sum + p.viewCount, 0);

    await Vendor.findByIdAndUpdate(vendor._id, {
      "stats.totalProducts": productCount,
      "stats.totalSales": totalSales,
      "stats.totalViews": totalViews,
    });
  }
}

async function clearDatabase() {
  console.log("🗑️  Clearing existing data...");

  try {
    await User.deleteMany({});
    await Vendor.deleteMany({});
    await Product.deleteMany({});
    console.log("✅ Database cleared");
  } catch (error) {
    console.error("❌ Error clearing database:", error);
  }
}

async function seedDatabase() {
  try {
    await connectDB();

    // Check if we should clear existing data
    const shouldClear = process.argv.includes("--clear");
    if (shouldClear) {
      await clearDatabase();
    }

    await seedUsers();
    await seedVendors();
    await seedProducts();

    console.log("🎉 Database seeded successfully!");
    console.log("\n📋 Default Login Credentials:");
    console.log("👤 Admin: admin@mycommerce.com / admin123");
    console.log("🏪 Vendor 1: vendor1@mycommerce.com / vendor123 (TechHub)");
    console.log(
      "🏪 Vendor 2: vendor2@mycommerce.com / vendor123 (Elegant Fashion)"
    );
    console.log(
      "🏪 Vendor 3: vendor3@mycommerce.com / vendor123 (Green Thumb)"
    );
    console.log("👨‍💻 User: john@example.com / password123");
    console.log("👩‍💻 User: jane@example.com / password123");
    console.log("\n🚀 You can now start the application!");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

// Run the seeder
seedDatabase();
