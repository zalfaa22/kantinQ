import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";

const Hero = () => {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    const logged = JSON.parse(localStorage.getItem("loggedInUser"));

    if (logged) {
      setUsername(logged.username);
      setRole(logged.role);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    router.push("/login");
  };

  const message =
    role === "seller"
      ? "Ada pesanan baru hari ini? Siap melayani pembeli ya! 🍽️"
      : "Lagi di kelas? Lagi mager ke kantin? Tenang… tinggal klik buat pesan. 😎";

  const buttonText = role === "seller" ? "Lihat Pesanan" : "Pesan Sekarang";
  const buttonLink = role === "seller" ? "/seller/orders" : "/favorite";

  return (
    <section className="dark:text-black custom-img bg-no-repeat bg-cover bg-center relative">
      <div className="container mx-auto flex flex-col items-center px-4 py-16 text-center md:py-32 md:px-10 lg:px-32 xl:max-w-3xl">
        
        <h1 className="text-4xl font-bold leading-none sm:text-5xl mt-20">
          Hello, {username || "welcome to"}
          <span className="dark:text-black"> KantinQ</span>
        </h1>

        <p className="px-8 mt-8 mb-2 text-lg">{message}</p>

        <div className="flex flex-wrap justify-center">
          <button className="px-8 py-3 m-2 text-lg font-semibold rounded-3xl bg-white dark:text-gray-900">
            <Link href={buttonLink}>{buttonText}</Link>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
