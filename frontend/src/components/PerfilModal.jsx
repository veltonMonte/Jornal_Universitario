import React from "react";
import { Link } from "react-router-dom";
import "../styles/profileDropdown.css";

export default function ProfileDropdown({ isOpen, onClose, usuario }) {
  if (!isOpen) return null;

  return (
    <div className="profile-dropdown" style={{
      boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
      borderRadius: "16px",
      border: "1px solid #f0f0f0",
      padding: "8px",
      minWidth: "220px",
      backgroundColor: "#fff",
      zIndex: 1000,
      position: "absolute",
      right: "0"
    }}>
      {/* Seção do Usuário */}
      <div style={{
        padding: "12px 16px",
        marginBottom: "8px",
        borderBottom: "1px solid #eee",
        display: "flex",
        alignItems: "center",
        gap: "12px"
      }}>
        <div style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          backgroundColor: "#e5e7eb",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.2rem"
        }}>
          {usuario?.fotoPerfil ? (
            <img src={usuario.fotoPerfil} alt={usuario.nome} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : "👤"}
        </div>
        <div style={{ overflow: "hidden" }}>
          <div style={{ fontWeight: 600, color: "#111", fontSize: "0.95rem", whiteSpace: "nowrap", textOverflow: "ellipsis", overflow: "hidden" }}>
            {usuario?.nome || "Usuário"}
          </div>
          <div style={{ fontSize: "0.75rem", color: "#888", whiteSpace: "nowrap", textOverflow: "ellipsis", overflow: "hidden" }}>
            {usuario?.email || "email@exemplo.com"}
          </div>
        </div>
      </div>

      {/* Ações */}
      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        <Link to="/perfil" className="dropdown-item" onClick={onClose} style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "10px 12px",
          borderRadius: "8px",
          textDecoration: "none",
          color: "#4b5563",
          fontSize: "0.9rem",
          transition: "all 0.2s ease",
          cursor: "pointer"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#f3f4f6";
          e.currentTarget.style.color = "#111";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "transparent";
          e.currentTarget.style.color = "#4b5563";
        }}
        >
          <span>👤</span> Meu Perfil
        </Link>

        <div className="dropdown-item logout" onClick={onClose} style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "10px 12px",
          borderRadius: "8px",
          color: "#dc2626",
          fontSize: "0.9rem",
          cursor: "pointer",
          transition: "all 0.2s ease"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#fee2e2";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "transparent";
        }}
        >
          <span>🚪</span> Sair
        </div>
      </div>
    </div>
  );
}
