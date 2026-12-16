'use client'

import { useState, useEffect } from "react"

const images = [
  "pages/8.png",
  "pages/9.png",
  "pages/10.jpg",
]

export default function Page3() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userName, setUserName] = useState("");
  const [userPassport, setUserPassport] = useState("");

  useEffect(() => {
    setUserName(localStorage.getItem("userName") || "");
    setUserPassport(localStorage.getItem("userPassport") || "");
  }, []);

  return (
    <main className="mx-auto flex w-full max-w-[480px] bg-white flex-col bg-background overflow-x-hidden relative">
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

      `}</style>
      {/* 8.jpg */}
      <div className="relative">
        <img src={images[0] || "/placeholder.svg"} alt="Rasm 8" className="block w-full" />
        {/* Overlay for name and passport */}
        <div className="absolute top-[58.8%] w-[40%] bg-white right-5 flex flex-col gap-4 text-right">
          <span className="text-xl font-bold text-black">{userName}</span>
          <span className="text-xl font-italian text-black">{userPassport}</span>
        </div>
      </div>
      <div className="relative mx-4 mt-2 flex items-center justify-center">
        {/* Ripple layers */}
        <div className="absolute w-full h-full rounded-full bg-[#00A74D] animate-ripple"></div>
        <div className="absolute w-full h-full rounded-full bg-[#00A74D] animate-ripple-delay-1"></div>
        <div className="absolute w-full h-full rounded-full bg-[#00A74D] animate-ripple-delay-2"></div>
        {/* Actual button (stays fixed) */}
        <button onClick={() => window.location.href = "/sahifa-4"} className="relative py-[6px] bg-[#00A74D] cursor-pointer  text-white font-bold text-xl rounded-full flex items-center justify-center gap-2 w-full z-10">
          <span className="text-2xl">⤴</span>
          Пулни утказищ
        </button>
      </div>

      {/* 9.png */}
      <img src={images[1] || "/placeholder.svg"} alt="Rasm 9" className="block w-full" />

      {/* 10.jpg */}
      <div className="relative">
        <img src={images[2] || "/placeholder.svg"} alt="Rasm 10" className="block w-full" />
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
  )
}
