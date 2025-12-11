"use client";

import { useEffect, useState } from "react";

export default function HomeClient() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (document.getElementById("google-translate-script")) return;

    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "tr",
          includedLanguages: "tr,en,ru,es,ar",
          autoDisplay: false,
        },
        "google_translate_element"
      );
    };

    const script = document.createElement("script");
    script.id = "google-translate-script";
    script.src =
      "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    document.body.appendChild(script);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200">

      {/* === HERO SLIDER === */}
      <section className="relative h-[450px] md:h-[650px] lg:h-[800px] w-full overflow-hidden">
        <img src="/slider1.jpeg" className="slider-fade slider1" />
        <img src="/slider2.jpeg" className="slider-fade slider2" />
        <img src="/slider3.jpg" className="slider-fade slider3" />

        <div className="absolute inset-0 bg-black/10" />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold drop-shadow-lg">
            Yerli Üretim, Maksimum Güven
          </h1>

          <p className="mt-6 text-lg md:text-2xl max-w-3xl drop-shadow-md">
            Yüzde yüz yerli üretimle, her parçayı titizlikle üretiyoruz.
          </p>
        </div>
      </section>

      {/* === ÜRÜN KATEGORİLERİ, 3D TRUCK, KARTLAR === */}
      {/* --- Senin gönderdiğin tüm JSX kodları buraya aynen taşınacak --- */}

    </div>
  );
}
