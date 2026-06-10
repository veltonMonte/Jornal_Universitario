import { useState } from "react";
import api from "../services/api";

export function usePut(url) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const putData = async (data) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.put(url, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (err) {
      setError(err);
      console.error("Erro no PUT:", err.response?.status);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { putData, loading, error };
}
