const STORAGE_KEY = "foodzee_onboarding";

export type OnboardingAnswers = Record<string, string | string[] | number>;

export function getAnswers(): OnboardingAnswers {
  if (typeof window === "undefined") return {};
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function setAnswer(key: string, value: string | string[] | number) {
  const answers = getAnswers();
  answers[key] = value;
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
}

export function getAnswer(key: string): string | string[] | number | undefined {
  return getAnswers()[key];
}
