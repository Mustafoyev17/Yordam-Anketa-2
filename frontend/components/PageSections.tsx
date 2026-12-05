'use client'

export interface CommentItem {
  name: string;
  text: string;
  time: string;
}

export function RegistryHeader() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-r from-[#0C3B92] via-[#1752B8] to-[#0C3B92] px-5 py-3.5 flex items-center justify-center gap-4 select-none">
      <svg
        className="pointer-events-none absolute right-0 top-0 h-full w-48 opacity-20 text-[#051B4D]"
        viewBox="0 0 200 120"
        fill="currentColor"
        aria-hidden="true"
      >
        {Array.from({ length: 7 }, (_, row) =>
          Array.from({ length: 10 }, (_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={60 + col * 14 + (row % 2) * 6}
              cy={12 + row * 16}
              r={row === 3 || col === 6 ? 3 : 2}
            />
          ))
        )}
      </svg>

      <img
        src="/favicon.png"
        alt="O'zbekiston gerbi"
        className="relative z-10 h-20 w-20 sm:h-24 sm:w-24 object-contain drop-shadow-sm shrink-0"
      />

      <div className="relative z-10 flex h-20 sm:h-24 w-[5px] flex-col rounded-full overflow-hidden shrink-0 shadow-xs">
        <div className="flex-1 bg-[#0099B5]" />
        <div className="h-[2px] bg-[#CE1126]" />
        <div className="flex-1 bg-white" />
        <div className="h-[2px] bg-[#CE1126]" />
        <div className="flex-1 bg-[#1EB53A]" />
      </div>

      <h1 className="relative z-10 text-white font-semibold text-[18px] sm:text-[21px] leading-snug tracking-tight">
        Ижтимоий ҳимоя
        <br />
        ягона реестри
      </h1>
    </header>
  );
}

export function ReceiptZigzag({ id = "zigzagGrad" }: { id?: string }) {
  return (
    <div className="w-full overflow-hidden bg-white select-none" aria-hidden="true">
      <svg className="block w-full h-5" viewBox="0 0 480 20" preserveAspectRatio="none">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DCDCDC" />
            <stop offset="100%" stopColor="#F5F5F5" />
          </linearGradient>
        </defs>
        <polygon
          fill={`url(#${id})`}
          points="0,20 16,2 32,20 48,2 64,20 80,2 96,20 112,2 128,20 144,2 160,20 176,2 192,20 208,2 224,20 240,2 256,20 272,2 288,20 304,2 320,20 336,2 352,20 368,2 384,20 400,2 416,20 432,2 448,20 464,2 480,20"
        />
      </svg>
    </div>
  );
}

export function GreenCheckIcon() {
  return (
    <span className="w-5 h-5 rounded-full bg-[#00A74D] flex items-center justify-center shrink-0 mr-2 shadow-xs">
      <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
      </svg>
    </span>
  );
}

export function CommentCard({ item }: { item: CommentItem }) {
  return (
    <div className="rounded-xl bg-white p-4 shadow-[0_2px_10px_rgba(0,0,0,0.08)] border border-slate-100">
      <div className="flex items-center gap-2 mb-1.5">
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#222222] text-white shrink-0">
          <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Zm0 2c-3.87 0-7 2.01-7 4.5V20h14v-1.5c0-2.49-3.13-4.5-7-4.5Z" />
          </svg>
        </span>
        <span className="text-[17px] font-bold text-[#222222] leading-tight truncate">
          {item.name}
        </span>
      </div>
      <p className="pl-7 text-[15px] text-[#333333] leading-snug">
        {item.text}
      </p>
      <p className="mt-1.5 text-right text-[13px] text-[#666666]">
        {item.time}
      </p>
    </div>
  );
}

export function CommentsSection({
  comments,
  title = "комментариялар",
  buttonLabel = "комментария ёзиш!",
  onOpenModal,
}: {
  comments: CommentItem[];
  title?: string;
  buttonLabel?: string;
  onOpenModal: () => void;
}) {
  return (
    <section className="bg-[#FAFAFA] px-4 py-5 flex flex-col gap-4 select-none">
      <div className="flex items-center justify-center gap-2 py-1">
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#222222] text-white shrink-0">
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M21.4 3.6a1 1 0 0 0-1.05-.21L3.3 10.22a1 1 0 0 0 .06 1.88l6.1 2.03 2.03 6.1a1 1 0 0 0 .93.68h.02a1 1 0 0 0 .93-.63l6.83-17.05a1 1 0 0 0-.8-.63Z" />
          </svg>
        </span>
        <span className="text-[20px] font-bold text-[#222222]">
          {title}
        </span>
      </div>

      <div className="flex flex-col gap-3.5">
        {comments.map((item, idx) => (
          <CommentCard key={`${item.name}-${idx}`} item={item} />
        ))}
      </div>

      <button
        type="button"
        onClick={onOpenModal}
        className="mx-3 mt-1 py-3 bg-[#00A74D] hover:bg-[#009444] cursor-pointer text-white font-bold text-[19px] rounded-full flex items-center justify-center gap-2 shadow-sm transition"
      >
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#00A74D] text-[15px] font-extrabold leading-none">
          +
        </span>
        <span>{buttonLabel}</span>
      </button>
    </section>
  );
}

export function BankFooter({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <footer className="bg-[#262626] px-4 py-6 flex flex-col items-center justify-center gap-4 text-center select-none">
      <div className="flex items-center justify-center gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1 text-[#00A74D]">
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v5c0 4.8-3 8.3-7 9.8C8 19.3 5 15.8 5 11V6l7-3Z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 11h6M10 8v6M14 8v6" />
          </svg>
          <span className="text-[23px] font-extrabold tracking-wide">ОНЛАЙН</span>
        </span>
        <svg className="h-5 w-5 text-[#00A74D]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.65 10A6 6 0 1 0 7 18a6 6 0 0 0 5.65-4H16v2h2v-2h2v-2h-7.35ZM7 14a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z" />
        </svg>
        <span className="text-[23px] font-extrabold tracking-wide text-[#9A9A9A]">
          БАНК
        </span>
        <span className="inline-flex items-center gap-1 ml-1 text-[#9A9A9A] text-[12px] font-bold leading-none">
          <svg className="h-5 w-5 text-[#00A74D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3Z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 12.5l2 2 3.5-4" />
          </svg>
          <span className="flex flex-col text-left leading-tight">
            <span>3D</span>
            <span className="text-[10px] font-semibold">secure</span>
          </span>
        </span>
      </div>

      <div className="flex items-center justify-center gap-1.5 text-[#9A9A9A] text-[15px] font-bold">
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.5 3.5 20.5 10.5 18 13 15.5 10.5 8 18l-2-2 7.5-7.5L11 6l2.5-2.5ZM3 20h10v2H3v-2Z" />
        </svg>
        <span>Отказ от ответственности</span>
      </div>

      <div className="flex items-center justify-center gap-5 text-[#D4D4D4] font-extrabold tracking-wider">
        <span className="text-[20px] italic">VISA</span>
        <span className="inline-flex items-center relative">
          <span className="h-6 w-6 rounded-full bg-[#9A9A9A]/80 inline-block" />
          <span className="h-6 w-6 rounded-full bg-[#D4D4D4]/80 -ml-2.5 inline-block" />
          <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-[#262626]">
            MasterCard
          </span>
        </span>
        <span className="text-[20px] tracking-widest">МИР</span>
      </div>

      <button
        type="button"
        onClick={onOpenModal}
        className="px-6 py-2 bg-[#00A74D] hover:bg-[#009444] cursor-pointer text-white font-bold text-[15px] rounded-full flex items-center justify-center gap-1.5 transition"
      >
        <span>Поддержка</span>
        <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#00A74D] text-[11px] font-extrabold leading-none">
          ?
        </span>
      </button>
    </footer>
  );
}

export function CommentModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-start justify-center z-50 p-4 pt-[200px]"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl p-6 w-full max-w-md text-gray-500"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl">🖊</span>
          <h2 className="text-xl font-bold">комментария ёзиш!</h2>
        </div>
        <textarea
          className="w-full h-32 p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-500 placeholder:text-gray-400"
          placeholder="Комментарияни ёзинг..."
        />
        <div className="flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-200 rounded-full font-bold text-black cursor-pointer"
          >
            жонатиш
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-red-500 text-white rounded-full font-bold cursor-pointer"
          >
            Бекор килиш
          </button>
        </div>
      </div>
    </div>
  );
}
