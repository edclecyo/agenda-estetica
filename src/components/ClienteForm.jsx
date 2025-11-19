export default function ClienteForm({ onAdd }) {
  const handleAdd = (e) => {
    e.preventDefault();
    const nome = e.target.nome.value;
    const telefone = e.target.telefone.value;
    if (!nome || !telefone) return;
    onAdd({ nome, telefone });
    e.target.reset();
  };

  return (
    <form onSubmit={handleAdd} className="flex gap-2 mb-4">
      <input name="nome" placeholder="Nome" className="p-2 border rounded" />
      <input name="telefone" placeholder="Telefone" className="p-2 border rounded" />
      <button type="submit" className="bg-blue-500 text-white px-4 rounded">Adicionar</button>
    </form>
  );
}
