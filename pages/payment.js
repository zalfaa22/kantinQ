import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import data from "../data.json";

function getMergedItem(id) {
  // Ambil data server
  const serverData = data;

  // Ambil data lokal
  const localData =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("menus") || "[]")
      : [];

  // 1. Prioritaskan item lokal
  const merged = serverData.map((server) => {
    const local = localData.find((l) => l.id === server.id);
    return local ? local : server;
  });

  // 2. Tambahkan menu baru (yang tidak ada di server)
  merged.push(
    ...localData.filter(
      (local) => !serverData.some((server) => server.id === local.id)
    )
  );

  // 3. Hilangkan soft-deleted
  const visible = merged.filter((item) => item.isDeleted !== true);

  // 4. Cari item berdasarkan ID
  return visible.find((e) => e.id === Number(id)) || null;
}

export default function PaymentPage() {
  const router = useRouter();
  const { id, qty } = router.query;

  const [barang, setBarang] = useState(null);
  const [quantity, setQuantity] = useState(Number(qty) || 1);

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    note: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("qris");

  // Load barang dari data + localStorage
  useEffect(() => {
    if (!id) return;
    setBarang(getMergedItem(id));
  }, [id]);

  if (!barang) {
    return <div className="p-6">Item tidak ditemukan.</div>;
  }

  const totalPrice = barang.price * quantity;

  // -----------------------
  // HANDLE PEMBAYARAN
  // -----------------------
  const handlePay = () => {
    if (typeof window !== "undefined") {
      const logged = JSON.parse(localStorage.getItem("loggedInUser") || "{}");
      const buyer = logged.username || null;
      const history = JSON.parse(localStorage.getItem("orderHistory") || "[]");

      history.push({
        id: Date.now(),
        id_barang: barang.id,
        name: barang.name,
        qty: quantity,
        price: barang.price,
        total: totalPrice,
        image: barang.image,
        prepTime: barang.prepTime,
        canteenName: barang.canteenName,
        canteenUsername: barang.canteenUsername,

        buyer, // PEMBELI
        seller: barang.canteenUsername, // PENJUAL
        customer,
        paymentMethod,

        date: new Date().toISOString(),
        status: "Menunggu",
      });

      localStorage.setItem("orderHistory", JSON.stringify(history));
    }

    alert("Pembayaran berhasil!");
    router.push("/history");
  };

  return (
    <main className="min-h-screen bg-gray-100 pt-32 pb-10">
      <div className="max-w-3xl mx-auto bg-white shadow-md rounded-xl p-6">
        <h1 className="text-2xl font-bold mb-6">Pembayaran</h1>

        {/* RINGKASAN */}
        <div className="mb-8">
          <h2 className="font-semibold text-lg mb-3">Ringkasan Pesanan</h2>

          <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg">
            <img
              src={`/${barang.image}`}
              className="w-20 h-20 rounded-lg object-cover"
              alt={barang.name}
            />

            <div className="flex flex-col">
              <p className="font-semibold text-lg">{barang.name}</p>
              <p className="text-sm text-gray-500">
                {quantity} × Rp {barang.price.toLocaleString()}
              </p>
              <p className="font-bold mt-2">
                Total: Rp {totalPrice.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* DATA PEMESAN */}
        <div className="mb-8">
          <h2 className="font-semibold text-lg mb-3">Data Pemesan</h2>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Nama lengkap"
              className="w-full border p-3 rounded-lg"
              value={customer.name}
              onChange={(e) =>
                setCustomer({ ...customer, name: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="No. HP"
              className="w-full border p-3 rounded-lg"
              value={customer.phone}
              onChange={(e) =>
                setCustomer({ ...customer, phone: e.target.value })
              }
            />

            <textarea
              placeholder="Catatan tambahan (opsional)"
              className="w-full border p-3 rounded-lg h-24"
              value={customer.note}
              onChange={(e) =>
                setCustomer({ ...customer, note: e.target.value })
              }
            />
          </div>
        </div>

        {/* METODE PEMBAYARAN */}
        <div className="mb-8">
          <h2 className="font-semibold text-lg mb-3">Metode Pembayaran</h2>

          <div className="space-y-3">
            {[
              { value: "qris", label: "QRIS" },
              { value: "bank", label: "Transfer Bank" },
              { value: "ewallet", label: "E-Wallet (Dana/OVO/Gopay)" },
              { value: "cod", label: "Cash on Delivery" },
            ].map((method) => (
              <div key={method.value}>
                <label className="flex items-center gap-3 cursor-pointer p-3 border rounded-lg hover:bg-gray-50">
                  <input
                    type="radio"
                    name="payment"
                    value={method.value}
                    checked={paymentMethod === method.value}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  {method.label}
                </label>

                {/* Deskripsi / hiasan */}
                {paymentMethod === method.value && (
                  <div className="mt-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
                    {method.value === "qris" && (
                      <div className="flex flex-col items-center">
                        <p className="text-sm mb-2">
                          Scan QR ini untuk membayar:
                        </p>
                        <img
                          src="/qris-sample.png"
                          alt="QRIS"
                          className="w-32 h-32"
                        />
                      </div>
                    )}
                    {method.value === "bank" && (
                      <div>
                        <p className="text-sm">Transfer ke rekening berikut:</p>
                        <p className="font-semibold mt-1">
                          BCA 123-456-7890 a.n. KantinQ
                        </p>
                      </div>
                    )}
                    {method.value === "ewallet" && (
                      <div className="space-y-2">
                        <p className="text-sm">
                          Bayar melalui E-Wallet (Dana / OVO / Gopay):
                        </p>
                        <ul className="list-disc list-inside text-sm text-gray-600">
                          <li>Dana: 0812-3456-7890 a.n. KantinQ</li>
                          <li>OVO: 0812-3456-7890 a.n. KantinQ</li>
                          <li>Gopay: 0812-3456-7890 a.n. KantinQ</li>
                        </ul>
                        <div className="flex gap-3 mt-1">
                          <img
                            src="/dana.png"
                            alt="Dana"
                            className="w-10 h-10"
                          />
                          <img src="/ovo.png" alt="OVO" className="w-10 h-10" />
                          <img
                            src="/gopay.png"
                            alt="Gopay"
                            className="w-10 h-10"
                          />
                        </div>
                      </div>
                    )}

                    {method.value === "cod" && (
                      <div>
                        <p className="text-sm">
                          Bayar tunai saat pesanan diterima.
                        </p>
                        <img
                          src="/cash.png"
                          alt="Cash"
                          className="w-12 h-12 mt-1"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* BUTTON */}
        <button
          onClick={handlePay}
          className="w-full bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800"
        >
          Bayar Sekarang
        </button>
      </div>
    </main>
  );
}
