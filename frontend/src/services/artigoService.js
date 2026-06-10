import api from "./api";

export const publicarArtigo = async (id) => {
  try {
    const response = await api.patch(`/artigos/${id}/publicar`);
    return response.data;
  } catch (error) {
    console.error("Erro ao publicar artigo:", error);
    throw error.response?.data || error;
  }
};
