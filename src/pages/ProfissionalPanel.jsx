import { useMemo } from "react";
import Header from "../components/Header";

export default function ProfissionalPanel() {
  const user = JSON.parse(localStorage.getItem("user"));
  const events = JSON.parse(localStorage.getItem(`agenda_${user.email}`) || "[]");

  // lucro simulado: cada agendamento = R$80
  const total = events.length * 80;

  const clientesUnicos = [...new Set(events.map(e => e.title))].length;

  const porDia = useMemo(() => {
    // agrupa por data simples (YYYY-MM-DD)
    const map = {};
    events.forEach(ev => {
      const d = new Date(ev.start || ev.startDate).toISOString().slice(0,10);
      map[d] = (map[d]||0)+1;
    });
    return map;
  }, [events]);

  return (
    <div className="p-6 bg-light min-h-screen">
      <Header title="Painel Profissional" />
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded-2xl shadow text-center">
          <h3 className="font-bold">Ganhos (estimado)</h3>
          <p className="text-2xl text-primary mt-2">R$ {total}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow text-center">
          <h3 className="font-bold">Agendamentos</h3>
          <p className="text-2xl text-secondary mt-2">{events.length}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow text-center">
          <h3 className="font-bold">Clientes únicos</h3>
          <p className="text-2xl text-success mt-2">{clientesUnicos}</p>
        </div>
      </div>

      <div className="mt-6 bg-white p-4 rounded-2xl shadow">
        <h4 className="font-bold mb-3">Agendamentos por dia</h4>
        <pre className="text-sm text-gray-600">{JSON.stringify(porDia, null, 2)}</pre>
      </div>
    </div>
  );
}
