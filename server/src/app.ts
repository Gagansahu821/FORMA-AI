import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import formRoutes from "./routes/formRoutes";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Forma AI server is running",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/forms", formRoutes);

export default app;