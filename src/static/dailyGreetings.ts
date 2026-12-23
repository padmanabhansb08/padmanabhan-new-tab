// Personal messages requested for Padhu. One message per local calendar day.
export const dailyGreetings = [
  "Welcome, Padhu!",
  "Good to see you, Padhu!",
  "A fresh start, Padhu.",
  "Make today your own, Padhu.",
  "One step at a time, Padhu.",
  "Ready when you are, Padhu.",
  "Your next idea starts here, Padhu.",
  "Welcome back, Padhu!",
  "Keep it simple today, Padhu.",
  "A little progress goes a long way, Padhu.",
  "Find your rhythm, Padhu.",
  "Start with what matters, Padhu.",
  "You've got room to grow, Padhu.",
  "Let's make something useful, Padhu.",
  "Take a breath, Padhu. You've got this.",
  "Follow your curiosity, Padhu.",
  "Small wins count, Padhu.",
  "Here's to a clear mind, Padhu.",
  "Your space, your pace, Padhu.",
  "Bring your ideas to life, Padhu.",
  "Keep learning, Padhu.",
  "A good day to begin, Padhu.",
  "Make time for what you love, Padhu.",
  "Stay curious, Padhu.",
  "Pick one thing and begin, Padhu.",
  "You're building something, Padhu.",
  "Give yourself a little credit, Padhu.",
  "New day, new possibilities, Padhu.",
  "Keep your focus gentle, Padhu.",
  "A small start is still a start, Padhu.",
  "Glad you're here, Padhu.",
  "Do something that makes you proud, Padhu.",
  "Leave a little room for discovery, Padhu.",
  "You've come a long way, Padhu.",
  "Settle in, Padhu. Let's begin.",
  "Let your next step be a good one, Padhu.",
  "Build at your own pace, Padhu.",
  "Make a little space for yourself, Padhu.",
  "Trust the work you're putting in, Padhu.",
  "Something good can start here, Padhu.",
  "Take it one tab at a time, Padhu.",
  "Try something new today, Padhu.",
  "Keep moving forward, Padhu.",
  "Enjoy the little wins, Padhu.",
  "Make today a little brighter, Padhu.",
  "Your ideas deserve a chance, Padhu.",
  "Choose a meaningful next step, Padhu.",
  "There's time to make progress, Padhu.",
  "Here's to your next chapter, Padhu.",
  "Back to your corner of the web, Padhu.",
] as const;

export function getDailyGreeting(date: Date): string {
  // Calendar components avoid daylight-saving changes and UTC midnight rollover.
  const day = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const start = Date.UTC(2026, 10, 6);
  const offset = Math.floor((day - start) / 86400000);
  const index = ((offset % dailyGreetings.length) + dailyGreetings.length) % dailyGreetings.length;
  return dailyGreetings[index];
}
