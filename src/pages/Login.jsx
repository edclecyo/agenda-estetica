import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [tipo, setTipo] = useState("cliente");

  const handleLogin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.email === email && u.senha === senha && u.tipo === tipo);

    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
      navigate("/dashboard");
    } else {
      alert("Email, senha ou tipo incorretos!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-primary to-secondary">
      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-primary mb-6">Login</h1>
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
          <input
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
          <div className="flex justify-between mt-2 mb-4">
            <label className={`flex items-center gap-2 cursor-pointer ${tipo === 'cliente' ? 'font-bold text-primary' : ''}`}>
              <input
                type="radio"
                name="tipo"
                value="cliente"
                checked={tipo === "cliente"}
                onChange={() => setTipo("cliente")}
                className="accent-primary"
              />
              Cliente
            </label>
            <label className={`flex items-center gap-2 cursor-pointer ${tipo === 'profissional' ? 'font-bold text-primary' : ''}`}>
              <input
                type="radio"
                name="tipo"
                value="profissional"
                checked={tipo === "profissional"}
                onChange={() => setTipo("profissional")}
                className="accent-primary"
              />
              Profissional
            </label>
          </div>
          <button
            type="submit"
            className="bg-primary text-white py-4 rounded-xl font-bold hover:bg-secondary transition"
          >
            Entrar
          </button>
          <p className="text-center text-gray-500 mt-4">
            Não tem conta? <span className="text-primary font-semibold cursor-pointer" onClick={() => navigate("/cadastro")}>Cadastre-se</span>
          </p>
        </form>
      </div>
    </div>
  );
}
