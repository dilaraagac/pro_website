"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import useGoogleTranslate from "./useGoogleTranslate";
import LoginModal from "../components/LoginModal";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState<any>(null);

  useGoogleTranslate();

  // 🔥 Kullanıcıyı localStorage'dan al
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // 🔥 Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.reload();
  };

  const languages = [
    { code: "tr", label: "Türkçe", flag: "🇹🇷" },
    { code: "en", label: "English", flag: "🇬🇧" },
    { code: "es", label: "Español", flag: "🇪🇸" },
    { code: "ar", label: "العربية", flag: "🇸🇦" },
    { code: "ru", label: "Русский", flag: "🇷🇺" },
  ];

  const changeLanguage = (lang: string) => {
    const select = document.querySelector(".goog-te-combo") as HTMLSelectElement;
    if (!select) return;
    select.value = lang;
    select.dispatchEvent(new Event("change"));
  };

  return (
    <>
      {/* 🔥 LOGIN MODAL */}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}

      <nav
  className="
    fixed top-0 left-0 w-full z-50 
    bg-white/80 backdrop-blur-md shadow-md 
    px-16 h-24 flex items-center justify-between
     "
     >

        {/* LOGO */}
        <img
        src="/logo.png"
        className="h-full max-h-24 ml-4 object-contain hover:scale-105 transition-transform duration-300 cursor-pointer"
        />

        {/* Hidden Google Translate */}
        <div id="google_translate_element" className="hidden"></div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-6">
          {/* MENU LINKS */}
          {[
            { name: "Anasayfa", href: "/" },
            { name: "Ürünler", href: "/urunler" },
            { name: "Kurumsal", href: "/kurumsal" },
            { name: "İletişim", href: "/iletisim" },
          ].map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="
                px-6 py-3 rounded-xl font-semibold 
                text-white bg-red-600 shadow-md 
                transition-all duration-300
                hover:bg-black hover:text-white 
                hover:shadow-black/40 
                hover:scale-110 hover:-translate-y-[2px]
              "
            >
              {item.name}
            </a>
          ))}

          {/* 🔥 LOGIN / PROFILE (DESKTOP) */}
          {user ? (
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 rounded-xl bg-black text-white font-semibold">
                👤 {user.name}
              </div>

              <button
                onClick={handleLogout}
                className="
                  px-4 py-2 rounded-xl font-semibold
                  bg-red-600 text-white shadow-md
                  hover:bg-black transition
                "
              >
                Çıkış
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowLogin(true)}
              className="
                px-6 py-3 rounded-xl font-semibold 
                bg-black text-white shadow-md
                hover:bg-red-600 transition-all hover:scale-110
              "
            >
              Giriş Yap
            </button>
          )}

          {/* LANGUAGE DROPDOWN */}
          <div className="relative select-none">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="
                flex items-center gap-2 px-5 py-3
                bg-white text-black border border-gray-300 
                rounded-2xl shadow-md hover:shadow-lg
                hover:bg-gray-100 transition font-semibold
              "
            >
              🌐 Dil
            </button>

            {langOpen && (
              <div
                className="
                  absolute right-0 mt-3 w-52 bg-white rounded-2xl 
                  shadow-xl border border-gray-200 z-50
                  animate-fade-slide-down
                "
              >
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => changeLanguage(lang.code)}
                    className="
                      flex items-center gap-4 w-full 
                      px-5 py-3 hover:bg-red-600 hover:text-white
                      text-gray-800 font-medium transition-all duration-200
                      rounded-2xl
                    "
                  >
                    <img
                      src={`/flags/${lang.code}.svg`}
                      alt={lang.label}
                      className="w-6 h-6 rounded"
                    />
                    <span>{lang.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-red-600"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={36} /> : <Menu size={36} />}
        </button>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div
            className="
            absolute top-full left-0 w-full 
            bg-white shadow-lg z-40 md:hidden
            animate-fade-slide-down
          "
          >
            <div className="flex flex-col py-4 px-6 space-y-3">
              {/* Mobil Menü Linkleri */}
              {[
                { name: "Anasayfa", href: "/" },
                { name: "Ürünler", href: "/urunler" },
                { name: "Kurumsal", href: "/kurumsal" },
                { name: "İletişim", href: "/iletisim" },
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="
                    py-3 px-4 rounded-lg 
                    bg-red-600 text-white font-semibold
                    hover:bg-black transition
                  "
                >
                  {item.name}
                </a>
              ))}

              {/* 🔥 LOGIN / PROFILE (MOBILE) */}
              {user ? (
                <>
                  <div className="py-3 px-4 rounded-lg bg-black text-white font-semibold">
                    👤 {user.name}
                  </div>

                  <button
                    onClick={handleLogout}
                    className="
                      py-3 px-4 rounded-lg 
                      bg-red-600 text-white font-semibold
                      hover:bg-black transition
                    "
                  >
                    Çıkış
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    setShowLogin(true);
                    setMenuOpen(false);
                  }}
                  className="
                    py-3 px-4 rounded-lg 
                    bg-black text-white font-semibold
                    hover:bg-red-600 transition
                  "
                >
                  Giriş Yap
                </button>
              )}

              {/* Mobil Dil Menüsü */}
              <div className="border-t pt-4">
                <p className="text-gray-600 font-semibold mb-2">Dil Seçimi</p>

                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => changeLanguage(lang.code)}
                    className="
                      flex items-center gap-3 w-full 
                      py-2 px-3 rounded-lg
                      hover:bg-red-600 hover:text-white
                      transition text-gray-800 font-medium
                    "
                  >
                    <img
                      src={`/flags/${lang.code}.svg`}
                      className="w-6 h-6 rounded"
                    />
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
