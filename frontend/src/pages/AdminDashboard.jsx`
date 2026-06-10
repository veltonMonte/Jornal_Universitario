import React, { useState, useEffect } from "react";
import "../styles/inicioUniversidade.css";
import DashboardSidebar from "../components/DashboardSidebar";
import { useFetch } from "../hooks/useFetch";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, Legend
} from "recharts";

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: "rgba(255, 255, 255, 0.95)",
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "10px",
        fontSize: "0.85rem",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        color: "#333"
      }}>
        <p style={{ fontWeight: 600, margin: "0 0 4px 0" }}>{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ margin: 0, color: entry.color }}>
            {entry.name}: <span style={{ fontWeight: 600 }}>{entry.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const formatXAxis = (tickItem) => {
  if (!tickItem) return "";
  const date = new Date(tickItem);
  return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
};

export default function AdminDashboard() {
  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");
  const corPrimaria = usuario?.universidadeCor || "#1D4ED8";

  const { data: globalStats, loading: loadingGlobal } = useFetch("/admin/stats");
  const { data: engagementStats, loading: loadingEngagement } = useFetch("/admin/stats/engagement");

  const renderEmptyState = (title) => (
    <div className="empty-state">
      <span style={{ fontSize: "40px" }}>📊</span>
      <p>Nenhum dado disponível para <br/><strong>{title}</strong> no momento.</p>
    </div>
  );

  return (
    <div style={{ "--primary-color": corPrimaria }}>
      <div className="dashboard-container">
        <DashboardSidebar usuario={usuario} />

        <main className="dashboard-content">
          <div className="topbar">
            <div>
              <h1 style={{ fontWeight: 700 }}>Painel de Administração Global</h1>
              <p>Acompanhe o crescimento e engajamento do sistema em tempo real</p>
            </div>
          </div>

          <div className="bottom-section" style={{ flexDirection: "column", gap: "30px" }}>
            {/* Quick Stats Cards */}
            {!loadingGlobal && globalStats && (
              <div className="stats">
                <div className="stat-card">
                  <h4>Universidades</h4>
                  <h2>{globalStats.totalUniversidades}</h2>
                  <span className="positive">Instituições cadastradas</span>
                </div>
                <div className="stat-card">
                  <h4>Usuários</h4>
                  <h2>{globalStats.totalUsuarios}</h2>
                  <span className="positive">Contas totais</span>
                </div>
                <div className="stat-card">
                  <h4>Artigos</h4>
                  <h2>{globalStats.totalArtigos}</h2>
                  <span className="positive">Conteúdos publicados</span>
                </div>
                <div className="stat-card" style={{ borderLeft: "4px solid #EF4444" }}>
                  <h4>Pedidos Pendentes</h4>
                  <h2 style={{ color: "#EF4444" }}>{globalStats.totalPedidosPendentes}</h2>
                  <span className="link">Analisar solicitações</span>
                </div>
                <div className="stat-card">
                  <h4>Total de Acessos</h4>
                  <h2>{globalStats.totalAcessos || 0}</h2>
                  <span className="positive">Visitas ao portal</span>
                </div>
              </div>
            )}

            {loadingEngagement ? (
              <div className="placeholder" style={{ textAlign: "center", padding: "2rem", fontSize: "1.2rem" }}>
                Carregando estatísticas de engajamento...
              </div>
            ) : (
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
                gap: "20px"
              }}>

                {/* User Growth Graph */}
                <div className="box">
                  <h3>Crescimento de Usuários</h3>
                  {engagementStats?.userGrowth?.length > 0 ? (
                    <div style={{ width: "100%", height: 300 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={engagementStats.userGrowth}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                          <XAxis dataKey="date" tickFormatter={formatXAxis} axisLine={false} tickLine={false} />
                          <YAxis axisLine={false} tickLine={false} />
                          <Tooltip content={<CustomTooltip />} />
                          <Area type="monotone" dataKey="count" name="Usuários" stroke={corPrimaria} fill={corPrimaria} fillOpacity={0.2} strokeWidth={2} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  ) : renderEmptyState("Crescimento de Usuários")}
                </div>

                {/* News Posts Graph */}
                <div className="box">
                  <h3>Notícias Postadas por Dia</h3>
                  {engagementStats?.articlesPerDay?.length > 0 ? (
                    <div style={{ width: "100%", height: 300 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={engagementStats.articlesPerDay}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                          <XAxis dataKey="date" tickFormatter={formatXAxis} axisLine={false} tickLine={false} />
                          <YAxis axisLine={false} tickLine={false} />
                          <Tooltip content={<CustomTooltip />} />
                          <Bar dataKey="count" name="Artigos" fill={corPrimaria} radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  ) : renderEmptyState("Publicações Diárias")}
                </div>

                {/* Category Distribution Graph */}
                <div className="box">
                  <h3>Distribuição por Categoria</h3>
                  {engagementStats?.categoryDistribution?.length > 0 ? (
                    <div style={{ width: "100%", height: 300 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={engagementStats.categoryDistribution}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="count"
                            nameKey="categoriaNome"
                          >
                            {engagementStats.categoryDistribution.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip content={<CustomTooltip />} />
                          <Legend verticalAlign="bottom" height={36}/>
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  ) : renderEmptyState("Distribuição de Categorias")}
                </div>

                {/* Most Engaged Universities */}
                <div className="box">
                  <h3>Universidades Mais Engajadas</h3>
                  {engagementStats?.engagement?.length > 0 ? (
                    <div style={{ width: "100%", height: 300 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={engagementStats.engagement} layout="vertical">
                          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#eee" />
                          <XAxis type="number" axisLine={false} tickLine={false} />
                          <YAxis dataKey="universidadeNome" type="category" width={150} axisLine={false} tickLine={false} />
                          <Tooltip content={<CustomTooltip />} />
                          <Bar dataKey="count" name="Artigos" fill={corPrimaria} radius={[0, 4, 4, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  ) : renderEmptyState("Engajamento por Universidade")}
                </div>

              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
