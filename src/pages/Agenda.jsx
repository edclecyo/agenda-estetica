import { useState, useEffect } from "react";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import ptBR from "date-fns/locale/pt-BR";
import Header from "../components/Header";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { motion } from "framer-motion";

const locales = { "pt-BR": ptBR };
const localizer = dateFnsLocalizer({ format, parse, startOfWeek, getDay, locales });

export default function Agenda() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [events, setEvents] = useState([]);
  const [cliente, setCliente] = useState("");
  const [hora, setHora] = useState("");
  const [showQuick, setShowQuick] = useState(false);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem(`agenda_${user.email}`) || "[]");
    // transformar strings em Date
    setEvents(data.map(e => ({ ...e, start: new Date(e.start), end: new Date(e.end) })));
  }, [user.email]);

  const addEvent = () => {
    if (!cliente || !hora) return;
    const [hour, minute] = hora.split(":").map(Number);
    const start = new Date();
    start.setHours(hour, minute, 0, 0);
    const end = new Date(start.getTime() + 60 * 60 * 1000);
    const novo = { id: Date.now(), title: cliente, start, end, cliente };
    const updated = [...events, novo];
    setEvents(updated);
    localStorage.setItem(`agenda_${user.email}`, JSON.stringify(updated));
    setCliente(""); setHora("");
  };

  const onSelectEvent = (ev) => {
    if (confirm(`Excluir agendamento de ${ev.title}?`)) {
      const updated = events.filter(e => e.id !== ev.id);
      setEvents(updated);
      localStorage.setItem(`agenda_${user.email}`, JSON.stringify(updated));
    }
  };

  return (
    <div className="p-6 bg-light min-h-screen">
      <Header title="Agenda" />
      {user.tipo !== "profissional" ? (
        <div className="mt-6 bg-white p-6 rounded-2xl shadow-lg">Acesso restrito.</div>
      ) : (
        <>
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-6 bg-white p-4 rounded-2xl shadow-lg">
            <div className="flex gap-3 flex-wrap">
              <input placeholder="Nome do cliente" value={cliente} onChange={(e)=>setCliente(e.target.value)} className="p-3 border rounded-xl flex-1 min-w-[200px]"/>
              <input type="time" value={hora} onChange={(e)=>setHora(e.target.value)} className="p-3 border rounded-xl w-40"/>
              <button onClick={addEvent} className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-xl">Adicionar</button>
              <button onClick={()=>setShowQuick(!showQuick)} className="px-4 py-3 border rounded-xl">Atalhos</button>
            </div>
            {showQuick && (
              <div className="mt-3 flex gap-2">
                <button onClick={() => { setCliente("Corte rápido"); setHora("10:00"); }} className="px-3 py-2 bg-gray-100 rounded">Corte 10:00</button>
                <button onClick={() => { setCliente("Manicure"); setHora("11:00"); }} className="px-3 py-2 bg-gray-100 rounded">Manicure 11:00</button>
              </div>
            )}
          </motion.div>

          <div className="mt-6 bg-white p-4 rounded-2xl shadow-lg">
            <Calendar
              localizer={localizer}
              events={events}
              startAccessor="start"
              endAccessor="end"
              style={{ height: 560 }}
              onSelectEvent={onSelectEvent}
              popup
            />
          </div>
        </>
      )}
    </div>
  );
}
