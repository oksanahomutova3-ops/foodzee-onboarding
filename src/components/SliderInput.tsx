"use client";

interface SliderInputProps {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit: string;
  altUnit?: string;
  activeUnit?: "primary" | "alt";
  onUnitToggle?: () => void;
}

export default function SliderInput({
  value,
  onChange,
  min,
  max,
  step = 1,
  unit,
  altUnit,
  activeUnit = "primary",
  onUnitToggle,
}: SliderInputProps) {
  const tickCount = 5;
  const range = max - min;
  const tickStep = range / (tickCount - 1);
  const ticks = Array.from({ length: tickCount }, (_, i) =>
    Math.round(min + i * tickStep)
  );

  return (
    <div className="flex flex-col items-center gap-5 w-full">
      {altUnit && (
        <div className="flex h-[36px] w-[114px] rounded-card border border-fz-green overflow-hidden">
          <button
            onClick={() => activeUnit !== "primary" && onUnitToggle?.()}
            className={`flex-1 text-[14px] font-inter font-medium transition-colors ${
              activeUnit === "primary"
                ? "bg-fz-green text-fz-white"
                : "bg-fz-white text-fz-gray-3"
            }`}
          >
            {unit}
          </button>
          <button
            onClick={() => activeUnit !== "alt" && onUnitToggle?.()}
            className={`flex-1 text-[14px] font-inter font-medium transition-colors ${
              activeUnit === "alt"
                ? "bg-fz-green text-fz-white"
                : "bg-fz-white text-fz-gray-3"
            }`}
          >
            {altUnit}
          </button>
        </div>
      )}

      <div className="font-inter font-extrabold text-[64px] leading-[64px] tracking-[-3.84px] text-fz-green text-center">
        {value}
      </div>

      <div className="w-full px-1">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between mt-1">
          {ticks.map((tick) => (
            <span
              key={tick}
              className="text-[14px] font-inter font-medium text-fz-gray-3 leading-[22px]"
            >
              {tick}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
