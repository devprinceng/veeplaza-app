import { v2 as cloudinary } from "cloudinary"

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

export const uploadToCloudinary = async (file: File, folder: string): Promise<string> => {
  try {
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    return new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: `mycommerce/${folder}`,
            resource_type: "auto",
            transformation: [
              { quality: "auto", fetch_format: "auto" },
              { width: 800, height: 800, crop: "limit" },
            ],
          },
          (error, result) => {
            if (error) {
              reject(error)
            } else {
              resolve(result!.secure_url)
            }
          },
        )
        .end(buffer)
    })
  } catch (error) {
    throw new Error("Failed to upload image")
  }
}

export const deleteFromCloudinary = async (publicId: string): Promise<void> => {
  try {
    await cloudinary.uploader.destroy(publicId)
  } catch (error) {
    throw new Error("Failed to delete image")
  }
}

export default cloudinary
