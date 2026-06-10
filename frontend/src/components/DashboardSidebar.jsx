import React from "react";
import { Link, useLocation } from "react-router-dom";

const DashboardSidebar = ({ usuario }) => {
  const location = useLocation();

  const isAdmin = usuario?.role === "ADMIN";

  return (
    <aside className="sidebar">
      <div>
        <div className="sidebar-header">
          <h2>{isAdmin && !usuario?.universidadeSigla ? "Sistema Central" : (usuario?.universidadeSigla?.toUpperCase() || "UNIVERSIDADE")}</h2>
          <span>{isAdmin && !usuario?.universidadeSigla ? "Painel Global" : "Painel da Universidade"}</span>
        </div>

        <nav className="sidebar-menu">
          <Link
            to={isAdmin && !usuario?.universidadeSigla ? "/admin/dashboard" : `/admin/${usuario?.universidadeSigla?.toLowerCase() || "painel"}`}
            className={`menu-item ${location.pathname.includes("admin") && !location.pathname.includes("universidades") ? "active" : ""}`}
            style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
          >
            🏠 Painel Geral
          </Link>

          {isAdmin && (
            <Link
              to="/admin/universidades"
              className={`menu-item ${location.pathname === "/admin/universidades" ? "active" : ""}`}
              style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
            >
              🏫 Registrar Universidade
            </Link>
          )}
        </nav>
      </div>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="avatar"></div>
          <div>
            <strong>{usuario?.nome || "Usuário"}</strong>
            <p>{isAdmin ? "Administrador" : "Autor"}</p>
          </div>
        </div>

        <button
          className="logout"
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("usuario");
            window.location.href = "/";
          }}
        >
          Sair
        </button>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
