import mongoose from "mongoose";

// User schema placeholder.
const userSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    role: String
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
