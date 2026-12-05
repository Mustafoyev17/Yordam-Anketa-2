'use client'

import { useState, useEffect } from "react"
import {
  RegistryHeader,
  ReceiptZigzag,
  CommentsSection,
  BankFooter,
  CommentModal,
  type CommentItem,
} from "@/components/PageSections"

const comments: CommentItem[] = [
  {
    name: "Nazokat Allaberganova",
    text: "Салом хаммага мен бундайларга ишонмас эдим хаммаси 100% рост экан комиссия толавини толав килибди тезда картамга утказиб беришди",
    time: "14 сек. назад",
  },
  {
    name: "Сурож Каландаров",
    text: "Assalomu alaykum,men oldin katta raxman xozir kartamga tashab berishda",
    time: "14 сек. назад",
  },
  {
    name: "Хикмат Шаданов",
    text: "Tashab berishdi katta raxmat",
    time: "28 сек. назад",
  },
  {
    name: "Mansurbek Qo'chqarov",
    text: "Raxmat katta men 154.000 so'm kamiya to'lavini kildim kartamga tashab berishdi rost ekam",
    time: "32 сек. назад",
  },
  {
    name: "Санатбек Юсупов",
    text: "Рахмат катта менга 6.700.000 сом ташаб беришди картамга.",
    time: "14 сек. назад",
  },
  {
    name: "Ирода Усманова",
    text: "Комисия толавини толав килиб коркувдим хаммаси рост экан",
    time: "41 сек. назад",
  },
];

export default function Page3() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userName, setUserName] = useState("");
  const [userPassport, setUserPassport] = useState("");

  useEffect(() => {
    setUserName(localStorage.getItem("userName") || "");
    setUserPassport(localStorage.getItem("userPassport") || "");
  }, []);

  return (
    <main className="mx-auto flex w-full max-w-[480px] bg-white flex-col overflow-x-hidden relative">
      <style>{`
        @keyframes ripple {
          0% {
            transform: scaleX(1) scaleY(1);
            opacity: 0.5;
          }
          100% {
            transform: scaleX(1.1) scaleY(2);
            opacity: 0;
          }
        }
        .animate-ripple {
          animation: ripple 2s ease-out infinite;
        }
        .animate-ripple-delay-1 {
          animation: ripple 2s ease-out 0.6s infinite;
        }
        .animate-ripple-delay-2 {
          animation: ripple 2s ease-out 1.2s infinite;
        }
      `}</style>

      <RegistryHeader />

      {/* Green Status Pill */}
      <div className="bg-white px-3 pt-4 pb-3 select-none">
        <div className="w-full rounded-xl bg-[#08A652] py-2.5 px-4 text-center shadow-[0_2px_6px_rgba(8,166,82,0.2)]">
          <span className="text-[16px] sm:text-[19px] font-bold text-white tracking-tight">
            Ёрдам пули ажратилди 6 700 000 сўм
          </span>
        </div>
      </div>

      {/* 24/7 Yellow Banner */}
      <div className="w-full bg-[#F9FFCD] py-2 sm:py-2.5 px-3 flex items-center justify-center gap-1.5 shadow-[0_2px_6px_rgba(0,0,0,0.06)] select-none">
        <span className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full bg-[#222222] text-white text-xs font-extrabold leading-none shrink-0">
          !
        </span>
        <span className="text-[15px] sm:text-[17px] font-bold text-[#222222] tracking-tight">
          Биз сиз учун 24/7 ишлаймиз!
        </span>
      </div>

      {/* Receipt Block */}
      <section className="bg-white px-5 sm:px-6 pt-5 pb-6 flex flex-col gap-5 select-none">
        <div className="text-center">
          <p className="font-mono text-[13.5px] sm:text-[15px] text-[#333333] tracking-wider">
            *** Хамкор Банк Онлайн ***
          </p>
          <h2 className="text-[23px] sm:text-[26px] font-bold text-[#222222] leading-tight mt-0.5">
            Квитанция
          </h2>
        </div>

        <div className="flex flex-col gap-4 sm:gap-5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-[16px] sm:text-[18px] text-[#333333] shrink-0">
              Ёрдам олувчи:
            </span>
            <span className="text-[17px] sm:text-[18px] font-bold text-black text-right break-words min-w-0">
              {userName}
            </span>
          </div>

          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-[16px] sm:text-[18px] text-[#333333] shrink-0">
              Паспорт серия:
            </span>
            <span className="text-[17px] sm:text-[18px] font-semibold text-black text-right break-all min-w-0">
              {userPassport}
            </span>
          </div>

          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-[16px] sm:text-[18px] text-[#333333] shrink-0">
              ёрдам берувчи:
            </span>
            <span className="font-mono text-[16px] sm:text-[18px] text-[#333333] text-right">
              Ёрдам Фонди
            </span>
          </div>

          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-[16px] sm:text-[18px] text-[#333333] shrink-0">
              Ёрдам пули:
            </span>
            <span className="text-[17px] sm:text-[18px] text-right whitespace-nowrap">
              <span className="font-mono font-bold text-[#1B6F4D]">6 700 000</span>{" "}
              <span className="font-bold text-[#222222]">сўм</span>
            </span>
          </div>
        </div>
      </section>

      <ReceiptZigzag id="zigzagPage3" />

      {/* Primary Action Button with Ripple */}
      <div className="relative mx-4 mt-2 flex items-center justify-center">
        <div className="absolute w-full h-full rounded-full bg-[#00A74D] animate-ripple"></div>
        <div className="absolute w-full h-full rounded-full bg-[#00A74D] animate-ripple-delay-1"></div>
        <div className="absolute w-full h-full rounded-full bg-[#00A74D] animate-ripple-delay-2"></div>
        <button
          onClick={() => window.location.href = "/sahifa-4"}
          className="relative py-[6px] bg-[#00A74D] cursor-pointer text-white font-bold text-xl rounded-full flex items-center justify-center gap-2 w-full z-10"
        >
          <span className="text-2xl">⤴</span>
          Пулни утказищ
        </button>
      </div>

      {/* Secondary Gray Bar */}
      <div className="mt-3 bg-[#DEDEDE] py-3.5 flex items-center justify-center select-none">
        <span className="text-[22px] sm:text-[26px] font-bold text-[#9A9A9A] tracking-tight">
          Пулни ўтказиш
        </span>
      </div>

      <CommentsSection
        comments={comments}
        title="комментарииялар"
        buttonLabel="комментария ёзиш"
        onOpenModal={() => setIsModalOpen(true)}
      />

      <BankFooter onOpenModal={() => setIsModalOpen(true)} />

      <CommentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  )
}
