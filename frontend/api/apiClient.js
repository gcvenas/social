// frontend/src/api/apiClient.js
import axios from "axios";

const API_URL = "http://localhost:3000";

export const apiClient = {
  auth: {
    me: async () => {
      try {
        const response = await axios.get(`${API_URL}/auth/me`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        return response.data;
      } catch (error) {
        console.error("Erro ao carregar usuário:", error);
        return null;
      }
    },
  },

  entities: {
    Post: {
      list: async (sort) => {
        try {
          const response = await axios.get(`${API_URL}/posts`, {
            params: { sort },
          });
          return response.data;
        } catch (error) {
          console.error("Erro ao carregar posts:", error);
          return [];
        }
      },
      api: async (postData) => {
        try {
          const response = await axios.post(`${API_URL}/posts`, postData);
          return response.data;
        } catch (error) {
          console.error("Erro ao criar post:", error);
          throw error;
        }
      },
    },
  },
};
