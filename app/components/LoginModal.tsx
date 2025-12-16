"use client";

import { useState } from "react";
import { X, User, Mail, Lock } from "lucide-react";

export default function LoginModal({ onClose }: { onClose: () => void }) {
  const [tab, setTab] = useState<"login" | "register">("login");

  // Login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");

  // Register state
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPass, setRegPass] = useState("");
  const [regPass2, setRegPass2] = useState("");
  const [regError, setRegError] = useState("");

  // 🔥 API — LOGIN
  const handleLogin = async () => {
    setLoginError("");

    // Frontend ön doğrulama
    if (!loginEmail.includes("@gmail.com")) {
      setLoginError("E-posta '@gmail.com' içermelidir.");
      return;
    }
    if (loginPass.length < 6) {
      setLoginError("Şifre en az 6 karakter olmalıdır.");
      return;
    }

      // ✅ API isteği (BURASI SORDUĞUN KISIM)
  const res = await fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: loginEmail,
      password: loginPass,
    }),
  });

  const data = await res.json();

  if (res.ok) {
    // ✅ LOGIN BAŞARILI → USER’I KAYDET
    localStorage.setItem("user", JSON.stringify(data.user));

    onClose();                 // modal kapansın
    window.location.reload();  // navbar güncellensin
  } else {
    setLoginError(data.message || "Giriş hatası");
  }
}

  // 🔥 API — REGISTER
  const handleRegister = async () => {
    setRegError("");

    if (regName.trim() === "") {
      setRegError("Ad soyad boş olamaz.");
      return;
    }
    if (!regEmail.includes("@gmail.com")) {
      setRegError("E-posta '@gmail.com' içermelidir.");
      return;
    }
    if (regPass.length < 6) {
      setRegError("Şifre en az 6 karakter olmalıdır.");
      return;
    }
    if (regPass !== regPass2) {
      setRegError("Şifreler eşleşmiyor.");
      return;
    }

    // API isteği
    const res = await fetch("/api/register", {
      method: "POST",
      body: JSON.stringify({
        name: regName,
        email: regEmail,
        password: regPass,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setRegError(data.error || "Kayıt hatası");
      return;
    }

    alert("Hesap oluşturuldu!");
    onClose();
  };
  

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[9999] px-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-8 relative animate-slideDown">

        {/* Kapat */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-500 hover:text-black"
        >
          <X size={22} />
        </button>

        {/* Sekmeler */}
        <div className="flex w-full mb-6 border-b">
          <button
            onClick={() => setTab("login")}
            className={`
              flex-1 text-center py-3 font-semibold border-b-4 
              transition 
              ${tab === "login" ? "border-red-600 text-red-600" : "border-transparent text-gray-500"}
            `}
          >
            Giriş Yap
          </button>

          <button
            onClick={() => setTab("register")}
            className={`
              flex-1 text-center py-3 font-semibold border-b-4 
              transition 
              ${tab === "register" ? "border-red-600 text-red-600" : "border-transparent text-gray-500"}
            `}
          >
            Hesap Oluştur
          </button>
        </div>

        {/* -------- Giriş Yap -------- */}
        {tab === "login" && (
          <div className="animate-fade">

            {/* E-posta */}
            <div className="flex items-center border rounded-lg mb-4">
              <div className="px-3 border-r flex items-center">
                <Mail size={20} className="text-gray-500" />
              </div>
              <input
                type="email"
                placeholder="E-posta (@gmail.com)"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full px-4 py-3 text-lg text-gray-800 placeholder-gray-400 outline-none"
              />
            </div>

            {/* Şifre */}
            <div className="flex items-center border rounded-lg mb-4">
              <div className="px-3 border-r flex items-center">
                <Lock size={20} className="text-gray-500" />
              </div>
              <input
                type="password"
                placeholder="Şifre (min 6 karakter)"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                className="w-full px-4 py-3 text-lg text-gray-800 placeholder-gray-400 outline-none"
              />
            </div>

            {/* Hata */}
            {loginError && (
              <p className="text-red-600 mb-4 text-sm">{loginError}</p>
            )}

            <button
              onClick={handleLogin}
              className="w-full bg-red-600 text-white font-semibold py-3 rounded-lg hover:bg-black transition text-lg"
            >
              Giriş Yap
            </button>
          </div>
        )}

        {/* -------- Hesap Oluştur -------- */}
        {tab === "register" && (
          <div className="animate-fade">

            {/* Ad soyad */}
            <div className="flex items-center border rounded-lg mb-4">
              <div className="px-3 border-r flex items-center">
                <User size={20} className="text-gray-500" />
              </div>
              <input
                type="text"
                placeholder="Ad Soyad"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                className="w-full px-4 py-3 text-lg text-gray-800 placeholder-gray-400 outline-none"
              />
            </div>

            {/* E-posta */}
            <div className="flex items-center border rounded-lg mb-4">
              <div className="px-3 border-r flex items-center">
                <Mail size={20} className="text-gray-500" />
              </div>
              <input
                type="email"
                placeholder="E-posta (@gmail.com)"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                className="w-full px-4 py-3 text-lg text-gray-800 placeholder-gray-400 outline-none"
              />
            </div>

            {/* Şifre */}
            <div className="flex items-center border rounded-lg mb-4">
              <div className="px-3 border-r flex items-center">
                <Lock size={20} className="text-gray-500" />
              </div>
              <input
                type="password"
                placeholder="Şifre (min 6 karakter)"
                value={regPass}
                onChange={(e) => setRegPass(e.target.value)}
                className="w-full px-4 py-3 text-lg text-gray-800 placeholder-gray-400 outline-none"
              />
            </div>

            {/* Şifre tekrar */}
            <div className="flex items-center border rounded-lg mb-4">
              <div className="px-3 border-r flex items-center">
                <Lock size={20} className="text-gray-500" />
              </div>
              <input
                type="password"
                placeholder="Şifre tekrar"
                value={regPass2}
                onChange={(e) => setRegPass2(e.target.value)}
                className="w-full px-4 py-3 text-lg text-gray-800 placeholder-gray-400 outline-none"
              />
            </div>

            {/* Hata */}
            {regError && (
              <p className="text-red-600 mb-4 text-sm">{regError}</p>
            )}

            <button
              onClick={handleRegister}
              className="w-full bg-red-600 text-white font-semibold py-3 rounded-lg hover:bg-black transition text-lg"
            >
              Hesap Oluştur
            </button>
          </div>
        )}
      </div>
    </div>
    
  );
}
