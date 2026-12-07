import { Router } from "express";
import {
  registerUser,
  loginUser,
} from "../controllers/authController";
import { authenticateToken } from "../middleware/authMiddleware";

const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/me", authenticateToken, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Authenticated successfully",
    userId: req.user?.userId,
  });
});

export default router;