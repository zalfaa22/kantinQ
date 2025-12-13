import { useEffect, useState } from "react";

export default function SellerOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    const logged = JSON.parse(localStorage.getItem("loggedInUser") || "{}");
    const seller = logged.username || null;

    const allOrders = JSON.parse(localStorage.getItem("orderHistory") || "[]");

    const filtered = allOrders.filter((order) => order.seller === seller);

    setOrders(filtered.reverse());
  };

  const updateOrderStatus = (orderId, newStatus) => {
    let allOrders = JSON.parse(localStorage.getItem("orderHistory") || "[]");

    const updatedOrders = allOrders.map((order) =>
      order.id === orderId ? { ...order, status: newStatus } : order
    );

    localStorage.setItem("orderHistory", JSON.stringify(updatedOrders));

    window.dispatchEvent(new Event("orderUpdated"));

    loadOrders();
  };

  if (orders.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-24">
        <p className="text-gray-500 text-lg">Belum ada pesanan masuk</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-5 pt-20">
      <h1 className="pt-10 text-3xl font-extrabold mb-8 text-center text-gradient bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400 bg-clip-text text-transparent">
        Pesanan Masuk
      </h1>

      <div className="space-y-6">
        {orders.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row items-center sm:items-start justify-between bg-white rounded-2xl shadow-lg hover:shadow-xl transition p-5 gap-4"
          >
            {/* IMAGE */}
            <div className="w-full sm:w-28 h-28 rounded-xl overflow-hidden flex-shrink-0">
              <img
                src={`/${item.image}`}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* DETAILS */}
            <div className="flex-1 flex flex-col gap-1 sm:gap-2">
              <h2 className="font-bold text-lg md:text-xl text-gray-800">
                {item.name}
              </h2>
              <p className="text-sm text-gray-600">
                Qty: <span className="font-semibold">{item.qty}</span>
              </p>
              <p className="text-sm font-semibold text-gray-700">
                Total: Rp {item.total.toLocaleString()}
              </p>
              <p className="text-xs text-gray-400">
                {new Date(item.date).toLocaleString("id-ID")}
              </p>

              <p className="text-sm text-gray-700 mt-1">
                Pembeli: <b>{item.customer?.name}</b>
              </p>

              <p className="text-sm mt-1 italic text-gray-500">
                Catatan: {item.customer?.note || "-"}
              </p>

              {/* BUTTON STATUS */}
              <div className="mt-3 flex flex-wrap gap-2">
                {item.status === "Menunggu" && (
                  <button
                    onClick={() => updateOrderStatus(item.id, "Diproses")}
                    className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl transition"
                  >
                    Mulai Proses
                  </button>
                )}

                {item.status === "Diproses" && (
                  <button
                    onClick={() => updateOrderStatus(item.id, "Ready")}
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition"
                  >
                    Tandai Sudah Jadi
                  </button>
                )}

                {item.status === "Ready" && (
                  <span className="text-green-700 font-bold px-3 py-1 rounded-full bg-green-100">
                    ✔ Siap Diambil
                  </span>
                )}
              </div>
            </div>

            {/* BADGE STATUS */}
            <div className="mt-2 sm:mt-0 sm:ml-4 flex-shrink-0">
              <span
                className={`px-4 py-1 text-sm font-bold rounded-full 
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
