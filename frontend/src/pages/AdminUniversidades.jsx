import React, { useState, useEffect } from "react";
import "../styles/inicioUniversidade.css";
import DashboardSidebar from "../components/DashboardSidebar";
import { useFetch } from "../hooks/useFetch";
import api from "../services/api";

export default function AdminUniversidades() {
  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");
  const corPrimaria = usuario?.universidadeCor || "#1D4ED8";
  const [refreshKey, setRefreshKey] = useState(0);
  const { data: pedidos, loading, error } = useFetch(`/pedidos-cadastro?v=${refreshKey}`);

  const handleAprovar = async (id) => {
    try {
      await api.patch(`/pedidos-cadastro/${id}/aprovar`);
      alert("Pedido aprovado e universidade criada com sucesso!");
      setRefreshKey(prev => prev + 1); // Forçar refresh dos dados
    } catch (err) {
      alert("Erro ao aprovar pedido.");
    }
  };

  return (
    <div style={{ "--primary-color": corPrimaria }}>
      <div className="dashboard-container">
        <DashboardSidebar usuario={usuario} />

        <main className="dashboard-content">
          <div className="topbar">
            <div>
              <h1>Gerenciar Pedidos de Cadastro</h1>
              <p>Analise e aprove as solicitações de novas instituições</p>
            </div>
          </div>

          <div className="bottom-section">
            <div className="box large">
              <h3 style={{ marginBottom: "1rem" }}>Pedidos Pendentes</h3>

              {loading && <div className="placeholder">Carregando pedidos...</div>}
              {error && <div className="placeholder" style={{ color: "red" }}>Erro ao carregar pedidos.</div>}

              {!loading && (!pedidos || pedidos.length === 0) && (
                <div className="placeholder">Nenhum pedido de cadastro pendente.</div>
              )}

              {!loading && pedidos && pedidos.map((pedido) => (
                <div
                  key={pedido.id}
                  style={{
                    padding: "1rem",
                    borderBottom: "1px solid #eee",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "20px"
                  }}
                >
                  <div>
                    <p style={{ fontWeight: 600, margin: 0 }}>{pedido.nome} ({pedido.sigla})</p>
                    <small style={{ color: "#666" }}>
                      Email: {pedido.email} | CNPJ: {pedido.cnpj} | Cidade: {pedido.cidade}-{pedido.estado}
                    </small>
                  </div>
                  <button
                    onClick={() => handleAprovar(pedido.id)}
                    style={{
                      background: "#16A34A",
                      color: "#fff",
                      border: "none",
                      borderRadius: "6px",
                      padding: "0.5rem 1rem",
                      cursor: "pointer",
                      fontWeight: 600
                    }}
                  >
                    Aprovar
                  </button>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
