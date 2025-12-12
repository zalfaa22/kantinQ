import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/globals.css";

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const [showLayout, setShowLayout] = useState(false);

  const noNavbarPages = ["/login", "/register"];

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));

    // Halaman login/register → jangan tampilkan layout
    if (noNavbarPages.includes(router.pathname)) {
      setShowLayout(false);
      return;
    }

    // Belum login → redirect ke login
    if (!user) {
      setShowLayout(false);
      router.push("/login");
    } else {
      setShowLayout(true);
    }
  }, [router.pathname]);

  return (
    <>
      {showLayout && <Navbar />}

      <Component {...pageProps} />

      {showLayout && <Footer />}
    </>
  );
}

export default MyApp;
