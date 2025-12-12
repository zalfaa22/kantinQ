import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-500 shadow-xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-6 px-6 md:px-12 py-10">

        {/* LOGO */}
        <div className="flex flex-col items-center md:items-start gap-2 cursor-pointer group">
          <h1 className="font-extrabold text-3xl text-white group-hover:text-yellow-200 transition">
            KantinQ
          </h1>
          <p className="text-white/80 text-sm md:text-base hidden md:block">
            Food ordering made easy
          </p>
        </div>

        {/* ADDRESS */}
        <div className="flex justify-center md:justify-start text-center md:text-left md:flex-1 px-2">
          <p className="text-white text-sm md:text-base leading-relaxed bg-white/10 rounded-xl p-4 shadow-md hover:shadow-lg transition">
            Jl. Veteran No.10-11, Ketawanggede, Kec. Lowokwaru, Kota Malang, Jawa Timur 65145
          </p>
        </div>

        {/* PLACEHOLDER / RIGHT SIDE */}
        <div className="flex justify-center md:justify-end w-full md:w-auto">
          {/* Bisa ditambahkan info tambahan atau link */}
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="w-full text-center border-t border-white/30 mt-6 pt-4 pb-2">
        <p className="text-white/80 text-sm">&copy; {new Date().getFullYear()} KantinQ. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
