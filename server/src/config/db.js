import mongoose from "mongoose";
import { env } from "./env.js";

// MongoDB connection helper.
export async function connectDb() {
  if (!env.mongodbUri) {
    throw new Error("MONGODB_URI is missing");
  }

  mongoose.set("strictQuery", true);
  await mongoose.connect(env.mongodbUri);
}
