"use client";

import { use } from "react";
import { redirect } from "next/navigation";
import { questions } from "@/lib/questions";
import { getAnswers } from "@/lib/storage";
import QuestionScreen from "@/components/QuestionScreen";

export default function QuestionPage({
  params,
}: {
  params: Promise<{ step: string }>;
}) {
  const { step } = use(params);
  const index = parseInt(step, 10) - 1;

  if (isNaN(index) || index < 0 || index >= questions.length) {
    redirect("/q/1");
  }

  const question = questions[index];
  const isLast = index === questions.length - 1;

  function handleFinish() {
    const all = getAnswers();
    console.log("Onboarding complete:", all);
    alert(`Onboarding complete!\n\n${JSON.stringify(all, null, 2)}`);
  }

  const nextHref = isLast ? undefined : `/q/${index + 2}`;
  const backHref = index > 0 ? `/q/${index}` : undefined;

  if (isLast) {
    return (
      <QuestionScreen
        question={question}
        stepIndex={index}
        totalSteps={questions.length}
        nextHref="/q/done"
        backHref={backHref}
        onComplete={handleFinish}
      />
    );
  }

  return (
    <QuestionScreen
      question={question}
      stepIndex={index}
      totalSteps={questions.length}
      nextHref={nextHref!}
      backHref={backHref}
    />
  );
}
