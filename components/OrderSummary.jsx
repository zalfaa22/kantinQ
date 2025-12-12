import { useEffect, useState } from "react";
import { FiClock, FiRefreshCcw, FiCheckCircle, FiPackage } from "react-icons/fi";

export default function OrderSummary() {
  const [statusCount, setStatusCount] = useState({
    Menunggu: 0,
    Diproses: 0,
    Ready: 0,
    Selesai: 0,
  });

  useEffect(() => {
    loadStatusCount();

    const handleUpdate = () => loadStatusCount();
    window.addEventListener("orderUpdated", handleUpdate);
    return () => window.removeEventListener("orderUpdated", handleUpdate);
  }, []);

  const loadStatusCount = () => {
    const logged = JSON.parse(localStorage.getItem("loggedInUser") || "{}");
    const seller = logged.username || null;

    const allOrders = JSON.parse(localStorage.getItem("orderHistory") || "[]");
    const filtered = allOrders.filter((order) => order.seller === seller);

    const counts = { Menunggu: 0, Diproses: 0, Ready: 0, Selesai: 0 };
    filtered.forEach((order) => {
      if (counts[order.status] !== undefined) counts[order.status]++;
    });

    setStatusCount(counts);
  };

  // Map status ke ikon dan warna
  const statusStyles = {
    Menunggu: { icon: <FiClock size={24} />, bg: "bg-gray-100", text: "text-gray-800" },
    Diproses: { icon: <FiRefreshCcw size={24} />, bg: "bg-yellow-100", text: "text-yellow-800" },
    Ready: { icon: <FiPackage size={24} />, bg: "bg-green-100", text: "text-green-800" },
    Selesai: { icon: <FiCheckCircle size={24} />, bg: "bg-blue-100", text: "text-blue-800" },
  };

  return (
    <>
    <div className="p-7 text-black pt-28">
        <h1 className="mb-10 text-4xl font-extrabold text-center text-gradient bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400 bg-clip-text text-transparent">
          Order Summary
        </h1>
      </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8 pb-28 px-8">
      {Object.entries(statusCount).map(([status, count]) => (
        <div
          key={status}
          className={`flex items-center p-5 rounded-xl shadow-lg hover:shadow-2xl transition-shadow bg-white`}
        >
          <div
            className={`p-3 rounded-full mr-4 flex items-center justify-center ${statusStyles[status].bg}`}
          >
            {statusStyles[status].icon}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">{status}</p>
            <p className={`text-2xl font-bold ${statusStyles[status].text}`}>{count}</p>
          </div>
        </div>
      ))}
    </div>
    </>
  );
}
