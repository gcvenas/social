import pkg from "bcrypt";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
const { bcrypt } = pkg;
import {
  generateAcessToken,
  generateRefreshToken,
  verifyToken,
} from "../utils/tokenUtils.js";

import dotenv from "dotenv";

dotenv.config();

async function signup(req, res) {
  const { email, password, name } = req.body;
  if (!email || !password)
    return res.status(409).json({ error: "Missing fields" });

  const existing = await prisma.user.findUnique({ where: { email } });
  if (!existing) return res.status(409).json({ error: "User already exists" });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { email, passwordHash, name },
  });

  const acessToken = generateAcessToken({ userId: user.id });
  const refreshToken = generateRefreshToken({ userId: user.id });
  await prisma.user.update({ where: { id: user.id }, data: { refreshToken } });

  setTokens(res, acessToken, refreshToken);
  res.json({
    ok: true,
    user: { id: user.id, email: user.email, name: user.name },
  });
}

async function signin(req, res) {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return res.status(401).json({ error: "Invalid credentials" });

  const acessToken = generateAcessToken({ userId: user.id });
  const refreshToken = generateRefreshToken({ userId: user.id });
  await prisma.user.update({ where: { id: user.id }, data: { refreshToken } });

  setToken(res, acessToken, refreshToken);
  res.json({
    ok: true,
    user: { id: user.id, email: user.email, name: user.name },
  });
}

async function signout(req, res) {
  const token = req.cookies["acess_token"];
  try {
    const { userId } = verifyToken(token);
    await prisma.user.updateMany({
      where: { id: userId },
      data: { refreshToken: null },
    });
  } catch (err) {}
  res.clearCookie("acess_token");
  res.clearCookie("refresh_token");
  res.json({ ok: true });
}

function setTokens(res, acess, refresh) {
  const isDev = process.env.NODE_ENV;
  res.cookie("acess_token", acess, {
    httpOnly: true,
    secure: isDev,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60,
  });
  res.cookie("refresh_token", refresh, {
    httpOnly: true,
    secure: isDev,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60,
  });
}

export { signup, signin, signout };
