import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import userRoute from "./routes/userRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";

dotenv.config();

const app = express();

// Middleware FIRST
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Routes AFTER middleware
app.use("/api/user", userRoute);
app.use("/api/tasks",taskRoutes);

// const PORT = 3000;

// app.listen(PORT, async () => {
//   await connectDB();
//   console.log(`Server running on ${PORT}`);
// });

export default app;