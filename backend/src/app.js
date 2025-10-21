import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import postsRoutes from "./routes/posts.js";
import authRoutes from "./routes/auth.js";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use("/auth", authRoutes);
app.use("/posts", postsRoutes);

export { app };
