import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { usePut } from "../hooks/usePut";
import { uploadImage } from "../services/storageService";
import HeaderAluno from "../components/HeaderAluno";
import Footer from "../components/Footer";

function formatarData(dataStr) {
  if (!dataStr) return "";
  const d = new Date(dataStr);
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
}

export default function PerfilUsuario() {
  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");
  const corPrimaria = usuario.universidadeCor || "#1D4ED8";

  const { data: artigos, loading, error } = useFetch(usuario.usuarioId ? `/artigos/usuario/${usuario.usuarioId}` : null);
  const { putData, loading: loadingUpdate } = usePut(usuario.usuarioId ? `/usuarios/${usuario.usuarioId}` : null);

  const [fotoPreview, setFotoPreview] = useState(usuario.fotoPerfil || null);
  const [uploading, setUploading] = useState(false);

  if (!usuario.usuarioId) return <div style={{ textAlign: "center", padding: "5rem" }}>Sessão inválida. Por favor, faça login.</div>;

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFotoPreview(URL.createObjectURL(file));
    setUploading(true);

    try {
      const url = await uploadImage(file, 'profiles');

      // Prepare update request
      const updateReq = {
        nome: usuario.nome,
        email: usuario.email,
        nomeUniversidade: usuario.universidadeNome || "",
        fotoPerfil: url
      };

      await putData(updateReq);

      // Update local storage to reflect changes immediately
      const updatedUser = { ...usuario, fotoPerfil: url };
      localStorage.setItem("usuario", JSON.stringify(updatedUser));

      alert("Foto de perfil atualizada com sucesso!");
    } catch (err) {
      console.error("Erro ao atualizar foto:", err);
      alert("Erro ao fazer upload da imagem.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{ "--primary-color": corPrimaria }}>
      <HeaderAluno />

      <main style={{ maxWidth: "800px", margin: "0 auto", padding: "4rem 1rem" }}>
        {/* Card de Perfil */}
        <div style={{
          background: "#fff",
          borderRadius: "24px",
          padding: "3rem",
          textAlign: "center",
          boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
          border: "1px solid #eee",
          marginBottom: "2rem"
        }}>
          <div style={{ position: "relative", width: "fit-content", margin: "0 auto 1.5rem" }}>
            <div style={{
              width: "150px",
              height: "150px",
              borderRadius: "50%",
              backgroundColor: "#f3f4f6",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "4rem",
              color: "#9ca3af",
              border: `4px solid ${corPrimaria}`,
              overflow: "hidden",
              transition: "all 0.3s ease"
            }}>
              {fotoPreview ? <img src={fotoPreview} alt={usuario.nome} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : "👤"}
            </div>

            <label style={{
              position: "absolute",
              bottom: "5px",
              right: "5px",
              background: corPrimaria,
              color: "#fff",
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              fontSize: "1.2rem",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
              transition: "transform 0.2s"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.1)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
            >
              📷
              <input type="file" accept="image/*" onChange={handleFileChange} style={{ display: "none" }} />
            </label>
          </div>

          <h1 style={{ fontSize: "2rem", margin: "0 0 0.5rem 0", color: "#111" }}>{usuario.nome}</h1>
          <p style={{ color: "#666", fontSize: "1.1rem", margin: "0 0 1rem 0" }}>{usuario.universidadeSigla?.toUpperCase() || "UNIVERSIDADE"}</p>

          <div style={{
            display: "inline-block",
            padding: "6px 16px",
            backgroundColor: "#f3f4f6",
            borderRadius: "999px",
            fontSize: "0.85rem",
            fontWeight: 600,
            color: "#666",
            border: "1px solid #e5e7eb"
          }}>
            {usuario.role === "ADMIN" ? "Administrador" :
             usuario.role === "AUTOR" ? "Autor" : "Leitor"}
          </div>

          {uploading && <p style={{ marginTop: "1rem", fontSize: "0.85rem", color: corPrimaria, fontWeight: 600 }}>Atualizando foto...</p>}
        </div>
      </main>

      <Footer />
    </div>
  );
}
