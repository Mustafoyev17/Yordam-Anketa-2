'use client'

import { useState } from "react"

const images = [
  "pages/11.png",
  "pages/12.jpg",
  "pages/13.png",
]

export default function Page4() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [day, setDay] = useState("01");
  const [month, setMonth] = useState("Январь");
  const [year, setYear] = useState("2001");
  const [gender, setGender] = useState("Эркак");
  const [region, setRegion] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [showError, setShowError] = useState(false);

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  };

  const handleCardNumberChange = (value: string) => {
    setCardNumber(formatCardNumber(value));
    if (showError) setShowError(false);
  };

  const isRegionValid = region !== "";
  const isCardValid = cardNumber.replace(/\s/g, "").length === 16;
  const isFormValid = isRegionValid && isCardValid;

  const handleSubmit = () => {
    if (!isFormValid) {
      setShowError(true);
      return;
    }

    localStorage.setItem("formDay", day);
    localStorage.setItem("formMonth", month);
    localStorage.setItem("formYear", year);
    localStorage.setItem("formGender", gender);
    localStorage.setItem("formRegion", region);
    localStorage.setItem("formCardNumber", cardNumber.replace(/\s/g, ""));

    window.location.href = "/sahifa-5";
  };

  return (
    <main className="mx-auto flex w-full max-w-[480px] flex-col bg-background overflow-x-hidden relative">
      <style>{`
        @keyframes pulse-scale {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.08);
          }
        }
        .animate-pulse-scale {
          animation: pulse-scale 2s ease-in-out infinite;
        }
      `}</style>

      <div className="relative">
        <img src={images[0] || "/placeholder.svg"} alt="Rasm 11" className="block w-full" />

        <div className="absolute inset-x-0 top-[17%] bottom-[71.5%] z-10 flex flex-col items-center justify-start bg-white px-3 pt-1.5 sm:pt-2 text-center">
          <p className="text-[19px] min-[390px]:text-[21px] min-[440px]:text-[24px] font-bold leading-snug text-[#1a1a1a]">
            Ёрдам пулини олиш учун
          </p>
          <p className="text-[19px] min-[390px]:text-[21px] min-[440px]:text-[24px] font-bold leading-snug text-[#1a1a1a]">
            Анкетангизни толдиринг
          </p>
        </div>

        <div className="absolute inset-x-0 top-[28.5%] flex h-[400px] flex-col gap-4 bg-white/95 px-4 py-4">
          <div className="flex gap-2">
            <select value={day} onChange={(e) => setDay(e.target.value)} className="flex-1 rounded-2xl border border-slate-200 bg-slate-50/90 px-3 py-3 text-lg font-bold text-slate-900 shadow-sm outline-none transition focus:border-[#126A90] focus:ring-2 focus:ring-[#126A90]/20">
              {Array.from({ length: 31 }, (_, i) => (
                <option key={i + 1}>{String(i + 1).padStart(2, "0")}</option>
              ))}
            </select>
            <select value={month} onChange={(e) => setMonth(e.target.value)} className="flex-[1.2] rounded-2xl border border-slate-200 bg-slate-50/90 px-3 py-3 text-lg font-bold text-slate-900 shadow-sm outline-none transition focus:border-[#126A90] focus:ring-2 focus:ring-[#126A90]/20">
              <option>Январь</option>
              <option>Февраль</option>
              <option>Март</option>
              <option>Апрель</option>
              <option>Май</option>
              <option>Июнь</option>
              <option>Июль</option>
              <option>Август</option>
              <option>Сентябрь</option>
              <option>Октябрь</option>
              <option>Ноябрь</option>
              <option>Декабрь</option>
            </select>
            <select value={year} onChange={(e) => setYear(e.target.value)} className="flex-1 rounded-2xl border border-slate-200 bg-slate-50/90 px-3 py-3 text-lg font-bold text-slate-900 shadow-sm outline-none transition focus:border-[#126A90] focus:ring-2 focus:ring-[#126A90]/20">
              {Array.from({ length: 100 }, (_, i) => (
                <option key={2008 - i}>{2008 - i}</option>
              ))}
            </select>
          </div>

          <select value={gender} onChange={(e) => setGender(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50/90 px-3 py-3 text-lg font-bold text-slate-900 shadow-sm outline-none transition focus:border-[#126A90] focus:ring-2 focus:ring-[#126A90]/20">
            <option>Эркак</option>
            <option>Аёл</option>
          </select>

          <select value={region} onChange={(e) => setRegion(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50/90 px-3 py-3 text-lg font-bold text-slate-900 shadow-sm outline-none transition focus:border-[#126A90] focus:ring-2 focus:ring-[#126A90]/20">
            <option value="">Худудни белгиланг</option>
            <option>Тошкент вилояти</option>
            <option>Тошкент шаҳри</option>
            <option>Андижон вилояти</option>
            <option>Бухоро вилояти</option>
            <option>Жиззах вилояти</option>
            <option>Қашқадарё вилояти</option>
            <option>Наманган вилояти</option>
            <option>Навоий вилояти</option>
            <option>Самарқанд вилояти</option>
            <option>Сурхондарё вилояти</option>
            <option>Сирдарё вилояти</option>
            <option>Фарғона вилояти</option>
            <option>Хоразм вилояти</option>
            <option>Қорақалпогистон Республикаси</option>
          </select>

          <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-1 shadow-sm">
            <p className="mb-2 text-sm font-semibold tracking-[1px] text-slate-500">Карта Ракамингизни Киритинг ⏬️⏬️⏬️ </p>
            <input
              type="text"
              inputMode="numeric"
              placeholder="0000 0000 0000 0000"
              value={cardNumber}
              onChange={(e) => handleCardNumberChange(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-3 text-lg font-bold tracking-[0.2em] text-slate-900 shadow-inner outline-none transition focus:border-[#126A90] focus:ring-2 focus:ring-[#126A90]/20 placeholder:text-slate-400"
            />
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!isFormValid}
          className={`absolute inset-x-0 bottom-0.5 flex h-[96px] items-center justify-center rounded-[8px] px-8 text-center text-[20px] font-bold text-white transition ${isFormValid ? "cursor-pointer bg-[#126A90] animate-pulse-scale" : "cursor-not-allowed bg-slate-400"}`}
        >
          Анкетани жонатиш ва пулни картага отказиб олиш
        </button>
      </div>

      <img src={images[1] || "/placeholder.svg"} alt="Rasm 12" className="block w-full" />

      <div className="relative">
        <img src={images[2] || "/placeholder.svg"} alt="Rasm 13" className="block w-full" />
        <button onClick={() => setIsModalOpen(true)} className="absolute inset-x-0 bottom-60 mx-4 flex cursor-pointer items-center justify-center gap-2 py-[26px] text-xl font-bold text-white">
        </button>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-[200px] backdrop-blur-sm" onClick={() => setIsModalOpen(false)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-6 text-gray-500" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center gap-2">
              <span className="text-xl">🖊</span>
              <h2 className="text-xl font-bold">комментария ёзиш!</h2>
            </div>
            <textarea className="mb-4 h-32 w-full rounded-lg border border-gray-300 p-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="Комментарияни ёзинг..." />
            <div className="flex justify-end gap-3">
              <button onClick={() => setIsModalOpen(false)} className="rounded-full bg-gray-200 px-6 py-2 font-bold text-black">
                жонатиш
              </button>
              <button onClick={() => setIsModalOpen(false)} className="rounded-full bg-red-500 px-6 py-2 font-bold text-white">
                Бекор килиш
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
