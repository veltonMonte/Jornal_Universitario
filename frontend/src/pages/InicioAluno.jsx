import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/inicioAluno.css";
import HeaderAluno from "../components/HeaderAluno";
import Footer from "../components/Footer";
import { useFetch } from "../hooks/useFetch";

const CATEGORIAS = [
  "Todos",
  "Geral",
  "Eventos",
  "Cultura",
  "Noticias",
  "Academico",
  "Carreiras",
  "Esportes",
  "Tecnologia",
];

function formatarData(dataStr) {
  if (!dataStr) return "";
  const d = new Date(dataStr);
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
}

export default function InicioAluno() {
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todos");
  const { data: artigos, loading, error } = useFetch("/artigos");

  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");
  const corPrimaria = usuario.universidadeCor || "#1D4ED8"; // Cor padrão se não houver

  const artigosFiltrados =
    categoriaAtiva === "Todos"
      ? artigos
      : artigos.filter(
          (a) =>
            a.categoriaNome?.toLowerCase() === categoriaAtiva.toLowerCase() ||
            a.tags?.some((t) => t.toLowerCase() === categoriaAtiva.toLowerCase())
        );

  const destaque = artigosFiltrados[0] || null;
  const demais = artigosFiltrados.slice(1);

  const handleVerTodos = () => setCategoriaAtiva("Todos");
  const handleVerEventos = () => setCategoriaAtiva("Eventos");

  return (
    <div style={{ "--primary-color": corPrimaria }}>
      <HeaderAluno />

      <div className="home-container">
        {/* Categorias */}
        <div className="categories">
          {CATEGORIAS.map((item) => (
            <button
              key={item}
              className={`category-btn ${categoriaAtiva === item ? "active" : ""}`}
              onClick={() => setCategoriaAtiva(item)}
              style={categoriaAtiva === item ? { backgroundColor: corPrimaria, color: "#fff" } : {}}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="content">
          {/* Conteudo principal */}
          <div className="main-content">
            {/* Banner / Destaque */}
            {loading && (
              <div className="banner">
                <div className="banner-text">
                  <h1>Carregando...</h1>
                </div>
              </div>
            )}

            {error && (
              <div className="banner">
                <div className="banner-text">
                  <h1>Erro ao carregar noticias.</h1>
                  <p>Verifique sua conexao com o servidor.</p>
                </div>
              </div>
            )}

            {!loading && !error && destaque && (
              <div className="banner">
                <div className="banner-text">
                  <h1>{destaque.titulo}</h1>
                  {destaque.subtitulo && <h2>{destaque.subtitulo}</h2>}
                  <p style={{ fontSize: "0.85rem", opacity: 0.8 }}>
                    {destaque.universidadeNome} &middot; {formatarData(destaque.dataPublicacao)}
                  </p>
                  <Link to={`/artigo/${destaque.id}`} className="btn-primary" style={{ backgroundColor: corPrimaria, textDecoration: 'none', display: 'inline-block', textAlign: 'center' }}>Leia Mais</Link>
                </div>
              </div>
            )}

            {!loading && !error && !destaque && (
              <div className="banner">
                <div className="banner-text">
                  <h1>Nenhuma noticia publicada ainda.</h1>
                </div>
              </div>
            )}

            {/* Ultimas noticias - Só exibe se houver artigos além do destaque */}
            {!loading && !error && demais.length > 0 && (
              <div className="news-section">
                <div className="section-header">
                  <h3>Ultimas noticias</h3>
                  <button
                    type="button"
                    className="ver-todos"
                    style={{ color: corPrimaria, background: 'transparent', border: 'none', cursor: 'pointer' }}
                    onClick={handleVerTodos}
                  >
                    Ver todos
                  </button>
                </div>

                <div className="news-cards">
                  {demais.slice(0, 6).map((artigo) => (
                    <Link to={`/artigo/${artigo.id}`} key={artigo.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                      <div className="news-card">
                        {artigo.imagemCapa ? (
                          <img
                            src={artigo.imagemCapa}
                            alt={artigo.titulo}
                            className="news-image"
                            style={{ objectFit: "cover" }}
                          />
                        ) : (
                          <div className="news-image" />
                        )}
                        <div className="news-content">
                          <span className="tag" style={{ backgroundColor: corPrimaria }}>
                            {artigo.categoriaNome?.toUpperCase() || "GERAL"}
                          </span>
                          <h4>{artigo.titulo}</h4>
                          <p>{artigo.subtitulo || artigo.conteudo?.slice(0, 100) + "..."}</p>
                          <small style={{ opacity: 0.6 }}>
                            {artigo.universidadeNome} &middot; {formatarData(artigo.dataPublicacao)}
                          </small>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Sidebar */}
          <div className="sidebar">
            <div className="events-box">
              <div className="events-header">
                <h3>Proximos eventos</h3>
                <span style={{ color: corPrimaria }}>Ver todos</span>
              </div>

              {!loading &&
                artigos
                  .filter(
                    (a) =>
                      a.categoriaNome?.toLowerCase() === "eventos" ||
                      a.tags?.includes("evento")
                  )
                  .slice(0, 3)
                  .map((evento) => {
                    const d = evento.dataPublicacao ? new Date(evento.dataPublicacao) : null;
                    return (
                      <div key={evento.id} className="event-item">
                        <div className="event-date" style={{ borderLeft: `4px solid ${corPrimaria}` }}>
                          <strong>{d ? d.getDate() : "--"}</strong>
                          <span>
                            {d
                              ? d.toLocaleString("pt-BR", { month: "short" }).toUpperCase()
                              : "---"}
                          </span>
                        </div>
                        <div>
                          <p className="event-category" style={{ color: corPrimaria }}>
                            {evento.categoriaNome?.toUpperCase() || "EVENTO"}
                          </p>
                          <p className="event-title">{evento.titulo}</p>
                        </div>
                      </div>
                    );
                  })}

              {!loading &&
                artigos.filter(
                  (a) =>
                    a.categoriaNome?.toLowerCase() === "eventos" ||
                    a.tags?.includes("evento")
                ).length === 0 && (
                  <p style={{ color: "#888", fontSize: "0.85rem", padding: "0.5rem 0" }}>
                    Nenhum evento proximo.
                  </p>
                )}

              <button
                type="button"
                className="btn-outline"
                style={{ borderColor: corPrimaria, color: corPrimaria, cursor: 'pointer' }}
                onClick={handleVerEventos}
              >
                Ver Todos os Eventos
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
