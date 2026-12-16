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
    name: "Шахноза Бегимова",
    text: "6.7 млн сом картамга ташлаб беришди Катта рахмат юртбошимизга",
    time: "1 сек. назад",
  },
  {
    name: "Ro'zaxon Bekmurodova",
    text: "Рахмат катта менга тушди картамга 6.700.000",
    time: "20 сек. назад",
  },
  {
    name: "Бектемир Шомуродов",
    text: "Аллах рози болсин силардан",
    time: "12 сек. назад",
  },
  {
    name: "Жасурбек Алишеров",
    text: "NDS to’lavini kayerga to’laymiz iltimos o’rgatib yuboringlar",
    time: "37 сек. назад",
  },
  {
    name: "Дурдона Бектурдиева",
    text: "Салом хаммага 154 минг комиссия НДС толавини амалга ошириб ёрдам пулини олдим 6.700.000 млн катта рохмат хаммаси ишончли экан",
    time: "14 сек. назад",
  },
  {
    name: "Темурбек Мансуров",
    text: "Gap yo’q lekin 100% rost ekan kin Ishonmasa manga yozsin ko’rsataman chekni",
    time: "28 сек. назад",
  },
];

export default function Page4() {
  const router = useRouter();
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

    router.push("/sahifa-5");
  };

  return (
    <main className="mx-auto flex w-full max-w-[480px] flex-col bg-[#FAFAFA] overflow-x-hidden relative min-h-screen">
      <RegistryHeader />

      {/* Form Card (matches 11.png) */}
      <section className="bg-white px-2.5 pt-3 pb-4 shadow-[0_6px_14px_rgba(0,0,0,0.08)]">
        <div className="rounded-xl bg-white border border-slate-100 shadow-[0_3px_14px_rgba(0,0,0,0.08)] px-4 pt-6 pb-4">
          <h2 className="text-center text-[22px] sm:text-[25px] font-bold text-[#222222] leading-snug mb-5">
            Ёрдам пулини олиш учун
            <br />
            Анкетангизни толдиринг
          </h2>

          <p className="text-[15px] text-[#333333] mb-2">
            Тугилган кунингниз
          </p>

          <div className="flex flex-col gap-4">
            <div className="flex gap-2">
              <select
                value={day}
                onChange={(e) => setDay(e.target.value)}
                className="flex-1 rounded-2xl border border-slate-200 bg-slate-50/90 px-3 py-3 text-lg font-bold text-slate-900 shadow-sm outline-none transition focus:border-[#126A90] focus:ring-2 focus:ring-[#126A90]/20"
              >
                {Array.from({ length: 31 }, (_, i) => (
                  <option key={i + 1}>{String(i + 1).padStart(2, "0")}</option>
                ))}
              </select>
              <select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="flex-[1.2] rounded-2xl border border-slate-200 bg-slate-50/90 px-3 py-3 text-lg font-bold text-slate-900 shadow-sm outline-none transition focus:border-[#126A90] focus:ring-2 focus:ring-[#126A90]/20"
              >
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
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="flex-1 rounded-2xl border border-slate-200 bg-slate-50/90 px-3 py-3 text-lg font-bold text-slate-900 shadow-sm outline-none transition focus:border-[#126A90] focus:ring-2 focus:ring-[#126A90]/20"
              >
                {Array.from({ length: 100 }, (_, i) => (
                  <option key={2008 - i}>{2008 - i}</option>
                ))}
              </select>
            </div>

            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/90 px-3 py-3 text-lg font-bold text-slate-900 shadow-sm outline-none transition focus:border-[#126A90] focus:ring-2 focus:ring-[#126A90]/20"
            >
              <option>Эркак</option>
              <option>Аёл</option>
            </select>

            <select
              value={region}
              onChange={(e) => {
                setRegion(e.target.value);
                if (showError) setShowError(false);
              }}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/90 px-3 py-3 text-lg font-bold text-slate-900 shadow-sm outline-none transition focus:border-[#126A90] focus:ring-2 focus:ring-[#126A90]/20"
            >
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

            <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-2 shadow-sm">
              <p className="mb-2 text-sm font-semibold tracking-[1px] text-slate-500">
                Карта Ракамингизни Киритинг ⏬️⏬️⏬️{" "}
              </p>
              <input
                type="text"
                inputMode="numeric"
                placeholder="0000 0000 0000 0000"
                value={cardNumber}
                onChange={(e) => handleCardNumberChange(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-3 text-lg font-bold tracking-[0.2em] text-slate-900 shadow-inner outline-none transition focus:border-[#126A90] focus:ring-2 focus:ring-[#126A90]/20 placeholder:text-slate-400"
              />
            </div>

            {showError && (
              <p className="rounded-2xl bg-rose-500/10 px-3 py-2 text-sm font-medium text-rose-600">
                Илтимос, худуд ва 16 хонали карта ракамини киритинг.
              </p>
            )}

            <button
              onClick={handleSubmit}
              disabled={!isFormValid}
              className={`relative overflow-hidden mt-2 flex h-[96px] w-full items-center justify-center rounded-[8px] px-8 text-center text-[20px] font-bold text-white transition ${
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
