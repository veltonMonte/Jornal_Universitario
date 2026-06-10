import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import CadastroAluno from "./pages/CadastroAluno";
import CadastroUniversidade from "./pages/CadastroUniversidade";
import InicioAluno from "./pages/InicioAluno";
import InicioUniversidade from "./pages/InicioUniversidade";
import AdminUniversidades from "./pages/AdminUniversidades";
import AdminDashboard from "./pages/AdminDashboard";
import ArtigoDetalhe from "./pages/ArtigoDetalhe";
import PerfilUsuario from "./pages/PerfilUsuario";
import LoginModal from "./components/LoginModal";

function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div style={{ "--primary-color": "#1D4ED8" }}>
      <Routes>
        <Route path="/" element={<Home onOpenLogin={() => setShowLogin(true)} />} />
        <Route path="/cadastro-aluno" element={<CadastroAluno />} />
        <Route path="/cadastro-universidade" element={<CadastroUniversidade />} />
        <Route path="/acesso-aluno" element={<InicioAluno />} />
        <Route path="/artigo/:id" element={<ArtigoDetalhe />} />
        <Route path="/perfil" element={<PerfilUsuario />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/:sigla" element={<InicioUniversidade />} />
        <Route path="/admin/global" element={<InicioUniversidade />} />
        <Route path="/admin/universidades" element={<AdminUniversidades />} />
      </Routes>
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </div>
  );
}

export default App;