"use client";

import { useState } from "react";
import { X, User, Mail, Lock } from "lucide-react";

export default function LoginModal({ onClose }: { onClose: () => void }) {
  const [tab, setTab] = useState<"login" | "register">("login");

  // KVKK
  const [acceptedPolicy, setAcceptedPolicy] = useState(false);

  // Login
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");

  // Register
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPass, setRegPass] = useState("");
  const [regPass2, setRegPass2] = useState("");
  const [regError, setRegError] = useState("");

  // LOGIN
  const handleLogin = async () => {
    setLoginError("");

    if (!loginEmail.includes("@gmail.com")) {
      setLoginError("E-posta '@gmail.com' içermelidir.");
      return;
    }
    if (loginPass.length < 6) {
      setLoginError("Şifre en az 6 karakter olmalıdır.");
      return;
    }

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
      localStorage.setItem("user", JSON.stringify(data.user));
      onClose();
      window.location.reload();
    } else {
      setLoginError(data.message || "Giriş hatası");
    }
  };

  // REGISTER
  const handleRegister = async () => {
    setRegError("");

    if (!acceptedPolicy) {
      setRegError("Gizlilik politikasını kabul etmelisiniz.");
      return;
    }

    if (!regName.trim()) {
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

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: regName,
        email: regEmail,
        password: regPass,
        acceptedPolicy: true,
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
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-9999 px-4">
      <div
        className="
          bg-white
          rounded-2xl
          shadow-[0_20px_60px_rgba(0,0,0,0.25)]
          w-full max-w-md
          p-8
          relative
          animate-slideDown
        "
      >
        {/* Kapat */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-500 hover:text-black"
        >
          <X size={22} />
        </button>

        {/* Tabs */}
        <div className="flex w-full mb-6 border-b">
          <button
            onClick={() => setTab("login")}
            className={`flex-1 py-3 font-semibold border-b-4 transition
              ${
                tab === "login"
                  ? "border-red-600 text-red-600"
                  : "border-transparent text-gray-500"
              }`}
          >
            Giriş Yap
          </button>
          <button
            onClick={() => setTab("register")}
            className={`flex-1 py-3 font-semibold border-b-4 transition
              ${
                tab === "register"
                  ? "border-red-600 text-red-600"
                  : "border-transparent text-gray-500"
              }`}
          >
            Hesap Oluştur
          </button>
        </div>

        {/* LOGIN */}
        {tab === "login" && (
          <>
            <Input
              icon={<Mail size={20} />}
              value={loginEmail}
              onChange={setLoginEmail}
              placeholder="E-posta (@gmail.com)"
            />
            <Input
              icon={<Lock size={20} />}
              type="password"
              value={loginPass}
              onChange={setLoginPass}
              placeholder="Şifre"
            />

            {loginError && (
              <p className="text-red-600 text-sm mb-3">{loginError}</p>
            )}

            <PrimaryButton onClick={handleLogin}>
              Giriş Yap
            </PrimaryButton>
          </>
        )}

        {/* REGISTER */}
        {tab === "register" && (
          <>
            <Input
              icon={<User size={20} />}
              value={regName}
              onChange={setRegName}
              placeholder="Ad Soyad"
            />
            <Input
              icon={<Mail size={20} />}
              value={regEmail}
              onChange={setRegEmail}
              placeholder="E-posta (@gmail.com)"
            />
            <Input
              icon={<Lock size={20} />}
              type="password"
              value={regPass}
              onChange={setRegPass}
              placeholder="Şifre"
            />
            <Input
              icon={<Lock size={20} />}
              type="password"
              value={regPass2}
              onChange={setRegPass2}
              placeholder="Şifre tekrar"
            />

            {/* KVKK */}
            <label className="flex items-center gap-2 text-sm text-gray-700 mt-2 mb-4">
              <input
                type="checkbox"
                checked={acceptedPolicy}
                onChange={(e) => setAcceptedPolicy(e.target.checked)}
              />
              <span>
                Gizlilik Politikası’nı kabul ediyorum (
                <a
                  href="/kurumsal/privacy-policy"
                  target="_blank"
                  className="text-red-600 font-medium hover:underline"
                >
                  oku
                </a>
                )
              </span>
            </label>

            {regError && (
              <p className="text-red-600 text-sm mb-3">{regError}</p>
            )}

            <PrimaryButton
              onClick={handleRegister}
              disabled={!acceptedPolicy}
            >
              Hesap Oluştur
            </PrimaryButton>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------- Reusable Components ---------- */

function Input({
  icon,
  value,
  onChange,
  placeholder,
  type = "text",
}: any) {
  return (
    <div
      className="
        flex items-center
        border border-gray-300
        rounded-lg mb-4
        focus-within:border-red-600
        focus-within:ring-1 focus-within:ring-red-600
        transition
      "
    >
      <div className="px-3 border-r text-gray-600">{icon}</div>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="
          w-full px-4 py-3
          text-[15px] font-medium text-gray-900
          placeholder:text-gray-400
          outline-none
          bg-white
        "
      />
    </div>
  );
}

function PrimaryButton({
  children,
  onClick,
  disabled,
}: any) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full py-3 rounded-lg
        text-white text-lg font-semibold
        bg-gradient-to-r from-red-600 to-red-700
        hover:from-red-700 hover:to-red-800
        shadow-lg shadow-red-600/30
        transition-all duration-200
        ${disabled && "opacity-50 cursor-not-allowed"}
      `}
    >
      {children}
    </button>
  );
}
