/* =========================================================================
   FRONTEND NARRATION SCRIPTS (1:1 Parity with UI Components)
   All math symbols normalized via normalizeMathSpeech for natural Alice TTS.
   ========================================================================= */
import { say, ask, cheer, emphasize, think, celebrate, instruct } from './audio.js';
import { normalizeMathSpeech } from './mathSpeech.js';

export const WONDER_SCRIPT = {
  question: "How Can 4 Operations and a Simple Calculator Power Up a Giant Fair?",
  statHighlight: "Over 3,600 Tickets!",
  statBody:
    "Kaito and Mina are organizing the Cosmic School Fair! With 1,245 adult tickets, 2,380 kid tickets, 24 prize boxes per shelf, and hundreds of snacks to share, how do we calculate big totals quickly and catch typos before mistakes happen?",
  bubble:
    "When should you use your brain's mental math, and when should you team up with a Simple Calculator?"
};

export function wonderNarration() {
  return [
    ask(
      normalizeMathSpeech(
        `${WONDER_SCRIPT.statBody} ${WONDER_SCRIPT.bubble}`
      )
    )
  ];
}

export const STORY_SLIDES = [
  {
    id: 1,
    title: "Mission: Cosmic School Fair!",
    image: "/assets/images/slide1.png",
    body: "Welcome to the Cosmic School Fair! Kaito, Mina, and Robo-Calc need to count 1,245 star tickets, pack prize bags, and share treats fairly. To run the fair, we need the four superpowers of math: Addition, Subtraction, Multiplication, and Division!",
    spoken:
      "Welcome to the Cosmic School Fair! Kaito, Mina, and Robo-Calc need to count 1,245 star tickets, pack prize bags, and share treats fairly. To run the fair, we need the four superpowers of math: Addition, Subtraction, Multiplication, and Division!",
    quote: "Four Operations: + Add, − Subtract, × Multiply, ÷ Divide!",
    bubble: "Ready to power up all four math superpowers? Let's go!",
    style: "statement"
  },
  {
    id: 2,
    title: "Addition & Subtraction: Combining & Comparing",
    image: "/assets/images/slide2.png",
    body: "At the Ticket Booth, 1,450 morning visitors and 1,680 afternoon visitors arrived. We ADD to find the total (3,130), and SUBTRACT when tickets are used. Always line up ones, tens, hundreds, and thousands!",
    spoken:
      "At the Ticket Booth, 1,450 morning visitors and 1,680 afternoon visitors arrived. We add to find the total, 3,130, and subtract when tickets are used. Always line up ones, tens, hundreds, and thousands!",
    quote: "Add (+) to combine totals; Subtract (−) to find what is left!",
    bubble: "Remember to regroup when a column reaches 10 or more, and borrow when needed!",
    style: "emphasis"
  },
  {
    id: 3,
    title: "Multiplication & Division: Equal Groups & Sharing",
    image: "/assets/images/slide3.png",
    body: "Mina arranges 24 prize boxes in 6 equal rows! MULTIPLICATION (24 × 6 = 144) quickly counts equal groups. DIVISION (144 ÷ 8 = 18) shares items fairly into equal teams—and any leftovers are called remainders!",
    spoken:
      "Mina arranges 24 prize boxes in 6 equal rows! Multiplication, 24 times 6 equals 144, quickly counts equal groups. Division, 144 divided by 8 equals 18, shares items fairly into equal teams, and any leftovers are called remainders!",
    quote: "Multiply (×) for equal groups; Divide (÷) to share fairly!",
    bubble: "Arrays make big multiplication problems super easy to picture!",
    style: "statement"
  },
  {
    id: 4,
    title: "Mental Math vs. Simple Calculator",
    image: "/assets/images/slide4.png",
    body: "Should you always grab a calculator? Not at all! For quick facts like 400 + 300 or 12 × 5, your brain is faster! Save the Simple Calculator for big 4- and 5-digit numbers or long multi-step calculations like 4,875 × 6.",
    spoken:
      "Should you always grab a calculator? Not at all! For quick facts like 400 plus 300 or 12 times 5, your brain is faster! Save the Simple Calculator for big 4-digit and 5-digit numbers or long multi-step calculations like 4,875 times 6.",
    quote: "Use Mental Math for quick facts and Calculators for heavy lifting!",
    bubble: "Your brain is the pilot—the calculator is just your trusty co-pilot!",
    style: "question"
  },
  {
    id: 5,
    title: "Meet the Simple Calculator Keys",
    image: "/assets/images/slide5.png",
    body: "Every Simple Calculator has number keys (0–9), operation keys (+, −, ×, ÷), and Equals (=) to show the answer. Watch the difference between C and CE: C wipes the entire calculation clean, while CE erases ONLY the last number you typed!",
    spoken:
      "Every Simple Calculator has number keys 0 to 9, operation keys plus, minus, times, divided by, and Equals to show the answer. Watch the difference between C and C E: C wipes the entire calculation clean, while C E erases only the last number you typed!",
    quote: "C = Clear Everything  |  CE = Clear Entry (Fix last number!)",
    bubble: "Pressed a wrong digit? Hit CE so you don't lose your whole problem!",
    style: "emphasis"
  },
  {
    id: 6,
    title: "Check Everything with Estimation!",
    image: "/assets/images/slide6.png",
    body: "Oops! Kaito typed 298 + 412 and got 4,410—wait, that cannot be right! By rounding 298 to 300 and 412 to 400, we estimate 300 + 400 = 700. Estimation caught a calculator typo right away!",
    spoken:
      "Oops! Kaito typed 298 plus 412 and got 4,410. Wait, that cannot be right! By rounding 298 to 300 and 412 to 400, we estimate 300 plus 400 equals 700. Estimation caught a calculator typo right away!",
    quote: "Always estimate first! Round numbers to verify your calculator output.",
    bubble: "An estimate is like a math radar for spotting calculator typos!",
    style: "celebration"
  },
  {
    id: 7,
    title: "Solving Multi-Step Fair Puzzles",
    image: "/assets/images/slide7.png",
    body: "The Snack Stand packed 15 boxes of 24 star cookies, then gave 45 cookies to helpers. First multiply 15 × 24 = 360 cookies. Next subtract 360 − 45 = 315 cookies left! One careful step at a time wins the day!",
    spoken:
      "The Snack Stand packed 15 boxes of 24 star cookies, then gave 45 cookies to helpers. First multiply 15 times 24 equals 360 cookies. Next subtract 360 minus 45 equals 315 cookies left! One careful step at a time wins the day!",
    quote: "Multi-step problems: Plan Step 1, solve it, then do Step 2!",
    bubble: "Break big word problems into small steps and verify each answer!",
    style: "encouragement"
  },
  {
    id: 8,
    title: "Enter the Operations & Calculator Lab!",
    image: "/assets/images/slide8.png",
    body: "Awesome teamwork! The Cosmic School Fair is almost ready. Now step into the Interactive Stations to explore place-value blocks, arrays, tour every calculator key, test expressions, and become a Calculator Detective!",
    spoken:
      "Awesome teamwork! The Cosmic School Fair is almost ready. Now step into the Interactive Stations to explore place-value blocks, arrays, tour every calculator key, test expressions, and become a Calculator Detective!",
    quote: "Ready to master operations and the Simple Calculator?",
    bubble: "Click below to enter the Interactive Stations!",
    style: "celebration"
  }
];

export function storySlideNarration(slide) {
  if (!slide) return [];
  const fn =
    slide.style === "emphasis"
      ? emphasize
      : slide.style === "question"
      ? ask
      : slide.style === "celebration"
      ? celebrate
      : slide.style === "encouragement"
      ? instruct
      : say;
  return [fn(slide.spoken || normalizeMathSpeech(slide.body))];
}

export const STATION_NARRATIONS = {
  1: "Welcome to Station A, the Guided Explorer! Explore animated addition and subtraction blocks, multiplication and division arrays, and take a live tour of every Simple Calculator key.",
  2: "Welcome to Station B, the Hands-On Calculator Lab! Solve challenges on the Simple Calculator, test your estimation radar, and hunt down typos as a Calculator Detective.",
  3: "Welcome to Station C, the Multi-Step Mission Builder! Break real-world Grade 4 fair puzzles into Step 1 and Step 2, and use the calculator helper to check your work."
};

export function stationNarration(stationId) {
  const text = STATION_NARRATIONS[stationId];
  if (!text) return [];
  return [stationId === 2 ? instruct(text) : stationId === 3 ? ask(text) : say(text)];
}

export const UI_FEEDBACK = {
  correct: "Awesome job! That calculation is spot on!",
  incorrect: "Not quite! Check the steps or try a hint!",
  stationSuccess: "Great work! You nailed this lab challenge!",
  stationRetry: "Almost there! Double check your numbers and try again!",
  reflectionComplete: "Outstanding reflection! Grade 4 Math Operations mastered!"
};

export const REFLECT_SCRIPT = {
  prompt:
    "What did you learn about the 4 math operations and using a Simple Calculator? Explain it to Robo-Calc with an example!",
  spoken:
    "Great work completing the module! In your own words, explain what you learned about the four math operations and how estimation helps us check a Simple Calculator."
};

export function reflectNarration() {
  return [think(REFLECT_SCRIPT.spoken)];
}

export function getAllStaticPhrases() {
  const phrases = [];

  // Wonder
  phrases.push({
    text: normalizeMathSpeech(`${WONDER_SCRIPT.statBody} ${WONDER_SCRIPT.bubble}`),
    style: "question"
  });

  // Story slides
  for (const slide of STORY_SLIDES) {
    phrases.push({
      text: slide.spoken || normalizeMathSpeech(slide.body),
      style: slide.style || "statement"
    });
  }

  // Stations
  phrases.push({ text: STATION_NARRATIONS[1], style: "statement" });
  phrases.push({ text: STATION_NARRATIONS[2], style: "encouragement" });
  phrases.push({ text: STATION_NARRATIONS[3], style: "question" });

  // UI Feedback
  phrases.push({ text: UI_FEEDBACK.correct, style: "celebration" });
  phrases.push({ text: UI_FEEDBACK.incorrect, style: "encouragement" });
  phrases.push({ text: UI_FEEDBACK.stationSuccess, style: "celebration" });
  phrases.push({ text: UI_FEEDBACK.stationRetry, style: "encouragement" });
  phrases.push({ text: UI_FEEDBACK.reflectionComplete, style: "celebration" });

  // Reflect
  phrases.push({ text: REFLECT_SCRIPT.spoken, style: "thinking" });

  return phrases;
}
