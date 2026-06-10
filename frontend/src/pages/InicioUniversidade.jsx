import React, { useState, useEffect } from "react";
import "../styles/inicioUniversidade.css";
import { useFetch } from "../hooks/useFetch";
import { usePost } from "../hooks/usePost";
import DashboardSidebar from "../components/DashboardSidebar";
import { uploadImage } from "../services/storageService";
import { publicarArtigo } from "../services/artigoService";

function formatarData(dataStr) {
  if (!dataStr) return "";
  const d = new Date(dataStr);
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
}

export default function InicioUniversidade() {
  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");
  const isAdmin = usuario?.role === "ADMIN";
  const [showModal, setShowModal] = useState(false);
  const [publishingId, setPublishingId] = useState(null);

  const corPrimaria = usuario?.universidadeCor || "#1D4ED8";
  const universidadeId = usuario?.universidadeId || null;

  const { data: artigos, loading, error } = useFetch(
    (!isAdmin && universidadeId) ? `/artigos/universidade/${universidadeId}` : null
  );
  const { data: globalStats, loading: loadingStats, error: statsError } = useFetch(
    (isAdmin && !universidadeId) ? `/admin/stats` : null
  );

  const publicados = (artigos || []).filter((a) => a.status === "PUBLICADO");
  const rascunhos = (artigos || []).filter((a) => a.status === "RASCUNHO");
  const [mostrarRascunhos, setMostrarRascunhos] = useState(false);

  const artigosExibidos = mostrarRascunhos ? rascunhos : (artigos || []);

  const handlePublicar = async (artigoId) => {
    if (!artigoId) return;
    setPublishingId(artigoId);
    try {
      await publicarArtigo(artigoId);
      alert("Artigo publicado com sucesso!");
      window.location.reload();
    } catch (err) {
      console.error("Erro ao publicar artigo:", err);
      alert("Falha ao publicar o artigo. Tente novamente.");
    } finally {
      setPublishingId(null);
    }
  };

  return (
    <div style={{ "--primary-color": corPrimaria }}>
      <div className="dashboard-container">

        <DashboardSidebar usuario={usuario} />

      {/* MAIN */}
      <main className="dashboard-content">

        {/* TOPO */}
        {!isAdmin && (
          <div className="topbar">
            <div>
              <h1>Painel da Universidade</h1>
              <p>Gerencie conteudos, eventos e comunicacoes do seu campus</p>
            </div>

            <button className="btn-primary" onClick={() => setShowModal(true)}>
              + Nova Publicacao
            </button>
          </div>
        )}

        {isAdmin && (
          <div className="topbar">
            <div>
              <h1>{!usuario?.universidadeId ? "Painel Administrativo Global" : "Painel Administrativo da Universidade"}</h1>
              <p>{!usuario?.universidadeId ? "Bem-vindo ao controle central do sistema" : "Gerencie a administração da sua instituição"}</p>
            </div>
          </div>
        )}

        {/* MÉTRICAS */}
        {!isAdmin && (
          <div className="stats">
            <div className="stat-card">
              <h4>Noticias publicadas</h4>
              <h2>{loading ? "..." : publicados.length}</h2>
              <span className="positive">Total publicados</span>
            </div>

            <div className="stat-card">
              <h4>Total de artigos</h4>
              <h2>{loading ? "..." : artigos.length}</h2>
              <span className="positive">Todos os status</span>
            </div>

            <div className="stat-card">
              <h4>Universidade</h4>
              <h2>{usuario?.universidadeSigla?.toUpperCase() || "--"}</h2>
              <span className="positive">Logado</span>
            </div>

            <div className="stat-card">
              <h4>Rascunhos</h4>
              <h2>{loading ? "..." : rascunhos.length}</h2>
              <button
                type="button"
                className="link"
                onClick={() => setMostrarRascunhos((prev) => !prev)}
                style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer' }}
              >
                {mostrarRascunhos ? "Ver todas" : "Ver Rascunhos"}
              </button>
            </div>
          </div>
        )}

        {isAdmin && !usuario?.universidadeId && (
          <div className="stats">
            <div className="stat-card">
              <h4>Universidades</h4>
              <h2>{loadingStats ? "..." : globalStats?.totalUniversidades || 0}</h2>
              <span className="positive">Instituições</span>
            </div>

            <div className="stat-card">
              <h4>Usuários</h4>
              <h2>{loadingStats ? "..." : globalStats?.totalUsuarios || 0}</h2>
              <span className="positive">Total cadastrado</span>
            </div>

            <div className="stat-card">
              <h4>Artigos</h4>
              <h2>{loadingStats ? "..." : globalStats?.totalArtigos || 0}</h2>
              <span className="positive">No sistema todo</span>
            </div>

            <div className="stat-card">
              <h4>Pedidos</h4>
              <h2>{loadingStats ? "..." : globalStats?.totalPedidosPendentes || 0}</h2>
              <span className="link">Aguardando análise</span>
            </div>
          </div>
        )}

        {/* CONTEÚDO */}
        <div className="bottom-section">
          {!isAdmin ? (
            <>
              <div className="box large">
                <h3>{mostrarRascunhos ? "Rascunhos" : "Ultimas publicacoes"}</h3>
                {loading && <div className="placeholder">Carregando...</div>}
                {error && <div className="placeholder" style={{ color: "red" }}>Erro ao carregar artigos.</div>}
                {!loading && !error && artigosExibidos.length === 0 && (
                  <div className="placeholder">Nenhuma publicacao encontrada.</div>
                )}
                {!loading && artigosExibidos.slice(0, 5).map((artigo) => (
                  <div
                    key={artigo.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "0.6rem 0",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    <div>
                      <p style={{ fontWeight: 600, margin: 0 }}>{artigo.titulo}</p>
                      <small style={{ color: "#888" }}>
                        {artigo.categoriaNome || "Sem categoria"} &middot; {formatarData(artigo.dataCriacao)}
                      </small>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <span
                        style={{
                          fontSize: "0.75rem",
                          padding: "2px 10px",
                          borderRadius: "999px",
                          background: artigo.status === "PUBLICADO" ? "#d1fae5" : "#fef3c7",
                          color: artigo.status === "PUBLICADO" ? "#065f46" : "#92400e",
                          fontWeight: 600,
                        }}
                      >
                        {artigo.status}
                      </span>
                      {artigo.status === "RASCUNHO" && (
                        <button
                          type="button"
                          onClick={() => handlePublicar(artigo.id)}
                          disabled={publishingId === artigo.id}
                          style={{
                            background: corPrimaria,
                            color: "#fff",
                            border: "none",
                            borderRadius: "999px",
                            padding: "0.4rem 0.9rem",
                            cursor: publishingId === artigo.id ? "not-allowed" : "pointer",
                            fontSize: "0.8rem",
                          }}
                        >
                          {publishingId === artigo.id ? "Publicando..." : "Publicar"}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="box">
                <h3>Proximos Eventos</h3>
                {!loading &&
                  (artigos || [])
                    .filter(
                      (a) =>
                        a.categoriaNome?.toLowerCase() === "eventos" ||
                        a.tags?.includes("evento")
                    )
                    .slice(0, 3)
                    .map((ev) => (
                      <div
                        key={ev.id}
                        style={{ padding: "0.5rem 0", borderBottom: "1px solid #eee" }}
                      >
                        <p style={{ fontWeight: 600, margin: 0 }}>{ev.titulo}</p>
                        <small style={{ color: "#888" }}>{formatarData(ev.dataPublicacao)}</small>
                      </div>
                    ))}
                {!loading &&
                  (artigos || []).filter(
                    (a) =>
                      a.categoriaNome?.toLowerCase() === "eventos" ||
                      a.tags?.includes("evento")
                  ).length === 0 && (
                    <div className="placeholder">Nenhum evento cadastrado.</div>
                  )}
                </div>
            </>
          ) : (
            <div className="box large" style={{ textAlign: "center", padding: "3rem" }}>
              <h3 style={{ color: "#666" }}>Você está no modo Administrador Global.</h3>
              <p>Use o menu lateral para gerenciar as universidades do sistema.</p>
            </div>
          )}
        </div>

      </main>

      {/* MODAL NOVA PUBLICAÇÃO */}
      {!isAdmin && showModal && (
        <NovaPublicacaoModal
          universidadeId={universidadeId}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
    </div>
  );
}

/* ─── Modal de nova publicação ─── */
function NovaPublicacaoModal({ universidadeId, onClose }) {
  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");
  const corPrimaria = usuario.universidadeCor || "#1D4ED8";
  const { postData, loading, error } = usePost("/artigos");
  const { data: categorias } = useFetch("/categorias");

  const [form, setForm] = useState({
    titulo: "",
    subtitulo: "",
    conteudo: "",
    categoriaId: "",
    tags: "",
    imagemCapa: "",
    status: "RASCUNHO",
  });
  const [imagemFile, setImagemFile] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setImagemFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!usuario?.usuarioId) {
      alert("Sessao expirada ou dados desatualizados.\nFaca logout e login novamente.");
      return;
    }
    if (!form.categoriaId) {
      alert("Selecione uma categoria antes de publicar.");
      return;
    }

    try {
      let finalImageUrl = form.imagemCapa;
      if (imagemFile) {
        finalImageUrl = await uploadImage(imagemFile);
      }

      // Criamos um objeto simples para garantir que o Axios envie como JSON
      const payload = {
        titulo: form.titulo,
        subtitulo: form.subtitulo || null,
        conteudo: form.conteudo,
        usuarioId: usuario.usuarioId,
        categoriaId: form.categoriaId,
        tags: form.tags ? form.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
        imagemCapa: finalImageUrl,
        status: form.status,
      };

      console.log("Enviando payload JSON:", payload);
      await postData(payload);

      alert(`Artigo ${form.status === "PUBLICADO" ? "publicado" : "salvo como rascunho"} com sucesso!`);
      onClose();
      window.location.reload();
    } catch (err) {
      const mensagem = err.response?.data?.erro || "Erro desconhecido. Verifique o console.";
      alert("Erro ao criar artigo: " + mensagem);
      console.error("Erro ao criar artigo:", err);
    }
  };

  return (
    <div
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          background: "#fff", borderRadius: "12px", padding: "2rem",
          width: "100%", maxWidth: "560px", maxHeight: "90vh",
          overflowY: "auto", position: "relative",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute", top: "1rem", right: "1rem",
            background: "none", border: "none", fontSize: "1.2rem",
            cursor: "pointer",
          }}
        >
          ✕
        </button>
        <h2 style={{ marginBottom: "1.5rem" }}>Nova Publicacao</h2>
        {error && <p style={{ color: "red" }}>Erro ao salvar. Verifique o console.</p>}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
          <input
            name="titulo"
            placeholder="Titulo *"
            value={form.titulo}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            name="subtitulo"
            placeholder="Subtitulo"
            value={form.subtitulo}
            onChange={handleChange}
            style={inputStyle}
          />
          <textarea
            name="conteudo"
            placeholder="Conteudo *"
            value={form.conteudo}
            onChange={handleChange}
            required
            rows={6}
            style={{ ...inputStyle, resize: "vertical" }}
          />
          {loading && <p style={{ color: "#888", fontSize: "0.85rem" }}>Carregando categorias...</p>}
          {!loading && categorias?.length > 0 && (
            <select
              name="categoriaId"
              value={form.categoriaId}
              onChange={handleChange}
              required
              style={inputStyle}
            >
              <option value="">-- Selecione uma categoria *</option>
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>{c.nome}</option>
              ))}
            </select>
          )}
          {!loading && (!categorias || categorias.length === 0) && (
            <p style={{ color: "orange", fontSize: "0.85rem" }}>
              Nao foi possivel carregar as categorias. Verifique a conexao com o servidor.
            </p>
          )}
          <input
            name="tags"
            placeholder="Tags (separadas por virgula)"
            value={form.tags}
            onChange={handleChange}
            style={inputStyle}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            <label style={{ fontSize: "0.85rem", fontWeight: 600, color: "#555" }}>Imagem de Capa (Arquivo)</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ fontSize: "0.85rem" }}
            />
          </div>
          <input
            name="imagemCapa"
            placeholder="Ou insira a URL da imagem"
            value={form.imagemCapa}
            onChange={handleChange}
            style={inputStyle}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            <label style={{ fontSize: "0.85rem", fontWeight: 600, color: "#555" }}>Status da Publicação</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              style={inputStyle}
            >
              <option value="RASCUNHO">Rascunho (Visível apenas para admin)</option>
              <option value="PUBLICADO">Publicado (Visível para alunos)</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={loading}
            style={{
              background: corPrimaria, color: "#fff", border: "none",
              borderRadius: "8px", padding: "0.8rem", fontWeight: 600,
              cursor: loading ? "not-allowed" : "pointer", fontSize: "1rem",
            }}
          >
            {loading ? "Salvando..." : "Salvar Publicação"}
          </button>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "0.7rem 1rem",
  border: "1px solid #d1d5db",
  borderRadius: "8px",
  fontSize: "0.95rem",
  boxSizing: "border-box",
};
