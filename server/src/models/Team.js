import mongoose from "mongoose";

// Team schema placeholder.
const teamSchema = new mongoose.Schema(
  {
    name: String,
    managerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
);

export const Team = mongoose.model("Team", teamSchema);
