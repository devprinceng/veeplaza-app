import mongoose from "mongoose"

let MONGODB_URI: string
// change dbcon based on your environment
if (process.env.NODE_ENV !== "production") {
  mongoose.set("debug", true) // Enable debug mode in development
  MONGODB_URI = process.env.MONGODB_URI_DEV || ""
} else {
  mongoose.set("debug", false) // Disable debug mode in production
  MONGODB_URI = process.env.MONGODB_URI || ""
}


if (!MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable inside .env.local")
}

interface GlobalMongoose {
  conn: typeof mongoose | null
  promise: Promise<typeof mongoose> | null
}

declare global {
  var mongoose: GlobalMongoose | undefined
}

let cached = global.mongoose

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null }
}

async function dbConnect() {
  if (cached!.conn) {
    return cached!.conn
  }

  if (!cached!.promise) {
    const opts = {
      bufferCommands: false,
    }

    cached!.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      console.log("Connected to MongoDB")
      return mongoose
    })
  }

  try {
    cached!.conn = await cached!.promise
  } catch (e) {
    cached!.promise = null
    throw e
  }

  return cached!.conn
}

export default dbConnect
