import Header from "../components/Header";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const clientes =
    JSON.parse(localStorage.getItem(`clientes_${user.email}`) || "[]");

  const agenda =
    JSON.parse(localStorage.getItem(`agenda_${user.email}`) || "[]");

  return (
    <div className="p-6 bg-light min-h-screen">
      <Header title={`Bem-vindo, ${user.nome}`} />

      {user.tipo === "profissional" ? (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <h2 className="font-bold text-xl">Total Clientes</h2>
            <p className="text-primary text-3xl mt-2">{clientes.length}</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <h2 className="font-bold text-xl">Agendamentos Hoje</h2>
            <p className="text-secondary text-3xl mt-2">{agenda.length}</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <h2 className="font-bold text-xl">Próximo horário</h2>
            <p className="text-green-600 text-3xl mt-2">
              {agenda[0] ? agenda[0].hora : "--:--"}
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-lg p-6 mt-6 text-center">
          <h2 className="font-bold text-xl">Seu Painel</h2>
          <p className="text-gray-600 mt-3">
            Bem-vindo! Aqui você acompanha seus agendamentos.
          </p>
        </div>
      )}
    </div>
  );
}
