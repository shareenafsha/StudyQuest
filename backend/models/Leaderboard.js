import mongoose from "mongoose";

const leaderboardSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
    totalScore: {
      type: Number,
      required: true,
    },
    totalQuizzes: {
      type: Number,
      required: true,
    },
    averageScore: {
      type: Number,
      required: true,
    },
    level: {
      type: Number,
      required: true,
    },
    xp: {
      type: Number,
      required: true,
    },
    streak: {
      type: Number,
      required: true,
    },
    rank: {
      type: Number,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const Leaderboard = mongoose.model("Leaderboard", leaderboardSchema);
export default Leaderboard;
