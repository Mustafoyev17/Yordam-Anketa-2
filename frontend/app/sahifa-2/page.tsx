'use client'

import { useState } from "react"

const images = [
  "pages/5.png",
  "pages/6.png",
  "pages/7.png",
]

export default function Page2() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [passport, setPassport] = useState("");
  const [showError, setShowError] = useState(false);

  const nameLetterCount = (name.match(/[A-Za-zА-Яа-яЁё]/g) || []).length;
  const isNameValid = name.trim().length >= 1;
  const isPassportValid = passport.length >= 1 && passport.length <= 14;
  const isFormValid = isNameValid && isPassportValid;

  const handleSaveAndNavigate = () => {
    if (!isFormValid) {
      setShowError(true);
      return;
    }

    localStorage.setItem("userName", name.trim());
    localStorage.setItem("userPassport", passport.trim());
    window.location.href = "/sahifa-3";
  };

  return (
    <main className="mx-auto flex w-full max-w-[480px] flex-col bg-background overflow-x-hidden relative">
      <style>{`
        @keyframes pulse-scale {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
        .animate-pulse-scale {
          animation: pulse-scale 2s ease-in-out infinite;
        }
      `}</style>

      <div className="relative">
        <img src={images[0] || "/placeholder.svg"} alt="Rasm 5" className="block w-full" />

        <div className="absolute inset-x-0 top-[18.5%] bottom-[72%] z-10 flex flex-col items-center justify-center bg-white px-3 text-center">
          <p className="text-[19px] min-[390px]:text-[21px] min-[440px]:text-[24px] font-bold leading-snug text-[#1a1a1a]">
            Ёрдам пулини олиш учун
          </p>
          <p className="text-[19px] min-[390px]:text-[21px] min-[440px]:text-[24px] font-bold leading-snug text-[#1a1a1a]">
            Анкетангизни ✅👈 толдиринг
          </p>
        </div>

        <div className="absolute inset-x-0 top-[28%] flex flex-col gap-3 px-3">
          <div className="rounded-[24px] border border-white/70 bg-white/80 p-3 shadow-[0_20px_60px_rgba(18,106,144,0.18)] backdrop-blur-xl">
            <input
              type="text"
              placeholder="Исм ва Фамилиянгиз"
              pattern="[A-Za-zА-Яа-яЁё' ]+"
              value={name}
              onChange={(e) => {
                const formattedName = e.target.value
                  .replace(/[ʻ’`]/g, "'")
                  .replace(/[^A-Za-zА-Яа-яЁё' ]/g, "");
                setName(formattedName);
                if (showError) setShowError(false);
              }}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/90 px-4 py-3 text-lg font-semibold text-slate-900 shadow-inner outline-none transition focus:border-[#126A90] focus:ring-2 focus:ring-[#126A90]/20 placeholder:text-slate-500"
            />
          </div>
          <div className="rounded-[24px] border border-white/70 bg-white/80 p-3 shadow-[0_20px_60px_rgba(18,106,144,0.18)] backdrop-blur-xl">
            <input
              type="text"
              placeholder="Паспорт серия ракамингиз"
              inputMode="text"
              maxLength={14}
              required
              value={passport}
              onChange={(e) => {
                const formatted = e.target.value.replace(/[^A-Za-zА-Яа-яЁё0-9]/g, "");
                setPassport(formatted);
                if (showError) setShowError(false);
              }}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/90 px-4 py-3 text-lg font-semibold text-slate-900 shadow-inner outline-none transition focus:border-[#126A90] focus:ring-2 focus:ring-[#126A90]/20 placeholder:text-slate-500"
            />
          </div>
          {showError && (
            <p className="rounded-2xl bg-rose-500/10 px-3 py-2 text-sm font-medium text-rose-600">
              Иltimos, барча майдонларни тўлдиринг.
            </p>
          )}
        </div>

        <button
          onClick={handleSaveAndNavigate}
          disabled={!isFormValid}
          aria-label="3-sahifaga o'tish"
          className={`absolute inset-x-0 top-11/20 mt-12 flex h-[90px] -translate-y-1/2 items-center justify-center break-words px-6 text-center text-[20px] font-bold text-white transition ${isFormValid ? "cursor-pointer bg-[#126A90] animate-pulse-scale" : "cursor-not-allowed bg-slate-400"}`}
        >
          Анкетани жонатиш ва пулни картага отказиб олиш
        </button>
      </div>

      <img src={images[1] || "/placeholder.svg"} alt="Rasm 6" className="block w-full" />

      <div className="relative">
        <img src={images[2] || "/placeholder.svg"} alt="Rasm 7" className="block w-full" />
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
