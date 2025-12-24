"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react"; // ❗ HAMBURGER ICONLARI İÇİN GEREKLİ

export default function KnorBremsePage() {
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
    KNOR BREMSE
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
    KNOR BREMSE
  </h1>
</div>


      </section>

      {/* ÜRÜN GÖRSELLERİ – KNOR BREMSE GALERİ */}
<section className="max-w-5xl mx-auto mt-20 px-6 pb-20">
  <h2 className="text-3xl font-extrabold text-center text-black drop-shadow-md mb-10">
    KNOR BREMSE
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
    {[
      "/knorbremse/G251-1-L.png",
      "/knorbremse/G251-R-OEM.png",
      "/knorbremse/G252-1-L-OEM.png",
      "/knorbremse/G252-R.png",
      "/knorbremse/G258-L-OEM.png",
      "/knorbremse/G258-R-OEM.png",
      "/knorbremse/K251-OEM-K052379K50.png",
      "/knorbremse/K-252-OEM-K012619.png",
      "/knorbremse/K253-OEM-.png",
      "/knorbremse/K254-OEM-K015308.png",
      "/knorbremse/K256-OEM-K000027-K000027K69.png",
      "/knorbremse/K263-OEM-K000690-K001926-K000690K69.png",
      "/knorbremse/K264-OEM-K004680.png",
      "/knorbremse/K265-OEM-K004099.png",
      "/knorbremse/K266-OEM-K147470K50.png",
      "/knorbremse/K267-OEM-K015378.png",
      "/knorbremse/K268-OEM-108006K50.png",
      "/knorbremse/K269-OEM-K000026.png",
      "/knorbremse/K275-OEM-K001105-K000546-K002979-II40022F0061.png",
      "/knorbremse/D142-OEM.png",
      "/knorbremse/D143-OEM.png",
      "/knorbremse/D144-OEM.png",
     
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
          alt={`Knor Bremse Resim ${index + 1}`}
          className="w-full h-80 object-contain"
        />
      </div>
    ))}
  </div>
</section>

      
    </main>
  );
}
