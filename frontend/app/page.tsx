'use client'

import Link from "next/link"
import { useState } from "react"
import {
  RegistryHeader,
  CommentsSection,
  BankFooter,
  CommentModal,
  type CommentItem,
} from "@/components/PageSections"

const steps = [
  {
    num: 1,
    text: "Пастда корсатилган Ёрдам пули учун анкета толдириш тугмасини босинг!",
  },
  {
    num: 2,
    text: "Шахсий малумотингизни киритасиз яни анкетани хатосиз толдирасиз!",
  },
  {
    num: 3,
    text: "Карта ракамингизни киритиб 6 700 000 сўм моддий ёрдам пулини картангизга ўтказиб оласиз!",
  },
];

const comments: CommentItem[] = [
  {
    name: "Сарвар Суюнов",
    text: "Assalomu alaykum, ishongim kemayapdi rost ekan katta roxmat kartamga tashab berishdi katta roxmat Allah rozi bo’lsin 🙏",
    time: "26 сек. назад",
  },
  {
    name: "Мафтуна Ерниязова",
    text: "Призидентимизга Шавкат Мирзаёвга катта розмат умрлари узок болишсин",
    time: "21 сек. назад",
  },
  {
    name: "Бобур Шукуров",
    text: "Рохмат мен олдим 6.700.000 сом картамга утказиб беришди",
    time: "3 сек. назад",
  },
  {
    name: "Aziza Nurmetova",
    text: "Салом хаммага 154.000 НДС учун толав килиб коркандим хамаси рохмат экан 6.700.000 сом ташаб беришди картамга катта рохмат",
    time: "12 сек. назад",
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

export default function Page1() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <main className="mx-auto flex w-full max-w-[480px] flex-col bg-[#E5E5E5] overflow-x-hidden relative min-h-screen">
      <RegistryHeader />

      <div className="px-2.5 pt-3 pb-4 flex flex-col gap-3.5">
        {/* Decree Announcement Card (matches 1.jpg top) */}
        <section className="rounded-xl bg-white p-4 shadow-[0_3px_12px_rgba(0,0,0,0.12)] flex items-center justify-between gap-3 select-none">
          <p className="text-[16px] sm:text-[18.5px] font-medium text-[#222222] leading-snug">
            Узбекистан Республикаси Президентининг РК-258-карорига мофик барча Узбекистан Фукороларига бир марталик моддий ёрдам пули берилади
          </p>

          {/* Miniature Decree Document */}
          <div className="w-[116px] sm:w-[132px] shrink-0 border border-[#1E4E9C] bg-white p-2 text-center shadow-2xs">
            <img src="/favicon.png" alt="Gerb" className="mx-auto h-4 w-4 object-contain mb-1" />
            <p className="text-[5.5px] font-bold text-[#222222] leading-tight">
              Узбекистон Республикаси Президентининг
              <br />
              PK-4815-сонли карори
            </p>
            <div className="my-1.5 space-y-0.5 text-[4.5px] text-slate-600 leading-tight text-left">
              <p className="text-center font-semibold text-slate-700">
                АҲОЛИНИ ИЖТИМОИЙ ҲИМОЯ ҚИЛИШ ТИЗИМИНИ ЯНАДА ТАКОМИЛЛАШТИРИШ ТЎҒРИСИДА
              </p>
              <div className="h-[1px] bg-slate-200 my-1" />
              <p>1. 6 700 000 сўм миқдорида бир марталик моддий ёрдам ажратилсин.</p>
              <p>2. Ижтимоий ҳимоя ягона реестри орқали расмийлаштирилсин.</p>
            </div>
            <div className="mt-2 flex items-center justify-between px-1">
              <span className="text-[4.5px] text-slate-600 font-semibold">
                Бош вазир
                <br />
                А.Арипов
              </span>
              <span className="h-5 w-5 rounded-full border border-[#1E4E9C]/70 flex items-center justify-center text-[4px] font-bold text-[#1E4E9C]">
                ТАСДИҚ
              </span>
            </div>
          </div>
        </section>

        {/* President Video Card */}
        <section className="relative w-full rounded-xl overflow-hidden shadow-[0_4px_14px_rgba(0,0,0,0.18)] bg-black select-none">
          <img
            src="/pages/1-video.jpg"
            alt="Prizident qarori"
            className="block w-full h-auto"
          />
        </section>

        {/* Info Text Card (matches 2.png top) */}
        <section className="rounded-xl bg-white p-4 sm:p-5 shadow-[0_3px_12px_rgba(0,0,0,0.12)] select-none">
          <p className="text-[16px] sm:text-[18px] text-[#222222] leading-snug">
            Хурматли Узбекистан фукоролари Мамлакатда ишсизлик шунингдек кўплаб ижтимоий муаммолар кучайганлиги сабабли сиз учун хар бир оила учун 6 700 000 сўм миқдорида ижтимоий тўлов ишлаб чикилди. Ёрдам пулини хар бир Узбекистан фукороси олиш хукукига эга. ёрдам пулини ушбу расмий сайтимиздан банк пластик картангизга ўтказиб олишингиз Ушбу оладиган пул кредит эмас ва кайтариб беришингиз хам шарт эмас!
          </p>
        </section>

        {/* Steps & CTA Card (matches 2.png bottom) */}
        <section className="rounded-xl bg-white p-4 sm:p-5 shadow-[0_3px_12px_rgba(0,0,0,0.12)] flex flex-col gap-3.5 select-none">
          <h2 className="text-center text-[19px] sm:text-[22px] font-extrabold text-[#D32F2F] tracking-tight">
            ЁРДАМ ПУЛИ 6 700 000 сўм
          </h2>

          <p className="text-center text-[15px] sm:text-[17px] text-[#222222] leading-snug">
            Ёрдам пулини Uzcard ва Humo ва барча турдаги карталарига утказиб олишингиз мумкин, пулларни картангизга утказиб олиш учун куйидагиларга амал клишингиз керак. Агарда тушинмовчиликлар болса операторга езишингиз мумкин!!!
          </p>

          <div className="flex flex-col gap-3">
            {steps.map((step) => (
              <div
                key={step.num}
                className="rounded-xl bg-white p-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.08)] border border-slate-100 flex items-center gap-3"
              >
                <span className="h-7 w-7 rounded-full bg-[#0B5A8E] text-white font-bold text-sm flex items-center justify-center shrink-0">
                  {step.num}
                </span>
                <p className="text-[15px] sm:text-[16.5px] text-[#222222] leading-snug">
                  {step.text}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/sahifa-2"
            aria-label="2-sahifaga o'tish"
            className="relative overflow-hidden mt-1 w-[84%] mx-auto font-bold text-[20px] rounded-[8px] bg-[#126A90] hover:bg-[#0f5878] transition-colors h-[96px] px-8 flex items-center justify-center text-center break-words cta-glow-blue animate-cta-pulse text-white"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-cta-shimmer"
            />
            <span className="relative z-10">Давом этиш учун тугмага босинг</span>
          </Link>
        </section>
      </div>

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
