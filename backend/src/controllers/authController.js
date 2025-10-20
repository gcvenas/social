// backend/src/controllers/authController.js
export const me = (req, res) => {
  // Retorna um usuário fixo por enquanto
  res.json({
    id: 1,
    full_name: "Gabriel Venas",
    avatar: "https://i.pravatar.cc/150?img=3",
  });
};
