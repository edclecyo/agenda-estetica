export default function Header({ title }) {
  return (
    <div className="bg-white shadow-md p-6 rounded-b-2xl">
      <h1 className="text-3xl font-bold text-primary">{title}</h1>
    </div>
  );
}
