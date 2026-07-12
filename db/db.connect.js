import mongoose from "mongoose"

import dotenv from "dotenv"
dotenv.config()

const mongodb_uri = process.env.MONGO_URI

async function connectDB() {
  try {
    await mongoose.connect(mongodb_uri)
    console.log("db connected successfully")
  } catch (error) {
    throw error
  }
}

export default connectDB
