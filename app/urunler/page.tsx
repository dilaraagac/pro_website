"use client";

import { useState, useEffect } from "react";
import "../globals.css";
import { Menu, X } from "lucide-react";

export default function UrunlerPage() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200">

    {/* HERO SLIDER */}
<section className="relative w-full overflow-hidden">

  {/* MOBİL GÖRSEL */}
  <img
    src="/slider5.jpeg"
    alt="Pro Brake Caliper Hero"
    className="
      block w-full h-auto object-contain
      md:hidden
    "
  />

  {/* DESKTOP HERO */}
  <div className="hidden md:block relative w-full h-[450px] lg:h-[650px] xl:h-[800px] overflow-hidden">

    <img
      src="/slider5.jpeg"
      alt="Pro Brake Caliper Hero"
      className="
        absolute inset-0
        w-full h-full
        object-cover
        brightness-[1.1]
      "
    />

  </div>

</section>
      

      {/* ÜRÜNLER */}
<section className="w-full py-20 bg-white mt-0">

  {/* BAŞLIK */}
  <h2 className="
      text-center text-4xl font-extrabold tracking-wide mb-16
      text-black drop-shadow-[0_4px_12px_rgba(0,0,0,0.55)]
  ">
    ÜRÜNLERİMİZ
  </h2>

  <div
    className="
      max-w-5xl mx-auto 
      grid grid-cols-1 md:grid-cols-2 
      gap-10 px-6
    "
  >

    {/* TEMPLATE */}
    {[
      {
        name: "WABCO",
        img: "/urun-wabco.png",
        href: "/urunler/wabco",
        gradient: "from-green-600 to-green-900"
      },
      {
        name: "KNORR BREMSE",
        img: "/urun-knorbremse.png",
        href: "/urunler/knorbremse",
        gradient: "from-blue-500 to-blue-900"
      },
      {
        name: "MERITOR",
        img: "/urun-meritor.png",
        href: "/urunler/meritor",
        gradient: "from-gray-400 to-gray-700"
      },
      {
        name: "HALDEX",
        img: "/urun-haldex.png",
        href: "/urunler/haldex",
        gradient: "from-red-600 to-red-900"
      },
    ].map((item) => (
      <a
        key={item.name}
        href={item.href}
        className="block transform hover:scale-105 transition-transform"
      >
        <div
          className={`
            relative overflow-hidden
            rounded-xl shadow-lg p-6 text-center cursor-pointer
            h-64 flex flex-col justify-center
            bg-gradient-to-b ${item.gradient}
          `}
        >

          {/* ARKA PLAN WATERMARK */}
          <img
            src="/logo-watermark.png"
            className="
              absolute inset-0 w-full h-full object-contain
              opacity-10
              pointer-events-none select-none
            "
          />

          {/* ÜRÜN GÖRSELİ */}
          <img
            src={item.img}
            alt={item.name}
            className="
              relative z-10 w-full h-32 object-contain mb-4
              brightness-125 contrast-125
              drop-shadow-[0_0_12px_rgba(255,255,255,0.45)]
            "
          />

          {/* ÜRÜN BAŞLIĞI */}
          <h3
            className="
              relative z-10 text-white font-bold text-xl
              drop-shadow-[0_3px_4px_rgba(0,0,0,0.8)]
              tracking-wide
            "
          >
            {item.name}
          </h3>

        </div>
      </a>
    ))}

  </div>

</section>

    </main>
  );
}
