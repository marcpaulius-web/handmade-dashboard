export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-[#e8e3db] bg-[#fffdf9] p-6">
      <h1 className="mb-8 text-2xl font-bold">Mezgimo Dirbtuvės</h1>

      <nav className="space-y-2">
        <MenuItem label="Pagrindinis" active />
        <MenuItem label="Užsakymai" />
        <MenuItem label="Inventorius" />
        <MenuItem label="Projektai" />
        <MenuItem label="Priminimai" />
        <MenuItem label="Profilis ir kainos" />
        <MenuItem label="Statistika" />
      </nav>
    </aside>
  );
}

function MenuItem({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <div
      className={`rounded-2xl px-4 py-3 font-medium ${
        active ? "bg-green-100 text-green-900" : "text-slate-700 hover:bg-slate-100"
      }`}
    >
      {label}
    </div>
  );
}