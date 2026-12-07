import { Router } from "express";
import {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
} from "../controllers/authController";
import { authorizeRoles } from "../middleware/roleMiddleware";
import { authenticateToken } from "../middleware/authMiddleware";

const router = Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected routes
router.get("/me", authenticateToken, getUserProfile);
router.put("/me", authenticateToken, updateUserProfile);
router.get(
  "/admin-test",
  authenticateToken,
  authorizeRoles("admin"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Welcome Admin! Access granted.",
    });
  }
);
export default router;