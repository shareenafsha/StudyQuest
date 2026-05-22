import dotenv from "dotenv";
dotenv.config();
import Quiz from "../models/Quiz.js";
import Leaderboard from "../models/Leaderboard.js";
import User from "../models/User.js";

/**
 * Save quiz result and update user stats
 */
export const saveQuizResult = async (req, res) => {
  try {
    const { title, topic, totalQuestions, correctAnswers, answers, timeSpent, source } = req.body;
    const userId = req.user._id;

    // Calculate score and percentage
    const score = (correctAnswers / totalQuestions) * 100;
    const percentage = score;

    // Create quiz record
    const quiz = await Quiz.create({
      userId,
      title,
      topic,
      totalQuestions,
      correctAnswers,
      score: correctAnswers, // Store as raw score
      percentage,
      timeSpent,
      answers,
      source,
    });

    // Update user stats
    const user = await User.findById(userId);
    user.totalQuizzes += 1;
    user.totalScore += correctAnswers;

    // Add XP based on performance
    const xpGained = Math.floor(percentage / 10) + 10;
    user.xp += xpGained;

    // Level up logic (every 100 XP = 1 level)
    const newLevel = Math.floor(user.xp / 100) + 1;
    user.level = newLevel;

    // Update streak
    const today = new Date().setHours(0, 0, 0, 0);
    const lastQuiz = user.lastQuizDate ? new Date(user.lastQuizDate).setHours(0, 0, 0, 0) : null;

    if (lastQuiz === today) {
      // Already quizzed today, keep streak
    } else if (lastQuiz === today - 86400000) {
      // Quizzed yesterday, increment streak
      user.streak += 1;
    } else {
      // Streak broken
      user.streak = 1;
    }

    user.lastQuizDate = new Date();
    await user.save();

    // Update leaderboard
    const leaderboardEntry = await Leaderboard.findOne({ userId });
    if (leaderboardEntry) {
      leaderboardEntry.totalScore = user.totalScore;
      leaderboardEntry.totalQuizzes = user.totalQuizzes;
      leaderboardEntry.averageScore = user.totalScore / user.totalQuizzes;
      leaderboardEntry.level = user.level;
      leaderboardEntry.xp = user.xp;
      leaderboardEntry.streak = user.streak;
      await leaderboardEntry.save();
    } else {
      await Leaderboard.create({
        userId,
        username: user.username,
        totalScore: user.totalScore,
        totalQuizzes: user.totalQuizzes,
        averageScore: user.totalScore / user.totalQuizzes,
        level: user.level,
        xp: user.xp,
        streak: user.streak,
      });
    }

    res.status(201).json({
      success: true,
      message: "Quiz result saved",
      xpGained,
      newLevel: user.level,
      quiz,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * Get user's quiz history
 */
export const getUserQuizHistory = async (req, res) => {
  try {
    const userId = req.user._id;
    const quizzes = await Quiz.find({ userId }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      quizzes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * Get user stats
 */
export const getUserStats = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId);

    const quizzes = await Quiz.find({ userId });
    const avgScore = quizzes.length > 0
      ? (quizzes.reduce((acc, q) => acc + q.percentage, 0) / quizzes.length).toFixed(2)
      : 0;

    res.status(200).json({
      success: true,
      stats: {
        totalQuizzes: user.totalQuizzes,
        totalScore: user.totalScore,
        averageScore: parseFloat(avgScore),
        level: user.level,
        xp: user.xp,
        streak: user.streak,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
