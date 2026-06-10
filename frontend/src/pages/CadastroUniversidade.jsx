import { useState } from "react";
import { useNavigate } from "react-router-dom";
import UniversidadeForm from "../components/UniversidadeForm";
import "../styles/formUniversidade.css";

const CadastroUniversidade = () => {
  const [cor, setCor] = useState("#808080");
  const navigate = useNavigate();

  const handleSuccess = () => {
    alert("Pedido de cadastro enviado com sucesso! Aguarde a análise do administrador.");
    navigate("/");
  };

  return (
    <div className="form-container">
      <div className="form-left" style={{ backgroundColor: cor }}>
        <h2>Acesso Institucional</h2>
        <h1>Cadastre sua Universidade</h1>
        <p>
          Conecte sua universidade para publicar conteudos, divulgar eventos e
          se comunicar com seus estudantes de forma simples e organizada.
        </p>
        <img
          src="/imgs/universidade.jpg"
          alt="Cadastro de Universidade"
          className="form-img"
        />
      </div>
      <div className="form-right">
        <h3>Registro de Universidade</h3>
        <p>
          Preencha o formulario abaixo com os dados institucionais para
          cadastrar sua universidade e comecar a publicar conteudos na
          plataforma.
        </p>
        <UniversidadeForm
          cor={cor}
          setCor={setCor}
          onSuccess={handleSuccess}
          endpoint="/pedidos-cadastro"
        />
      </div>
    </div>
  );
};

export default CadastroUniversidade;
