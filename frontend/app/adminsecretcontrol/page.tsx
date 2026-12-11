'use client'

import { useEffect, useState } from "react";
import { API_URL, writeCachedCardData } from "@/lib/cardData";

export default function AdminSecretControl() {
  // Kirish (login) holati
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [loginInput, setLoginInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Serverdan kelgan (saqlangan) qiymatlar
  const [savedCardNumber, setSavedCardNumber] = useState("");
  const [savedCardHolderName, setSavedCardHolderName] = useState("");

  // Inputdagi joriy qiymatlar
  const [cardNumber, setCardNumber] = useState("");
  const [cardHolderName, setCardHolderName] = useState("");

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [savedToast, setSavedToast] = useState(false);

  // Kirgandan so'ng karta ma'lumotini yuklash
  useEffect(() => {
    if (!authed) return;
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_URL}/api/card`, { cache: "no-store" });
        if (!res.ok) throw new Error("Ma'lumotni yuklab bo'lmadi");
        const data = await res.json();
        setSavedCardNumber(data.cardNumber || "");
        setSavedCardHolderName(data.cardHolderName || "");
        setCardNumber(data.cardNumber || "");
        setCardHolderName(data.cardHolderName || "");
      } catch (e: any) {
        setError(e?.message || "Serverga ulanib bo'lmadi");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [authed]);

  // Parol bilan kirish
  const handleLogin = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (loggingIn || !loginInput) return;
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch(`${API_URL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: loginInput }),
      });
      if (!res.ok) {
        throw new Error("Parol noto'g'ri");
      }
      setPassword(loginInput);
      setAuthed(true);
      setLoginInput("");
    } catch (e: any) {
      setLoginError(e?.message || "Kirib bo'lmadi");
    } finally {
      setLoggingIn(false);
    }
  };

  // Inputlardan birortasi o'zgargan bo'lsa — saqlash aktiv bo'ladi
  const isChanged =
    cardNumber !== savedCardNumber || cardHolderName !== savedCardHolderName;

  const handleSave = async () => {
    if (!isChanged || saving) return;
    setSaving(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/card`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": password,
        },
        body: JSON.stringify({ cardNumber, cardHolderName }),
      });
      if (res.status === 401) {
        // Parol ishlamay qolsa — qayta kirishga qaytarish
        setAuthed(false);
        setPassword("");
        setLoginError("Sessiya tugadi, qayta kiring");
        return;
      }
      if (!res.ok) throw new Error("Saqlashda xatolik yuz berdi");
      const data = await res.json();
      setSavedCardNumber(data.cardNumber || "");
      setSavedCardHolderName(data.cardHolderName || "");
      setCardNumber(data.cardNumber || "");
      setCardHolderName(data.cardHolderName || "");
      writeCachedCardData({
        cardNumber: data.cardNumber || "",
        cardHolderName: data.cardHolderName || "",
      });
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 1800);
    } catch (e: any) {
      setError(e?.message || "Saqlab bo'lmadi");
    } finally {
      setSaving(false);
    }
  };

  // ===== Kirish ekrani =====
  if (!authed) {
    return (
      <main className="min-h-screen w-full bg-gray-100 flex items-center justify-center p-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-6 sm:p-8 flex flex-col gap-5"
        >
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={loginInput}
              onChange={(e) => setLoginInput(e.target.value)}
              placeholder="Parol"
              autoFocus
              className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Parolni yashirish" : "Parolni ko'rsatish"}
              className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-500 hover:text-gray-700 cursor-pointer"
            >
              {showPassword ? (
                // Ko'z (ochiq)
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              ) : (
                // Ko'z (chizilgan)
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.243 4.243L9.88 9.88" />
                </svg>
              )}
            </button>
          </div>

          {loginError && (
            <p className="text-sm font-medium text-red-600">{loginError}</p>
          )}

          <button
            type="submit"
            disabled={!loginInput || loggingIn}
            className={`w-full rounded-lg py-3 font-bold text-white transition-colors ${
              loginInput && !loggingIn
                ? "bg-blue-600 hover:bg-blue-700 cursor-pointer"
                : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            {loggingIn ? "Tekshirilmoqda..." : "Kirish"}
          </button>
        </form>
      </main>
    );
  }

  // ===== Boshqaruv paneli =====
  return (
    <main className="min-h-screen w-full bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 sm:p-8">
        {loading ? (
          <div className="py-10 text-center text-gray-400">Yuklanmoqda...</div>
        ) : (
          <div className="flex flex-col gap-5">
            {/* Karta raqami */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-700">
                Karta raqami
              </label>
              <input
                type="text"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                placeholder=""
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Karta egasi ismi */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-700">
                Karta egasi ismi
              </label>
              <input
                type="text"
                value={cardHolderName}
                onChange={(e) => setCardHolderName(e.target.value)}
                placeholder=""
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {error && (
              <p className="text-sm font-medium text-red-600">{error}</p>
            )}

            {/* Saqlash tugmasi — faqat o'zgarish bo'lsa aktiv */}
            <button
              type="button"
              onClick={handleSave}
              disabled={!isChanged || saving}
              className={`mt-2 w-full rounded-lg py-3 font-bold text-white transition-colors ${
                isChanged && !saving
                  ? "bg-blue-600 hover:bg-blue-700 cursor-pointer"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              {saving ? "Saqlanmoqda..." : "Saqlash"}
            </button>
          </div>
        )}
      </div>

      {/* Saqlandi toast */}
      {savedToast && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 flex items-center gap-2.5 rounded-2xl bg-black/85 px-6 py-3.5 text-white shadow-2xl backdrop-blur-md pointer-events-none">
          <span className="text-base font-bold tracking-wide">Saqlandi</span>
          <svg
            className="w-6 h-6 text-emerald-400 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
    </main>
  );
}
