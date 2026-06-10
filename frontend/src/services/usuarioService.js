import api from "./api";

// Cadastro de novo usuario (aluno)
export const cadastrarUsuario = async (dados) => {
  try {
    const response = await api.post("/usuarios/registro", dados);
    return response.data;
  } catch (err) {
    throw err.response?.data || err;
  }
};

// Login de usuario
export const loginUsuario = async ({ email, senha }) => {
  try {
    const response = await api.post("/auth/login", { email, senha });
    return response.data;
  } catch (err) {
    throw err.response?.data || err;
  }
};