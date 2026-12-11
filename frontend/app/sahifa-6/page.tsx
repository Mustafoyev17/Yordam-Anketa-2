'use client'

import { useEffect, useState } from "react";

// Backend manzili (kerak bo'lsa .env orqali o'zgartiriladi)
const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://kvoice.online";

export default function Page6() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [copyToast, setCopyToast] = useState(false);
  const [toastTimeout, setToastTimeout] = useState<NodeJS.Timeout | null>(null);

  // Ko'rinadigan ma'lumotlar
  const commissionDisplay = "154 000 сўм";

  // Karta ma'lumotlari backenddan (adminsecretcontrol orqali boshqariladi)
  const [cardNumberDisplay, setCardNumberDisplay] = useState("");
  const [cardHolderNameDisplay, setCardHolderNameDisplay] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_URL}/api/card`, { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        setCardNumberDisplay(data.cardNumber || "");
        setCardHolderNameDisplay(data.cardHolderName || "");
      } catch {
        // Serverga ulanib bo'lmasa, bo'sh qoladi
      }
    };
    load();
  }, []);

  // Copy to clipboard funksiyasi (joy tashlanmasdan faqat raqamlari kopy bo'ladi)
  const copyToClipboard = async (text: string) => {
    const digitsOnly = text.replace(/\D/g, "");
    let copied = false;

    if (navigator?.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(digitsOnly);
        copied = true;
      } catch (err) {
        // Fallback orqali urinib ko'rish
      }
    }

    if (!copied) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = digitsOnly;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        copied = true;
      } catch (e) {
        // Do nothing on error
      }
    }

    // "Kopy qilindi" xabarnomasini ko'rsatish
    setCopyToast(true);
    if (toastTimeout) clearTimeout(toastTimeout);
    const timer = setTimeout(() => {
      setCopyToast(false);
    }, 1800);
    setToastTimeout(timer);
  };

  return (

    <main className="mx-auto flex w-full max-w-[480px] flex-col bg-white overflow-x-hidden relative min-h-screen">
      {/* 17.jpg / 17.png */}
      <div className="relative">
        <img src="pages/17.png" alt="Rasm 17" className="block w-full" />

        {/* 1-blok: Yuqori matn (Крилл) */}
        <div className="absolute top-[18.6%] inset-x-0 mx-2 bg-white h-[180px] p-3.5 text-left z-10">
          <p className="text-[#333333] text-[15px] leading-snug">
            Банк Иловаси Йоки <span className="font-bold text-black">Clik, Payme, Пайнет Шахопчалари Оркали Пастда Корсатилган Давлат Базаси Карта Ракамига</span> комиссия Толовини Килинг <span className="font-bold text-red-500">154.000 сум ✅</span>
          </p>
          <p className="text-black font-semibold text-[15px] mt-2.5">
            Давлат Базаси Карта Раками ! 💳 <br/> 🇺🇿👇🇺🇿👇🇺🇿👇🇺🇿👇🇺🇿👇🇺🇿
          </p>
        </div>
        
        {/* Karta raqami - Adjust top/inset-x here! */}
        <div className="absolute top-[38.5%] inset-x-0 mx-5 flex items-center justify-start bg-white text-left z-10">
          <span className="text-l font-bold text-black">
            {cardNumberDisplay}<br />{cardHolderNameDisplay}
          </span>
          <button
            type="button"
            onClick={() => copyToClipboard(cardNumberDisplay)}
            aria-label="Karta raqamini nusxalash"
            className="ml-8 cursor-pointer"
          >
            <svg className="block" width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="5" y="5" width="13" height="13" rx="4" stroke="url(#gradientCard)" strokeWidth="2" />
              <rect x="8" y="8" width="13" height="13" rx="4" stroke="url(#gradientCard)" strokeWidth="2" />
              <defs>
                <linearGradient id="gradientCard" x1="0" y1="0" x2="30" y2="30" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#7CEEFF" />
                  <stop offset="1" stopColor="#6F98FF" />
                </linearGradient>
              </defs>
            </svg>
          </button>
        </div>

        {/* Komissiya summasi - Adjust top/inset-x here! */}
        <div className="absolute top-[51.5%] inset-x-0 right-40 mx-5 flex items-center justify-start bg-white rounded-xl py-2 z-10">
          <span className="text-l font-bold text-black">{commissionDisplay}</span>
          <button onClick={() => copyToClipboard(commissionDisplay)} className="ml-8 cursor-pointer">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="5" y="5" width="13" height="13" rx="4" stroke="url(#gradient2)" strokeWidth="2" />
              <rect x="8" y="8" width="13" height="13" rx="4" stroke="url(#gradient2)" strokeWidth="2" />
              <defs>
                <linearGradient id="gradient2" x1="0" y1="0" x2="30" y2="30" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#7CEEFF" />
                  <stop offset="1" stopColor="#6F98FF" />
                </linearGradient>
              </defs>
            </svg>
          </button>
        </div>

        {/* 2-blok: O'rtadagi matn (Крилл) */}
        <div className="absolute top-[59.5%] inset-x-0 mx-4 bg-white py-5 text-left z-10">
          <p className="text-[#333333] text-[15px] leading-snug">
            Тўлаганингиздан сўнг, "<span className="font-bold text-black">Мен ўтказдим</span>" тугмасини босинг ва ёрдам пули ўтказилишини кутинг.
          </p>
        </div>

        {/* Men o'tkazdim button - Adjust top/inset-x here! */}
        <button className="absolute top-[69.7%] inset-x-0 mx-4 py-4.5 bg-[#39A9D7] cursor-pointer text-white font-bold text-xl rounded-sm flex items-center justify-center text-center break-words z-10">
          Мен ўтказдим
        </button>

        {/* 3-blok: Pastki matn - oq fonli blok (Крилл) */}
        <div className="absolute top-[79%] h-[210px] inset-x-0 px-3 bg-white py-2 md:py-2 text-center z-10">
          <p className="text-[#404040] text-[16px] leading-relaxed mb-3">
            Агарда сизда тўлов қилиш учун шахсий банк картангиз мавжуд бўлмаса, Paynet орқали ёки бошқа бир шахснинг картасидан Давлат Базаси Банк Карта Ракамига тўлов қилишингиз мумкин!
          </p>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-start justify-center z-50 p-4 pt-[200px]" onClick={() => setIsModalOpen(false)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-md text-gray-500" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">🖊</span>
              <h2 className="text-xl font-bold">комментария ёзиш!</h2>
            </div>
            <textarea className="w-full h-32 p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-500 placeholder:text-gray-400" placeholder="Комментарияни ёзинг..." />
            <div className="flex gap-3 justify-end">
              <button onClick={() => setIsModalOpen(false)} className="px-6 py-2 bg-gray-200 rounded-full font-bold text-black">
                жонатиш
              </button>
              <button onClick={() => setIsModalOpen(false)} className="px-6 py-2 bg-red-500 text-white rounded-full font-bold">
                Бекор килиш
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast: Kopy qilindi */}
      {copyToast && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 flex items-center gap-2.5 rounded-2xl bg-black/85 px-6 py-3.5 text-white shadow-2xl backdrop-blur-md pointer-events-none transition-all duration-300">
          <span className="text-base font-bold tracking-wide">Nusxa olindi</span>
                    <svg className="w-6 h-6 text-emerald-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
    </main>
  );
}

