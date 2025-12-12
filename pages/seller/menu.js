"use client";
import { useEffect, useState } from "react";

export default function KelolaMenu() {
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const emptyForm = {
    name: "",
    price: "",
    description: "",
    stockStatus: "Ready",
    image: "",
    category: "",
    canteenUsername: "",
    canteenName: "",
    isDeleted: false,
  };

  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    async function loadData() {
      const res = await fetch(
        "https://api.jsonbin.io/v3/b/6937b1faae596e708f8ce6fe"
      );
      const data = await res.json();

      const logged = JSON.parse(localStorage.getItem("loggedInUser") || "{}");
      const seller = logged.username;

      const serverMenus = data.record.filter(
        (item) => item.canteenUsername === seller
      );

      const localEdits = JSON.parse(localStorage.getItem("menus") || "[]");

      const combined = serverMenus.map((serverItem) => {
        const edit = localEdits.find((local) => local.id === serverItem.id);
        return edit ? edit : serverItem;
      });

      combined.push(
        ...localEdits.filter(
          (local) => !serverMenus.some((server) => server.id === local.id)
        )
      );

      const visibleMenus = combined.filter((item) => item.isDeleted !== true);

      setMenus(visibleMenus);
      setLoading(false);
    }

    loadData();
  }, []);

  function openAddForm() {
    const logged = JSON.parse(localStorage.getItem("loggedInUser") || "{}");

    setEditItem(null);
    setFormData({
      ...emptyForm,
      canteenUsername: logged.username,
      canteenName: logged.canteenName,
    });
    setShowForm(true);
  }

  function openEditForm(item) {
    setEditItem(item);
    setFormData(item);
    setShowForm(true);
  }

  function handleSubmit(e) {
    e.preventDefault();

    let updated = [];

    if (editItem) {
      updated = menus.map((m) => (m.id === editItem.id ? formData : m));
    } else {
      updated = [
        ...menus,
        {
          ...formData,
          id: Date.now(),
        },
      ];
    }

    setMenus(updated);
    localStorage.setItem("menus", JSON.stringify(updated));

    setShowForm(false);
  }

  function handleDelete(id) {
    if (!confirm("Yakin ingin menghapus menu ini?")) return;

    const updated = menus.map((item) =>
      item.id === id ? { ...item, isDeleted: true } : item
    );

    setMenus(updated);
    localStorage.setItem("menus", JSON.stringify(updated));
  }

  return (
    <main className="p-6 pt-32 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-extrabold text-center text-gradient bg-gradient-to-r from-pink-500 via-red-600 to-yellow-600 bg-clip-text text-transparent">
          Kelola Menu
        </h1>
        <button
          onClick={openAddForm}
          className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white rounded-xl shadow-md transition"
        >
          + Tambah Menu
        </button>
      </div>

      {menus.length === 0 ? (
        <p className="text-gray-500 text-center mt-10 text-lg">
          Belum ada menu.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {menus
            .filter((item) => !item.isDeleted)
            .map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition flex items-center gap-4 p-4 border border-gray-200"
              >
                <img
                  src={
                    item.image.startsWith("http")
                      ? item.image
                      : `/${item.image}`
                  }
                  className="w-28 h-28 rounded-xl object-cover border"
                />

                <div className="flex-1">
                  <h2 className="font-bold text-lg text-gray-800">{item.name}</h2>
                  <p className="text-gray-600 mt-1">Rp {item.price}</p>
                  <p className="text-sm mt-1 text-green-600 font-semibold">
                    {item.stockStatus}
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => openEditForm(item)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-sm transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl shadow-sm transition"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}
        </div>
      )}

      {/* FORM POPUP */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-2xl w-96 shadow-lg"
          >
            <h2 className="text-xl font-bold mb-4 text-gray-800">
              {editItem ? "Edit Menu" : "Tambah Menu"}
            </h2>

            <label className="block text-sm font-medium text-gray-700">Nama</label>
            <input
              className="w-full border border-gray-300 px-3 py-2 rounded-lg mb-3 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />

            <label className="block text-sm font-medium text-gray-700">Harga</label>
            <input
              type="number"
              className="w-full border border-gray-300 px-3 py-2 rounded-lg mb-3 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
            />

            <label className="block text-sm font-medium text-gray-700">Deskripsi</label>
            <input
              className="w-full border border-gray-300 px-3 py-2 rounded-lg mb-3 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />

            <label className="block text-sm font-medium text-gray-700">Gambar (URL)</label>
            <input
              className="w-full border border-gray-300 px-3 py-2 rounded-lg mb-3 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              value={formData.image}
              onChange={(e) =>
                setFormData({ ...formData, image: e.target.value })
              }
            />

            <label className="block text-sm font-medium text-gray-700">Kategori</label>
            <select
              className="w-full border border-gray-300 px-3 py-2 rounded-lg mb-4 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              value={formData.category || ""}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
            >
              <option value="">-- Pilih Kategori --</option>
              <option value="Makanan">Makanan</option>
              <option value="Minuman">Minuman</option>
            </select>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-semibold transition"
            >
              Simpan
            </button>

            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="w-full mt-3 bg-gray-400 hover:bg-gray-500 text-white py-2 rounded-xl font-semibold transition"
            >
              Batal
            </button>
          </form>
        </div>
      )}
    </main>
  );
}
