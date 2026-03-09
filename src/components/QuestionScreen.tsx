"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import type { Question } from "@/lib/questions";
import { getAnswer, setAnswer } from "@/lib/storage";
import ProgressBar from "./ProgressBar";
import OptionCard from "./OptionCard";
import Button from "./Button";

interface QuestionScreenProps {
  question: Question;
  stepIndex: number;
  totalSteps: number;
  nextHref: string;
  backHref?: string;
  onComplete?: () => void;
}

export default function QuestionScreen({
  question,
  stepIndex,
  totalSteps,
  nextHref,
  backHref,
  onComplete,
}: QuestionScreenProps) {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    const saved = getAnswer(question.key);
    if (Array.isArray(saved)) {
      setSelected(saved);
    } else if (typeof saved === "string") {
      setSelected([saved]);
    }
  }, [question.key]);

  const advance = useCallback(() => {
    if (onComplete) {
      onComplete();
    } else {
      router.push(nextHref);
    }
  }, [onComplete, nextHref, router]);

  const handleSelect = useCallback(
    (label: string) => {
      if (question.selectionMode === "single") {
        setSelected([label]);
        setAnswer(question.key, label);
        setTimeout(advance, 300);
      } else {
        setSelected((prev) => {
          const next = prev.includes(label)
            ? prev.filter((l) => l !== label)
            : [...prev, label];
          setAnswer(question.key, next);
          return next;
        });
      }
    },
    [question, advance],
  );

  const canContinue = selected.length > 0;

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
            <ProgressBar currentStep={stepIndex} totalSteps={totalSteps} />
          </div>
          <div className="w-6" />
        </div>
      </div>

      {/* Content area */}
      <div className="relative z-10 flex-1 flex flex-col px-4 pb-6">
        {/* Title section */}
        <div className="text-center mt-16 mb-8">
          <h1 className="font-inter font-extrabold text-[28px] leading-[38px] tracking-[-0.4px] text-fz-black">
            {question.title}
          </h1>
          {question.subtitle && (
            <p className="font-inter font-medium text-[17px] leading-[25px] tracking-[-0.01em] text-fz-gray-3 mt-2">
              {question.subtitle}
            </p>
          )}
        </div>

        {/* Answer cards */}
        <div className="flex-1 flex flex-col gap-2 overflow-y-auto hide-scrollbar max-h-[calc(100dvh-380px)]">
          {question.options.map((opt) => (
            <OptionCard
              key={opt.label}
              emoji={opt.emoji}
              label={opt.label}
              selected={selected.includes(opt.label)}
              onClick={() => handleSelect(opt.label)}
            />
          ))}
        </div>

        {/* Footer: Back + Continue (shown for multi-select) */}
        {question.selectionMode === "multi" && (
          <div className="mt-6 flex gap-3">
            {backHref && (
              <div className="w-1/3">
                <Button
                  variant="secondary"
                  onClick={() => router.push(backHref)}
                >
                  Back
                </Button>
              </div>
            )}
            <div className="flex-1">
              <Button
                onClick={advance}
                disabled={!canContinue}
              >
                Continue
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
