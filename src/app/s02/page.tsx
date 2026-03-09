"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Layout from "@/components/Layout";
import OptionCard from "@/components/OptionCard";
import Button from "@/components/Button";
import { getAnswer, setAnswer } from "@/lib/storage";

const TOTAL_STEPS = 3;

const motivationOptions = [
  { emoji: "\u26F1", label: "Vacation" },
  { emoji: "\uD83D\uDC8D", label: "Wedding" },
  { emoji: "\uD83C\uDFC6", label: "Sport" },
  { emoji: "\uD83C\uDF1E", label: "Summer" },
  { emoji: "\uD83C\uDF92", label: "School" },
  { emoji: "\uD83C\uDF89", label: "Party" },
  { emoji: "\uD83E\uDD30", label: "Pregnant" },
  { emoji: "\uD83D\uDE45\u200D\u2640", label: "No any special event" },
];

export default function Step02() {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    const saved = getAnswer("motivation");
    if (Array.isArray(saved)) setSelected(saved);
  }, []);

  function handleToggle(label: string) {
    setSelected((prev) => {
      const next = prev.includes(label)
        ? prev.filter((l) => l !== label)
        : [...prev, label];
      setAnswer("motivation", next);
      return next;
    });
  }

  function handleContinue() {
    if (selected.length > 0) {
      router.push("/s03");
    }
  }

  return (
    <Layout
      step={1}
      totalSteps={TOTAL_STEPS}
      title="Is there some specific motivation for you?"
      subtitle="This will help us create custom weight-loss plan for you"
      backHref="/s01"
      footer={
        <div className="flex gap-3">
          <div className="w-1/3">
            <Button variant="secondary" onClick={() => router.push("/s01")}>
              Back
            </Button>
          </div>
          <div className="flex-1">
            <Button onClick={handleContinue} disabled={selected.length === 0}>
              Continue
            </Button>
          </div>
        </div>
      }
    >
      <div className="flex flex-col gap-2 overflow-y-auto hide-scrollbar max-h-[calc(100dvh-380px)]">
        {motivationOptions.map((opt) => (
          <OptionCard
            key={opt.label}
            emoji={opt.emoji}
            label={opt.label}
            selected={selected.includes(opt.label)}
            onClick={() => handleToggle(opt.label)}
          />
        ))}
      </div>
    </Layout>
  );
}
