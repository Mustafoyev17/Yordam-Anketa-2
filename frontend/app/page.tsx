'use client'

import Link from "next/link"
import { useState } from "react"

const images = [
  "pages/1.jpg",
  "pages/2.png",
  "pages/3.png",
  "pages/4.png",
]

export default function Page1() {
  const [isModalOpen, setIsModalOpen] = useState(false)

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
      {/* 1.jpg */}
      <img src={images[0] || "/placeholder.svg"} alt="Rasm 1" className="block w-full" />

      {/* 2.jpg with an invisible button pinned to its very bottom */}
      <div className="relative">
        <img src={images[1] || "/placeholder.svg"} alt="Rasm 2" className="block w-full" />
        <Link
          href="/sahifa-2"
          aria-label="2-sahifaga o'tish"
          className="absolute inset-x-0 bottom-2 w-[74%] font-bold text-[20px] rounded-[8px] ml-13 bg-[#126A90] h-[96px] px-12 flex items-center justify-center text-center break-words animate-pulse-scale text-white"
        >
          Ёрдам пули учун анкета толдириш
        </Link>
      </div>

      {/* 3.pnj */}
      <img src={images[2] || "/placeholder.svg"} alt="Rasm 3" className="block w-full" />

      {/* 4.jpg */}
      <div className="relative">
        <img src={images[3] || "/placeholder.svg"} alt="Rasm 4" className="block w-full" />
        <button onClick={() => setIsModalOpen(true)} className="absolute inset-x-0 bottom-60 mx-4 py-[26px] bg-black/0 cursor-pointer text-white font-bold text-xl flex items-center justify-center gap-2">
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
