import express from "express";
import {
  getAllUsers,
  deleteUser,
  getDashboardStats,
  getLeaderboard,
  updateUserRole,
} from "../controllers/adminController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// All admin routes require authentication and admin role
router.use(protect);
router.use(adminOnly);

router.get("/users", getAllUsers);
router.delete("/users/:userId", deleteUser);
router.put("/users/:userId/role", updateUserRole);
router.get("/stats", getDashboardStats);
router.get("/leaderboard", getLeaderboard);

export default router;
