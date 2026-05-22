import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Middleware to protect routes - verify JWT token
export const protect = async (req, res, next) => {
  try {
    let token;

    // Check if token is in headers
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    // Make sure token exists
    if (!token) {
      return res.status(401).json({ success: false, message: "Not authorized to access this route" });
    }

    try {
      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id);
      
      if (!req.user) {
        return res.status(404).json({ success: false, message: "User not found" });
      }
      
      next();
    } catch {
      return res.status(401).json({ success: false, message: "Not authorized to access this route" });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Middleware to check if user is admin
export const adminOnly = async (req, res, next) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Only admins can access this route" });
    }
    next();
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Generate JWT Token
export const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};
