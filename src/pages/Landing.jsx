import { useNavigate } from "react-router-dom";
export default function Landing(){
  const nav = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-r from-primary to-secondary flex items-center">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-8">
        <div className="text-white max-w-lg">
          <h1 className="text-4xl font-bold mb-4">Agenda Estética — organize sua rotina</h1>
          <p className="mb-6">Calendário visual, lista de clientes, relatórios e muito mais.</p>
          <div className="flex gap-3">
            <button onClick={()=>nav("/cadastro")} className="bg-white text-primary px-6 py-3 rounded-xl">Cadastrar</button>
            <button onClick={()=>nav("/")} className="px-6 py-3 border border-white rounded-xl">Entrar</button>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-xl w-full max-w-md">
          <img src="/src/assets/logo.svg" alt="logo" />
          <p className="text-gray-500 mt-4">Comece agora — crie sua conta em segundos.</p>
        </div>
      </div>
    </div>
  );
}
