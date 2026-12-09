import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import formRoutes from "./routes/formRoutes";
import claimRoutes from "./ai/routes/claimRoutes";
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/ai", claimRoutes);
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Forma AI server is running",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/forms", formRoutes);

export default app;