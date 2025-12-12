import { useEffect, useState } from "react";

export default function SellerOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // Ambil seller yg login
    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!user || user.role !== "seller") return;

    // Ambil semua pesanan
    const stored = JSON.parse(localStorage.getItem("orderHistory") || "[]");

    // Filter sesuai username kantin seller
    const filtered = stored.filter(
      (o) => o.canteenUsername === user.username
    );

    // Urut terbaru dulu
    setOrders(filtered.reverse());
  }, []);

  if (orders.length === 0) {
    return (
      <div className="p-10 text-center">
        <p className="text-gray-600">Tidak ada pesanan masuk.</p>
      </div>
    );
  }

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">Pesanan Masuk</h1>

      <div className="space-y-4">
        {orders.map((o, i) => (
          <div key={i} className="border p-4 rounded-lg bg-gray-50 shadow">
            <p><b>Pembeli:</b> {o.buyer}</p>
            <p><b>Customer:</b> {o.customer.name} ({o.customer.phone})</p>
            <p><b>Catatan:</b> {o.customer.note || "-"}</p>

            <p><b>Menu:</b> {o.name}</p>
            <p><b>Qty:</b> {o.qty}</p>
            <p><b>Total:</b> Rp {o.total.toLocaleString()}</p>

            <p><b>Metode:</b> {o.paymentMethod}</p>
            <p><b>Tanggal:</b> {new Date(o.date).toLocaleString("id-ID")}</p>
            <p><b>Status:</b> {o.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
