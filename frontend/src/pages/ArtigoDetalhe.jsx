import React from "react";
import { useParams, Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import HeaderAluno from "../components/HeaderAluno";
import Footer from "../components/Footer";

function formatarData(dataStr) {
  if (!dataStr) return "";
  const d = new Date(dataStr);
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
}

export default function ArtigoDetalhe() {
  const { id } = useParams();
  const { data: artigo, loading, error } = useFetch(`/artigos/${id}`);
  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");
  const corPrimaria = usuario.universidadeCor || "#1D4ED8";

  if (loading) return <div style={{ textAlign: "center", padding: "5rem", fontSize: "1.2rem" }}>Carregando artigo...</div>;
  if (error || !artigo) return <div style={{ textAlign: "center", padding: "5rem", color: "red" }}>Artigo não encontrado.</div>;

  return (
    <div style={{ "--primary-color": corPrimaria }}>
      <HeaderAluno />

      <main style={{ maxWidth: "800px", margin: "0 auto", padding: "2rem 1rem" }}>
        {artigo.imagemCapa && (
          <div style={{
            width: "100%",
            height: "400px",
            borderRadius: "16px",
            overflow: "hidden",
            marginBottom: "2rem",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
          }}>
            <img src={artigo.imagemCapa} alt={artigo.titulo} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        )}

        <header style={{ marginBottom: "2rem" }}>
          <span style={{
            display: "inline-block",
            padding: "4px 12px",
            borderRadius: "999px",
            backgroundColor: corPrimaria,
            color: "#fff",
            fontSize: "0.75rem",
            fontWeight: 600,
            marginBottom: "1rem"
          }}>
            {artigo.categoriaNome || "Geral"}
          </span>
          <h1 style={{ fontSize: "2.5rem", margin: "0.5rem 0", lineHeight: "1.2" }}>{artigo.titulo}</h1>
          {artigo.subtitulo && <h2 style={{ fontSize: "1.25rem", color: "#666", fontWeight: "normal", marginBottom: "1.5rem" }}>{artigo.subtitulo}</h2>}

          <div style={{ display: "flex", alignItems: "center", gap: "1rem", color: "#888", fontSize: "0.9rem", borderBottom: "1px solid #eee", paddingBottom: "1.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <strong>{artigo.usuarioNome}</strong>
            </div>
            <span>•</span>
            <span>{formatarData(artigo.dataPublicacao || artigo.dataCriacao)}</span>
          </div>
        </header>

        <article style={{
          fontSize: "1.1rem",
          lineHeight: "1.8",
          color: "#333",
          whiteSpace: "pre-wrap"
        }}>
          {artigo.conteudo}
        </article>

        {artigo.tags && artigo.tags.length > 0 && (
          <div style={{ marginTop: "3rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {artigo.tags.map(tag => (
              <span key={tag} style={{ padding: "4px 10px", backgroundColor: "#f3f4f6", borderRadius: "4px", fontSize: "0.8rem", color: "#666" }}>
                #{tag}
              </span>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
