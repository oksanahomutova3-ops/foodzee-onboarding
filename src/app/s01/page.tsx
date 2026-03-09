"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Layout from "@/components/Layout";
import OptionCard from "@/components/OptionCard";
import { getAnswer, setAnswer } from "@/lib/storage";

const TOTAL_STEPS = 3;

const genderOptions = [
  { emoji: "\uD83D\uDC68", label: "Male" },
  { emoji: "\uD83D\uDC69", label: "Female" },
  { emoji: "\u26A7\uFE0F", label: "Non-binary" },
  { emoji: "\u23FA\uFE0F", label: "Prefer not to say" },
];

export default function Step01() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const saved = getAnswer("gender");
    if (typeof saved === "string") setSelected(saved);
  }, []);

  function handleSelect(label: string) {
    setSelected(label);
    setAnswer("gender", label);
    // Auto-advance on single choice after brief delay
    setTimeout(() => router.push("/s02"), 300);
  }

  return (
    <Layout
      step={0}
      totalSteps={TOTAL_STEPS}
      title="What is your gender?"
      subtitle="We'll customize your plan based on your body's unique needs"
    >
      <div className="flex flex-col gap-2">
        {genderOptions.map((opt) => (
          <OptionCard
            key={opt.label}
            emoji={opt.emoji}
            label={opt.label}
            selected={selected === opt.label}
            onClick={() => handleSelect(opt.label)}
          />
        ))}
      </div>
    </Layout>
  );
}
