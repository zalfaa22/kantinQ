import { useState } from "react";
import { useRouter } from "next/router";

export default function Register() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("buyer"); // default pembeli

  const handleRegister = (e) => {
  e.preventDefault();

  const users = JSON.parse(localStorage.getItem("users")) || [];

  // Validasi username
  const exists = users.find((u) => u.username === username);
  if (exists) {
    return alert("Username sudah terdaftar! Silakan gunakan username lain.");
  }

  // Validasi panjang password
  if (password.length < 6) {
    return alert("Password minimal 6 karakter.");
  }

  const newUser = { username, password, role };
  users.push(newUser);

  localStorage.setItem("users", JSON.stringify(users));

  alert("Berhasil daftar! Silakan login.");
  router.push("/login");
};


  return (
    <main
      className="h-screen flex items-center justify-center relative"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1600')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay blur */}
      <div className="absolute inset-0 bg-black bg-opacity-30 backdrop-blur-sm"></div>

      {/* Form */}
      <div className="relative bg-white bg-opacity-90 backdrop-blur-md p-8 w-80 sm:w-96 rounded-2xl shadow-xl z-10">
        <h1 className="text-2xl font-extrabold mb-6 text-center text-gray-800">
          Register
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
          className="w-full border border-gray-300 p-3 rounded-xl mb-4 focus:ring-2 focus:ring-pink-400 focus:outline-none transition"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <select
          className="w-full border border-gray-300 p-3 rounded-xl mb-6 focus:ring-2 focus:ring-pink-400 focus:outline-none transition"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="buyer">Pembeli</option>
          <option value="seller">Penjual</option>
        </select>

        <button
          type="submit"
          onClick={handleRegister}
          className="w-full py-3 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400 text-white font-semibold rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition transform"
        >
          Register
        </button>

        <p className="text-sm mt-4 text-gray-700 text-center">
          Sudah punya akun?{" "}
          <span
            className="text-pink-500 font-semibold cursor-pointer hover:underline"
            onClick={() => router.push("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </main>
  );
}
