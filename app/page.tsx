import Sidebar from "../components/sidebar";
import OrdersTable from "../components/orders-table";
import StatCard from "../components/stat-card";
import { orders, stats } from "../data/mock-data";
export default function Home() {
  
  return (
    <div className="min-h-screen bg-[#f7f6f3] text-slate-800">
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Homepage</p>
                <h2 className="text-3xl font-bold">Užsakymų dashboard</h2>
              </div>

              <button className="rounded-2xl bg-green-700 px-5 py-3 font-medium text-white shadow hover:bg-green-800">
                + Naujas užsakymas
              </button>
            </div>

            <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-4">
              {stats.map((stat, index) => (
                <StatCard
                  key={index}
                  title={stat.title}
                  value={stat.value}
                  note={stat.note}
                />
              ))}
</div>

            <div className="mb-8 rounded-2xl border border-amber-200 bg-amber-50 p-4">
              <p className="font-medium text-amber-900">Priminimai</p>
              <p className="mt-1 text-sm text-amber-800">
                Siūlai YarnArt Jeans rožinė 89 – liko 1 vnt. • Webhook: LP Express
                pristatymas – terminai gali keistis.
              </p>
            </div>
            <OrdersTable orders={orders} />
          </div>
        </main>
      </div>
    </div>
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

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Gautas: "bg-slate-200 text-slate-700",
    "Pradėtas vykdyti": "bg-blue-100 text-blue-700",
    "Paruoštas siųsti": "bg-green-100 text-green-700",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-sm font-medium ${styles[status] ?? "bg-slate-100 text-slate-700"}`}>
      {status}
    </span>
  );
}