import React, { useEffect, useState } from "react";
import Link from "next/link";

function Card() {
  const [keyword, setKeyword] = useState("");
  const [hasilFilter, setHasilfilter] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [data, setData] = useState([]);

  const handlefilter = () => {
    const filterData = data.filter((e) => {
      return e.category?.toLowerCase().includes(keyword.toLowerCase());
    });
    setHasilfilter(filterData);
  };

  useEffect(() => {
    handlefilter();
  }, [data, keyword]);

  function getFiltered(filtered) {
    if (filtered === 0) {
      return "Barang Tidak Ada";
    } else {
      return filtered + " Products ";
    }
  }

  useEffect(() => {
    async function loadData() {
      const response = await fetch(
        "https://api.jsonbin.io/v3/b/6937b1faae596e708f8ce6fe"
      );
      const res = await response.json();
      const serverData = res.record;

      const localEdits = JSON.parse(localStorage.getItem("menus") || "[]");

      const merged = serverData.map((serverItem) => {
        const local = localEdits.find((l) => l.id === serverItem.id);
        return local ? local : serverItem;
      });

      merged.push(
        ...localEdits.filter(
          (local) => !serverData.some((server) => server.id === local.id)
        )
      );

      const visibleMenus = merged.filter((item) => item.isDeleted !== true);

      setData(visibleMenus);
    }

    loadData();
  }, []);

  const filteredItems = hasilFilter.filter((item) =>
    searchTerm
      ? item.name.toLowerCase().includes(searchTerm.toLowerCase())
      : true
  );

  return (
    <>
      <div className="p-7 text-black pt-32">
        <h1 className="text-4xl font-extrabold text-center text-gradient bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400 bg-clip-text text-transparent">
          Menu
        </h1>
      </div>

      {/* SEARCH & FILTER */}
      <div className="max-w-6xl mx-auto mb-8 px-4 md:px-0">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* SEARCH + FILTER */}
          <div className="md:flex w-full md:w-2/3 gap-2">
            <input
              type="text"
              placeholder="Search here..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 p-3 rounded-2xl border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
            />

            <select
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-40 p-3 rounded-2xl border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
            >
              <option value="">All Categories</option>
              <option value="Makanan">Makanan</option>
              <option value="Minuman">Minuman</option>
            </select>
          </div>

          {/* ITEM COUNT */}
          <div className="text-gray-600 font-medium mt-2 md:mt-0">
            {filteredItems.length > 0
              ? `${filteredItems.length} Products`
              : "Barang Tidak Ada"}
          </div>
        </div>
      </div>

      {/* GRID MENU */}
      <div className="max-w-7xl mx-auto grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 px-4 sm:px-6 md:px-12 mb-12">
        {hasilFilter.length > 0
          ? hasilFilter
              .filter((products) =>
                searchTerm !== ""
                  ? products.name.toLowerCase().includes(searchTerm)
                  : products
              )
              .map((item) => (
                <Link href={`/${item.id}`} key={item.id}>
                  <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 transition transform cursor-pointer flex flex-col relative group">
                    {/* IMAGE */}
                    <div className="relative w-full h-56 md:h-64 overflow-hidden">
                      <img
                        src={
                          item.image.startsWith("http")
                            ? item.image
                            : `/${item.image}`
                        }
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {/* GRADIENT OVERLAY */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent opacity-30"></div>
                    </div>

                    {/* CONTENT */}
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-extrabold text-lg mb-2 text-gray-800 group-hover:text-pink-500 transition">
                        {item.name}
                      </h3>
                      <p className="text-gray-500 text-sm flex-1">
                        {item.description}
                      </p>
                      <p className="mt-3 font-bold text-red-500 text-lg">
                        Rp {Number(item.price).toLocaleString("id-ID")}
                      </p>
                    </div>
                  </div>
                </Link>
              ))
          : data
              .filter((val) => {
                if (searchTerm === "") return val;
                else if (
                  val.name.toLowerCase().includes(searchTerm.toLowerCase())
                )
                  return val;
              })
              .map((val) => (
                <Link href={`/${val.id}`} key={val.id}>
                  <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 transition transform cursor-pointer flex flex-col relative group">
                    <div className="relative w-full h-56 md:h-64 overflow-hidden">
                      <img
                        src={val.image}
                        alt={val.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent opacity-30"></div>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-extrabold text-lg mb-2 text-gray-800 group-hover:text-pink-500 transition">
                        {val.name}
                      </h3>
                      <p className="text-gray-500 text-sm flex-1">
                        {val.description}
                      </p>
                      <p className="mt-3 font-bold text-red-500 text-lg">
                        Rp {Number(val.price).toLocaleString("id-ID")}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
      </div>
    </>
  );
}

export default Card;
