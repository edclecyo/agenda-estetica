import { useState, useEffect } from "react";
import Header from "../components/Header";

export default function ClienteArea() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem(`agenda_${user.email}`) || "[]");
    setEvents(data);
  }, [user.email]);

  return (
    <div className="p-6 bg-light min-h-screen">
      <Header title="Minha Conta" />
      <div className="mt-6 bg-white p-6 rounded-2xl shadow">
        <h3 className="font-bold">Seus agendamentos</h3>
        {events.length === 0 ? <p className="text-gray-500 mt-3">Nenhum agendamento</p> : (
          <ul className="mt-3 space-y-2">
            {events.map(ev => (
              <li key={ev.id} className="p-3 border rounded">{ev.title} — {new Date(ev.start).toLocaleString()}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
