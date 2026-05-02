import mongoose from "mongoose";

// Tournament schema placeholder.
const tournamentSchema = new mongoose.Schema(
  {
    name: String,
    status: String,
    format: String
  },
  { timestamps: true }
);

export const Tournament = mongoose.model("Tournament", tournamentSchema);
