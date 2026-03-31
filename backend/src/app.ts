import express from "express";
import { pool } from "./config/db";
import authRoutes from "./modules/auth/auth.routes"
import trackRoutes from "./modules/track/track.routes";
import userRoutes from "./modules/user/user.routes";

import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/test-db", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT 1");
    res.json({ message: "DB Connected", rows });
  } catch (error) {
    res.status(500).json({ error });
  }
});

app.use("/api/auth",authRoutes);
app.use("/api/tracks", trackRoutes);
app.use("/api/users", userRoutes);

export default app;