import express from "express";
import { saveQuizResult, getUserQuizHistory, getUserStats } from "../controllers/quizController.js";

const router = express.Router();

// All quiz routes require authentication
//router.use(protect);

router.post("/save", saveQuizResult);
router.get("/history", getUserQuizHistory);
router.get("/stats", getUserStats);

export default router;
