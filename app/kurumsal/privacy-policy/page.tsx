export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white text-black pt-0">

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
    GİZLİLİK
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
    GİZLİLİK
  </h1>
</div>


      </section>

    {/* ================= CONTENT ================= */}
<section className="bg-gray-50 py-20">
  <div className="max-w-4xl mx-auto px-6">

    {/* Başlık */}
    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-10 text-center">
      Gizlilik ve Veri Koruma Politikamız
    </h2>

    {/* Kart */}
    <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 space-y-8 text-gray-700 leading-8">

      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          1. Toplanan Kişisel Veriler
        </h3>
        <p>
          Bu web sitesinde kullanıcı hesabı oluşturulurken
          <strong> ad, soyad ve e-posta adresi </strong>
          bilgileri talep edilmektedir.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          2. Verilerin Kullanım Amacı
        </h3>
        <p>
          Toplanan kişisel veriler yalnızca kullanıcı girişi,
          hesap yönetimi ve site hizmetlerinin eksiksiz şekilde
          sağlanması amacıyla kullanılmaktadır.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          3. Veri Güvenliği
        </h3>
        <p>
          Kullanıcı şifreleri sistemimizde
          <strong> hashlenmiş </strong>
          şekilde saklanır ve hiçbir koşulda düz metin olarak
          tutulmaz.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          4. Kullanıcı Hakları
        </h3>
        <p>
          Kullanıcılar, hesaplarının silinmesini veya kendilerine
          ait kişisel verilerin kaldırılmasını talep etme hakkına sahiptir.
        </p>
      </div>

      <div className="pt-6 border-t text-sm text-gray-500">
        Bu web sitesi Vercel altyapısı üzerinde barındırılmaktadır.
      </div>
    </div>
  </div>
</section>

    </main>
  );
}
