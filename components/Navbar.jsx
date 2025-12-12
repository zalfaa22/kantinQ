import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { useRouter } from "next/router";
import { AiOutlineMenu, AiOutlineClose } from 'react-icons/ai';

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const [username, setUsername] = useState("");
  const [role, setRole] = useState(""); // role seller / buyer

  const router = useRouter();

  const handleNav = () => setNav(!nav);

  useEffect(() => {
    const logged = JSON.parse(localStorage.getItem("loggedInUser") || "{}");
    const user = logged.username || null;
    const role = logged.role || null;

    if (user) setUsername(user);
    if (role) setRole(role);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("username");
    localStorage.removeItem("role");
    router.push("/login");
  };

  return (
    <div className="fixed w-full z-50 shadow-md bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400 transition-all duration-300">
      <div className="max-w-[1220px] mx-auto flex justify-between items-center p-4 md:p-5">
        
        {/* LOGO */}
        <Link href="/">
          <h1 className="font-bold text-3xl text-white cursor-pointer hover:scale-105 transform transition">
            KantinQ
          </h1>
        </Link>

        {/* DESKTOP MENU */}
        <ul className="hidden sm:flex items-center gap-6 text-white font-medium">
          
          {/* BUYER MENU */}
          {role === "buyer" && (
            <>
              <li className="hover:text-yellow-300 transition"><Link href="/">Home</Link></li>
              <li className="hover:text-yellow-300 transition"><Link href="/favorite">Menu</Link></li>
              <li className="hover:text-yellow-300 transition"><Link href="/history">History</Link></li>
            </>
          )}

          {/* SELLER MENU */}
          {role === "seller" && (
            <>
              <li className="hover:text-yellow-300 transition"><Link href="/">Home</Link></li>
              <li className="hover:text-yellow-300 transition"><Link href="/seller/orders">Orders</Link></li>
              <li className="hover:text-yellow-300 transition"><Link href="/seller/menu">Kelola Menu</Link></li>
            </>
          )}

          {/* USERNAME */}
          {username && (
            <span className="ml-4 font-semibold bg-white/20 backdrop-blur-md px-4 py-1 rounded-xl text-sm">
              👋 {username}
            </span>
          )}

          {/* LOGOUT */}
          <button
            onClick={handleLogout}
            className="ml-4 bg-red-500 hover:bg-red-600 px-4 py-1 rounded-xl text-sm transition"
          >
            Logout
          </button>
        </ul>

        {/* MOBILE BUTTON */}
        <div onClick={handleNav} className="block sm:hidden z-50 text-white cursor-pointer">
          {nav ? <AiOutlineClose size={24} /> : <AiOutlineMenu size={24} />}
        </div>

        {/* MOBILE MENU */}
        <div className={`sm:hidden fixed top-0 left-0 w-full h-screen bg-gradient-to-b from-pink-500 via-red-500 to-yellow-400 flex flex-col justify-center items-center text-center transition-transform duration-300 ${nav ? 'translate-x-0' : '-translate-x-full'}`}>
          <ul className="space-y-8 text-3xl font-bold text-white">

            {/* MOBILE BUYER MENU */}
            {role === "buyer" && (
              <>
                <li onClick={handleNav}><Link href="/">Home</Link></li>
                <li onClick={handleNav}><Link href="/favorite">Menu</Link></li>
                <li onClick={handleNav}><Link href="/history">History</Link></li>
              </>
            )}

            {/* MOBILE SELLER MENU */}
            {role === "seller" && (
              <>
                <li onClick={handleNav}><Link href="/">Home</Link></li>
                <li onClick={handleNav}><Link href="/seller/orders">Orders</Link></li>
                <li onClick={handleNav}><Link href="/seller/menu">Kelola Menu</Link></li>
              </>
            )}

            {/* USERNAME */}
            {username && (
              <p className="mt-6 text-xl text-white/90">👋 {username}</p>
            )}

            {/* LOGOUT */}
            <button
              onClick={handleLogout}
              className="mt-4 bg-white text-red-500 px-8 py-2 rounded-2xl font-semibold hover:bg-white/80 transition"
            >
              Logout
            </button>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
