import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";
import dotenv from "dotenv";
import {
  generateAcessToken,
  generateRefreshToken,
  verifyToken,
} from "../utils/tokenUtils.js";

dotenv.config();
const prisma = new PrismaClient();

async function signup(req, res) {
  try {
    const { email, password, name } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: "Missing fields" });

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return res.status(409).json({ error: "User already exists" });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { email, passwordHash, name },
    });

    const accessToken = generateAcessToken({ userId: user.id });
    const refreshToken = generateRefreshToken({ userId: user.id });

    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken },
    });

    setTokens(res, accessToken, refreshToken);
    res.json({
      ok: true,
      user: { id: user.id, email: user.email, name: user.name },
    });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
}

async function signin(req, res) {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return res.status(401).json({ error: "Invalid credentials" });

    const accessToken = generateAcessToken({ userId: user.id });
    const refreshToken = generateRefreshToken({ userId: user.id });

    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken },
    });

    setTokens(res, accessToken, refreshToken);
    res.json({
      ok: true,
      user: { id: user.id, email: user.email, name: user.name },
    });
  } catch (err) {
    console.error("Signin error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
}

async function signout(req, res) {
  try {
    const token = req.cookies["acess_token"];
    const { userId } = verifyToken(token);

    await prisma.user.updateMany({
      where: { id: userId },
      data: { refreshToken: null },
    });

    res.clearCookie("acess_token");
    res.clearCookie("refresh_token");
    res.json({ ok: true });
  } catch {
    res.clearCookie("acess_token");
    res.clearCookie("refresh_token");
    res.json({ ok: true });
  }
}

function setTokens(res, access, refresh) {
  const isDev = process.env.NODE_ENV !== "production";
  res.cookie("acess_token", access, {
    httpOnly: true,
    secure: !isDev,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  res.cookie("refresh_token", refresh, {
    httpOnly: true,
    secure: !isDev,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

export { signup, signin, signout };
