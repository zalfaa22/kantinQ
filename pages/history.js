import { useEffect, useState } from "react";

export default function HistoryPage() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
    const refresh = () => loadHistory();
    window.addEventListener("orderUpdated", refresh);
    return () => window.removeEventListener("orderUpdated", refresh);
  }, []);

  const loadHistory = () => {
    const logged = JSON.parse(localStorage.getItem("loggedInUser") || "{}");
    const user = logged.username || null;
    const allOrders = JSON.parse(localStorage.getItem("orderHistory") || "[]");

    const filtered = allOrders.filter((order) => order.buyer === user);
    setHistory(filtered.reverse());
  };

  const markAsTaken = (orderId) => {
    let orders = JSON.parse(localStorage.getItem("orderHistory") || "[]");
    orders = orders.map((order) =>
      order.id === orderId ? { ...order, status: "Selesai" } : order
    );
    localStorage.setItem("orderHistory", JSON.stringify(orders));
    loadHistory();
  };

  const markAsCancelled = (orderId) => {
    let orders = JSON.parse(localStorage.getItem("orderHistory") || "[]");
    orders = orders.map((order) =>
      order.id === orderId ? { ...order, status: "Dibatalkan" } : order
    );
    localStorage.setItem("orderHistory", JSON.stringify(orders));
    loadHistory();
  };

  if (history.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500 text-lg">Belum ada riwayat transaksi</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 sm:px-6 md:px-12 pt-24">
      <h1 className="text-3xl sm:text-4xl font-extrabold mb-8 text-center text-gradient bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-400 bg-clip-text text-transparent">
        Riwayat Pesanan
      </h1>

      <div className="flex flex-wrap justify-center gap-6">
        {history.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 hover:scale-105 p-4 flex flex-row items-center gap-4 w-full sm:w-[400px] md:w-[450px] lg:w-[500px]"
          >
            {/* IMAGE */}
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden flex-shrink-0">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* DETAILS */}
            <div className="flex-1 flex flex-col gap-1">
              <h2 className="font-bold text-lg md:text-xl text-gray-900">
                {item.name}
              </h2>
              <p className="text-sm text-gray-600">
                Qty: <span className="font-semibold">{item.qty}</span>
              </p>
              <p className="text-sm text-gray-600">
                Total:{" "}
                <span className="font-semibold">
                  Rp {item.total.toLocaleString("id-ID")}
                </span>
              </p>
              <p className="text-xs text-gray-400">
                {new Date(item.date).toLocaleString("id-ID")}
              </p>

              {item.status === "Menunggu" && (
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => markAsCancelled(item.id)}
                    className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl transition"
                  >
                    Batalkan Pesanan
                  </button>
                </div>
              )}

              {item.status === "Ready" && (
                <button
                  onClick={() => markAsTaken(item.id)}
                  className="mt-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition"
                >
                  Ambil Pesanan
                </button>
              )}
            </div>

            {/* STATUS BADGE */}
            <div className="flex-shrink-0 ml-4">
              <span
                className={`px-3 py-1 text-sm font-bold rounded-full
                  ${
                    item.status === "Menunggu"
                      ? "bg-gray-200 text-gray-700"
                      : item.status === "Diproses"
                      ? "bg-yellow-200 text-yellow-800"
                      : item.status === "Ready"
                      ? "bg-blue-200 text-blue-800"
                      : item.status === "Dibatalkan"
                      ? "bg-red-200 text-red-800"
                      : "bg-green-200 text-green-800"
                  }`}
              >
                {item.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
