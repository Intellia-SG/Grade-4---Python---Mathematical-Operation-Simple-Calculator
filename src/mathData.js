/* =========================================================================
   GRADE 4 MATHEMATICS DATA BANK
   Topic: Mathematical Operations + Simple Calculator
   10 Themed Worlds × 10 Unique Questions (100 Total) + Tailored Hints
   ========================================================================= */
import { normalizeMathSpeech } from './utils/mathSpeech.js';

export const PRACTICE_WORLDS = [
  { id: 0, name: "Addition Adventures", icon: "➕", range: "Q1–10", subtitle: "3- & 4-digit regrouping" },
  { id: 1, name: "Subtraction Valley", icon: "➖", range: "Q11–20", subtitle: "3- & 4-digit borrowing" },
  { id: 2, name: "Multiplication Forge", icon: "✖️", range: "Q21–30", subtitle: "2-digit × 1 & 2-digit" },
  { id: 3, name: "Division Docks", icon: "➗", range: "Q31–40", subtitle: "Exact & remainders" },
  { id: 4, name: "Calculator Basics Lab", icon: "🔢", range: "Q41–50", subtitle: "Keys, C vs CE & entry" },
  { id: 5, name: "Big Number Calc Quest", icon: "🧮", range: "Q51–60", subtitle: "4- & 5-digit calculator" },
  { id: 6, name: "Mixed Operations Arena", icon: "⚡", range: "Q61–70", subtitle: "2-step +, −, ×, ÷" },
  { id: 7, name: "Estimation & Checking", icon: "🎯", range: "Q71–80", subtitle: "Rounding & verification" },
  { id: 8, name: "Calculator Detective", icon: "🕵️", range: "Q81–90", subtitle: "Spot & fix keystrokes" },
  { id: 9, name: "Grand Master Challenge", icon: "🏆", range: "Q91–100", subtitle: "Real-world word puzzles" }
];

function q(id, world, questionText, spokenText, type, correctAnswer, hint, explanation, options = null, visual = null) {
  return {
    id,
    world,
    questionText,
    spokenText: spokenText || normalizeMathSpeech(questionText),
    type, // 'mcq' | 'numeric' | 'calculator'
    options,
    correctAnswer,
    hint,
    hintSpoken: normalizeMathSpeech(hint),
    explanation,
    visual
  };
}

export const WORLD_QUESTIONS = [
  // =========================================================================
  // WORLD 1: Addition Adventures (3- & 4-digit addition with regrouping)
  // =========================================================================
  [
    q(
      "w1_q1", 0,
      "Solve: 348 + 275 = ?",
      "Solve 348 plus 275.",
      "mcq", "623",
      "Add ones first: 8 + 5 = 13. Regroup 1 ten, then add tens and hundreds!",
      "348 + 275 = 623.",
      ["623", "513", "613", "633"],
      { kind: "column", op: "+", a: "348", b: "275" }
    ),
    q(
      "w1_q2", 0,
      "Solve: 467 + 386 = ?",
      "Solve 467 plus 386.",
      "numeric", "853",
      "7 + 6 = 13, so write 3 and carry 1 ten. Next add 1 + 6 + 8 = 15 tens!",
      "467 + 386 = 853.",
      null,
      { kind: "column", op: "+", a: "467", b: "386" }
    ),
    q(
      "w1_q3", 0,
      "Solve: 1,245 + 1,387 = ?",
      "Solve 1,245 plus 1,387.",
      "mcq", "2,632",
      "Start from ones: 5 + 7 = 12. Carry 1 to the tens place and keep adding left!",
      "1,245 + 1,387 = 2,632.",
      ["2,632", "2,532", "2,622", "2,732"],
      { kind: "column", op: "+", a: "1,245", b: "1,387" }
    ),
    q(
      "w1_q4", 0,
      "Solve: 2,568 + 1,749 = ?",
      "Solve 2,568 plus 1,749.",
      "numeric", "4317",
      "Regroup in ones, tens, and hundreds! 8 + 9 = 17, then add tens and hundreds.",
      "2,568 + 1,749 = 4,317.",
      null,
      { kind: "column", op: "+", a: "2,568", b: "1,749" }
    ),
    q(
      "w1_q5", 0,
      "Kaito collected 1,475 star stickers and Mina collected 2,368. How many stickers do they have together?",
      "Kaito collected 1,475 star stickers and Mina collected 2,368. How many stickers do they have together?",
      "mcq", "3,843",
      "Together means add! Line up 1,475 and 2,368 by place value and regroup.",
      "1,475 + 2,368 = 3,843 stickers.",
      ["3,843", "3,743", "3,833", "3,943"],
      { kind: "column", op: "+", a: "1,475", b: "2,368" }
    ),
    q(
      "w1_q6", 0,
      "Solve: 3,894 + 2,457 = ?",
      "Solve 3,894 plus 2,457.",
      "numeric", "6351",
      "4 + 7 = 11. Regroup 1 ten, then 1 + 9 + 5 = 15 tens!",
      "3,894 + 2,457 = 6,351.",
      null,
      { kind: "column", op: "+", a: "3,894", b: "2,457" }
    ),
    q(
      "w1_q7", 0,
      "Solve: 4,629 + 3,584 = ?",
      "Solve 4,629 plus 3,584.",
      "mcq", "8,213",
      "Add ones: 9 + 4 = 13. Don't forget to carry 1 into the thousands!",
      "4,629 + 3,584 = 8,213.",
      ["8,213", "8,113", "7,213", "8,203"],
      { kind: "column", op: "+", a: "4,629", b: "3,584" }
    ),
    q(
      "w1_q8", 0,
      "Solve: 678 + 549 = ?",
      "Solve 678 plus 549.",
      "numeric", "1227",
      "8 + 9 = 17, then 1 + 7 + 4 = 12 tens, then 1 + 6 + 5 = 12 hundreds!",
      "678 + 549 = 1,227.",
      null,
      { kind: "column", op: "+", a: "678", b: "549" }
    ),
    q(
      "w1_q9", 0,
      "The Space Fair sold 2,756 tickets on Saturday and 1,865 tickets on Sunday. What is the total tickets sold?",
      "The Space Fair sold 2,756 tickets on Saturday and 1,865 tickets on Sunday. What is the total tickets sold?",
      "mcq", "4,621",
      "Add Saturday's 2,756 and Sunday's 1,865. Check the ones digit: 6 + 5 ends in 1!",
      "2,756 + 1,865 = 4,621 tickets.",
      ["4,621", "4,521", "4,611", "3,621"],
      { kind: "column", op: "+", a: "2,756", b: "1,865" }
    ),
    q(
      "w1_q10", 0,
      "Solve: 5,487 + 3,675 = ?",
      "Solve 5,487 plus 3,675.",
      "numeric", "9162",
      "Line up all four digits! 7 + 5 = 12, then regroup across tens and hundreds.",
      "5,487 + 3,675 = 9,162.",
      null,
      { kind: "column", op: "+", a: "5,487", b: "3,675" }
    )
  ],

  // =========================================================================
  // WORLD 2: Subtraction Valley (3- & 4-digit subtraction with borrowing)
  // =========================================================================
  [
    q(
      "w2_q1", 1,
      "Solve: 532 − 168 = ?",
      "Solve 532 minus 168.",
      "mcq", "364",
      "Borrow 1 ten from 3 tens so 12 − 8 = 4 ones, then borrow 1 hundred for tens!",
      "532 − 168 = 364.",
      ["364", "436", "374", "464"],
      { kind: "column", op: "−", a: "532", b: "168" }
    ),
    q(
      "w2_q2", 1,
      "Solve: 704 − 259 = ?",
      "Solve 704 minus 259.",
      "numeric", "445",
      "Zero in the tens place! Borrow 1 hundred from 7 to make 10 tens, then borrow 1 ten!",
      "704 − 259 = 445.",
      null,
      { kind: "column", op: "−", a: "704", b: "259" }
    ),
    q(
      "w2_q3", 1,
      "Solve: 2,431 − 1,185 = ?",
      "Solve 2,431 minus 1,185.",
      "mcq", "1,246",
      "Borrow 1 ten so 11 − 5 = 6 ones, then borrow 1 hundred for the tens column!",
      "2,431 − 1,185 = 1,246.",
      ["1,246", "1,354", "1,256", "1,346"],
      { kind: "column", op: "−", a: "2,431", b: "1,185" }
    ),
    q(
      "w2_q4", 1,
      "Solve: 4,000 − 1,465 = ?",
      "Solve 4,000 minus 1,465.",
      "numeric", "2535",
      "Regroup across the zeros, or subtract 1 from both: 3,999 − 1,464!",
      "4,000 − 1,465 = 2,535.",
      null,
      { kind: "column", op: "−", a: "4,000", b: "1,465" }
    ),
    q(
      "w2_q5", 1,
      "A fair booth had 1,520 balloons and gave away 645. How many balloons are left?",
      "A fair booth had 1,520 balloons and gave away 645. How many balloons are left?",
      "mcq", "875",
      "How many are left means subtract 645 from 1,520. Borrow 1 ten from 2 tens first!",
      "1,520 − 645 = 875 balloons left.",
      ["875", "925", "885", "975"],
      { kind: "column", op: "−", a: "1,520", b: "645" }
    ),
    q(
      "w2_q6", 1,
      "Solve: 3,612 − 1,847 = ?",
      "Solve 3,612 minus 1,847.",
      "numeric", "1765",
      "Start at the right: borrow 1 ten for 12 − 7 = 5, then borrow for tens and hundreds!",
      "3,612 − 1,847 = 1,765.",
      null,
      { kind: "column", op: "−", a: "3,612", b: "1,847" }
    ),
    q(
      "w2_q7", 1,
      "Solve: 5,204 − 2,738 = ?",
      "Solve 5,204 minus 2,738.",
      "mcq", "2,466",
      "Borrow across the 0 tens: 2 hundreds 0 tens becomes 1 hundred, 9 tens, 14 ones!",
      "5,204 − 2,738 = 2,466.",
      ["2,466", "2,566", "3,466", "2,476"],
      { kind: "column", op: "−", a: "5,204", b: "2,738" }
    ),
    q(
      "w2_q8", 1,
      "Solve: 813 − 467 = ?",
      "Solve 813 minus 467.",
      "numeric", "346",
      "Borrow 1 ten so 13 − 7 = 6, then borrow 1 hundred for 10 tens − 6 tens!",
      "813 − 467 = 346.",
      null,
      { kind: "column", op: "−", a: "813", b: "467" }
    ),
    q(
      "w2_q9", 1,
      "Mina scored 6,340 points and Kaito scored 4,585 points. How many more points did Mina score?",
      "Mina scored 6,340 points and Kaito scored 4,585 points. How many more points did Mina score?",
      "mcq", "1,755",
      "How many more means find the difference: subtract 4,585 from 6,340!",
      "6,340 − 4,585 = 1,755 more points.",
      ["1,755", "1,855", "2,245", "1,765"],
      { kind: "column", op: "−", a: "6,340", b: "4,585" }
    ),
    q(
      "w2_q10", 1,
      "Solve: 7,102 − 3,458 = ?",
      "Solve 7,102 minus 3,458.",
      "numeric", "3644",
      "Borrow across the 0 tens, then check your answer by adding 3,458 back!",
      "7,102 − 3,458 = 3,644.",
      null,
      { kind: "column", op: "−", a: "7,102", b: "3,458" }
    )
  ],

  // =========================================================================
  // WORLD 3: Multiplication Forge (2-digit × 1-digit & 2-digit × 2-digit)
  // =========================================================================
  [
    q(
      "w3_q1", 2,
      "Multiply: 24 × 6 = ?",
      "Multiply 24 times 6.",
      "mcq", "144",
      "Break 24 into 20 + 4: compute 20 × 6 = 120, plus 4 × 6 = 24!",
      "24 × 6 = 144.",
      ["144", "124", "154", "134"],
      { kind: "equation", expr: "24 × 6 = ?" }
    ),
    q(
      "w3_q2", 2,
      "Multiply: 37 × 4 = ?",
      "Multiply 37 times 4.",
      "numeric", "148",
      "7 × 4 = 28 (write 8, carry 2). Then 3 × 4 = 12, plus 2 = 14!",
      "37 × 4 = 148.",
      null,
      { kind: "equation", expr: "37 × 4 = ?" }
    ),
    q(
      "w3_q3", 2,
      "Multiply: 58 × 7 = ?",
      "Multiply 58 times 7.",
      "mcq", "406",
      "Think 50 × 7 = 350, plus 8 × 7 = 56. Add 350 + 56!",
      "58 × 7 = 406.",
      ["406", "356", "396", "416"],
      { kind: "equation", expr: "58 × 7 = ?" }
    ),
    q(
      "w3_q4", 2,
      "Multiply: 64 × 8 = ?",
      "Multiply 64 times 8.",
      "numeric", "512",
      "60 × 8 = 480, and 4 × 8 = 32. Add them together!",
      "64 × 8 = 512.",
      null,
      { kind: "equation", expr: "64 × 8 = ?" }
    ),
    q(
      "w3_q5", 2,
      "Multiply: 12 × 15 = ?",
      "Multiply 12 times 15.",
      "mcq", "180",
      "Break 15 into 10 + 5: 12 × 10 = 120, and 12 × 5 = 60. Add them!",
      "12 × 15 = 180.",
      ["180", "160", "170", "190"],
      { kind: "equation", expr: "12 × 15 = ?" }
    ),
    q(
      "w3_q6", 2,
      "Multiply: 23 × 14 = ?",
      "Multiply 23 times 14.",
      "numeric", "322",
      "Multiply 23 × 4 = 92, then 23 × 10 = 230. Add 92 + 230!",
      "23 × 14 = 322.",
      null,
      { kind: "equation", expr: "23 × 14 = ?" }
    ),
    q(
      "w3_q7", 2,
      "A cosmic crate holds 35 glowing orbs. How many orbs are in 12 crates?",
      "A cosmic crate holds 35 glowing orbs. How many orbs are in 12 crates?",
      "mcq", "420",
      "Multiply 35 × 10 = 350, plus 35 × 2 = 70!",
      "35 × 12 = 420 orbs.",
      ["420", "380", "410", "450"],
      { kind: "equation", expr: "35 × 12 = ?" }
    ),
    q(
      "w3_q8", 2,
      "Multiply: 42 × 25 = ?",
      "Multiply 42 times 25.",
      "numeric", "1050",
      "42 × 20 = 840, and 42 × 5 = 210. Add 840 + 210!",
      "42 × 25 = 1,050.",
      null,
      { kind: "equation", expr: "42 × 25 = ?" }
    ),
    q(
      "w3_q9", 2,
      "Multiply: 36 × 24 = ?",
      "Multiply 36 times 24.",
      "mcq", "864",
      "Find 36 × 4 = 144, then 36 × 20 = 720, and add them!",
      "36 × 24 = 864.",
      ["864", "764", "844", "964"],
      { kind: "equation", expr: "36 × 24 = ?" }
    ),
    q(
      "w3_q10", 2,
      "Multiply: 48 × 19 = ?",
      "Multiply 48 times 19.",
      "numeric", "912",
      "Smart trick: 48 × 20 = 960, then subtract one 48 (960 − 48)!",
      "48 × 19 = 912.",
      null,
      { kind: "equation", expr: "48 × 19 = ?" }
    )
  ],

  // =========================================================================
  // WORLD 4: Division Docks (exact division & remainders)
  // =========================================================================
  [
    q(
      "w4_q1", 3,
      "Divide: 84 ÷ 4 = ?",
      "Divide 84 by 4.",
      "mcq", "21",
      "Split 84 into 80 and 4: 80 ÷ 4 = 20, and 4 ÷ 4 = 1!",
      "84 ÷ 4 = 21.",
      ["21", "22", "18", "24"],
      { kind: "equation", expr: "84 ÷ 4 = ?" }
    ),
    q(
      "w4_q2", 3,
      "Divide: 96 ÷ 6 = ?",
      "Divide 96 by 6.",
      "numeric", "16",
      "6 goes into 9 once (leaving 3 tens + 6 ones = 36). Then 36 ÷ 6 = 6!",
      "96 ÷ 6 = 16.",
      null,
      { kind: "equation", expr: "96 ÷ 6 = ?" }
    ),
    q(
      "w4_q3", 3,
      "Divide: 135 ÷ 5 = ?",
      "Divide 135 by 5.",
      "mcq", "27",
      "5 goes into 13 two times (10) with 3 left over, making 35. Now divide 35 by 5!",
      "135 ÷ 5 = 27.",
      ["27", "25", "28", "26"],
      { kind: "equation", expr: "135 ÷ 5 = ?" }
    ),
    q(
      "w4_q4", 3,
      "Divide: 252 ÷ 7 = ?",
      "Divide 252 by 7.",
      "numeric", "36",
      "7 × 3 = 21, leaving 4 tens and 2 ones = 42. Then 42 ÷ 7 = 6!",
      "252 ÷ 7 = 36.",
      null,
      { kind: "equation", expr: "252 ÷ 7 = ?" }
    ),
    q(
      "w4_q5", 3,
      "Divide with remainder: 47 ÷ 5 = ?",
      "Divide 47 by 5, including the remainder.",
      "mcq", "9 R 2",
      "5 × 9 = 45. Count up from 45 to 47 to find the remainder!",
      "47 ÷ 5 = 9 with a remainder of 2.",
      ["9 R 2", "8 R 7", "9 R 3", "10 R 2"],
      { kind: "equation", expr: "47 ÷ 5 = ? R ?" }
    ),
    q(
      "w4_q6", 3,
      "Divide with remainder: 75 ÷ 8 = ?",
      "Divide 75 by 8, including the remainder.",
      "mcq", "9 R 3",
      "Closest multiple of 8 under 75 is 8 × 9 = 72. Subtract 72 from 75!",
      "75 ÷ 8 = 9 R 3.",
      ["9 R 3", "8 R 11", "9 R 2", "8 R 3"],
      { kind: "equation", expr: "75 ÷ 8 = ? R ?" }
    ),
    q(
      "w4_q7", 3,
      "Mina shares 62 star badges equally among 7 friends. How many badges does each friend get, and how many are left over?",
      "Mina shares 62 star badges equally among 7 friends. How many badges does each friend get, and how many are left over?",
      "mcq", "8 each, 6 left over",
      "7 × 8 = 56. Subtract 56 from 62 to see how many badges remain!",
      "62 ÷ 7 = 8 badges each, with 6 left over.",
      ["8 each, 6 left over", "9 each, 1 left over", "7 each, 13 left over", "8 each, 4 left over"],
      { kind: "equation", expr: "62 ÷ 7 = ? R ?" }
    ),
    q(
      "w4_q8", 3,
      "Divide: 168 ÷ 8 = ?",
      "Divide 168 by 8.",
      "numeric", "21",
      "16 tens ÷ 8 = 2 tens (20), and 8 ones ÷ 8 = 1!",
      "168 ÷ 8 = 21.",
      null,
      { kind: "equation", expr: "168 ÷ 8 = ?" }
    ),
    q(
      "w4_q9", 3,
      "Divide with remainder: 95 ÷ 4 = ?",
      "Divide 95 by 4, including the remainder.",
      "mcq", "23 R 3",
      "4 goes into 9 twice (8), leaving 15. 4 goes into 15 three times (12), remainder 3!",
      "95 ÷ 4 = 23 R 3.",
      ["23 R 3", "24 R 1", "22 R 7", "23 R 2"],
      { kind: "equation", expr: "95 ÷ 4 = ? R ?" }
    ),
    q(
      "w4_q10", 3,
      "A shuttle carries 192 snacks packed equally into 6 boxes. How many snacks are in each box?",
      "A shuttle carries 192 snacks packed equally into 6 boxes. How many snacks are in each box?",
      "numeric", "32",
      "Divide 180 by 6 = 30, then 12 ÷ 6 = 2!",
      "192 ÷ 6 = 32 snacks per box.",
      null,
      { kind: "equation", expr: "192 ÷ 6 = ?" }
    )
  ],

  // =========================================================================
  // WORLD 5: Calculator Basics Lab (identifying keys, C vs CE, basic entry)
  // =========================================================================
  [
    q(
      "w5_q1", 4,
      "Which key on a simple calculator shows the final answer after you type an expression?",
      "Which key on a simple calculator shows the final answer after you type an expression?",
      "mcq", "= (Equals)",
      "After typing two numbers and an operation, press Equals to compute the result!",
      "The = (Equals) key computes and displays the final answer.",
      ["= (Equals)", "C (Clear)", "CE (Clear Entry)", "+ (Plus)"],
      { kind: "calc_screen", screen: "25 + 15", tape: "Press which key?" }
    ),
    q(
      "w5_q2", 4,
      "You want to type 45 + 28, but accidentally typed 45 + 29. Which key erases ONLY 29 so you can fix it without starting over?",
      "You want to type 45 plus 28, but accidentally typed 45 plus 29. Which key erases ONLY 29 so you can fix it without starting over?",
      "mcq", "CE (Clear Entry)",
      "CE stands for Clear Entry—it clears just the last number while keeping 45 +!",
      "CE (Clear Entry) deletes only the current entry (29).",
      ["CE (Clear Entry)", "C (Clear All)", "= (Equals)", "× (Multiply)"],
      { kind: "calc_screen", screen: "29", tape: "45 + 29 (typo!)" }
    ),
    q(
      "w5_q3", 4,
      "What does pressing the C (Clear) key do on a simple calculator?",
      "What does pressing the C key do on a simple calculator?",
      "mcq", "Wipes the entire calculation back to 0",
      "Unlike CE, C means Clear All—it resets the entire calculation back to zero!",
      "The C key resets the whole calculation back to 0.",
      [
        "Wipes the entire calculation back to 0",
        "Erases only the last digit",
        "Adds 100 to the screen",
        "Repeats the last operation"
      ],
      { kind: "calc_screen", screen: "0", tape: "After pressing [C]" }
    ),
    q(
      "w5_q4", 4,
      "To calculate 64 ÷ 8 on a simple calculator, what is the exact order of keys to press?",
      "To calculate 64 divided by 8 on a simple calculator, what is the exact order of keys to press?",
      "mcq", "6, 4, ÷, 8, =",
      "Type the first number (64), then the operation (÷), then 8, and finish with =!",
      "Key order: 6, 4, ÷, 8, =",
      ["6, 4, ÷, 8, =", "8, ÷, 6, 4, =", "6, 4, ×, 8, =", "÷, 6, 4, 8, ="],
      { kind: "calc_screen", screen: "64 ÷ 8", tape: "Key sequence order" }
    ),
    q(
      "w5_q5", 4,
      "Use the on-screen calculator to compute: 325 + 489 = ?",
      "Use the on-screen calculator to compute 325 plus 489.",
      "calculator", "814",
      "Tap 3, 2, 5, then +, then 4, 8, 9, then = on the calculator!",
      "325 + 489 = 814.",
      null,
      { kind: "calc_screen", screen: "325 + 489", tape: "Use calculator →" }
    ),
    q(
      "w5_q6", 4,
      "Use the on-screen calculator to compute: 912 − 347 = ?",
      "Use the on-screen calculator to compute 912 minus 347.",
      "calculator", "565",
      "Enter 9 1 2, press −, enter 3 4 7, and press =!",
      "912 − 347 = 565.",
      null,
      { kind: "calc_screen", screen: "912 − 347", tape: "Use calculator →" }
    ),
    q(
      "w5_q7", 4,
      "Kaito pressed 5, 0, ×, 6, and wants to see 300. Which key completes it?",
      "Kaito pressed 5, 0, times, 6, and wants to see 300. Which key completes it?",
      "mcq", "=",
      "The calculator waits for the Equals key before showing the product!",
      "Press = to evaluate 50 × 6 = 300.",
      ["=", "CE", "C", "+"],
      { kind: "calc_screen", screen: "6", tape: "50 × 6 [ ? ]" }
    ),
    q(
      "w5_q8", 4,
      "Use the on-screen calculator to multiply: 46 × 9 = ?",
      "Use the on-screen calculator to multiply 46 times 9.",
      "calculator", "414",
      "Press 4 6, then ×, then 9, then =!",
      "46 × 9 = 414.",
      null,
      { kind: "calc_screen", screen: "46 × 9", tape: "Use calculator →" }
    ),
    q(
      "w5_q9", 4,
      "Mina typed 120 + 50, then pressed C, then typed 30 =. What appears on the screen?",
      "Mina typed 120 plus 50, then pressed C, then typed 30 equals. What appears on the screen?",
      "mcq", "30",
      "Pressing C wiped out 120 + 50 completely, so only 30 remains!",
      "C erased the previous calculation, leaving 30.",
      ["30", "200", "150", "80"],
      { kind: "calc_screen", screen: "?", tape: "120 + 50 [C] 30 =" }
    ),
    q(
      "w5_q10", 4,
      "Use the on-screen calculator to divide: 432 ÷ 8 = ?",
      "Use the on-screen calculator to divide 432 by 8.",
      "calculator", "54",
      "Enter 4 3 2, press ÷, enter 8, and tap =!",
      "432 ÷ 8 = 54.",
      null,
      { kind: "calc_screen", screen: "432 ÷ 8", tape: "Use calculator →" }
    )
  ],

  // =========================================================================
  // WORLD 6: Big Number Calc Quest (4- & 5-digit calculator operations)
  // =========================================================================
  [
    q(
      "w6_q1", 5,
      "Use the calculator: 4,875 + 6,398 = ?",
      "Use the calculator to solve 4,875 plus 6,398.",
      "calculator", "11273",
      "Check the display carefully after typing 4875 + 6398, then press =!",
      "4,875 + 6,398 = 11,273.",
      null,
      { kind: "calc_screen", screen: "4875 + 6398", tape: "Big Addition" }
    ),
    q(
      "w6_q2", 5,
      "Use the calculator: 15,420 − 6,785 = ?",
      "Use the calculator to solve 15,420 minus 6,785.",
      "calculator", "8635",
      "Type 15420, press −, type 6785, and press =!",
      "15,420 − 6,785 = 8,635.",
      null,
      { kind: "calc_screen", screen: "15420 − 6785", tape: "Big Subtraction" }
    ),
    q(
      "w6_q3", 5,
      "Use the calculator: 3,468 × 7 = ?",
      "Use the calculator to solve 3,468 times 7.",
      "calculator", "24276",
      "Since 3,000 × 7 = 21,000, expect an answer just above 21,000!",
      "3,468 × 7 = 24,276.",
      null,
      { kind: "calc_screen", screen: "3468 × 7", tape: "4-Digit Multiply" }
    ),
    q(
      "w6_q4", 5,
      "Use the calculator: 12,345 + 28,976 = ?",
      "Use the calculator to solve 12,345 plus 28,976.",
      "calculator", "41321",
      "Enter all 5 digits carefully: 12345 + 28976 =",
      "12,345 + 28,976 = 41,321.",
      null,
      { kind: "calc_screen", screen: "12345 + 28976", tape: "5-Digit Sum" }
    ),
    q(
      "w6_q5", 5,
      "Use the calculator: 50,000 − 18,437 = ?",
      "Use the calculator to solve 50,000 minus 18,437.",
      "calculator", "31563",
      "Count the four zeros in 50,000 when typing on the keypad!",
      "50,000 − 18,437 = 31,563.",
      null,
      { kind: "calc_screen", screen: "50000 − 18437", tape: "Zero Borrowing" }
    ),
    q(
      "w6_q6", 5,
      "Use the calculator: 845 × 36 = ?",
      "Use the calculator to solve 845 times 36.",
      "calculator", "30420",
      "Type 845 × 36 =. Check: 800 × 30 = 24,000, so ~30,000 makes sense!",
      "845 × 36 = 30,420.",
      null,
      { kind: "calc_screen", screen: "845 × 36", tape: "3-Digit × 2-Digit" }
    ),
    q(
      "w6_q7", 5,
      "Use the calculator: 14,976 ÷ 9 = ?",
      "Use the calculator to solve 14,976 divided by 9.",
      "calculator", "1664",
      "Enter 14976, tap ÷, tap 9, and press =!",
      "14,976 ÷ 9 = 1,664.",
      null,
      { kind: "calc_screen", screen: "14976 ÷ 9", tape: "5-Digit Division" }
    ),
    q(
      "w6_q8", 5,
      "Use the calculator: 23,640 ÷ 12 = ?",
      "Use the calculator to solve 23,640 divided by 12.",
      "calculator", "1970",
      "Since 24,000 ÷ 12 = 2,000, expect an answer just under 2,000!",
      "23,640 ÷ 12 = 1,970.",
      null,
      { kind: "calc_screen", screen: "23640 ÷ 12", tape: "Dividing by 12" }
    ),
    q(
      "w6_q9", 5,
      "A stadium has 14,850 upper-deck seats and 19,675 lower-deck seats. Use the calculator to find total seats.",
      "A stadium has 14,850 upper-deck seats and 19,675 lower-deck seats. Use the calculator to find total seats.",
      "calculator", "34525",
      "Add the two big numbers together: 14850 + 19675 =",
      "14,850 + 19,675 = 34,525 total seats.",
      null,
      { kind: "calc_screen", screen: "14850 + 19675", tape: "Stadium Total" }
    ),
    q(
      "w6_q10", 5,
      "A warehouse ships 1,275 star kits to each of 28 schools. Use the calculator to find total star kits.",
      "A warehouse ships 1,275 star kits to each of 28 schools. Use the calculator to find total star kits.",
      "calculator", "35700",
      "Multiply 1,275 by 28 using the calculator!",
      "1,275 × 28 = 35,700 star kits.",
      null,
      { kind: "calc_screen", screen: "1275 × 28", tape: "School Delivery" }
    )
  ],

  // =========================================================================
  // WORLD 7: Mixed Operations Arena (2-step problems combining +, -, ×, ÷)
  // =========================================================================
  [
    q(
      "w7_q1", 6,
      "Calculate in two steps: (12 × 5) + 38 = ?",
      "Calculate in two steps: 12 times 5, plus 38.",
      "mcq", "98",
      "First multiply 12 × 5 = 60, then add 38!",
      "12 × 5 = 60, and 60 + 38 = 98.",
      ["98", "88", "108", "96"],
      { kind: "steps", step1: "12 × 5", step2: "+ 38" }
    ),
    q(
      "w7_q2", 6,
      "Solve: (150 − 45) × 2 = ?",
      "Solve 150 minus 45, then times 2.",
      "numeric", "210",
      "Do the brackets first: 150 − 45 = 105, then multiply 105 by 2!",
      "150 − 45 = 105, and 105 × 2 = 210.",
      null,
      { kind: "steps", step1: "150 − 45", step2: "× 2" }
    ),
    q(
      "w7_q3", 6,
      "Kaito has 4 packs of 18 cards and gives away 15 cards. How many cards does he have left?",
      "Kaito has 4 packs of 18 cards and gives away 15 cards. How many cards does he have left?",
      "mcq", "57",
      "Step 1: 4 × 18 = 72 total cards. Step 2: 72 − 15!",
      "4 × 18 = 72, and 72 − 15 = 57 cards left.",
      ["57", "67", "55", "72"],
      { kind: "steps", step1: "4 × 18", step2: "− 15" }
    ),
    q(
      "w7_q4", 6,
      "Solve: (96 ÷ 4) + 56 = ?",
      "Solve 96 divided by 4, plus 56.",
      "numeric", "80",
      "First divide 96 by 4 = 24, then add 56!",
      "96 ÷ 4 = 24, and 24 + 56 = 80.",
      null,
      { kind: "steps", step1: "96 ÷ 4", step2: "+ 56" }
    ),
    q(
      "w7_q5", 6,
      "Mina buys 3 notebooks at 14 coins each and 1 pen for 9 coins. How much does she spend in total?",
      "Mina buys 3 notebooks at 14 coins each and 1 pen for 9 coins. How much does she spend in total?",
      "mcq", "51 coins",
      "Multiply 3 × 14 = 42 coins for notebooks, then add 9 coins for the pen!",
      "3 × 14 = 42, and 42 + 9 = 51 coins.",
      ["51 coins", "42 coins", "69 coins", "48 coins"],
      { kind: "steps", step1: "3 × 14", step2: "+ 9" }
    ),
    q(
      "w7_q6", 6,
      "Solve: (35 + 25) ÷ 5 = ?",
      "Solve 35 plus 25, then divided by 5.",
      "numeric", "12",
      "Add inside the brackets first: 35 + 25 = 60, then divide by 5!",
      "35 + 25 = 60, and 60 ÷ 5 = 12.",
      null,
      { kind: "steps", step1: "35 + 25", step2: "÷ 5" }
    ),
    q(
      "w7_q7", 6,
      "Use the calculator in two steps: (240 × 4) − 185 = ?",
      "Use the calculator in two steps: 240 times 4, minus 185.",
      "calculator", "775",
      "Step 1: 240 × 4 = 960. Step 2: subtract 185 from 960!",
      "240 × 4 = 960, and 960 − 185 = 775.",
      null,
      { kind: "steps", step1: "240 × 4", step2: "− 185" }
    ),
    q(
      "w7_q8", 6,
      "A baker made 140 muffins, sold 56, and packed the rest equally into 7 boxes. How many muffins are in each box?",
      "A baker made 140 muffins, sold 56, and packed the rest equally into 7 boxes. How many muffins are in each box?",
      "mcq", "12",
      "First subtract 140 − 56 = 84 muffins left, then divide 84 by 7!",
      "140 − 56 = 84, and 84 ÷ 7 = 12 muffins per box.",
      ["12", "14", "11", "8"],
      { kind: "steps", step1: "140 − 56", step2: "÷ 7" }
    ),
    q(
      "w7_q9", 6,
      "Use the calculator: (325 + 175) × 6 = ?",
      "Use the calculator to solve 325 plus 175, then times 6.",
      "calculator", "3000",
      "Add 325 + 175 = 500 first, then multiply 500 by 6!",
      "325 + 175 = 500, and 500 × 6 = 3,000.",
      null,
      { kind: "steps", step1: "325 + 175", step2: "× 6" }
    ),
    q(
      "w7_q10", 6,
      "A robot earns 250 points per level for 3 levels, then loses 120 points. What is its final score?",
      "A robot earns 250 points per level for 3 levels, then loses 120 points. What is its final score?",
      "numeric", "630",
      "Multiply 250 × 3 = 750, then subtract 120!",
      "250 × 3 = 750, and 750 − 120 = 630 points.",
      null,
      { kind: "steps", step1: "250 × 3", step2: "− 120" }
    )
  ],

  // =========================================================================
  // WORLD 8: Estimation & Checking (using rounding to verify outputs)
  // =========================================================================
  [
    q(
      "w8_q1", 7,
      "Round each number to the nearest hundred to estimate: 394 + 512",
      "Round each number to the nearest hundred to estimate 394 plus 512.",
      "mcq", "900",
      "394 is close to 400, and 512 is close to 500. Add 400 + 500!",
      "400 + 500 = 900.",
      ["900", "800", "1,000", "700"],
      { kind: "estimate", expr: "394 + 512", note: "Round to nearest 100" }
    ),
    q(
      "w8_q2", 7,
      "Kaito typed 498 + 205 on his calculator and got 2,548. Using estimation, why is 2,548 wrong?",
      "Kaito typed 498 plus 205 on his calculator and got 2,548. Using estimation, why is 2,548 wrong?",
      "mcq", "500 + 200 = 700, so 2,548 is way too big!",
      "Round 498 to 500 and 205 to 200. The true answer must be near 700!",
      "500 + 200 = 700, so 2,548 cannot be right (actual is 703).",
      [
        "500 + 200 = 700, so 2,548 is way too big!",
        "498 + 205 must be an odd number",
        "Calculators cannot add 3-digit numbers",
        "500 + 200 = 70"
      ],
      { kind: "estimate", expr: "498 + 205 → 2,548?", note: "Check with rounding!" }
    ),
    q(
      "w8_q3", 7,
      "Estimate 612 × 5 by rounding 612 to the nearest hundred first.",
      "Estimate 612 times 5 by rounding 612 to the nearest hundred first.",
      "numeric", "3000",
      "612 rounds to 600. Now multiply 600 × 5!",
      "600 × 5 = 3,000.",
      null,
      { kind: "estimate", expr: "612 × 5", note: "612 → 600" }
    ),
    q(
      "w8_q4", 7,
      "Mina multiplied 79 × 41 on a calculator. Which result is the ONLY reasonable answer?",
      "Mina multiplied 79 times 41 on a calculator. Which result is the ONLY reasonable answer?",
      "mcq", "3,239",
      "Estimate 80 × 40 = 3,200! Look for the choice closest to 3,200!",
      "79 × 41 ≈ 80 × 40 = 3,200, so 3,239 is right.",
      ["3,239", "329", "32,390", "839"],
      { kind: "estimate", expr: "79 × 41 ≈ 80 × 40", note: "Target ≈ 3,200" }
    ),
    q(
      "w8_q5", 7,
      "Estimate 892 − 307 by rounding to the nearest hundred.",
      "Estimate 892 minus 307 by rounding to the nearest hundred.",
      "mcq", "600",
      "892 rounds up to 900, and 307 rounds down to 300. Subtract 900 − 300!",
      "900 − 300 = 600.",
      ["600", "500", "700", "400"],
      { kind: "estimate", expr: "892 − 307", note: "Round to nearest 100" }
    ),
    q(
      "w8_q6", 7,
      "A calculator shows 1,980 ÷ 4 = 4,950. Does this answer make sense?",
      "A calculator shows 1,980 divided by 4 equals 4,950. Does this answer make sense?",
      "mcq", "No, because 2,000 ÷ 4 = 500, not 4,950!",
      "Dividing by 4 makes a number smaller! Round 1,980 to 2,000 and divide by 4!",
      "2,000 ÷ 4 = 500, so 4,950 is 10 times too big (actual is 495).",
      [
        "No, because 2,000 ÷ 4 = 500, not 4,950!",
        "Yes, dividing makes numbers bigger",
        "Yes, 1,980 is close to 5,000",
        "No, because 2,000 ÷ 4 = 50"
      ],
      { kind: "estimate", expr: "1,980 ÷ 4 = 4,950?", note: "2,000 ÷ 4 = ?" }
    ),
    q(
      "w8_q7", 7,
      "Estimate 2,140 + 3,890 by rounding each number to the nearest thousand.",
      "Estimate 2,140 plus 3,890 by rounding each number to the nearest thousand.",
      "numeric", "6000",
      "2,140 rounds to 2,000 and 3,890 rounds to 4,000. Add them!",
      "2,000 + 4,000 = 6,000.",
      null,
      { kind: "estimate", expr: "2,140 + 3,890", note: "Round to nearest 1,000" }
    ),
    q(
      "w8_q8", 7,
      "Which multiplication problem has an estimated product of about 2,400?",
      "Which multiplication problem has an estimated product of about 2,400?",
      "mcq", "39 × 61",
      "Round each pair to the nearest ten: 40 × 60 = 2,400!",
      "39 × 61 ≈ 40 × 60 = 2,400.",
      ["39 × 61", "19 × 22", "82 × 88", "12 × 51"],
      { kind: "estimate", expr: "? × ? ≈ 2,400", note: "Round to nearest 10" }
    ),
    q(
      "w8_q9", 7,
      "Robo-Calc computed 4,120 − 1,985 and showed 2,135. Round to the nearest thousand: is 2,135 reasonable?",
      "Robo-Calc computed 4,120 minus 1,985 and showed 2,135. Round to the nearest thousand: is 2,135 reasonable?",
      "mcq", "Yes, 4,000 − 2,000 = 2,000, which is close to 2,135",
      "4,120 is near 4,000 and 1,985 is near 2,000. Compare 4,000 − 2,000 with 2,135!",
      "4,000 − 2,000 = 2,000, so 2,135 is very reasonable!",
      [
        "Yes, 4,000 − 2,000 = 2,000, which is close to 2,135",
        "No, it should be near 6,000",
        "No, it should be near 200",
        "Yes, because 4,000 + 2,000 = 2,135"
      ],
      { kind: "estimate", expr: "4,120 − 1,985 = 2,135", note: "4,000 − 2,000 = 2,000" }
    ),
    q(
      "w8_q10", 7,
      "For which problem is mental math faster and smarter than grabbing a calculator?",
      "For which problem is mental math faster and smarter than grabbing a calculator?",
      "mcq", "500 + 300",
      "Simple round hundreds like 500 + 300 can be solved in your head in one second!",
      "500 + 300 = 800 is instant with mental math.",
      ["500 + 300", "4,879 × 67", "38,412 ÷ 14", "19,564 − 8,789"],
      { kind: "estimate", expr: "Brain vs Calculator", note: "Pick the mental math fact!" }
    )
  ],

  // =========================================================================
  // WORLD 9: Calculator Detective (spotting wrong keystrokes & fixing)
  // =========================================================================
  [
    q(
      "w9_q1", 8,
      "Kaito wanted 36 × 4, but his calculator shows 40. Which wrong key did he accidentally press?",
      "Kaito wanted 36 times 4, but his calculator shows 40. Which wrong key did he accidentally press?",
      "mcq", "+ instead of ×",
      "Look at the numbers: 36 + 4 = 40, whereas 36 × 4 = 144!",
      "He pressed + instead of × (36 + 4 = 40).",
      ["+ instead of ×", "− instead of ×", "÷ instead of ×", "CE instead of ="],
      { kind: "calc_screen", screen: "40", tape: "Wanted: 36 × 4 | Got: 40" }
    ),
    q(
      "w9_q2", 8,
      "Mina wanted 245 × 6, but typed 245 × 60 = 14,700. Fix it on the calculator and find the true answer!",
      "Mina wanted 245 times 6, but typed 245 times 60 equals 14,700. Fix it on the calculator and find the true answer!",
      "calculator", "1470",
      "Clear the mistake and multiply 245 by 6 instead of 60!",
      "245 × 6 = 1,470.",
      null,
      { kind: "calc_screen", screen: "14700", tape: "Fix: 245 × 60 → 245 × 6" }
    ),
    q(
      "w9_q3", 8,
      "Robo-Calc pressed: 4, 5, 0, +, 1, 2, 0, CE, 2, 0, =. What final answer appears?",
      "Robo-Calc pressed 4, 5, 0, plus, 1, 2, 0, C E, 2, 0, equals. What final answer appears?",
      "mcq", "470",
      "CE erased 120, leaving 450 + ready. Then 20 was entered, so 450 + 20 = 470!",
      "CE cleared 120, so the calculator computed 450 + 20 = 470.",
      ["470", "590", "570", "20"],
      { kind: "calc_screen", screen: "?", tape: "450 + 120 [CE] 20 =" }
    ),
    q(
      "w9_q4", 8,
      "A broken receipt shows 850 − 275 = 1,125 because someone pressed + instead of −! Use the calculator to find the true difference.",
      "A broken receipt shows 850 minus 275 equals 1,125 because someone pressed plus instead of minus! Use the calculator to find the true difference.",
      "calculator", "575",
      "Compute 850 minus 275 on the calculator to get the real difference!",
      "850 − 275 = 575.",
      null,
      { kind: "calc_screen", screen: "1125", tape: "Fix: 850 + 275 → 850 − 275" }
    ),
    q(
      "w9_q5", 8,
      "Kaito needed 144 ÷ 8, but got 1,152 on his screen. What happened?",
      "Kaito needed 144 divided by 8, but got 1,152 on his screen. What happened?",
      "mcq", "He pressed × instead of ÷",
      "1,152 is much bigger than 144! Check 144 × 8 = 1,152.",
      "144 × 8 = 1,152; he pressed × instead of ÷.",
      [
        "He pressed × instead of ÷",
        "He pressed + instead of ÷",
        "He pressed − instead of ÷",
        "He forgot to press ="
      ],
      { kind: "calc_screen", screen: "1152", tape: "Wanted: 144 ÷ 8 | Got: 1,152" }
    ),
    q(
      "w9_q6", 8,
      "Mina meant to add 1,350 + 2,480, but typed an extra zero (1,350 + 24,800 = 26,150). Find the correct sum!",
      "Mina meant to add 1,350 plus 2,480, but typed an extra zero. Find the correct sum!",
      "calculator", "3830",
      "Drop the extra zero and compute 1,350 + 2,480 on the calculator!",
      "1,350 + 2,480 = 3,830.",
      null,
      { kind: "calc_screen", screen: "26150", tape: "Fix: 1350 + 2480" }
    ),
    q(
      "w9_q7", 8,
      "To solve 720 ÷ 9, someone typed 9 ÷ 720 = 0.0125. How do you fix this mistake?",
      "To solve 720 divided by 9, someone typed 9 divided by 720 equals 0.0125. How do you fix this mistake?",
      "mcq", "Enter 720 first, then ÷, then 9, then =",
      "Division order matters! Always type the total being divided (720) before ÷.",
      "720 ÷ 9 = 80; always enter the dividend first.",
      [
        "Enter 720 first, then ÷, then 9, then =",
        "Press CE and multiply by 9",
        "Add 720 to 9 instead",
        "Divide 9 by 72 instead"
      ],
      { kind: "calc_screen", screen: "0.0125", tape: "Typed: 9 ÷ 720 (Backwards!)" }
    ),
    q(
      "w9_q8", 8,
      "A fair sign says 38 × 24 = 62 because someone pressed +! Use the calculator to find the real product.",
      "A fair sign says 38 times 24 equals 62 because someone pressed plus! Use the calculator to find the real product.",
      "calculator", "912",
      "Compute 38 times 24 using the calculator!",
      "38 × 24 = 912.",
      null,
      { kind: "calc_screen", screen: "62", tape: "Fix: 38 + 24 → 38 × 24" }
    ),
    q(
      "w9_q9", 8,
      "Kaito tried to fix 900 − 450 by pressing C, then typing 50 =. What appears on the screen?",
      "Kaito tried to fix 900 minus 450 by pressing C, then typing 50 equals. What appears on the screen?",
      "mcq", "50",
      "Pressing C cleared the entire 900 − 450 calculation, so only 50 appears!",
      "C clears everything, leaving only 50.",
      ["50", "850", "450", "950"],
      { kind: "calc_screen", screen: "?", tape: "900 − 450 [C] 50 =" }
    ),
    q(
      "w9_q10", 8,
      "Robo-Calc got 64,080 for 1,602 × 40, but the second number was supposed to be 14! Compute 1,602 × 14.",
      "Robo-Calc got 64,080 for 1,602 times 40, but the second number was supposed to be 14! Compute 1,602 times 14.",
      "calculator", "22428",
      "Enter 1,602 × 14 = on the calculator!",
      "1,602 × 14 = 22,428.",
      null,
      { kind: "calc_screen", screen: "64080", tape: "Fix: 1602 × 14" }
    )
  ],

  // =========================================================================
  // WORLD 10: Grand Master Math Challenge (real-world Grade 4 word problems)
  // =========================================================================
  [
    q(
      "w10_q1", 9,
      "The Cosmic Fair sold 1,245 adult tickets and 2,380 kid tickets. How many tickets were sold in all?",
      "The Cosmic Fair sold 1,245 adult tickets and 2,380 kid tickets. How many tickets were sold in all?",
      "numeric", "3625",
      "Add 1,245 and 2,380 carefully—don't forget to regroup the hundreds!",
      "1,245 + 2,380 = 3,625 tickets.",
      null,
      { kind: "column", op: "+", a: "1,245", b: "2,380" }
    ),
    q(
      "w10_q2", 9,
      "A school library has 4,520 books. It lends out 1,675 books and buys 380 new books. How many books are in the library now?",
      "A school library has 4,520 books. It lends out 1,675 books and buys 380 new books. How many books are in the library now?",
      "calculator", "3225",
      "Step 1: 4,520 − 1,675 = 2,845. Step 2: add 380 new books!",
      "4,520 − 1,675 + 380 = 3,225 books.",
      null,
      { kind: "steps", step1: "4,520 − 1,675", step2: "+ 380" }
    ),
    q(
      "w10_q3", 9,
      "There are 24 star chairs in each row. If a cosmic theater has 16 rows, how many chairs are there in total?",
      "There are 24 star chairs in each row. If a cosmic theater has 16 rows, how many chairs are there in total?",
      "mcq", "384",
      "Multiply 24 × 10 = 240, plus 24 × 6 = 144!",
      "24 × 16 = 384 chairs.",
      ["384", "344", "404", "364"],
      { kind: "equation", expr: "24 × 16 = ?" }
    ),
    q(
      "w10_q4", 9,
      "115 cosmic apples are packed into bags of 8. How many FULL bags can be filled, and how many apples remain?",
      "115 cosmic apples are packed into bags of 8. How many full bags can be filled, and how many apples remain?",
      "mcq", "14 full bags, 3 apples left",
      "Divide 115 by 8: 8 × 14 = 112. Subtract 112 from 115!",
      "115 ÷ 8 = 14 full bags with 3 apples left.",
      [
        "14 full bags, 3 apples left",
        "13 full bags, 11 apples left",
        "15 full bags, 5 apples left",
        "14 full bags, 5 apples left"
      ],
      { kind: "equation", expr: "115 ÷ 8 = ? R ?" }
    ),
    q(
      "w10_q5", 9,
      "A robot factory makes 1,450 gears every day. How many gears does it make in 15 days?",
      "A robot factory makes 1,450 gears every day. How many gears does it make in 15 days?",
      "calculator", "21750",
      "Use the calculator to multiply 1,450 by 15!",
      "1,450 × 15 = 21,750 gears.",
      null,
      { kind: "calc_screen", screen: "1450 × 15", tape: "15-Day Output" }
    ),
    q(
      "w10_q6", 9,
      "Mina saved 48 coins each week for 6 weeks, then spent 95 coins on a telescope. How many coins does she have left?",
      "Mina saved 48 coins each week for 6 weeks, then spent 95 coins on a telescope. How many coins does she have left?",
      "numeric", "193",
      "First multiply 48 × 6 = 288 coins saved, then subtract 95!",
      "48 × 6 = 288, and 288 − 95 = 193 coins left.",
      null,
      { kind: "steps", step1: "48 × 6", step2: "− 95" }
    ),
    q(
      "w10_q7", 9,
      "Five classes raised a total of 12,840 stars to share equally. How many stars does each class receive?",
      "Five classes raised a total of 12,840 stars to share equally. How many stars does each class receive?",
      "calculator", "2568",
      "Divide 12,840 by 5 using the on-screen calculator!",
      "12,840 ÷ 5 = 2,568 stars per class.",
      null,
      { kind: "calc_screen", screen: "12840 ÷ 5", tape: "Equal Sharing" }
    ),
    q(
      "w10_q8", 9,
      "A train travels 85 km every hour for 4 hours, then 65 km in the 5th hour. What is the total distance?",
      "A train travels 85 km every hour for 4 hours, then 65 km in the 5th hour. What is the total distance?",
      "mcq", "405 km",
      "Multiply 85 × 4 = 340 km first, then add 65 km!",
      "85 × 4 = 340, and 340 + 65 = 405 km.",
      ["405 km", "340 km", "425 km", "395 km"],
      { kind: "steps", step1: "85 × 4", step2: "+ 65" }
    ),
    q(
      "w10_q9", 9,
      "Tickets cost 18 stars each. A group buys 125 tickets and pays with 3,000 stars. How much change do they get back?",
      "Tickets cost 18 stars each. A group buys 125 tickets and pays with 3,000 stars. How much change do they get back?",
      "calculator", "750",
      "Step 1: 18 × 125 = 2,250 stars. Step 2: 3,000 − 2,250!",
      "18 × 125 = 2,250, and 3,000 − 2,250 = 750 stars change.",
      null,
      { kind: "steps", step1: "18 × 125", step2: "3,000 − cost" }
    ),
    q(
      "w10_q10", 9,
      "Final Boss! Three booths earned 2,450, 3,180, and 1,970 points. They share the total equally among 4 teams. How many points per team?",
      "Final Boss! Three booths earned 2,450, 3,180, and 1,970 points. They share the total equally among 4 teams. How many points per team?",
      "calculator", "1900",
      "First add 2,450 + 3,180 + 1,970 = 7,600, then divide 7,600 by 4!",
      "7,600 ÷ 4 = 1,900 points per team.",
      null,
      { kind: "steps", step1: "2,450 + 3,180 + 1,970", step2: "÷ 4" }
    )
  ]
];
