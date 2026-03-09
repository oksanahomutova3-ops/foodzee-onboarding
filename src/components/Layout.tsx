"use client";

import { useRouter } from "next/navigation";
import ProgressBar from "./ProgressBar";

interface LayoutProps {
  children: React.ReactNode;
  step: number;
  totalSteps: number;
  title: string;
  subtitle?: string;
  backHref?: string;
  footer?: React.ReactNode;
}

export default function Layout({
  children,
  step,
  totalSteps,
  title,
  subtitle,
  backHref,
  footer,
}: LayoutProps) {
  const router = useRouter();

  return (
    <div className="min-h-dvh flex flex-col bg-fz-white max-w-[430px] mx-auto relative">
      {/* Green gradient header */}
      <div className="absolute top-0 left-0 right-0 h-[260px] bg-gradient-to-b from-[#a8ff78] via-[#e0ffd0] to-transparent pointer-events-none" />

      {/* Top bar: back + progress */}
      <div className="relative z-10 pt-4 px-2">
        <div className="flex items-center gap-2 mb-3">
          {backHref ? (
            <button
              onClick={() => router.push(backHref)}
              className="w-10 h-10 flex items-center justify-center"
              aria-label="Go back"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>
          ) : (
            <div className="w-10" />
          )}
          <div className="flex-1">
            <ProgressBar currentStep={step} totalSteps={totalSteps} />
          </div>
          <div className="w-6" />
        </div>
      </div>

      {/* Content area */}
      <div className="relative z-10 flex-1 flex flex-col px-4 pb-6">
        {/* Title section */}
        <div className="text-center mt-16 mb-8">
          <h1 className="font-inter font-extrabold text-[28px] leading-[38px] tracking-[-0.4px] text-fz-black">
            {title}
          </h1>
          {subtitle && (
            <p className="font-inter font-medium text-[17px] leading-[25px] tracking-[-0.01em] text-fz-gray-3 mt-2">
              {subtitle}
            </p>
          )}
        </div>

        {/* Main content */}
        <div className="flex-1">{children}</div>

        {/* Footer / nav buttons */}
        {footer && <div className="mt-6">{footer}</div>}
      </div>
    </div>
  );
}
