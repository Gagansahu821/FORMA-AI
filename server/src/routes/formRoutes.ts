import { Router } from "express";
import {
  createForm,
  getForms,
  getFormById,
  updateForm,
  deleteForm,
} from "../controllers/formController";

import { authenticateToken } from "../middleware/authMiddleware";

const router = Router();

router.post("/", authenticateToken, createForm);
router.get("/", authenticateToken, getForms);
router.get("/:id", authenticateToken, getFormById);
router.put("/:id", authenticateToken, updateForm);
router.delete("/:id", authenticateToken, deleteForm);
export default router;