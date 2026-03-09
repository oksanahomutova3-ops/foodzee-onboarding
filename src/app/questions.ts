cat > src/app/questions.ts <<'EOF'
export const questions = [
{
id: "landing",
type: "intro",
title: "How much of your life is your phone stealing?",
subtitle: "Find out your real screen time impact in 30 seconds — get a personalized Focus Plan.",
cta: "Calculate my screen time"
},

{
id: "frequency",
type: "single",
question: "How often do you check your phone?",
progress: 10,
options: [
"Every few minutes",
"Every 15–30 minutes",
"A few times a day",
"Only when necessary"
]
},

{
id: "distractors",
type: "multi",
question: "Which apps distract you most?",
progress: 20,
options: [
"Instagram",
"TikTok",
"YouTube",
"Messaging (WhatsApp / iMessage)",
"News / Reddit",
"Games",
"Other"
]
},

{
id: "daily_time",
type: "single",
question: "How many hours do you spend on your phone daily?",
progress: 30,
options: [
"1–2 hours",
"3–4 hours",
"5–6 hours",
"7+ hours",
"Not sure"
]
},

{
id: "peak_time",
type: "single",
question: "When do you lose most time to scrolling?",
progress: 40,
options: [
"Morning (after waking up)",
"Work / study hours",
"Evening",
"Late night (in bed)",
"All day"
]
},

{
id: "goal",
type: "single",
question: "What do you want most right now?",
progress: 50,
options: [
"Improve focus and productivity",
"Sleep better",
"Reduce anxiety / doomscrolling",
"Be more present with family / friends",
"Stop endless scrolling habit"
]
},

{
id: "willpower",
type: "single",
question: "When you try to stop, what usually happens?",
progress: 60,
options: [
"I quit for a day, then relapse",
"I can’t stop once I start",
"I stop easily but forget and reopen",
"I don’t really try / I give up quickly",
"I manage it well already"
]
},

{
id: "strictness",
type: "single",
question: "How strict should your Focus Plan be?",
progress: 70,
options: [
"Gentle (soft reminders)",
"Balanced (limits + easy overrides)",
"Strict (hard blocks during focus)",
"Ultra strict (no overrides during sessions)"
]
},

{
id: "loading",
type: "loading",
title: "Calculating your Screen Time Impact…",
subtitle: "Building a personalized Focus Plan based on your answers.",
progress: 80
},

{
id: "results",
type: "results",
title: "Your results",
progress: 90
},

{
id: "emotional",
type: "emotional",
title: "If nothing changes…",
subtitle: "You could spend YEARS of your life on your phone.",
progress: 95
},

{
id: "solution",
type: "features",
title: "Your Focus Plan includes",
items: [
"App blocking for your distractors",
"Focus sessions for your peak scrolling time",
"Daily limits that match your goal",
"Smart relapse protection"
]
},

{
id: "social",
type: "social",
title: "People get hours back — fast",
reviews: [
"Saved my mornings. I feel in control again.",
"I didn’t realize how bad it was until I saw the stats.",
"Strict mode is the only thing that works for me."
]
},

{
id: "install",
type: "install",
title: "Install and start your first Focus Session today",
cta: "Download on the App Store"
},

{
id: "email",
type: "email",
title: "Want your plan sent to you?",
subtitle: "Get a copy of your Focus Plan + tips."
}
];
EOF


foodzee-onboarding
