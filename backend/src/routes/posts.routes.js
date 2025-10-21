import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { listPosts, createPost } from "../controllers/post.Controller.js";

const router = express.Router();

router.get("/", listPosts);
router.post("/", authMiddleware, createPost);

export default router;
