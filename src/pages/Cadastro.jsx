import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Cadastro() {
  const navigate = useNavigate();
  const [tipo, setTipo] = useState("cliente");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [telefone, setTelefone] = useState("");
  const [especialidade, setEspecialidade] = useState("");

  const handleCadastro = (e) => {
    e.preventDefault();

    if (!nome || !email || !senha || !telefone) {
      alert("Preencha todos os campos!");
      return;
    }

    if (tipo === "profissional" && !especialidade) {
      alert("Profissionais precisam informar a especialidade!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (users.some((u) => u.email === email)) {
      alert("Email já cadastrado!");
      return;
    }

    const novoUsuario = {
      nome,
      email,
      senha,
      telefone,
      tipo,
      especialidade: tipo === "profissional" ? especialidade : "",
    };

    users.push(novoUsuario);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Cadastro realizado com sucesso!");
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-primary to-secondary">
      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-primary mb-6">
          Cadastro
        </h1>

        <form onSubmit={handleCadastro} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Nome completo"
            className="p-4 border rounded-xl"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          <input
            type="email"
            placeholder="E-mail"
            className="p-4 border rounded-xl"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Senha"
            className="p-4 border rounded-xl"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />

          <input
            type="text"
            placeholder="Telefone"
            className="p-4 border rounded-xl"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
          />

          <div className="flex justify-between mt-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="tipo"
                value="cliente"
                checked={tipo === "cliente"}
                onChange={() => setTipo("cliente")}
              />
              Cliente
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="tipo"
                value="profissional"
                checked={tipo === "profissional"}
                onChange={() => setTipo("profissional")}
              />
              Profissional
            </label>
          </div>

          {tipo === "profissional" && (
            <input
              type="text"
              placeholder="Especialidade"
              className="p-4 border rounded-xl"
              value={especialidade}
              onChange={(e) => setEspecialidade(e.target.value)}
            />
          )}

          <button
            type="submit"
            className="bg-primary text-white py-4 rounded-xl font-bold hover:bg-secondary transition"
          >
            Cadastrar
          </button>

          <p className="text-center text-gray-500 mt-4">
            Já tem conta?{" "}
            <span
              className="text-primary font-semibold cursor-pointer"
              onClick={() => navigate("/")}
            >
              Faça login
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}
