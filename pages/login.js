"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/router";

export default function Login() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Buat default users saat pertama kali buka web
  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Daftar user default
    const defaultUsers = [
      { username: "kantinmelati", password: "melati123", role: "seller" },
      { username: "kantinnusantara", password: "nusantara123", role: "seller" },
      { username: "customer", password: "customer123", role: "buyer" },
    ];

    // Tambahkan jika belum ada
    defaultUsers.forEach((defaultUser) => {
      const exists = users.find((u) => u.username === defaultUser.username);
      if (!exists) {
        users.push(defaultUser);
        console.log("User default ditambahkan:", defaultUser.username);
      }
    });

    // Simpan kembali ke localStorage
    localStorage.setItem("users", JSON.stringify(users));
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const found = users.find(
      (u) => u.username === username && u.password === password
    );

    if (!found) {
      alert("Login gagal! Username atau password salah. Silakan coba lagi.");
    //   router.push("/register");
      return;
    }

    // Simpan user yang login
    localStorage.setItem(
      "loggedInUser",
      JSON.stringify({
        username: found.username,
        role: found.role,
      })
    );

    router.push("/"); // redirect ke home
  };

  return (
    <main className="h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-pink-100 to-yellow-50"
        style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1600')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay blur */}
      <div className="absolute inset-0 bg-black bg-opacity-30 backdrop-blur-sm"></div>
      <form
        className="relative bg-white bg-opacity-90 p-8 w-80 sm:w-96 rounded-2xl shadow-xl flex flex-col items-center"
        onSubmit={handleLogin}
      >
        <h1 className="text-2xl font-extrabold mb-6 text-gray-800">
          Welcome Back
        </h1>

        <input
          className="w-full border border-gray-300 p-3 rounded-xl mb-4 focus:ring-2 focus:ring-pink-400 focus:outline-none transition"
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          className="w-full border border-gray-300 p-3 rounded-xl mb-6 focus:ring-2 focus:ring-pink-400 focus:outline-none transition"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          className="w-full py-3 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400 text-white font-semibold rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition transform"
        >
          Login
        </button>

        <p className="text-sm mt-4 text-gray-600 text-center">
          Belum punya akun?{" "}
          <span
            className="text-pink-500 font-semibold cursor-pointer hover:underline"
            onClick={() => router.push("/register")}
          >
            Register
          </span>
        </p>
      </form>
    </main>
  );
}
