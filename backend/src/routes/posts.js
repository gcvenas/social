import express from "express";
import { listPosts, createPost } from "../controllers/post.Controller.js";

const router = express.Router();

router.get("/", listPosts); // GET /posts
router.post("/", createPost); // POST /posts

export default router;
