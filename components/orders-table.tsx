type Order = {
  customer: string;
  order: string;
  price: string;
  deadline: string;
  status: string;
  stock: string;
};

export default function OrdersTable({ orders }: { orders: Order[] }) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-2xl font-bold">Užsakymai</h3>
        <input
          className="rounded-xl border border-slate-200 px-4 py-2 text-sm outline-none"
          placeholder="Ieškoti užsakymų..."
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-separate border-spacing-y-3">
          <thead>
            <tr className="text-left text-sm text-slate-500">
              <th className="pb-2">Užsakovas</th>
              <th className="pb-2">Užsakymas</th>
              <th className="pb-2">Kaina</th>
              <th className="pb-2">Terminas</th>
              <th className="pb-2">Statusas</th>
              <th className="pb-2">Atsargos</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={index} className="rounded-2xl bg-slate-50">
                <td className="rounded-l-2xl px-4 py-4 font-medium">{order.customer}</td>
                <td className="px-4 py-4">{order.order}</td>
                <td className="px-4 py-4">{order.price}</td>
                <td className="px-4 py-4">{order.deadline}</td>
                <td className="px-4 py-4">
                  <StatusBadge status={order.status} />
                </td>
                <td className="rounded-r-2xl px-4 py-4">{order.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Gautas: "bg-slate-200 text-slate-700",
    "Pradėtas vykdyti": "bg-blue-100 text-blue-700",
    "Paruoštas siųsti": "bg-green-100 text-green-700",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-sm font-medium ${
        styles[status] ?? "bg-slate-100 text-slate-700"
      }`}
    >
      {status}
    </span>
  );
}