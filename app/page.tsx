import { Menu, X } from "lucide-react";
import ProductSearch from "./components/ProductSearch";
import { getAllProductImages } from "@/lib/getProducts";
import HomeClient from "./components/HomeClient";


// Google için global type tanımı
declare global {
  interface Window {
    googleTranslateElementInit: () => void;
    google: any;
  }
}

export default function HomePage() {
  const images = getAllProductImages();

 return (
  <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200">

  <section
  className="
    relative
    w-full
    h-screen
    min-h-[100dvh]
    md:min-h-[650px]
    lg:min-h-[800px]
    overflow-hidden
  "
>
  {/* SLIDER 1 – IMAGE (YAZI YOK) */}
  <img
    src="/slider1.jpeg"
    alt="Slider 1"
    className="
      absolute inset-0
      w-full h-full
      object-cover
      brightness-[1.15] contrast-[1.2]
      slider-fade slider1
    "
  />
{/* SLIDER 2 – IMAGE */}
<img
  src="/slider2.png"
  alt="Slider 2"
  className="
    absolute inset-0
    w-full h-full
    object-cover
    brightness-[1.15] contrast-[1.2]
    slider-fade slider2
  "
/>

{/* ✅ SADECE SLIDER 2 YAZISI */}
<div
  className="
    absolute inset-0
    flex flex-col items-center justify-center
    text-center
    px-6 md:px-12
    z-30
    pointer-events-none
  "
>
  {/* ÜST SATIR */}
  <p
    className="
      text-gray-900
      text-xl sm:text-2xl md:text-4xl lg:text-5xl
      font-extrabold
      tracking-wide
      leading-tight
      whitespace-nowrap
      slider2-text

      /* 🔥 BEYAZ OUTLINE + YUMUŞAK GÖLGE */
      [text-shadow:
        -2px_-2px_0_rgba(255,255,255,0.9),
         2px_-2px_0_rgba(255,255,255,0.9),
        -2px_ 2px_0_rgba(255,255,255,0.9),
         2px_ 2px_0_rgba(255,255,255,0.9),
         0_6px_14px_rgba(0,0,0,0.35)
      ]
    "
  >
    Yüzde yüz yerli üretimle, her parçayı titizlikle üretiyoruz.
  </p>

  {/* ALT SATIR */}
  <p
    className="
      text-gray-800
      mt-2 md:mt-4
      text-lg sm:text-xl md:text-3xl lg:text-4xl
      font-semibold
      tracking-wide
      leading-tight
      whitespace-nowrap
      slider2-text

      [text-shadow:
        -1.5px_-1.5px_0_rgba(255,255,255,0.85),
         1.5px_-1.5px_0_rgba(255,255,255,0.85),
        -1.5px_ 1.5px_0_rgba(255,255,255,0.85),
         1.5px_ 1.5px_0_rgba(255,255,255,0.85),
         0_4px_10px_rgba(0,0,0,0.3)
      ]
    "
  >
    Kaliteden ödün vermeden, güvenli sürüşün temelini atıyoruz.
  </p>
</div>
</section>


      {/* KARTLAR */}
      <section className="mt-32 max-w-6xl mx-auto px-6">
       <h2 className="relative text-center text-3xl font-extrabold tracking-wide 
               text-gray-900 drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]
               w-fit mx-auto">

  PRO BRAKE CALIPER OLARAK

  {/* KIRMIZI ALT ÇİZGİ */}
  <span className="block mx-auto mt-2 h-[6px] rounded-full 
                   bg-gradient-to-r from-red-500 to-red-700
                   w-full">
  </span>
</h2>



        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="bg-white shadow-md rounded-xl p-8 text-center hover:shadow-xl transition-all duration-300">
            <div className="text-red-500 text-5xl mb-4">🛠️</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Çözümlerimiz
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Ağır ticari araçlara özel mühendislik çözümleri geliştiriyoruz.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-xl p-8 text-center hover:shadow-xl transition-all duration-300">
            <div className="text-red-500 text-5xl mb-4">⚙️</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Gelişim Süreçlerimiz
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Teknolojiye yatırım yaparak üretim süreçlerimizi sürekli
              geliştiriyoruz.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-xl p-8 text-center hover:shadow-xl transition-all duration-300">
            <div className="text-red-500 text-5xl mb-4">👥</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Başarımızın Sırrı
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Kalite, güven ve müşteri memnuniyetini her zaman ön planda
              tutuyoruz.
            </p>
          </div>
        </div>
      </section>

{/* 3D – PREMİUM KAMYON BÖLÜMÜ */}
<section className="relative mt-32 w-full py-28 bg-[#0f0f0f] overflow-hidden">

  {/* Arka Plan / Derinlik Gradient */}
  <div className="absolute inset-0 bg-gradient-to-br from-black via-[#111] to-[#1a1a1a]"></div>

  {/* Yumuşak Glow Effect */}
  <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-red-700/10 blur-[140px]"></div>
  <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-white/5 blur-[180px]"></div>

  {/* KAMYON 3D EFFECT */}
  <img
  src="/arka-gorsel.png"
  className="
    absolute 
    right-[8%]   /* Daha sola çekildi (eski: right-0) */
    top-1/2 -translate-y-1/2
    w-[45%]      /* Biraz küçülttüm ki daha ortalı dursun */
    max-w-[650px]
    object-contain
    opacity-95 select-none pointer-events-none
    drop-shadow-[0_20px_35px_rgba(0,0,0,0.7)]
    transform-gpu transition-all duration-700 
    hover:scale-105 hover:translate-x-2
  "
/>


  {/* SOL TARAF YAZI BLOĞU */}
  <div className="relative z-10 max-w-3xl ml-16 px-6">

    {/* GLASSMORPHISM CARD */}
    <div className="
      backdrop-blur-xl bg-white/5
      border border-white/10 
      shadow-2xl rounded-2xl 
      p-10 space-y-6 text-white leading-relaxed
      transform-gpu transition-all duration-700
      hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)]
    ">
      
      <p className="font-bold text-xl tracking-wide text-white/90">
        PRO BRAKE CALIPER, fren sistemlerinde güvenin ve kalitenin adı
        olma hedefiyle üretmeye devam etmektedir.
      </p>

      <p className="text-white/80">
        Ürünlerimiz, kalite kontrol süreçlerinden geçirilerek yurt içi ve
        yurt dışı pazarlarda güvenle kullanılmaktadır.
      </p>

      <p className="text-white/80">
        Hızlı teslimat, teknik destek ve sürdürülebilir kalite anlayışımızla,
        iş ortaklarımızın beklentilerini karşılamanın ötesine geçiyoruz.
      </p>

    </div>
  </div>
</section>

<section className="w-full py-20 bg-white mt-24">

{/* BAŞLIK */}
<h2
  className="
    text-center text-black text-4xl font-bold tracking-wide mb-12
    drop-shadow-[0_4px_2px_rgba(0,0,0,0.6)]
  "
>
  ÜRÜNLERİMİZ
</h2>

{/* 🔥 ARAMA BÖLÜMÜ */}
      <ProductSearch images={images} />

{/* ÜRÜN KARTLARI */}
<div className="
  max-w-6xl mx-auto 
  grid grid-cols-1 md:grid-cols-2 
  gap-10 px-6
">

  {/* TEMPLATE */}
  {[
    {
      name: "WABCO",
      img: "/urun-wabco.png",
      href: "/urunler/wabco",
      gradient: "from-green-700 to-green-950"
    },
    {
      name: "KNORR BREMSE",
      img: "/urun-knorbremse.png",
      href: "/urunler/knorbremse",
      gradient: "from-blue-600 to-blue-900"
    },
    {
      name: "MERITOR",
      img: "/urun-meritor.png",
      href: "/urunler/meritor",
      gradient: "from-gray-400 to-gray-800"
    },
    {
      name: "HALDEX",
      img: "/urun-haldex.png",
      href: "/urunler/haldex",
      gradient: "from-red-600 to-red-900"
    }
  ].map((item) => (
    <a
      key={item.name}
      href={item.href}
      className="block transform transition duration-300 hover:scale-[1.03]"
    >
      <div
        className={`
          relative overflow-hidden
          rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.4)]
          p-10 h-80 flex items-center justify-between gap-12
          bg-gradient-to-b ${item.gradient}
          text-white
        `}
      >

        {/* SİLİK ARKA PLAN LOGOSU */}
        <img
          src="/logo-watermark.png"
          className="
            absolute inset-0 w-full h-full object-contain
            opacity-5
            pointer-events-none select-none
          "
        />

        {/* ÜRÜN GÖRSELİ (PARLAK + NET + GLOW) */}
      <div className="relative z-10 w-56 h-40 flex items-center justify-center">
  <img
    src={item.img}
    className="
      max-w-full max-h-full object-contain
      brightness-125 contrast-125
      drop-shadow-[0_0_18px_rgba(255,255,255,0.45)]
      transition duration-300
      group-hover:scale-110
    "
  />
</div>



        {/* ÜRÜN BAŞLIĞI */}
        <h3
          className="
            relative z-10 font-bold text-3xl 
            drop-shadow-[0_3px_4px_rgba(0,0,0,0.7)]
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
