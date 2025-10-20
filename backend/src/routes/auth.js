// backend/src/routes/auth.js
import express from "express";
import { me } from "../controllers/authController.js";

const router = express.Router();

router.get("/me", me);

export default router;
