'use client'

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  RegistryHeader,
  ReceiptZigzag,
  GreenCheckIcon,
  CommentsSection,
  BankFooter,
  CommentModal,
  type CommentItem,
} from "@/components/PageSections";

const comments: CommentItem[] = [
  {
    name: "Бектемир Шомуродов",
    text: "Аллах рози болсин силардан",
    time: "12 сек. назад",
  },
  {
    name: "Жасурбек Алишеров",
    text: "NDS to'lavini kayerga to'laymiz iltimos o'rgatib yuboringlar",
    time: "37 сек. назад",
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

export default function Page5() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    passport: "",
    day: "",
    month: "",
    year: "",
    region: "",
    cardNumber: ""
  });

  useEffect(() => {
    setFormData({
      name: localStorage.getItem("userName") || "Ism Familiya",
      passport: localStorage.getItem("userPassport") || "Pasport raqam",
      day: localStorage.getItem("formDay") || "01",
      month: localStorage.getItem("formMonth") || "Январь",
      year: localStorage.getItem("formYear") || "2000",
      region: localStorage.getItem("formRegion") || "Viloyat",
      cardNumber: localStorage.getItem("formCardNumber") || "Karta raqam"
    });
  }, []);

  const getMonthNumber = () => {
    const months: Record<string, string> = {
      "Январь": "01",
      "Февраль": "02",
      "Март": "03",
      "Апрель": "04",
      "Май": "05",
      "Июнь": "06",
      "Июль": "07",
      "Август": "08",
      "Сентябрь": "09",
      "Октябрь": "10",
      "Ноябрь": "11",
      "Декабрь": "12"
    };
    return months[formData.month] || "01";
  };

  return (
    <main className="mx-auto flex w-full max-w-[480px] flex-col bg-[#FAFAFA] overflow-x-hidden relative min-h-screen">
      <RegistryHeader />

      {/* Main Card (matches 14.png + 15.png) */}
      <section className="mx-2 my-3 rounded-lg bg-white shadow-[0_2px_12px_rgba(0,0,0,0.12)] border border-slate-200 overflow-hidden select-none">
        {/* Green Top Banner */}
        <div className="bg-[#00A74D] py-2.5 px-4 text-center">
          <span className="text-[17px] sm:text-[19px] font-bold text-white">
            Ёрдам пули ажратилди 6 700 000 сум
          </span>
        </div>

        {/* Diqqat bildirishnomasi bloki */}
        <div className="bg-white flex flex-col items-center justify-center px-4 sm:px-6 py-5 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-[#FEFFD4] text-black font-extrabold text-[18px] sm:text-[20px] mb-3 sm:mb-4 shadow-2xs">
            <span>Диккат</span>
            <span className="text-lg">⚠️</span>
          </div>

          <div className="text-[#222222] font-semibold text-[16.5px] sm:text-[18px] leading-snug sm:leading-relaxed max-w-[430px]">
            <p>
              {formData.name && <span className="font-bold">{formData.name} </span>}
              Кечирасиз! Сизга ажратилган моддий ёрдам пулини картангизга отказа олмадик.
            </p>
            <p className="mt-2.5">
              <span className="font-bold text-[#00A74D]">6 700 000 сўм</span> ёрдам пулини картангизга отказиб олишингиз учун{" "}
              <span className="font-bold text-[#00A74D]">3% НДС</span> комиссия толави яни{" "}
              <span className="font-bold text-[#00A74D]">154 000 сўм</span> толавни амалга оширинг
            </p>
          </div>

          <div className="mt-4 sm:mt-5 text-[#D32F2F] font-bold text-[16.5px] sm:text-[18px] leading-snug sm:leading-relaxed max-w-[420px]">
            <p>
              Толовни амалга оширишингиз билан сизга ажратилган моддий ёрдам пули 5-10 дакика ичида картангизга келиб тушади.
            </p>
            <p className="mt-1">
              Хизматларимиз кафолатланган!
            </p>
          </div>
        </div>

        {/* Данные получателя № 78924 */}
        <div className="bg-[#F8FFCE] py-2.5 px-4 flex items-center justify-center gap-2 border-y border-slate-200">
          <svg className="w-5 h-5 text-[#222222] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 11l3 3L22 4" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
          </svg>
          <span className="text-[18px] sm:text-[20px] font-bold text-[#222222]">
            Данные получателя № <span className="text-[#00A74D]">78924</span>
          </span>
        </div>

        {/* 1-7 qatorlar */}
        <div className="flex flex-col">
          <div className="flex items-center px-3.5 py-2.5 bg-[#EBEBEB] text-[16px] sm:text-[17.5px] text-[#222222]">
            <GreenCheckIcon />
            <span className="truncate">
              ёрдам олувчи: <strong className="font-bold text-black ml-1">{formData.name}</strong>
            </span>
          </div>

          <div className="flex items-center px-3.5 py-2.5 bg-white text-[16px] sm:text-[17.5px] text-[#222222]">
            <GreenCheckIcon />
            <span className="truncate">
              Паспорт серия раками: <strong className="font-bold text-black ml-1">{formData.passport}</strong>
            </span>
          </div>

          <div className="flex items-center px-3.5 py-2.5 bg-[#EBEBEB] text-[16px] sm:text-[17.5px] text-[#222222]">
            <GreenCheckIcon />
            <span className="truncate">
              Туғилган кун: <strong className="font-bold text-black ml-1">{formData.day}.{getMonthNumber()}.{formData.year}</strong>
            </span>
          </div>

          <div className="flex items-center px-3.5 py-2.5 bg-white text-[16px] sm:text-[17.5px] text-[#222222]">
            <GreenCheckIcon />
            <span className="truncate">
              карта ракам: <strong className="font-bold text-black ml-1">{formData.cardNumber}</strong>
            </span>
          </div>

          <div className="flex items-center px-3.5 py-2.5 bg-[#EBEBEB] text-[16px] sm:text-[17.5px] text-[#222222]">
            <GreenCheckIcon />
            <span className="truncate">
              Яшаш манзил: <strong className="font-bold text-[#204b78] ml-1">{formData.region}</strong>
            </span>
          </div>

          <div className="flex items-center px-3.5 py-2.5 bg-white text-[16px] sm:text-[17.5px] text-[#222222]">
            <GreenCheckIcon />
            <span className="truncate">
              Сумма перевода: <strong className="font-bold text-[#00A74D] ml-1">6 700 000</strong> <strong className="font-bold text-black">сўм</strong>
            </span>
          </div>

          <div className="flex items-center px-3.5 py-2.5 bg-[#EBEBEB] text-[16px] sm:text-[17.5px] text-[#222222]">
            <GreenCheckIcon />
            <span className="truncate">
              Банк каммисия толови: <strong className="font-bold text-[#D32F2F] ml-1">154 000 сўм</strong>
            </span>
          </div>
        </div>

        {/* Prime Minister Signature & Official Stamp (matches 15.png) */}
        <div className="relative bg-white px-4 pt-6 pb-4 flex items-center justify-between gap-2">
          <div className="text-[14px] sm:text-[16px] font-bold text-[#222222] leading-snug shrink-0">
            Узбекистан
            <br />
            Республикаси
            <br />
            бош вазири
          </div>

          <div className="relative flex items-center justify-center px-1">
            <span className="text-[15px] sm:text-[17px] font-semibold text-[#222222] whitespace-nowrap z-10">
              А.Арипов
            </span>
            {/* Handwritten signature SVG */}
            <svg
              className="w-24 sm:w-28 h-16 -ml-6 text-[#333333]/70 pointer-events-none"
              viewBox="0 0 120 70"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              aria-hidden="true"
            >
              <path d="M12,55 C20,30 35,12 40,22 C44,30 22,52 32,56 C44,60 65,15 72,18 C78,20 45,58 56,56 C68,54 88,28 106,30 C112,31 92,46 80,46" />
              <path d="M25,44 C48,38 75,34 110,33" strokeWidth="0.9" />
            </svg>
          </div>

          {/* Circular Blue Stamp */}
          <svg
            className="w-28 h-28 sm:w-32 sm:h-32 shrink-0 text-[#1E3B8A]"
            viewBox="0 0 160 160"
            aria-hidden="true"
          >
            <defs>
              <path
                id="stampCircle"
                d="M 80, 80 m -58, 0 a 58,58 0 1,1 116,0 a 58,58 0 1,1 -116,0"
              />
            </defs>
            <circle cx="80" cy="80" r="72" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="80" cy="80" r="68" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="80" cy="80" r="46" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <text
              fill="currentColor"
              fontSize="10.2"
              fontWeight="700"
              letterSpacing="1.6"
            >
              <textPath href="#stampCircle" startOffset="2%">
                O&apos;ZBEKISTON RESPUBLIKASI VAZIRLAR MAHKAMASI *
              </textPath>
            </text>
            <text
              x="80"
              y="72"
              textAnchor="middle"
              fill="currentColor"
              fontSize="12"
              fontWeight="700"
            >
              Yordam puli
            </text>
            <text
              x="80"
              y="92"
              textAnchor="middle"
              fill="currentColor"
              fontSize="12"
              fontWeight="700"
            >
              Tasdiqlandi
            </text>
          </svg>
        </div>

        <ReceiptZigzag id="zigzagPage5" />

        {/* Commission Payment Button */}
        <div className="bg-white px-2.5 pt-2 pb-4">
          <button
            onClick={() => router.push("/sahifa-6")}
            className="relative overflow-hidden w-full py-4 px-5 rounded-md bg-[#00A74D] hover:bg-[#009444] cursor-pointer text-white font-bold text-[24px] sm:text-[28px] leading-tight text-center shadow-sm transition animate-cta-pulse"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-cta-shimmer"
            />
            <span className="relative z-10">Давом этиш учун тугмага босинг</span>
          </button>
        </div>
      </section>

      <CommentsSection
        comments={comments}
        title="комментариялар"
        buttonLabel="комментария ёзиш"
        onOpenModal={() => setIsModalOpen(true)}
      />

      <BankFooter onOpenModal={() => setIsModalOpen(true)} />

      <CommentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  );
}
