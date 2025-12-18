export default function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-6">

        {/* SAYFALAR */}
        <div>
          <h3 className="text-red-500 font-bold text-xl mb-4">SAYFALAR</h3>
          <ul className="space-y-2">

            <li>
              <a href="/" className="hover:text-red-400 transition">
                AnaSayfa
              </a>
            </li>

            <li>
              <a href="/urunler" className="hover:text-red-400 transition">
                Ürünler
              </a>
            </li>

            <li>
              <a href="/kurumsal" className="hover:text-red-400 transition">
                Kurumsal
              </a>
            </li>

            <li>
              <a href="/iletisim" className="hover:text-red-400 transition">
                İletişim
              </a>
            </li>

            <li>
            <a href="/kurumsal/privacy-policy" className="text-xs text-gray-400 hover:underline">            
            Gizlilik Politikası
            </a>
           </li>

          </ul>
        </div>

        {/* ORTA ALAN */}
        <div>
          <p>
            Ürünlerimiz, kalite kontrol süreçlerinden geçirilerek yurt içi ve yurt dışı pazarlarda güvenle kullanılmaktadır.
          </p>
          <p className="mt-4">
            Hızlı teslimat, teknik destek ve sürdürülebilir kalite anlayışımızla müşterilerimizin beklentilerini karşılamayı hedefliyoruz.
          </p>
        </div>

        {/* İLETİŞİM */}
        <div>
          <h3 className="text-red-500 font-bold text-xl mb-4">İLETİŞİM</h3>
          <p>Adres: Fevzi Çakmak Mah. Aslım Cad. No:79</p>
          <p>Karatay / KONYA / TÜRKİYE 42210</p>
          <p className="mt-2">Mobil: +90 535 316 80 42</p>
          <p>
            Mail: <a href="mailto:info@probrakecaliper.com" className="text-red-400 hover:underline">
              info@probrakecaliper.com
            </a>
          </p>
        </div>

      </div>

      <div className="text-center text-gray-400 mt-10 border-t border-gray-800 pt-6">
        © 2025 PRO Brake Caliper — Tüm Hakları Saklıdır.
      </div>
    </footer>

    
  );
}
