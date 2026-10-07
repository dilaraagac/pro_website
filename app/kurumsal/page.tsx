"use client";

import { useState } from "react";

export default function KurumsalPage() {
  const [activeTab, setActiveTab] = useState("hakkimizda");

  return (
    <main className="min-h-screen bg-white text-white pt-0">
  {/* HERO SLIDER */}
<section className="relative w-full overflow-hidden">

  {/* MOBİL */}
  <img
    src="/slider4.jpeg"
    alt="Pro Brake Caliper Hero"
    className="
      block w-full h-auto object-contain
      md:hidden
    "
  />

  {/* DESKTOP */}
  <div className="hidden md:block relative w-full h-[450px] lg:h-[650px] xl:h-[800px] overflow-hidden">

    <img
      src="/slider4.jpeg"
      alt="Pro Brake Caliper Hero"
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
    KURUMSAL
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
    KURUMSAL
  </h1>
</div>


      </section>

      {/* SAYFA İÇERİĞİ */}
      <div className="bg-gray-100 py-20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-6">

          {/* SOL: YAZILAR */}
          <div className="md:col-span-2 text-black">

            {/* --- HAKKIMIZDA --- */}
            {activeTab === "hakkimizda" && (
              <div>

                <h2 className="text-2xl font-bold text-red-600">HAKKIMIZDA</h2>
                
                <p className="mt-4 text-black">
                  Pro Brake Caliper, 2017 yılında otomotiv fren sistemleri alanında faaliyet göstermek üzere kurulmuştur. 
                  Kuruluşundan bu yana kalite, güvenlik ve sürdürülebilir üretim anlayışını temel ilke edinerek, 
                  sektörün ihtiyaçlarına yüksek standartlarda çözümler sunmaktadır.
                </p>

                <p className="text-black mt-4">
                  Bünyesinde bulunan kendi dökümhanesi sayesinde üretimin en kritik aşaması olan döküm sürecini 
                  tamamen kontrol altında tutan Pro Brake Caliper, bu sayede ürünlerinde yüksek dayanım, ölçü hassasiyeti 
                  ve kalite sürekliliği sağlamaktadır. Dökümden işleme, montajdan kalite kontrole kadar tüm üretim süreçleri 
                  entegre bir yapı içerisinde yürütülmektedir.
                </p>

                <p className="text-black mt-4">
                  Pro Brake Caliper; ağır vasıta araçlar için fren kaliperi üretimi konusunda uzmanlaşmış olup, 
                  modern üretim teknolojileri ve sürekli geliştirilen mühendislik altyapısıyla hem yurt içi hem de yurt dışı 
                  pazarlara hizmet vermektedir.
                </p>

                 <p className="text-black mt-4">
                  Müşteri memnuniyetini merkeze alan yaklaşımı, kalite standartlarına olan bağlılığı ve sürekli iyileştirme anlayışıyla 
                  Pro Brake Caliper, otomotiv sektöründe güvenilir ve sürdürülebilir bir iş ortağı olmayı hedeflemektedir.
                </p>

                
              </div>
            )}

            {/* --- MİSYON & VİZYON --- */}
            {activeTab === "misyon" && (
              <div>
                <h2 className="text-2xl font-bold text-red-600">MİSYONUMUZ</h2>

                <p className="mt-4 text-black">
                  Ağır vasıta fren sistemleri alanında
                  <b> güven, kalite ve sürdürülebilir performans </b>
                  ilkeleriyle fark yaratmak.
                </p>

                <h2 className="text-2xl font-bold text-red-600 mt-10">VİZYONUMUZ</h2>

                <p className="mt-4 text-black">
                  Yerli üretimle dünyaya standartlarında ürünler sunarak, küresel pazarda tercih edilen bir marka olmak.
                </p>
              </div>
            )}

          </div>

          {/* SAĞ TARAF BUTONLAR */}
          <div className="flex flex-col items-end gap-4">
            <button
              onClick={() => setActiveTab("hakkimizda")}
              className={`w-48 px-6 py-3 rounded-lg font-semibold border text-white ${
                activeTab === "hakkimizda"
                  ? "bg-red-600 border-red-700"
                  : "bg-gray-800 border-gray-700"
              }`}
            >
              Hakkımızda
            </button>

            <button
              onClick={() => setActiveTab("misyon")}
              className={`w-48 px-6 py-3 rounded-lg font-semibold border text-white ${
                activeTab === "misyon"
                  ? "bg-red-600 border-red-700"
                  : "bg-gray-800 border-gray-700"
              }`}
            >
              Misyon & Vizyon
            </button>
          </div>

        </div>
      </div>
 


    </main>
  );
}
