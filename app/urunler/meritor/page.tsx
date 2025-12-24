"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react"; // ❗ HAMBURGER ICONLARI İÇİN GEREKLİ

export default function MeritorPage() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="min-h-screen bg-white">

      

      {/* SLIDER + BAŞLIK */}
   {/* ================= HERO SLIDER ================= */}
<section className="relative w-full overflow-hidden">

  {/* MOBİL */}
  <img
    src="/slider3.png"
    alt="Privacy Policy Slider"
    className="
      block w-full h-auto object-contain
      md:hidden
    "
  />

  {/* DESKTOP */}
  <div className="hidden md:block relative w-full h-[450px] lg:h-[650px] xl:h-[800px] overflow-hidden">

    <img
      src="/slider3.png"
      alt="Privacy Policy Slider"
      className="
        absolute inset-0
        w-full h-full
        object-cover
        brightness-[1.1]
      "
    />

  </div>

  {/* OVERLAY */}
<div className="absolute inset-0 bg-black/30"></div>

{/* ===== MOBİL YAZI ===== */}
<div className="absolute inset-0 flex items-center justify-center md:hidden px-4">
  <h1
    className="font-extrabold text-white text-center tracking-wide"
    style={{
      fontSize: "clamp(1.4rem, 5vw, 2.2rem)",
    }}
  >
    MERITOR
  </h1>
</div>

{/* ===== DESKTOP YAZI ===== */}
<div className="absolute inset-0 hidden md:flex items-center justify-center">
  <h1 className="
    text-6xl lg:text-7xl
    font-extrabold text-white
    drop-shadow-[0_0_20px_rgba(255,255,255,0.9)]
    tracking-wide
  ">
    MERITOR
  </h1>
</div>



      </section>

      {/* ÜRÜN GÖRSELLERİ – MERITOR GALERİ */}
<section className="max-w-5xl mx-auto mt-20 px-6 pb-20">
  <h2 className="text-3xl font-extrabold text-center text-black drop-shadow-md mb-10">
    MERITOR
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
    {[
      "/meritor/K261-OEM.png",
      "/meritor/K262-OEM.png",
      "/meritor/K271-OEM-MCK1297-MCK1322-68827466.png",
      "/meritor/K274-OEM-MCK1513.png",
      
    ].map((src, index) => (
      <div
        key={index}
        className="
          border-4 border-black rounded-xl overflow-hidden 
          shadow-xl hover:scale-105 transition-transform duration-300 bg-white
          p-4
        "
      >
        <img
          src={src}
          alt={`Meritor Resim ${index + 1}`}
          className="w-full h-80 object-contain"
        />
      </div>
    ))}
  </div>
</section>

      
    </main>
  );
}
