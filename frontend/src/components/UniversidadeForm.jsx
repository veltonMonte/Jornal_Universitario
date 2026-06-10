import React, { useState } from "react";
import { usePost } from "../hooks/usePost";

const UniversidadeForm = ({ onSuccess, corPrimaria = "#1D4ED8", setCor, cor, endpoint = "/universidades" }) => {
  const { postData, loading, error: apiError } = usePost(endpoint);
  const [form, setForm] = useState({
    nome: "",
    email: "",
    cnpj: "",
    senha: "",
    senhaConfirmacao: "",
    sigla: "",
    cidade: "",
    estado: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.senha !== form.senhaConfirmacao) {
      alert("As senhas nao coincidem!");
      return;
    }

    const payload = {
      nome: form.nome,
      sigla: form.sigla,
      cidade: form.cidade,
      estado: form.estado,
      cnpj: form.cnpj,
      email: form.email,
      senha: form.senha,
      corHex: cor,
    };

    try {
      await postData(payload);
      if (onSuccess) {
        onSuccess();
      } else {
        alert("Universidade cadastrada com sucesso!");
      }
    } catch (err) {
      console.error("Erro na submissao:", err);
    }
  };

  const coresPaleta = [
    { nome: "cinza",    hex: "#808080" },
    { nome: "azul",    hex: "#1D4ED8" },
    { nome: "roxo",    hex: "#7C3AED" },
    { nome: "verde",   hex: "#16A34A" },
    { nome: "preto",   hex: "#111827" },
    { nome: "amarelo", hex: "#CA8A04" },
  ];

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
      {apiError && (
        <p style={{ color: "red" }}>Erro ao salvar. Verifique a conexao.</p>
      )}
      <input
        name="nome"
        placeholder="Nome da Instituicao"
        onChange={handleChange}
        required
        style={inputStyle}
      />
      <input
        name="sigla"
        placeholder="Sigla (ex: UFC, UNIFOR)"
        maxLength={10}
        onChange={handleChange}
        required
        style={inputStyle}
      />
      <input
        name="cidade"
        placeholder="Cidade"
        onChange={handleChange}
        required
        style={inputStyle}
      />
      <input
        name="estado"
        placeholder="Estado (ex: CE)"
        maxLength={2}
        onChange={handleChange}
        required
        style={inputStyle}
      />
      <input
        name="email"
        type="email"
        placeholder="Email do Administrador"
        onChange={handleChange}
        required
        style={inputStyle}
      />
      <input
        name="cnpj"
        placeholder="CNPJ / Id institucional"
        onChange={handleChange}
        required
        style={inputStyle}
      />
      <input
        name="senha"
        type="password"
        placeholder="Criar Senha"
        onChange={handleChange}
        required
        style={inputStyle}
      />
      <input
        name="senhaConfirmacao"
        type="password"
        placeholder="Confirmar senha"
        onChange={handleChange}
        required
        style={inputStyle}
      />

      <div className="color-buttons" style={{ display: "flex", gap: "10px", marginBottom: "1rem" }}>
        {coresPaleta.map(({ nome, hex }) => (
          <button
            key={nome}
            type="button"
            title={nome}
            style={{
              backgroundColor: hex,
              width: "30px",
              height: "30px",
              borderRadius: "50%",
              border: cor === hex ? "3px solid #000" : "none",
              cursor: "pointer",
              outline: "none"
            }}
            onClick={() => setCor(hex)}
          />
        ))}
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
        {loading ? "Salvando..." : "Finalizar Cadastro"}
      </button>
    </form>
  );
};

const inputStyle = {
  width: "100%",
  padding: "0.7rem 1rem",
  border: "1px solid #d1d5db",
  borderRadius: "8px",
  fontSize: "0.95rem",
  boxSizing: "border-box",
};

export default UniversidadeForm;
