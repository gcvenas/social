import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Listar todos os posts
export const listPosts = async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json(posts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao buscar posts" });
  }
};

// Criar um novo post
export const createPost = async (req, res) => {
  try {
    const { caption, imageUrl, videoUrl, author_name, author_avatar } =
      req.body;
    const newPost = await prisma.post.create({
      data: { caption, imageUrl, videoUrl, author_name, author_avatar },
    });
    res.status(201).json(newPost);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao criar post" });
  }
};
