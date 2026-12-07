import { Request, Response, NextFunction } from "express";
import User from "../models/User";

export const authorizeRoles = (...allowedRoles: ("user" | "admin")[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user?.userId) {
        return res.status(401).json({
          success: false,
          message: "Authentication required",
        });
      }

      const user = await User.findById(req.user.userId).select("role");

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "User not found",
        });
      }

      const userRole = user.role ?? "user";

      if (!allowedRoles.includes(userRole)) {
        return res.status(403).json({
          success: false,
          message: "Access forbidden. Insufficient permissions",
        });
      }

      next();
    } catch (error) {
      console.error("Authorization error:", error);

      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  };
};