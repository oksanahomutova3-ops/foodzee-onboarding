"use client";

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export default function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
  return (
    <div className="flex items-center gap-[6px] w-full px-4">
      {Array.from({ length: totalSteps }, (_, i) => (
        <div
          key={i}
          className="h-[4px] flex-1 rounded-[90px] overflow-hidden bg-fz-gray"
        >
          {i < currentStep && (
            <div className="h-full w-full rounded-[90px] bg-fz-black" />
          )}
          {i === currentStep && (
            <div
              className="h-full rounded-[90px] bg-fz-black"
              style={{ width: "30%" }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
