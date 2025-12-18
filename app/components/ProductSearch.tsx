"use client";

import { useState } from "react";

export default function ProductSearch({ images }: { images: string[] }) {
  const [search, setSearch] = useState("");

  const filtered = images.filter(
  (item) =>
    !item.toLowerCase().includes("slider3") && // ❌ slider3.png hariç
    item.toLowerCase().includes(search.toLowerCase())
);


  const cleanName = (path: string) =>
    path.split("/").pop()?.replace(".png", "") || path;

  return (
    <section className="w-full py-20 bg-white mt-10">

      {/* YAN YANA BAŞLIK + ARAMA KUTUSU */}
      <div className="w-full flex flex-col md:flex-row items-center justify-center gap-6 mb-8">

        <h2 className="
          text-3xl md:text-4xl 
          font-extrabold 
          tracking-wide 
          bg-gradient-to-r from-red-600 to-red-900 
          bg-clip-text text-transparent
          drop-shadow-[0_1px_3px_rgba(0,0,0,0.25)]
          text-center md:text-right
          min-w-[180px]
        ">
          OEM Arama
        </h2>

      <input
  type="text"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="
    w-[260px]            /* 🔥 Sabit genişlik - büyümez */
    border border-red-400 rounded-xl 
    px-4 py-2            /* Daha kompakt yükseklik */
    text-gray-800 text-base font-semibold   /* Yazı kalın ama büyük değil */
    placeholder:font-medium placeholder:text-gray-400
    focus:outline-none focus:ring-2 focus:ring-red-500
  "
/>

      </div>

      {/* ARAMA YOKSA METİN */}
      {search.length === 0 && (
        <p className="text-center text-gray-500 text-lg mt-3">
          Aramak için bir kelime yazın.
        </p>
      )}

      {/* ARAMA VARSA ÜRÜNLERİ GÖSTER */}
      {search.length > 0 && (
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 px-6">

        {filtered.map((img) => {
  const clean = cleanName(img);
  const brand = img.split("/")[1]; // klasör adı
  const target = `/urunler/${brand}`; // yönlendirme URL'si

  return (
    <a
      key={img}
      href={target}
      className="block transform transition hover:scale-[1.03]"
    >
      <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition">
        <img
          src={img}
          className="w-full h-40 object-contain mb-4"
          alt={img}
        />

        <p className="text-center font-semibold text-gray-800">
          {clean}
        </p>
      </div>
    </a>
  );
})}


          {filtered.length === 0 && (
            <p className="text-center col-span-full text-lg text-gray-500">
              Ürün bulunamadı.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
