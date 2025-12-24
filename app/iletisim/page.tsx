"use client";

import { useState, FormEvent } from "react";

export default function IletisimPage() {
  const [toast, setToast] = useState<null | { type: "success" | "error"; message: string }>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setToast(null);

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const payload = {
      fullName: formData.get("fullName") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      subject: formData.get("subject") as string,
      message: formData.get("message") as string,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        throw new Error(data.message || "Mesaj gönderilemedi.");
      }

      setToast({
        type: "success",
        message: "Mesajınız başarıyla gönderildi.",
      });

      form.reset();
    } catch (err: any) {
      setToast({
        type: "error",
        message: err.message || "Bir hata oluştu.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-white pt-0">

  {/* HERO SLIDER */}
<section className="relative w-full overflow-hidden">

  {/* MOBİL GÖRSEL */}
  <img
    src="/slider6.png"
    alt="Pro Brake Caliper Hero"
    className="
      block w-full h-auto object-contain
      md:hidden
    "
  />

  {/* DESKTOP HERO */}
  <div className="hidden md:block relative w-full h-[450px] lg:h-[650px] xl:h-[800px] overflow-hidden">

    <img
      src="/slider6.png"
      alt="Pro Brake Caliper Hero"
      className="
        absolute inset-0
        w-full h-full
        object-cover
        brightness-[1.1]
      "
    />

    {/* OVERLAY (SADECE DESKTOP) */}
    <div className="absolute inset-0 bg-black/10"></div>

  </div>


  {/* İLETİŞİM YAZISI */}
<h1
  className="
    absolute z-20
    top-16 right-6              /* 📱 Mobil */
    sm:top-20 sm:right-10
    md:top-32 md:right-24
    lg:top-40 lg:right-32

    text-2xl sm:text-3xl        /* 📱 Mobil küçültülmüş */
    md:text-5xl lg:text-6xl

    font-extrabold text-white
    drop-shadow-[0_0_20px_rgba(255,255,255,0.9)]
    tracking-wide
  "
>
  İLETİŞİM
</h1>
</section>


      {/* 📌 BİZE ULAŞIN */}
      <section className="max-w-7xl mx-auto px-15 py-25">
        <div className="flex items-center gap-4 mb-14">
          <div className="w-2 h-12 bg-black"></div>
          <h2 className="text-4xl font-extrabold text-black">Bize Ulaşın</h2>
        </div>

        {/* ESTETİK KARTLAR */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 justify-items-center">

          {/* TELEFON */}
          <div className="
          border-[3px] border-red-600 
          p-10 rounded-2xl relative overflow-hidden 
          w-80 text-center
          shadow-[0_4px_20px_rgba(0,0,0,0.12)]
         transition-all duration-300 ease-out 
          hover:scale-[1.04] hover:shadow-[0_8px_25px_rgba(0,0,0,0.2)]
        bg-white

         flex flex-col items-center justify-center   /* 🔥 Tam ortalama */
         gap-4                                       /* Yazılar arası boşluk */
         ">
  {/* İKON */}
  <img 
    src="/icons/phone.png"
    className="absolute top-4 right-4 w-20 "
  />

  {/* BAŞLIK */}
  <h3 className="text-2xl font-extrabold text-black tracking-wide">
    Telefon
  </h3>

  {/* İÇERİK */}
  <p className="text-gray-700 text-xl font-semibold leading-relaxed">
    +90 535 316 80 42
  </p>
</div>


          {/* MAIL */}
        <div className="
  border-[3px] border-red-600 
  p-10 rounded-2xl relative overflow-hidden 
  w-80 text-center
  shadow-[0_4px_20px_rgba(0,0,0,0.12)]
  transition-all duration-300 ease-out 
  hover:scale-[1.04] hover:shadow-[0_8px_25px_rgba(0,0,0,0.2)]
  bg-white
  flex flex-col items-center justify-center gap-4
">
  <img src="/icons/mail.png" className="absolute top-4 right-4 w-20 " />

  <h3 className="text-2xl font-extrabold text-black tracking-wide">
    E-Posta
  </h3>

  <p className="text-gray-700 text-lg font-semibold leading-relaxed">
    info@probrakecaliper.com<br />
    export@probrakecaliper.com
  </p>
</div>


          {/* ADRES */}
          <div className="
  border-[3px] border-red-600 
  p-10 rounded-2xl relative overflow-hidden 
  w-80 text-center
  shadow-[0_4px_20px_rgba(0,0,0,0.12)]
  transition-all duration-300 ease-out 
  hover:scale-[1.04] hover:shadow-[0_8px_25px_rgba(0,0,0,0.2)]
  bg-white
  flex flex-col items-center justify-center gap-4
">
  <img src="/icons/location.png" className="absolute top-4 right-4 w-20 " />

  <h3 className="text-2xl font-extrabold text-black tracking-wide">
    Adres
  </h3>

  <p className="text-gray-700 text-lg font-semibold leading-relaxed">
    Fevzi Çakmak Mahallesi <br />
    Aslım Caddesi No:79 <br />
    Karatay / KONYA / TÜRKİYE 42210
  </p>
</div>


        </div>

        {/* 📍 HARİTA + FORM */}
        <section className="bg-[#f5f5f5] p-10 lg:p-20 rounded-xl shadow-md mt-24">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

            {/* HARİTA */}
            <div className="
              w-full 
              h-[300px] sm:h-[350px] md:h-[400px] lg:h-[500px] xl:h-[550px]
              rounded-xl overflow-hidden shadow-lg border border-gray-200
            ">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3146.6858929163195!2d32.570400875357876!3d37.93776790275518!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d091984d876f85%3A0x412629c4b51b7fd9!2sFevzi%C3%A7akmak%2C%20Asl%C4%B1m%20Cd.%20No%3A79%2C%2042020%20Karatay%2FKonya!5e0!3m2!1str!2str!4v1765368748476!5m2!1str!2str"
                className="w-full h-full border-0"
                loading="lazy"
              ></iframe>
            </div>

            {/* FORM */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-2 h-12 bg-black" />
                <h2 className="text-3xl md:text-4xl font-extrabold text-black">İletişim Formu</h2>
              </div>

              <form className="space-y-4" onSubmit={handleSubmit}>
                <input name="fullName" type="text" placeholder="Adınız ve Soyadınız"
                  className="w-full border border-gray-300 px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-black" />

                <input name="email" type="email" placeholder="E Posta"
                  className="w-full border border-gray-300 px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-black" />

                <input name="phone" type="tel" placeholder="Telefon"
                  className="w-full border border-gray-300 px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-black" />

                <input name="subject" type="text" placeholder="Konu"
                  className="w-full border border-gray-300 px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-black" />

                <textarea name="message" rows={4} placeholder="Mesajınız"
                  className="w-full border border-gray-300 px-4 py-3 text-gray-800 resize-none focus:outline-none focus:ring-2 focus:ring-black" />

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 bg-black text-white px-10 py-3 font-semibold hover:bg-gray-900 transition"
                >
                  {isSubmitting ? "Gönderiliyor..." : "Gönder"}
                </button>
              </form>

            </div>
          </div>
        </section>

        {/* TOAST */}
        {toast && (
          <div
            className={`
              fixed bottom-6 right-6 z-50
              px-5 py-3 rounded-lg shadow-lg 
              text-sm md:text-base
              ${toast.type === "success" ? "bg-green-600 text-white" : "bg-red-600 text-white"}
            `}
          >
            <div className="flex items-center gap-3">
              <span className="font-semibold">
                {toast.type === "success" ? "Başarılı" : "Hata"}
              </span>
              <button
                onClick={() => setToast(null)}
                className="ml-2 text-white/80 hover:text-white text-xs"
              >
                Kapat
              </button>
            </div>
            <p className="mt-1">{toast.message}</p>
          </div>
        )}

      </section>
    </main>
  );
}
