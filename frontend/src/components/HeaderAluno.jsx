import React, { useState } from "react";
import PerfilModal from "./PerfilModal";
import "../styles/headerAluno.css";

export default function HeaderAluno() {
  const [open, setOpen] = useState(false);
  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");
  const corPrimaria = usuario.universidadeCor || "#1D4ED8";

  return (
    <header className="main-header" style={{ borderBottom: `4px solid ${corPrimaria}` }}>
      <div className="logo" style={{ color: corPrimaria }}>UniJornal</div>

      <nav className="nav-links">
        <a href="#">Início</a>
        <a href="#">Notícias</a>
        <a href="#">Eventos</a>
        <a href="#">Explorar</a>
      </nav>

      <div className="header-right">
        <div className="profile" onClick={() => setOpen(!open)}>
          👤 <span style={{ fontWeight: 600 }}>Olá, {usuario.nome || "Bia"}</span>
        </div>

        <PerfilModal isOpen={open} usuario={usuario} />
      </div>
    </header>
  );
}