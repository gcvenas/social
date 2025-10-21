import {
  verifyToken,
  generateAcessToken,
  generateRefreshToken,
} from "../utils/tokenUtils.js";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function authMiddleware(req, res, next) {
  try {
    const accessToken = req.cookies["acess_token"];
    const refreshToken = req.cookies["refresh_token"];

    if (!accessToken && !refreshToken) {
      return res.status(401).json({ error: "Não autenticado" });
    }

    try {
      const decoded = verifyToken(accessToken);
      req.user = { id: decoded.userId };
      return next();
    } catch (err) {}

    if (!refreshToken) {
      return res
        .status(401)
        .json({ error: "Sessão expirada. Faça login novamente." });
    }

    let decodedRefresh;
    try {
      decodedRefresh = verifyToken(refreshToken);
    } catch {
      return res.status(401).json({ error: "Refresh token inválido" });
    }

    const user = await prisma.user.findUnique({
      where: { id: decodedRefresh.userId },
    });

    if (!user || user.refreshToken !== refreshToken) {
      return res.status(401).json({ error: "Refresh token não reconhecido" });
    }

    const newAccessToken = generateAcessToken({ userId: user.id });
    const newRefreshToken = generateRefreshToken({ userId: user.id });

    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken: newRefreshToken },
    });

    const isDev = process.env.NODE_ENV !== "production";
    res.cookie("acess_token", newAccessToken, {
      httpOnly: true,
      secure: !isDev,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.cookie("refresh_token", newRefreshToken, {
      httpOnly: true,
      secure: !isDev,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    req.user = { id: user.id };
    next();
  } catch (err) {
    console.error("Erro no middleware de autenticação:", err);
    return res.status(401).json({ error: "Falha na autenticação" });
  }
}
