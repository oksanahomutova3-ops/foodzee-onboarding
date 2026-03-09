"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Layout from "@/components/Layout";
import SliderInput from "@/components/SliderInput";
import Button from "@/components/Button";
import { getAnswer, setAnswer, getAnswers } from "@/lib/storage";

const TOTAL_STEPS = 3;

export default function Step03() {
  const router = useRouter();
  const [weight, setWeight] = useState(60);
  const [unit, setUnit] = useState<"primary" | "alt">("primary");

  useEffect(() => {
    const saved = getAnswer("weight");
    if (typeof saved === "number") setWeight(saved);
  }, []);

  function handleChange(val: number) {
    setWeight(val);
    setAnswer("weight", val);
  }

  function handleFinish() {
    setAnswer("weight", weight);
    const all = getAnswers();
    console.log("Onboarding complete:", all);
    alert(
      `Onboarding complete!\n\n${JSON.stringify(all, null, 2)}`
    );
  }

  return (
    <Layout
      step={2}
      totalSteps={TOTAL_STEPS}
      title="What is your weight?"
      subtitle="Please enter a value from 30 to 200 kg"
      backHref="/s02"
      footer={
        <div className="flex gap-3">
          <div className="w-1/3">
            <Button variant="secondary" onClick={() => router.push("/s02")}>
              Back
            </Button>
          </div>
          <div className="flex-1">
            <Button onClick={handleFinish}>Continue</Button>
          </div>
        </div>
      }
    >
      <div className="mt-4">
        <SliderInput
          value={weight}
          onChange={handleChange}
          min={30}
          max={200}
          step={1}
          unit="kg"
          altUnit="lbs"
          activeUnit={unit}
          onUnitToggle={() =>
            setUnit((u) => (u === "primary" ? "alt" : "primary"))
          }
        />
      </div>
    </Layout>
  );
}
