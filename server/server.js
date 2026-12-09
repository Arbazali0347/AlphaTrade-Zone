import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";
import morgan from "morgan";

import AdminAuth from "./routes/adminAuth.js";
import GalleryRouter from "./routes/galleryRouter.js";
import BranchesRouter from "./routes/branchesRouter.js";

const app = express();

app.use(cors({
  origin: [process.env.CORS_URL_1, process.env.CORS_URL_2],
  credentials: true
}));

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.use("/api/gallery", GalleryRouter);
app.use("/api/branches", BranchesRouter);
app.use("/api/auth", AdminAuth);

app.get("/", (req, res) => {
  res.json({ message: "Server is running 🚀" });
});

// MongoDB connection — cached across invocations (serverless-friendly)
let isConnected = false;
const connectDB = async () => {
  if (isConnected) return;
  try {
    await mongoose.connect(process.env.MONGO_URI);
    isConnected = true;
    console.log("MongoDB Connected ✅");
  } catch (err) {
    console.error("MongoDB connection failed ❌", err);
  }
};
connectDB();

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  const status =
    err.status ||
    (err.code === "LIMIT_FILE_SIZE" ? 413 : err.name === "MulterError" ? 400 : 500);
  res.status(status).json({
    success: false,
    message: status === 500 ? "Something went wrong 💀" : err.message,
  });
});

// LOCAL DEVELOPMENT: only listen when NOT on Vercel
if (process.env.NODE_ENV !== "production") {
  app.listen(process.env.PORT || 5000, () => {
    console.log(`Server running on port ${process.env.PORT || 5000} 🚀`);
  });
}

// VERCEL: export the app instead of listening
export default app;