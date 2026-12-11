'use client'

import { useEffect, useRef, useState } from "react";
import { fetchAndCacheCard, readCachedCard } from "@/lib/cardCache";

export default function Page6() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [copyToast, setCopyToast] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Ko'rinadigan ma'lumotlar
  const commissionDisplay = "154 000 сўм";

  // Karta ma'lumotlari backenddan (adminsecretcontrol orqali boshqariladi)
  const [cardNumberDisplay, setCardNumberDisplay] = useState("");
  const [cardHolderNameDisplay, setCardHolderNameDisplay] = useState("");
  const [isLoadingCard, setIsLoadingCard] = useState(false);

  useEffect(() => {
    let active = true;
    const cached = readCachedCard();

    if (cached) {
      setCardNumberDisplay(cached.cardNumber);
      setCardHolderNameDisplay(cached.cardHolderName);
    } else {
      setIsLoadingCard(true);
    }

    // Fon rejimida yangilab qo'yish (kesh bo'lsa ham yangi ma'lumot bilan sinxronlanadi)
    fetchAndCacheCard().then((fresh) => {
      if (!active) return;
      if (fresh) {
        setCardNumberDisplay(fresh.cardNumber);
        setCardHolderNameDisplay(fresh.cardHolderName);
      }
      setIsLoadingCard(false);
    });

    return () => {
      active = false;
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Copy to clipboard funksiyasi (joy tashlanmasdan faqat raqamlari kopy bo'ladi)
  const copyToClipboard = async (text: string) => {
    const digitsOnly = text.replace(/\D/g, "");
    if (!digitsOnly) return;

    let copied = false;

    if (navigator?.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(digitsOnly);
        copied = true;
      } catch {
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
      } catch {
        // Do nothing on error
      }
    }

    // "Kopy qilindi" xabarnomasini ko'rsatish
    setCopyToast(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setCopyToast(false);
    }, 1800);
  };

  return (
    <main className="mx-auto flex w-full max-w-[480px] flex-col bg-white overflow-x-hidden relative min-h-screen">
      {/* 17.png */}
      <div className="relative w-full">
        <img src="/pages/17.png" alt="Rasm 17" className="block w-full h-auto select-none" />

        {/* 1-blok: Yuqori matn (Крилл) */}
        <div className="absolute top-[17.0%] bottom-[63.5%] inset-x-0 px-4 sm:px-5 bg-white flex flex-col justify-between py-1.5 min-[390px]:py-2 text-left z-10">
          <p className="text-[#2B2B2B] text-[14px] min-[390px]:text-[15.5px] min-[440px]:text-[17px] leading-[1.35] min-[390px]:leading-[1.4]">
            Банк иловаси ёки{" "}
            <span className="font-bold text-black">
              Click, Payme, Paynet шахобчалари орқали
            </span>{" "}
            пастда кўрсатилган Давлат базаси карта рақамига комиссия тўловини амалга оширинг:{" "}
            <span className="font-bold text-[#D32F2F] whitespace-nowrap">154 000 сўм</span>
          </p>
          <p className="text-black font-bold text-[14.5px] min-[390px]:text-[16px] min-[440px]:text-[17px] flex items-center gap-1.5">
            <span>Давлат базаси карта рақами</span>
            <span aria-hidden="true">💳👇</span>
          </p>
        </div>

        {/* Karta raqami */}
        <div className="absolute top-[36.8%] bottom-[55.6%] left-[4.8%] right-[4.8%] bg-white border border-[#E2E8F0] rounded-xl px-3.5 sm:px-4 flex items-center justify-between gap-3 z-10 shadow-2xs">
          <div className="min-w-0 flex-1 text-left">
            <span className="block font-bold text-[#111827] text-[17px] min-[390px]:text-[19px] min-[440px]:text-[20px] tracking-wide tabular-nums leading-tight truncate">
              {cardNumberDisplay || (isLoadingCard ? "Юкланмоқда..." : "")}
            </span>
            {cardHolderNameDisplay && (
              <span className="block text-[13px] min-[390px]:text-[14.5px] min-[440px]:text-[15px] font-semibold text-[#4B5563] leading-tight mt-0.5 truncate">
                {cardHolderNameDisplay}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => copyToClipboard(cardNumberDisplay)}
            aria-label="Karta raqamini nusxalash"
            className="shrink-0 p-1.5 rounded-lg hover:bg-slate-100 active:scale-95 transition cursor-pointer"
          >
            <svg className="block w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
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

        {/* To'lov summasi sarlavhasi */}
        <div className="absolute top-[46.6%] bottom-[49.3%] left-[4.8%] right-[4.8%] bg-white flex items-end pb-1 z-10">
          <span className="text-black font-bold text-[15px] min-[390px]:text-[16.5px] min-[440px]:text-[17.5px]">
            Тўлов суммаси:
          </span>
        </div>

        {/* Komissiya summasi */}
        <div className="absolute top-[51.2%] bottom-[42.8%] left-[4.8%] w-[62%] max-w-[290px] bg-white border border-[#E2E8F0] rounded-xl px-3.5 sm:px-4 flex items-center justify-between gap-2 z-10 shadow-2xs">
          <span className="font-bold text-[#111827] text-[17px] min-[390px]:text-[19px] min-[440px]:text-[20px] tracking-wide tabular-nums whitespace-nowrap">
            {commissionDisplay}
          </span>
          <button
            type="button"
            onClick={() => copyToClipboard(commissionDisplay)}
            aria-label="Summani nusxalash"
            className="shrink-0 p-1.5 rounded-lg hover:bg-slate-100 active:scale-95 transition cursor-pointer"
          >
            <svg className="block w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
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
        <div className="absolute top-[59.2%] bottom-[31.0%] left-[4.8%] right-[4.8%] bg-white flex items-center text-left z-10">
          <p className="text-[#2B2B2B] text-[14.5px] min-[390px]:text-[16px] min-[440px]:text-[17px] leading-[1.4]">
            Тўлаганингиздан сўнг,{" "}
            <span className="font-bold text-black">«Мен ўтказдим»</span>{" "}
            тугмасини босинг ва ёрдам пули ўтказилишини кутинг.
          </p>
        </div>

        {/* Men o'tkazdim button */}
        <button
          type="button"
          className="absolute top-[69.5%] bottom-[23.8%] left-[4.4%] right-[4.4%] bg-[#39A9D7] hover:bg-[#2F98C4] active:scale-[0.99] transition cursor-pointer text-white font-bold text-[19px] min-[390px]:text-[21px] min-[440px]:text-[22px] rounded-md flex items-center justify-center text-center z-10 shadow-xs"
        >
          Мен ўтказдим
        </button>

        {/* 3-blok: Pastki matn - kulrang fonli blok (Крилл) */}
        <div className="absolute top-[80.8%] bottom-0 inset-x-0 bg-[#F5F5F5] px-4 sm:px-5 flex flex-col items-center justify-center text-center z-10">
          <p className="text-[#333333] text-[14.5px] min-[390px]:text-[16px] min-[440px]:text-[17px] leading-[1.45] max-w-[440px]">
            Агарда сизда тўлов қилиш учун шахсий банк картангиз мавжуд бўлмаса,{" "}
            <span className="font-semibold text-black">Paynet</span> орқали ёки бошқа бир шахснинг картасидан Давлат базаси банк карта рақамига тўлов қилишингиз мумкин!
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

