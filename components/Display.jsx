import data from "../display";
import React, { useEffect, useState } from "react";
import Link from "next/link";

function Card() {
  const [keyword, setKeyword] = useState("");
  const [hasilFilter, setHasilfilter] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const handlefilter = (e) => {
    const filterData = data.filter((e) => {
      return e.category.toLowerCase().includes(keyword.toLowerCase());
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

  return (
    <>
      <div className="p-7 text-black mt-10">
        <h1 className="text-4xl font-extrabold text-center text-gradient bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400 bg-clip-text text-transparent">
         Popular Menu
        </h1>
      </div>
      <div className="templateContainer mb-10 -mt-7">
        <div className="template_Container items-center justify-center grid relative grid-cols-[repeat(4,1fr)] mx-auto my-0 px-[5%] p-[2%]">
          {hasilFilter.length > 0
            ? hasilFilter
                .filter((products) =>
                  searchTerm !== ""
                    ? products.name.toLowerCase().includes(searchTerm)
                    : products
                )
                .map((item) => (
                  <Link href={`/${item.id}`} key={item.id}>
                    <div className="template bg-white rounded-3xl shadow-lg p-5 m-5 flex flex-col items-center hover:shadow-2xl hover:scale-105 transition-transform duration-500 cursor-pointer">
                      <div className="w-[200px] h-[200px] overflow-hidden rounded-2xl mb-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <h3 className="card-name font-extrabold text-lg mb-2 text-gray-800 group-hover:text-pink-500 transition-colors">
                        {item.name}
                      </h3>
                      <p className="card-text text-gray-500 text-sm mb-3 text-center">
                        {item.description}
                      </p>
                      <p className="price font-bold text-red-500 text-lg">
                        Rp {Number(item.price).toLocaleString("id-ID")}
                      </p>
                    </div>
                  </Link>
                ))
            : data
                .filter((val) => {
                  if (searchTerm == "") return val;
                  else if (val.name.toLowerCase().includes(searchTerm.toLowerCase()))
                    return val;
                })
                .map((val) => (
                  <Link href={`/${val.id}`} key={val.id}>
                    <div className="template bg-white rounded-3xl shadow-lg p-5 m-5 flex flex-col items-center hover:shadow-2xl hover:scale-105 transition-transform duration-500 cursor-pointer">
                      <div className="w-[200px] h-[200px] overflow-hidden rounded-2xl mb-4">
                        <img
                          src={val.image}
                          alt={val.name}
                          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <h3 className="card-name font-extrabold text-lg mb-2 text-gray-800 group-hover:text-pink-500 transition-colors">
                        {val.name}
                      </h3>
                      <p className="card-text text-gray-500 text-sm mb-3 text-center">
                        {val.description}
                      </p>
                      <p className="price font-bold text-red-500 text-lg">
                        Rp {Number(val.price).toLocaleString("id-ID")}
                      </p>
                    </div>
                  </Link>
                ))}
        </div>
      </div>
    </>
  );
}

export default Card;
