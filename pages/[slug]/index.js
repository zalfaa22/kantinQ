import Image from "next/image";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import data from "../../data";
import { Plus } from "../../components/Plus";
import { Minus } from "../../components/Minus";

function getMergedItems(id) {
  const serverData = data;
  const localData = JSON.parse(localStorage.getItem("menus") || "[]");

  const merged = serverData.map(server => {
    const local = localData.find(l => l.id === server.id);
    return local ? local : server;
  });

  merged.push(
    ...localData.filter(local =>
      !serverData.some(server => server.id === local.id)
    )
  );

  return merged.filter(item => item.isDeleted !== true)
               .find(e => e.id === Number(id)) || null;
}

function Detail() {
  const router = useRouter();
  const { slug } = router.query;
  const [barang, setBarang] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!slug) return;
    setBarang(getMergedItems(slug));
  }, [slug]);

  if (!barang) return <div className="flex items-center justify-center text-gray-500">Item not found</div>;

  return (
    <main className="pt-36 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-6">

        {/* LEFT IMAGE */}
        <div className="flex-1 rounded-xl overflow-hidden shadow-md bg-white hover:shadow-lg transition">
          <img
            src={barang.detail}
            alt={barang.name}
            className="w-full h-64 sm:h-72 md:h-80 object-cover transform hover:scale-105 transition duration-500"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex-1 bg-white p-5 sm:p-6 rounded-xl shadow-inner">
          <span className="uppercase tracking-widest text-xs text-gray-400 font-semibold">{barang.category}</span>

          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-gray-900">{barang.name}</h1>

          <p className="mt-3 text-gray-600 text-sm sm:text-base">{barang.description}</p>

          <p className="mt-5 text-xl sm:text-2xl font-extrabold text-red-600">Rp {barang.price.toLocaleString("id-ID")}</p>

          {/* QUANTITY */}
          <div className="mt-4 flex items-center space-x-3">
            <p className="text-gray-500 font-semibold">Quantity:</p>
            <div className="flex items-center border rounded-lg px-2 py-1 space-x-3">
              <button
                onClick={() => setQty(prev => Math.max(prev - 1, 1))}
                disabled={qty <= 1}
                className="disabled:opacity-50 disabled:cursor-not-allowed hover:bg-rose-100 hover:text-rose-500 rounded-md p-1 transition"
              >
                <Minus />
              </button>
              <span className="font-semibold text-lg">{qty}</span>
              <button
                onClick={() => setQty(prev => prev + 1)}
                className="hover:bg-green-100 hover:text-green-500 rounded-md p-1 transition"
              >
                <Plus />
              </button>
            </div>
          </div>

          {/* ADD TO CART BUTTON */}
          <button
            onClick={() => router.push(`/payment?id=${barang.id}&qty=${qty}`)}
            className="mt-5 w-full bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400 text-white py-3 rounded-lg font-semibold hover:scale-105 transform transition-all flex justify-center items-center gap-2 text-sm"
          >
            <Image src="/icon-cart.svg" width={16} height={16} alt="Cart Icon" />
            Pesan Sekarang ({qty})
          </button>
        </div>

      </div>
    </main>
  );
}

export default Detail;
