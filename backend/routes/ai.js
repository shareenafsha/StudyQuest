import express from "express";
import multer from "multer";
import { generateQuestionsFromTopic, generateQuestionsFromPDF } from "../controllers/aiController.js";

const router = express.Router();

// Configure multer for PDF upload
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed"));
    }
  },
});

// Public route for topic-based questions
router.post("/generate-from-topic", generateQuestionsFromTopic);

// Protected route for PDF upload
router.post("/generate-from-pdf", upload.single("pdf"), generateQuestionsFromPDF);

export default router;
