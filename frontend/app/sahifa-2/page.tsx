'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  RegistryHeader,
  CommentsSection,
  BankFooter,
  CommentModal,
  type CommentItem,
} from "@/components/PageSections"

const comments: CommentItem[] = [
  {
    name: "Темурбек Мансуров",
    text: "Аллах рози болсин сизлардан пулни картамга ташаб беришди",
    time: "28 сек. назад",
  },
  {
    name: "Дурдона Бектурдиева",
    text: "Кариндошларим хаммаси олди бизга беришмади илтимос оператор менга ярдам беринг илтимос 🙏",
    time: "14 сек. назад",
  },
  {
    name: "Сарвар Суюнов",
    text: "Мен олдим 6.700 млн катта рохмат жуда зарур эдим Аллах рози болсин сизлардан.",
    time: "26 сек. назад",
  },
  {
    name: "Бобур Шукуров",
    text: "Комиси толадим 154.000 сум 5 дакика ичида пулни утказиб беришди катта рахмат.",
    time: "3 сек. назад",
  },
  {
    name: "Aziza Nurmetova",
    text: "Menga tushdi 6.700.000 milon so’m 100% xammasi rost ekan ishoning",
    time: "12 сек. назад",
  },
  {
    name: "Мафтуна Ерниязова",
    text: "100% хаммаси ишончли экан бошида ишонмаганди комисия толавини толашандим 154.000 сом тезда картамга утказиб беришди катта рохмат",
    time: "21 сек. назад",
  },
];

export default function Page2() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [passport, setPassport] = useState("");
  const [showError, setShowError] = useState(false);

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
    router.push("/sahifa-3");
  };

  return (
    <main className="mx-auto flex w-full max-w-[480px] flex-col bg-[#FAFAFA] overflow-x-hidden relative min-h-screen">
      <RegistryHeader />

      {/* Form Card (matches 5.png) */}
      <section className="bg-white px-2.5 pt-3 pb-4 shadow-[0_6px_14px_rgba(0,0,0,0.08)]">
        <div className="rounded-xl bg-white border border-slate-100 shadow-[0_3px_14px_rgba(0,0,0,0.08)] overflow-hidden">
          <div className="px-4 pt-6 pb-5">
            <h2 className="text-center text-[22px] sm:text-[25px] font-bold text-[#222222] leading-snug mb-6">
              Ёрдам пулини олиш учун
              <br />
              акетангизни толдиринг
            </h2>

            <div className="flex flex-col gap-3">
              <div className="rounded-[24px] border border-slate-200/80 bg-white/90 p-2.5 shadow-[0_12px_30px_rgba(18,106,144,0.12)]">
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

              <div className="rounded-[24px] border border-slate-200/80 bg-white/90 p-2.5 shadow-[0_12px_30px_rgba(18,106,144,0.12)]">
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
                  Илтимос, барча майдонларни тўлдиринг.
                </p>
              )}
            </div>
          </div>

          <div className="border-t border-slate-200" />

          <div className="p-3">
            <button
              onClick={handleSaveAndNavigate}
              disabled={!isFormValid}
              aria-label="3-sahifaga o'tish"
              className={`relative overflow-hidden w-full flex h-[90px] items-center justify-center rounded-[8px] break-words px-6 text-center text-[20px] font-bold text-white transition ${
                isFormValid
                  ? "cursor-pointer bg-[#126A90] hover:bg-[#0f5878] cta-glow-blue animate-cta-pulse"
                  : "cursor-not-allowed bg-slate-400"
              }`}
            >
              {isFormValid && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-cta-shimmer"
                />
              )}
              <span className="relative z-10">Давом этиш учун тугмага босинг</span>
            </button>
          </div>
        </div>
      </section>

      <CommentsSection
        comments={comments}
        title="комментариялар"
        buttonLabel="комментария ёзиш!"
        onOpenModal={() => setIsModalOpen(true)}
      />

      <BankFooter onOpenModal={() => setIsModalOpen(true)} />

      <CommentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  )
}
