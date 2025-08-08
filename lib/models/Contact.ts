import mongoose from "mongoose"

const ContactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, "Please enter a valid email"],
    },
    phone: {
      type: String,
      trim: true,
    },
    subject: {
      type: String,
      required: [true, "Subject is required"],
      trim: true,
      maxlength: [200, "Subject cannot exceed 200 characters"],
    },
    message: {
      type: String,
      required: [true, "Message is required"],
      maxlength: [2000, "Message cannot exceed 2000 characters"],
    },
    type: {
      type: String,
      enum: ["contact", "complaint"],
      default: "contact",
    },
    category: {
      type: String,
      enum: [
        "general",
        "technical",
        "billing",
        "shipping",
        "returns",
        "product",
        "vendor",
        "other",
      ],
      default: "general",
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high", "urgent"],
      default: "medium",
    },
    status: {
      type: String,
      enum: ["new", "in_progress", "resolved", "closed"],
      default: "new",
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    response: {
      type: String,
    },
    respondedAt: {
      type: Date,
    },
    respondedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    attachments: [
      {
        filename: String,
        url: String,
        size: Number,
      },
    ],
    tags: [
      {
        type: String,
        lowercase: true,
        trim: true,
      },
    ],
    ticketNumber: {
      type: String,
      unique: true,
    },
  },
  {
    timestamps: true,
  },
)

// Generate ticket number before saving
ContactSchema.pre("save", async function (next) {
  if (!this.ticketNumber) {
    const count = (await mongoose.models.Contact?.countDocuments()) || 0
    const date = new Date()
    const year = date.getFullYear()
    const month = (date.getMonth() + 1).toString().padStart(2, "0")
    this.ticketNumber = `TKT-${year}${month}-${(count + 1).toString().padStart(5, "0")}`
  }
  next()
})

// Create indexes
ContactSchema.index({ email: 1 })
ContactSchema.index({ status: 1 })
ContactSchema.index({ type: 1 })
ContactSchema.index({ category: 1 })
ContactSchema.index({ priority: 1 })
ContactSchema.index({ createdAt: -1 })
ContactSchema.index({ ticketNumber: 1 }, { unique: true })

export default mongoose.models.Contact || mongoose.model("Contact", ContactSchema)
