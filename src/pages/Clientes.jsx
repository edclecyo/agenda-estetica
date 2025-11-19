import { useState, useEffect, useMemo } from "react";
import Header from "../components/Header";

export default function Clientes() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [clientes, setClientes] = useState([]);
  const [q, setQ] = useState("");
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [filtro, setFiltro] = useState("todos");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem(`clientes_${user.email}`) || "[]");
    setClientes(data);
  }, [user.email]);

  const addCliente = () => {
    if (!nome || !telefone) return;
    const novo = { id: Date.now(), nome, telefone };
    const updated = [novo, ...clientes];
    setClientes(updated);
    localStorage.setItem(`clientes_${user.email}`, JSON.stringify(updated));
    setNome(""); setTelefone("");
  };

  const filtered = useMemo(() => {
    return clientes.filter(c => {
      if (filtro !== "todos") {
        // exemplo: filtro futuro por tag/especialidade
      }
      return c.nome.toLowerCase().includes(q.toLowerCase()) || c.telefone.includes(q);
    });
  }, [clientes, q, filtro]);

  return (
    <div className="p-6 bg-light min-h-screen">
      <Header title="Clientes" />
      {user.tipo !== "profissional" ? (
        <div className="mt-6 bg-white p-6 rounded-2xl shadow-lg text-center">Acesso restrito</div>
      ) : (
        <>
          <div className="mt-6 flex gap-3 mb-4">
            <input value={nome} onChange={e => setNome(e.target.value)} placeholder="Nome" className="p-3 border rounded-xl flex-1"/>
            <input value={telefone} onChange={e => setTelefone(e.target.value)} placeholder="Telefone" className="p-3 border rounded-xl w-44"/>
            <button onClick={addCliente} className="bg-primary text-white px-6 py-3 rounded-xl">Adicionar</button>
          </div>

          <div className="flex gap-3 items-center mb-4">
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Buscar nome ou telefone" className="p-3 border rounded-xl flex-1"/>
            <select value={filtro} onChange={e=>setFiltro(e.target.value)} className="p-3 border rounded-xl">
              <option value="todos">Todos</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(c => (
              <div key={c.id} className="bg-white p-4 rounded-2xl shadow flex justify-between items-center">
                <div>
                  <p className="font-bold text-primary">{c.nome}</p>
                  <p className="text-gray-500">{c.telefone}</p>
                </div>
                <button onClick={() => {
                  const updated = clientes.filter(x => x.id !== c.id);
                  setClientes(updated);
                  localStorage.setItem(`clientes_${user.email}`, JSON.stringify(updated));
                }} className="text-red-500">X</button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
