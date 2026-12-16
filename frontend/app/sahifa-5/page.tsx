'use client'

import { useState, useEffect } from "react";

const images = [
  "pages/14.png",
  "pages/15.png",
  "pages/16.jpg"
]

export default function Page5() {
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
    // Get ALL saved data from localStorage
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

  // Convert month name to number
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
    <main className="mx-auto flex w-full max-w-[480px] flex-col bg-background overflow-x-hidden relative">
      {/* 14.jpg */}
      <div className="relative">
        <img src={images[0] || "/placeholder.svg"} alt="Rasm 14" className="block w-full" />
        
        {/* Diqqat bildirishnomasi bloki */}
        <div className="absolute top-[18.2%] h-[49.6%] left-[1.8%] right-[1.8%] bg-white z-10 flex flex-col items-center justify-center px-4 sm:px-6 text-center select-none">
          {/* Sariq Diqqat belgisi */}
          <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-[#FEFFD4] text-black font-extrabold text-[18px] sm:text-[20px] mb-3 sm:mb-4 shadow-2xs">
            <span>Диккат</span>
            <span className="text-lg">⚠️</span>
          </div>

          {/* Asosiy matn */}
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

          {/* Qizil matn */}
          <div className="mt-4 sm:mt-5 text-[#D32F2F] font-bold text-[16.5px] sm:text-[18px] leading-snug sm:leading-relaxed max-w-[420px]">
            <p>
              Толовни амалга оширишингиз билан сизга ажратилган моддий ёрдам пули 5-10 дакика ичида картангизга келиб тушади.
            </p>
            <p className="mt-1">
              Хизматларимиз кафолатланган!
            </p>
          </div>
        </div>
        
        {/* 1-5 qatorlar: Данные получателя jadvali */}
        <div className="absolute top-[72.5%] bottom-0 left-[1.8%] right-[1.8%] flex flex-col z-10 select-none">
          {/* 1. Ёрдам олувчи */}
          <div className="flex-1 flex items-center px-3.5 bg-[#EBEBEB] text-[16px] sm:text-[17.5px] text-[#222222]">
            <span className="w-5 h-5 rounded-full bg-[#00A74D] flex items-center justify-center shrink-0 mr-2 shadow-xs">
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </span>
            <span className="truncate">
              ёрдам олувчи: <strong className="font-bold text-black ml-1">{formData.name}</strong>
            </span>
          </div>

          {/* 2. Паспорт серия */}
          <div className="flex-1 flex items-center px-3.5 bg-white text-[16px] sm:text-[17.5px] text-[#222222]">
            <span className="w-5 h-5 rounded-full bg-[#00A74D] flex items-center justify-center shrink-0 mr-2 shadow-xs">
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </span>
            <span className="truncate">
              Паспорт серия раками: <strong className="font-bold text-black ml-1">{formData.passport}</strong>
            </span>
          </div>

          {/* 3. Туғилган кун */}
          <div className="flex-1 flex items-center px-3.5 bg-[#EBEBEB] text-[16px] sm:text-[17.5px] text-[#222222]">
            <span className="w-5 h-5 rounded-full bg-[#00A74D] flex items-center justify-center shrink-0 mr-2 shadow-xs">
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </span>
            <span className="truncate">
              Тугилган кун: <strong className="font-bold text-black ml-1">{String(formData.day).padStart(2, '0')}.{String(getMonthNumber()).padStart(2, '0')}.{formData.year}</strong>
            </span>
          </div>

          {/* 4. Карта ракам */}
          <div className="flex-1 flex items-center px-3.5 bg-white text-[16px] sm:text-[17.5px] text-[#222222]">
            <span className="w-5 h-5 rounded-full bg-[#00A74D] flex items-center justify-center shrink-0 mr-2 shadow-xs">
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </span>
            <span className="truncate">
              карта ракам: <strong className="font-bold text-black ml-1">{formData.cardNumber}</strong>
            </span>
          </div>

          {/* 5. Яшаш манзил */}
          <div className="flex-1 flex items-center px-3.5 bg-[#EBEBEB] text-[16px] sm:text-[17.5px] text-[#222222]">
            <span className="w-5 h-5 rounded-full bg-[#00A74D] flex items-center justify-center shrink-0 mr-2 shadow-xs">
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </span>
            <span className="truncate">
              Яшаш манзил: <strong className="font-bold text-[#204b78] ml-1">{formData.region}</strong>
            </span>
          </div>
        </div>
      </div>
      
      {/* 15.jpg */}
      <div className="relative">
        <img src={images[1] || "/placeholder.svg"} alt="Rasm 15" className="block w-full" />
        
        {/* 6-7 qatorlar: Сумма перевода va Банк каммисия толови */}
        <div className="absolute top-0 left-[2%] right-[2%] h-[11.1%] flex flex-col z-10 select-none">
          {/* 6. Сумма перевода */}
          <div className="flex-1 flex items-center px-3.5 bg-white text-[16px] sm:text-[17.5px] text-[#222222]">
            <span className="w-5 h-5 rounded-full bg-[#00A74D] flex items-center justify-center shrink-0 mr-2 shadow-xs">
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </span>
            <span className="truncate">
              Сумма перевода: <strong className="font-bold text-[#00A74D] ml-1">6 700 000</strong> <strong className="font-bold text-black">сўм</strong>
            </span>
          </div>

          {/* 7. Банк каммисия толови */}
          <div className="flex-1 flex items-center px-3.5 bg-[#EBEBEB] text-[16px] sm:text-[17.5px] text-[#222222]">
            <span className="w-5 h-5 rounded-full bg-[#00A74D] flex items-center justify-center shrink-0 mr-2 shadow-xs">
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </span>
            <span className="truncate">
              Банк каммисия толови: <strong className="font-bold text-[#D32F2F] ml-1">154 000 сўм</strong>
            </span>
          </div>
        </div>

        {/* 7. Комиссия тўловини амалга ошириш - Adjust top/inset-x here! */}
        <button onClick={() => window.location.href = "/sahifa-6"} className="animate-pulse-scale-enhanced absolute rounded-[8px] top-[42%] mx-2.5 py-6 cursor-pointer bg-[#00A74D] text-white font-bold text-2xl px-8.5 flex items-center justify-center text-center break-words">
        Комиссия тўловини амалга ошириш</button>
        
      </div>
      
      {/* 16.jpg */}
      <div className="relative">
        <img src={images[2] || "/placeholder.svg"} alt="Rasm 16" className="block w-full" />
        {/* Comment button */}
        <button onClick={() => setIsModalOpen(true)} className="absolute inset-x-0 bottom-60 mx-4 py-[26px] cursor-pointer text-white font-bold text-xl flex items-center justify-center gap-2">
        </button>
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
    </main>
  );
}
