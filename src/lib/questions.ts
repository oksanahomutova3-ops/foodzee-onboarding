export interface QuestionOption {
  emoji: string;
  label: string;
}

export interface Question {
  key: string;
  title: string;
  subtitle?: string;
  options: QuestionOption[];
  selectionMode: "single" | "multi";
}

export const questions: Question[] = [
  {
    key: "frequency",
    title: "How often do you check your phone?",
    subtitle: "Be honest — this makes your plan more accurate.",
    selectionMode: "single",
    options: [
      { emoji: "⚡️", label: "Every few minutes" },
      { emoji: "⏱️", label: "Every 15–30 minutes" },
      { emoji: "📌", label: "A few times a day" },
      { emoji: "✅", label: "Only when necessary" },
    ],
  },
  {
    key: "distractors",
    title: "Which apps distract you most?",
    subtitle: "Pick all that apply.",
    selectionMode: "multi",
    options: [
      { emoji: "📸", label: "Instagram" },
      { emoji: "🎵", label: "TikTok" },
      { emoji: "▶️", label: "YouTube" },
      { emoji: "💬", label: "Messaging (WhatsApp / iMessage)" },
      { emoji: "🗞️", label: "News / Reddit" },
      { emoji: "🎮", label: "Games" },
      { emoji: "➕", label: "Other" },
    ],
  },
  {
    key: "daily_time",
    title: "How many hours do you spend on your phone daily?",
    selectionMode: "single",
    options: [
      { emoji: "🟢", label: "1–2 hours" },
      { emoji: "🟡", label: "3–4 hours" },
      { emoji: "🟠", label: "5–6 hours" },
      { emoji: "🔴", label: "7+ hours" },
      { emoji: "🤷‍♀️", label: "Not sure" },
    ],
  },
  {
    key: "peak_time",
    title: "When do you lose most time to scrolling?",
    selectionMode: "single",
    options: [
      { emoji: "🌅", label: "Morning (after waking up)" },
      { emoji: "💼", label: "Work / study hours" },
      { emoji: "🌇", label: "Evening" },
      { emoji: "🌙", label: "Late night (in bed)" },
      { emoji: "🔁", label: "All day" },
    ],
  },
  {
    key: "goal",
    title: "What do you want most right now?",
    selectionMode: "single",
    options: [
      { emoji: "🎯", label: "Improve focus and productivity" },
      { emoji: "😴", label: "Sleep better" },
      { emoji: "🧠", label: "Reduce anxiety / doomscrolling" },
      { emoji: "❤️", label: "Be more present with family / friends" },
      { emoji: "🛑", label: "Stop endless scrolling habit" },
    ],
  },
  {
    key: "relapse",
    title: "When you try to stop, what usually happens?",
    selectionMode: "single",
    options: [
      { emoji: "🔁", label: "I quit for a day, then relapse" },
      { emoji: "🕳️", label: "I can’t stop once I start" },
      { emoji: "🧩", label: "I stop easily but forget and reopen" },
      { emoji: "😮‍💨", label: "I don’t really try / I give up quickly" },
      { emoji: "✅", label: "I manage it well already" },
    ],
  },
  {
    key: "strictness",
    title: "How strict should your Focus Plan be?",
    selectionMode: "single",
    options: [
      { emoji: "🫶", label: "Gentle (soft reminders)" },
      { emoji: "⚖️", label: "Balanced (limits + easy overrides)" },
      { emoji: "🔒", label: "Strict (hard blocks during focus)" },
      { emoji: "🧱", label: "Ultra strict (no overrides during sessions)" },
    ],
  },
];
