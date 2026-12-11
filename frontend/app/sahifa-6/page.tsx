'use client'

import { useEffect, useLayoutEffect, useState } from "react";
import { CommentModal } from "@/components/PageSections";
import { fetchCardData, readCachedCardData } from "@/lib/cardData";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function CopyIcon({ gradientId }: { gradientId: string }) {
  return (
    <svg className="block" width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="5" y="5" width="13" height="13" rx="4" stroke={`url(#${gradientId})`} strokeWidth="2" />
      <rect x="8" y="8" width="13" height="13" rx="4" stroke={`url(#${gradientId})`} strokeWidth="2" />
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7CEEFF" />
          <stop offset="1" stopColor="#6F98FF" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Page6() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [copyToast, setCopyToast] = useState(false);
  const [toastTimeout, setToastTimeout] = useState<NodeJS.Timeout | null>(null);

  const commissionDisplay = "154 000 сўм";

  const [cardNumberDisplay, setCardNumberDisplay] = useState("");
  const [cardHolderNameDisplay, setCardHolderNameDisplay] = useState("");
  const [isLoadingCard, setIsLoadingCard] = useState(false);

  useIsomorphicLayoutEffect(() => {
    let active = true;

    const cached = readCachedCardData();
    if (cached && (cached.cardNumber || cached.cardHolderName)) {
      setCardNumberDisplay(cached.cardNumber);
      setCardHolderNameDisplay(cached.cardHolderName);
      setIsLoadingCard(false);
    } else {
      setIsLoadingCard(true);
    }

    const load = async () => {
      const fresh = await fetchCardData({ force: true });
      if (!active) return;
      setIsLoadingCard(false);
      if (!fresh) return;
      setCardNumberDisplay(fresh.cardNumber);
      setCardHolderNameDisplay(fresh.cardHolderName);
    };
    load();

    return () => {
      active = false;
    };
  }, []);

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

    setCopyToast(true);
    if (toastTimeout) clearTimeout(toastTimeout);
    const timer = setTimeout(() => {
      setCopyToast(false);
    }, 1800);
    setToastTimeout(timer);
  };

  return (
    <main className="mx-auto flex w-full max-w-[480px] flex-col bg-white overflow-x-hidden relative min-h-screen">
      {/* Payment Logos Header (matches 17.png) */}
      <header className="px-4 pt-3.5 pb-4 border-b border-slate-100 select-none">
        <div className="flex items-center justify-between gap-2">
          {/* UZCARD */}
          <div className="w-[116px] sm:w-[130px] rounded-xs overflow-hidden shadow-2xs border border-slate-200">
            <div className="bg-[#00338D] px-2.5 py-2 flex items-center justify-center">
              <span className="text-[17px] sm:text-[19px] font-black tracking-wider text-white">
                <span className="text-[#FF6B00]">U</span>ZCARD
              </span>
            </div>
            <div className="h-3 bg-[#78C23A]" />
          </div>

          {/* CLICK */}
          <div className="flex items-center gap-1.5">
            <span className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border-[3px] border-[#00A3E0] bg-white">
              <span className="h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-[#00A3E0]/25 border border-[#00A3E0]" />
            </span>
            <span className="text-[19px] sm:text-[22px] font-extrabold tracking-tight text-[#222222]">
              CLICK
            </span>
          </div>

          {/* Payme */}
          <div className="flex items-center gap-0.5">
            <span className="text-[20px] sm:text-[23px] font-extrabold text-[#222222] tracking-tight">
              Pay
            </span>
            <span className="rounded-md bg-[#00CCCC] px-1.5 py-0.5 text-[18px] sm:text-[20px] font-extrabold text-white leading-none">
              me
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-6 sm:gap-8">
          {/* VISA */}
          <span className="text-[24px] sm:text-[28px] font-black italic tracking-tight text-[#1A1F71]">
            <span className="text-[#F7B600]">V</span>ISA
          </span>

          {/* MasterCard */}
          <div className="relative inline-flex items-center justify-center">
            <span className="h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-[#EB001B] inline-block" />
            <span className="h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-[#F79E1B]/90 -ml-3.5 inline-block" />
            <span className="absolute inset-0 flex items-center justify-center text-[9px] sm:text-[10px] font-bold text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">
              MasterCard
            </span>
          </div>

          {/* HUMO */}
          <div className="relative rounded-md bg-[#2E3A4D] px-4 py-2 overflow-hidden shadow-2xs">
            <span className="relative z-10 text-[15px] sm:text-[17px] font-extrabold tracking-wider text-[#E5C158]">
              HUMO
            </span>
            <div className="absolute -right-2 -top-2 h-10 w-6 rotate-12 rounded-full bg-gradient-to-b from-[#F4D06F] to-[#B8860B] opacity-85" />
          </div>
        </div>
      </header>

      {/* 1-blok: Yuqori matn (Крилл) */}
      <section className="px-4 pt-4 pb-2 text-left">
        <p className="text-[#2D3748] text-[15.5px] sm:text-[16px] leading-relaxed">
          Банк иловаси ёки{" "}
          <span className="font-bold text-[#111827]">
            Click, Payme, Paynet
          </span>{" "}
          шаҳобчалари орқали пастда кўрсатилган{" "}
          <span className="font-bold text-[#111827]">
            Давлат базаси карта рақамига
          </span>{" "}
          комиссия тўловини амалга оширинг:{" "}
          <span className="inline-block font-extrabold text-[#D32F2F] whitespace-nowrap">
            154 000 сўм
          </span>
        </p>
        <p className="text-[#111827] font-bold text-[15.5px] sm:text-[16px] mt-3.5 flex items-center gap-1.5">
          <span>Давлат базаси карта рақами</span>
          <span aria-hidden="true">👇</span>
        </p>
      </section>

      {/* Karta raqami */}
      <div className="mx-4 mt-1.5 flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 min-h-[72px] shadow-2xs">
        <div className="flex flex-col gap-1 min-w-0">
          {cardNumberDisplay ? (
            <>
              <span className="text-[19px] sm:text-[21px] font-extrabold tracking-wider text-[#111827] font-mono tabular-nums break-all">
                {cardNumberDisplay}
              </span>
              {cardHolderNameDisplay && (
                <span className="text-[14px] sm:text-[15px] font-semibold uppercase tracking-wide text-[#4B5563] break-words">
                  {cardHolderNameDisplay}
                </span>
              )}
            </>
          ) : isLoadingCard ? (
            <span className="text-sm font-medium text-slate-400">
              Маълумот юкланмоқда...
            </span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => copyToClipboard(cardNumberDisplay)}
          aria-label="Karta raqamini nusxalash"
          className="p-1.5 rounded-lg hover:bg-slate-200/60 active:scale-95 transition cursor-pointer shrink-0"
        >
          <CopyIcon gradientId="gradientCard" />
        </button>
      </div>

      {/* Komissiya summasi */}
      <div className="mx-4 mt-4">
        <p className="mb-1.5 text-[15px] font-bold text-[#111827]">
          Тўлов суммаси:
        </p>
        <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 shadow-2xs">
          <span className="text-[18px] sm:text-[19px] font-extrabold text-[#111827] tabular-nums">
            {commissionDisplay}
          </span>
          <button
            type="button"
            onClick={() => copyToClipboard(commissionDisplay)}
            aria-label="Komissiya summasini nusxalash"
            className="p-1.5 rounded-lg hover:bg-slate-200/60 active:scale-95 transition cursor-pointer shrink-0"
          >
            <CopyIcon gradientId="gradientAmount" />
          </button>
        </div>
      </div>

      {/* 2-blok: O'rtadagi matn (Крилл) */}
      <div className="mx-4 pt-5 pb-3.5 text-left">
        <p className="text-[#2D3748] text-[15.5px] sm:text-[16px] leading-relaxed">
          Тўловни амалга оширганингиздан сўнг,{" "}
          <span className="font-bold text-[#111827]">«Мен ўтказдим»</span>{" "}
          тугмасини босинг ва ёрдам пули ўтказилишини кутинг.
        </p>
      </div>

      {/* Men o'tkazdim button */}
      <button
        type="button"
        className="mx-4 mb-5 py-3.5 bg-[#39A9D7] hover:bg-[#2d98c4] active:scale-[0.99] cursor-pointer text-white font-bold text-[19px] sm:text-xl rounded-xl flex items-center justify-center text-center break-words shadow-xs transition"
      >
        Мен ўтказдим
      </button>

      {/* 3-blok: Pastki matn - kulrang fonli blok (Крилл) */}
      <div className="flex-1 bg-[#F3F4F6] border-t border-slate-200/80 shadow-[inset_0_4px_10px_rgba(0,0,0,0.04)] px-5 py-6 text-center">
        <p className="text-[#404040] text-[15px] sm:text-[15.5px] leading-relaxed">
          Агар сизда тўлов қилиш учун шахсий банк картангиз мавжуд бўлмаса, Paynet орқали ёки бошқа бир шахснинг картасидан Давлат базаси банк карта рақамига тўлов қилишингиз мумкин.
        </p>
      </div>

      <CommentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Toast: Kopy qilindi */}
      {copyToast && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 flex items-center gap-2.5 rounded-2xl bg-black/85 px-6 py-3.5 text-white shadow-2xl backdrop-blur-md pointer-events-none transition-all duration-300">
          <span className="text-base font-bold tracking-wide">Нусха олинди</span>
          <svg className="w-6 h-6 text-emerald-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
    </main>
  );
}
