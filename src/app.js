import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";

import { errorMiddleware } from "./middleware/errorMiddleware.js";

export const app = express();

app.use(express.json());

app.use(cors());

app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});

// auth routes
app.use("/api/auth", authRoutes);

// user routes
app.use("/api/user", userRoutes);

// global error middleware
app.use(errorMiddleware);
