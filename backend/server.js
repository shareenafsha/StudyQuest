import express from "express";
import cors from "cors";
import dotenv from "dotenv";
//import mongoose from "mongoose";

import quizRoutes from "./routes/quiz.js";
import aiRoutes from "./routes/ai.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ limit: "10mb", extended: true }));

// Database connection
/*mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/studyquest")
  .then(() => {
    console.log("✓ MongoDB connected");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });
*/
// API Routes
//app.use("/api/auth", authRoutes);
app.use("/api/quiz", quizRoutes);
//app.use("/api/admin", adminRoutes);
app.use("/api/ai", aiRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ success: true, message: "Server is running" });
});

// Error handling middleware
app.use((err, req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✓ Server running on http://localhost:${PORT}`);
});
