import { Router } from "express";
import { generateClaimForm } from "../controllers/claimController";
import { authenticateToken } from "../../middleware/authMiddleware";

const router = Router();

router.post("/generate", authenticateToken, generateClaimForm);

export default router;