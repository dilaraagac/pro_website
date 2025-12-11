"use client";

import { useState } from "react";

export default function KurumsalPage() {
  const [activeTab, setActiveTab] = useState("hakkimizda");

  return (
    <main className="min-h-screen bg-white text-white pt-0">
     {/* HERO SLIDER */}
<section className="relative h-[450px] md:h-[650px] lg:h-[800px] w-full overflow-hidden">

  {/* SLIDER RESİMLERİ */}
  <img
          src="/slider3.jpeg"
          className="absolute inset-0 w-full h-full object-cover brightness-[1.1]"
        />

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/10"></div>

        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-6xl font-extrabold text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.9)]">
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
                <p className="text-black">
                  <b>PRO BRAKE CALIPER</b>, 2017 yılından bu yana ağır vasıta araçlar için yüksek
                  performanslı ve dayanıklı <b>fren kaliperi (brake caliper)</b> üretiminde uzmanlaşmış,
                  yerli sermaye ile kurulmuş bir mühendislik ve üretim firmasıdır.
                </p>

                <p className="text-black mt-4">
                  Ticari araçların yük taşıma kapasitesi, sürüş güvenliği ve fren sistemlerinde
                  ihtiyaç duyduğu hassasiyeti karşılamak adına Ar-Ge odaklı çalışmalarla yüksek
                  kalite standartlarında çözümler sunuyoruz. Ürünlerimiz modern üretim tesisimizde
                  uluslararası kalite yönetim sistemlerine uygun şekilde, %100 kalite kontrol
                  süreçlerinden geçirilerek üretilmektedir.
                </p>

                <p className="text-black mt-4">
                  Yerli üretim gücümüz ve teknik uzmanlığımız sayesinde sadece Türkiye pazarında değil,
                  başta Avrupa ve Orta Doğu olmak üzere birçok ülkede güvenle kullanılmaktayız.
                  Hızlı teslimat, teknik destek ve sürdürülebilir kalite anlayışımızla iş ortaklarımızın
                  ihtiyaçlarına tam zamanında ve doğru çözümler sunuyoruz.
                </p>

                <h2 className="text-2xl font-bold text-red-600 mt-10">Neden PRO BRAKE CALIPER?</h2>

                <ul className="list-disc ml-6 space-y-2 mt-4 text-black">
                  <li>Ağır ticari araçlara özel mühendislik çözümleri geliştiriyoruz.</li>
                  <li>OEM ve satış sonrası (aftermarket) pazarlara yönelik üretim yapıyoruz.</li>
                  <li>Üretim süreçlerimizi teknolojik yatırımlarla sürekli geliştiriyoruz.</li>
                  <li>Kalite, güven ve müşteri memnuniyetini her zaman ön planda tutuyoruz.</li>
                  <li>Yerli üretimin gücünü uluslararası kaliteyle buluşturuyoruz.</li>
                </ul>
              </div>
            )}

            {/* --- MİSYON & VİZYON --- */}
            {activeTab === "misyon" && (
              <div>
                <h2 className="text-2xl font-bold text-red-600">Misyonumuz</h2>

                <p className="mt-4 text-black">
                  Ağır vasıta fren sistemleri alanında
                  <b> güven, kalite ve sürdürülebilir performans </b>
                  ilkeleriyle fark yaratmak.
                </p>

                <h2 className="text-2xl font-bold text-red-600 mt-10">Vizyonumuz</h2>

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
