"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react"; // ❗ HAMBURGER ICONLARI İÇİN GEREKLİ

export default function WabcoPage() {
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
    WABCO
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
    WABCO
  </h1>
</div>



      </section>
{/* ÜRÜN GÖRSELLERİ – WABCO GALERİ */}
<section className="max-w-5xl mx-auto mt-20 px-6 pb-20">
  <h2 className="text-3xl font-extrabold text-center text-black drop-shadow-md mb-10">
    WABCO
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
    {[
      
      "/wabco/G254-L-OEM.png",
      "/wabco/G254-R-OEM.png",
      "/wabco/G256-L-OEM-K0015378.png",
      "/wabco/G256-R-OEM-K046764K50.png",
      "/wabco/G257-L-OEM.png",
      "/wabco/G257-R-OEM.png",
      "/wabco/G-P-254-1-OEM.png",
      "/wabco/K255-L-OEM.png",
      "/wabco/K255-OEM.png",
      "/wabco/K257-L-OEM.png",
      "/wabco/K257-OEM.png",
      "/wabco/K258-L-OEM.png",
      "/wabco/K258-R-OEM-640.175.002.2.png",
      "/wabco/K259-L-OEM-640,915,744,4.png",
      "/wabco/K259-R-OEM-640.915.745.4.png",
      "/wabco/K260-L-OEM-640,915,742,4.png",
      "/wabco/K260-R-OEM-640,915,743,4.png",
      "/wabco/K270-L-OEM.png",
      "/wabco/K270-OEM.png",
      "/wabco/K272-L-PAN22'1.png",
      "/wabco/K272-PAN22'1.png",
      "/wabco/K273-OEM.png",
      "/wabco/K273-R-OEM.png",
      "/wabco/P201-L-OEM-640,322,931,2-L.png",
      "/wabco/P201-OEM-640,322,931,2-R.png",
      "/wabco/P204-L-OEM-30-3583.png",
      "/wabco/P204-OEM-30.3582.png",
      "/wabco/P205-L-OEM.png",
      "/wabco/P205-R-OEM.png",
      "/wabco/P206-L-OEM-6401759512-L-6401759402-L.png",
      "/wabco/P206-OEM-6401759512-R-6401759402-R.png",
  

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
          alt={`Wabco Resim ${index + 1}`}
          className="w-full h-80 object-contain"
        />
      </div>
    ))}
  </div>
</section>


    </main>
  );
}
