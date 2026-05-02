import mongoose from "mongoose";

// Match schema placeholder.
const matchSchema = new mongoose.Schema(
  {
    tournamentId: { type: mongoose.Schema.Types.ObjectId, ref: "Tournament" },
    homeTeamId: { type: mongoose.Schema.Types.ObjectId, ref: "Team" },
    awayTeamId: { type: mongoose.Schema.Types.ObjectId, ref: "Team" },
    status: String
  },
  { timestamps: true }
);

export const Match = mongoose.model("Match", matchSchema);
