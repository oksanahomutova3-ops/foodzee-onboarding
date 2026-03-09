"use client";

interface OptionCardProps {
  emoji: string;
  label: string;
  selected: boolean;
  onClick: () => void;
}

export default function OptionCard({ emoji, label, selected, onClick }: OptionCardProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full h-[64px] rounded-card flex items-center gap-5 px-5 py-[18px] transition-all
        ${
          selected
            ? "bg-fz-gray border-[3px] border-fz-green"
            : "bg-fz-gray border-[3px] border-transparent"
        }`}
    >
      <span className="text-[24px] leading-[29px] font-bold shrink-0">{emoji}</span>
      <span className="font-inter font-semibold text-[19px] leading-[27px] tracking-[-0.41px] text-fz-gray-2 text-left">
        {label}
      </span>
    </button>
  );
}
