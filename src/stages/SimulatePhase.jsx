import React, { useState, useEffect } from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { SimpleCalculator } from '../components/SimpleCalculator.jsx';
import { narrate, stopNarration, cheer, instruct } from '../utils/audio.js';
import { stationNarration, UI_FEEDBACK } from '../utils/narration.js';

const STATION_META = [
  { id: 1, icon: '🧱', name: 'Station A: Guided Explorer', sub: 'Blocks, arrays & key tour' },
  { id: 2, icon: '🧮', name: 'Station B: Calculator Lab', sub: 'Sandbox, estimate & detective' },
  { id: 3, icon: '🧩', name: 'Station C: Mission Builder', sub: '2-step word problems' }
];

const ACTIVITY_HEADERS = {
  1: [
    {
      icon: '🧱',
      title: 'Activity 1: Place-Value Blocks (+ & −)',
      desc: 'Explore how Hundreds, Tens, and Ones regroup when adding or borrow when subtracting!'
    },
    {
      icon: '✨',
      title: 'Activity 2: Star Arrays & Fair Sharing (× & ÷)',
      desc: 'Adjust rows, columns, or equal baskets to see Multiplication arrays and Division remainders!'
    },
    {
      icon: '⌨️',
      title: 'Activity 3: Interactive Calculator Key Tour',
      desc: 'Click any key on the calculator or pick a spotlight pill to learn what every key does!'
    }
  ],
  2: [
    {
      icon: '🧮',
      title: 'Activity 1: Calculator Challenge Sandbox',
      desc: 'Pick a mission card, compute the exact result on the Simple Calculator, and check your answer!'
    },
    {
      icon: '🎯',
      title: 'Activity 2: Estimate & Verify Radar',
      desc: 'Round the numbers for a quick mental estimate first, then verify the exact total on the calculator!'
    },
    {
      icon: '🕵️',
      title: 'Activity 3: Calculator Detective',
      desc: 'Robo-Calc made a keystroke mistake! Spot what went wrong and fix it on the calculator.'
    }
  ],
  3: [
    {
      icon: '🎟️',
      title: 'Activity 1: Cosmic Ticket Tally (+ then −)',
      desc: 'Morning sold 1,450 tickets and afternoon sold 1,680 tickets. Then 420 were redeemed. How many remain?'
    },
    {
      icon: '🍪',
      title: 'Activity 2: Star Cookie Packs (× then −)',
      desc: 'Mina packed 15 boxes of 24 cookies, then gave 45 cookies to helpers. How many cookies are left?'
    },
    {
      icon: '🎁',
      title: 'Activity 3: Prize Basket Sharing (+ then ÷)',
      desc: 'Booth A earned 148 tokens and Booth B earned 140 tokens. Share the total equally among 8 teams!'
    }
  ]
};

const KEY_TOUR_INFO = {
  '0-9': {
    title: 'Number Keys (0–9 & .)',
    badge: 'Input Digits',
    text: 'Tap digits from left to right to build a number—just like reading it! Example: press 1, 2, 4, 5 for 1,245.'
  },
  ops: {
    title: 'Operation Keys (+, −, ×, ÷)',
    badge: 'Choose Math Action',
    text: 'Tell the calculator whether to Add (+), Subtract (−), Multiply (×), or Divide (÷) after entering your first number.'
  },
  '=': {
    title: 'Equals Key (=)',
    badge: 'Show Final Answer',
    text: 'Press = after typing your second number to compute and display the final result on screen!'
  },
  C: {
    title: 'C — Clear All',
    badge: 'Full Reset',
    text: 'Wipes the ENTIRE calculation clean back to 0! Use C when you want to start a brand-new problem.'
  },
  CE: {
    title: 'CE — Clear Entry',
    badge: 'Fix Last Number Only',
    text: 'Erases ONLY the number currently on screen while keeping your earlier number and operation safe! Try: 45 + 29 [CE] 28 ='
  }
};

const SANDBOX_CHALLENGES = [
  { id: 0, label: '348 × 7', target: 2436, hint: 'Press 3 4 8, then ×, then 7, then =.' },
  { id: 1, label: '4,850 − 1,965', target: 2885, hint: 'Press 4 8 5 0, then −, then 1 9 6 5, then =.' },
  { id: 2, label: '2,460 ÷ 12', target: 205, hint: 'Press 2 4 6 0, then ÷, then 1 2, then =.' }
];

const ESTIMATE_CASES = [
  {
    id: 0,
    expr: '398 + 512',
    roundedPrompt: '400 + 500',
    estimateOptions: [800, 900, 1000],
    correctEstimate: 900,
    exact: 910
  },
  {
    id: 1,
    expr: '614 × 5',
    roundedPrompt: '600 × 5',
    estimateOptions: [2500, 3000, 3500],
    correctEstimate: 3000,
    exact: 3070
  },
  {
    id: 2,
    expr: '4,910 − 1,980',
    roundedPrompt: '5,000 − 2,000',
    estimateOptions: [2000, 3000, 4000],
    correctEstimate: 3000,
    exact: 2930
  }
];

const DETECTIVE_CASES = [
  {
    id: 0,
    wanted: '245 × 6',
    broken: '245 × 60 = 14,700',
    errorChoices: ['Typed an extra 0 (60 instead of 6)', 'Pressed + instead of ×'],
    correctErrorIdx: 0,
    fixedAnswer: 1470
  },
  {
    id: 1,
    wanted: '850 − 275',
    broken: '850 + 275 = 1,125',
    errorChoices: ['Pressed + instead of −', 'Typed 27 instead of 275'],
    correctErrorIdx: 0,
    fixedAnswer: 575
  },
  {
    id: 2,
    wanted: '144 ÷ 8',
    broken: '144 × 8 = 1,152',
    errorChoices: ['Pressed × instead of ÷', 'Pressed C before typing 8'],
    correctErrorIdx: 0,
    fixedAnswer: 18
  }
];

const MISSION_CASES = [
  {
    step1Label: 'Step 1 (Total Tickets): 1,450 + 1,680 =',
    step1Ans: 3130,
    step2Label: 'Step 2 (Tickets Remaining): Step 1 − 420 =',
    step2Ans: 2710,
    hint: 'Add 1,450 + 1,680 = 3,130 first, then subtract 420!'
  },
  {
    step1Label: 'Step 1 (Total Cookies): 15 × 24 =',
    step1Ans: 360,
    step2Label: 'Step 2 (Cookies Left): Step 1 − 45 =',
    step2Ans: 315,
    hint: 'Multiply 15 × 24 = 360 cookies first, then subtract 45!'
  },
  {
    step1Label: 'Step 1 (Total Tokens): 148 + 140 =',
    step1Ans: 288,
    step2Label: 'Step 2 (Tokens Per Team): Step 1 ÷ 8 =',
    step2Ans: 36,
    hint: 'Add 148 + 140 = 288 total tokens, then divide 288 by 8!'
  }
];

export function SimulatePhase({ muted, onNext }) {
  const [station, setStation] = useState(1);
  const [actIdx, setActIdx] = useState(0);

  // Station 1.1: Place Value Blocks
  const [pvOp, setPvOp] = useState('+');
  const [pvA, setPvA] = useState(147);
  const [pvB, setPvB] = useState(68);
  const [pvAnimated, setPvAnimated] = useState(false);

  // Station 1.2: Arrays & Sharing
  const [arrMode, setArrMode] = useState('mul'); // 'mul' | 'div'
  const [rows, setRows] = useState(4);
  const [cols, setCols] = useState(6);
  const [divTotal, setDivTotal] = useState(26);
  const [divGroups, setDivGroups] = useState(4);

  // Station 1.3: Key Tour
  const [tourKey, setTourKey] = useState('CE');
  const [calcReset, setCalcReset] = useState(0);

  // Station 2.1: Sandbox
  const [sandboxIdx, setSandboxIdx] = useState(0);
  const [sandboxDisplay, setSandboxDisplay] = useState('0');
  const [sandboxFeedback, setSandboxFeedback] = useState(null);

  // Station 2.2: Estimate & Verify
  const [estIdx, setEstIdx] = useState(0);
  const [pickedEst, setPickedEst] = useState(null);
  const [estCalcVal, setEstCalcVal] = useState('0');
  const [estFeedback, setEstFeedback] = useState(null);

  // Station 2.3: Detective
  const [detIdx, setDetIdx] = useState(0);
  const [detErrorPicked, setDetErrorPicked] = useState(null);
  const [detCalcVal, setDetCalcVal] = useState('0');
  const [detFeedback, setDetFeedback] = useState(null);

  // Station 3: Mission Builder
  const [step1Input, setStep1Input] = useState('');
  const [step2Input, setStep2Input] = useState('');
  const [missionHint, setMissionHint] = useState(false);
  const [missionFeedback, setMissionFeedback] = useState(null);

  useEffect(() => {
    narrate(stationNarration(station), !muted);
    return () => stopNarration();
  }, [station, muted]);

  useEffect(() => {
    setPvAnimated(false);
    setSandboxFeedback(null);
    setEstFeedback(null);
    setPickedEst(null);
    setDetErrorPicked(null);
    setDetFeedback(null);
    setStep1Input('');
    setStep2Input('');
    setMissionHint(false);
    setMissionFeedback(null);
    setCalcReset((r) => r + 1);
  }, [station, actIdx]);

  const switchStation = (nextStation) => {
    stopNarration();
    setStation(nextStation);
    setActIdx(0);
  };

  const nextActivity = () => {
    stopNarration();
    if (actIdx < 2) {
      setActIdx((i) => i + 1);
    } else if (station < 3) {
      setStation((s) => s + 1);
      setActIdx(0);
    } else {
      onNext();
    }
  };

  const prevActivity = () => {
    stopNarration();
    if (actIdx > 0) {
      setActIdx((i) => i - 1);
    } else if (station > 1) {
      setStation((s) => s - 1);
      setActIdx(2);
    }
  };

  const handleGoPractice = () => {
    stopNarration();
    onNext();
  };

  const currentHeader = ACTIVITY_HEADERS[station][actIdx];

  // Helper to split 3-digit number into H, T, O
  const splitHTO = (n) => ({
    h: Math.floor(n / 100),
    t: Math.floor((n % 100) / 10),
    o: n % 10
  });

  const pvResult = pvOp === '+' ? pvA + pvB : pvA - pvB;
  const htoA = splitHTO(pvA);
  const htoB = splitHTO(pvB);
  const htoRes = splitHTO(Math.max(0, pvResult));
  const needsRegroupOnes = pvOp === '+' ? htoA.o + htoB.o >= 10 : htoA.o < htoB.o;

  const inspectKey = (rawKey) => {
    if (/^[0-9.]$/.test(rawKey)) setTourKey('0-9');
    else if (['+', '−', '×', '÷'].includes(rawKey)) setTourKey('ops');
    else if (rawKey === '=') setTourKey('=');
    else if (rawKey === 'C') setTourKey('C');
    else if (rawKey === 'CE') setTourKey('CE');
  };

  const activeTour = KEY_TOUR_INFO[tourKey] || KEY_TOUR_INFO.CE;
  const activeSandbox = SANDBOX_CHALLENGES[sandboxIdx];
  const activeEst = ESTIMATE_CASES[estIdx];
  const activeDet = DETECTIVE_CASES[detIdx];
  const activeMission = MISSION_CASES[actIdx];

  const checkSandbox = () => {
    const val = Number(sandboxDisplay);
    if (val === activeSandbox.target) {
      setSandboxFeedback({ ok: true, msg: `🎉 Correct! ${activeSandbox.label} = ${activeSandbox.target.toLocaleString()}!` });
      narrate([cheer(UI_FEEDBACK.stationSuccess)], !muted);
    } else {
      setSandboxFeedback({ ok: false, msg: `Screen shows ${sandboxDisplay}. Hint: ${activeSandbox.hint}` });
      narrate([instruct(UI_FEEDBACK.stationRetry)], !muted);
    }
  };

  const checkEstimateLab = () => {
    const calcNum = Number(estCalcVal);
    if (pickedEst !== activeEst.correctEstimate) {
      setEstFeedback({ ok: false, msg: `Pick the rounded mental estimate first (${activeEst.roundedPrompt})!` });
      narrate([instruct(UI_FEEDBACK.stationRetry)], !muted);
      return;
    }
    if (calcNum === activeEst.exact) {
      setEstFeedback({
        ok: true,
        msg: `🎯 Spot on! Estimate ≈ ${activeEst.correctEstimate.toLocaleString()} and exact = ${activeEst.exact.toLocaleString()}. Close match!`
      });
      narrate([cheer(UI_FEEDBACK.stationSuccess)], !muted);
    } else {
      setEstFeedback({
        ok: false,
        msg: `Your estimate (${pickedEst.toLocaleString()}) is great! Now compute ${activeEst.expr} on the calculator.`
      });
      narrate([instruct(UI_FEEDBACK.stationRetry)], !muted);
    }
  };

  const checkDetective = () => {
    const calcNum = Number(detCalcVal);
    if (detErrorPicked !== activeDet.correctErrorIdx) {
      setDetFeedback({ ok: false, msg: 'Step 1: Select what keystroke mistake Robo-Calc made!' });
      narrate([instruct(UI_FEEDBACK.stationRetry)], !muted);
      return;
    }
    if (calcNum === activeDet.fixedAnswer) {
      setDetFeedback({
        ok: true,
        msg: `🕵️ Case Solved! ${activeDet.wanted} = ${activeDet.fixedAnswer.toLocaleString()}!`
      });
      narrate([cheer(UI_FEEDBACK.stationSuccess)], !muted);
    } else {
      setDetFeedback({
        ok: false,
        msg: `Good catch on the bug! Now compute ${activeDet.wanted} on the calculator.`
      });
      narrate([instruct(UI_FEEDBACK.stationRetry)], !muted);
    }
  };

  const checkMission = () => {
    const s1 = Number(step1Input);
    const s2 = Number(step2Input);
    if (s1 === activeMission.step1Ans && s2 === activeMission.step2Ans) {
      setMissionFeedback({
        ok: true,
        msg: `🏆 Mission Complete! Step 1 = ${s1.toLocaleString()}, Final Answer = ${s2.toLocaleString()}!`
      });
      narrate([cheer(UI_FEEDBACK.stationSuccess)], !muted);
    } else if (s1 !== activeMission.step1Ans) {
      setMissionFeedback({
        ok: false,
        msg: 'Check Step 1 first! Use the calculator helper on the right if you want to verify.'
      });
      narrate([instruct(UI_FEEDBACK.stationRetry)], !muted);
    } else {
      setMissionFeedback({
        ok: false,
        msg: 'Step 1 is right! Now double-check Step 2 using your Step 1 result.'
      });
      narrate([instruct(UI_FEEDBACK.stationRetry)], !muted);
    }
  };

  const divQuotient = Math.floor(divTotal / divGroups);
  const divRemainder = divTotal % divGroups;

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-hidden select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-6xl max-h-[94vh] bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-hidden">
        {/* Cyan Accent Bar */}
        <div className="w-24 h-2 bg-cyan-400 rounded-full mb-2 shadow-[0_0_18px_rgba(56,189,248,0.85)] shrink-0" />

        <h2 className="font-display font-900 text-2xl sm:text-3xl text-white flex items-center gap-3 mb-3 shrink-0">
          <span className="text-3xl sm:text-4xl">🧪</span>
          <span>Operations & Calculator Stations</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 w-full items-stretch flex-1 min-h-0 overflow-hidden">
          {/* Left Column: 3 Station Tabs + Go to Practice CTA */}
          <div className="md:col-span-4 flex flex-col justify-between gap-2.5 shrink-0">
            <div className="flex flex-col gap-3">
              {STATION_META.map((st) => (
                <button
                  key={st.id}
                  onClick={() => switchStation(st.id)}
                  className={`p-3.5 sm:p-4 rounded-2xl border-2 flex items-center justify-between text-left transition-all duration-200 cursor-pointer ${
                    station === st.id
                      ? 'border-cyan-400 bg-[#1e2852] text-white shadow-[0_0_22px_rgba(56,189,248,0.4)] scale-[1.02]'
                      : 'border-purple-500/25 bg-[#13082b]/80 text-slate-300 hover:border-cyan-400/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center text-2xl font-bold shrink-0 ${
                        station === st.id ? 'bg-cyan-500/30 text-cyan-300' : 'bg-white/10 text-white'
                      }`}
                    >
                      {st.icon}
                    </div>
                    <div>
                      <p className="font-display font-900 text-sm sm:text-base leading-tight">{st.name}</p>
                      <p className="text-xs font-extrabold text-slate-300 mt-0.5">{st.sub}</p>
                    </div>
                  </div>
                  <span className="text-base">🔓</span>
                </button>
              ))}
            </div>

            <button
              onClick={handleGoPractice}
              className="btn-gold font-display font-900 text-base sm:text-lg py-3.5 px-6 shadow-[0_0_25px_rgba(250,204,21,0.65)] hover:scale-105 transition mt-2 w-full flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <span>Go to Practice Phase!</span>
              <span>→</span>
            </button>
          </div>

          {/* Right Column: Active Station Activity */}
          <div className="md:col-span-8 bg-[#13092e]/95 border-2 border-purple-400/35 rounded-3xl p-4 sm:p-5 flex flex-col justify-between shadow-inner flex-1 min-h-0 overflow-hidden">
            <div className="flex flex-col flex-1 min-h-0 justify-between overflow-y-auto pr-1">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/15 pb-2.5 mb-2.5 shrink-0">
                <h3 className="font-display font-900 text-xl sm:text-2xl text-cyan-300 flex items-center gap-2.5">
                  <span className="text-2xl sm:text-3xl">{currentHeader.icon}</span>
                  <span>{currentHeader.title}</span>
                </h3>
                <span className="font-display font-900 text-xs sm:text-sm text-slate-200 bg-white/10 px-3.5 py-1 rounded-full border border-white/15 shrink-0">
                  Activity {actIdx + 1} of 3
                </span>
              </div>

              <p className="text-slate-100 text-sm sm:text-base leading-snug font-extrabold mb-3 shrink-0">
                {currentHeader.desc}
              </p>

              {/* ================= STATION 1 · ACTIVITY 1: PLACE VALUE BLOCKS ================= */}
              {station === 1 && actIdx === 0 && (
                <div className="flex flex-col gap-3 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-4 shadow-xl flex-1 min-h-0 justify-between">
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-3.5 py-2 rounded-xl border border-cyan-400/30">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setPvOp('+');
                          setPvA(147);
                          setPvB(68);
                          setPvAnimated(false);
                        }}
                        className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-black cursor-pointer transition ${
                          pvOp === '+' ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-white'
                        }`}
                      >
                        ➕ Addition
                      </button>
                      <button
                        onClick={() => {
                          setPvOp('−');
                          setPvA(232);
                          setPvB(68);
                          setPvAnimated(false);
                        }}
                        className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-black cursor-pointer transition ${
                          pvOp === '−' ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-white'
                        }`}
                      >
                        ➖ Subtraction
                      </button>
                    </div>

                    <div className="flex items-center gap-2 text-xs sm:text-sm font-black">
                      <span className="text-cyan-300">Preset:</span>
                      {(pvOp === '+'
                        ? [
                            [147, 68],
                            [256, 179],
                            [348, 275]
                          ]
                        : [
                            [232, 68],
                            [314, 157],
                            [425, 168]
                          ]
                      ).map(([a, b], idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setPvA(a);
                            setPvB(b);
                            setPvAnimated(false);
                          }}
                          className={`px-2.5 py-1 rounded-lg cursor-pointer transition ${
                            pvA === a && pvB === b
                              ? 'bg-cyan-400 text-slate-950'
                              : 'bg-white/10 text-slate-200 hover:bg-white/20'
                          }`}
                        >
                          {a} {pvOp} {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Place Value Block Columns */}
                  <div className="grid grid-cols-3 gap-3 w-full">
                    {/* Hundreds */}
                    <div className="bg-[#12082b] border border-purple-400/35 rounded-xl p-3 flex flex-col items-center">
                      <span className="text-xs font-black text-purple-300 uppercase mb-1.5">Hundreds (100)</span>
                      <div className="flex flex-wrap gap-1 justify-center min-h-[42px] items-center">
                        {Array.from({ length: pvAnimated ? htoRes.h : htoA.h }).map((_, i) => (
                          <div key={i} className="w-7 h-7 rounded bg-purple-500 border border-purple-200/70 shadow" />
                        ))}
                        {!pvAnimated &&
                          pvOp === '+' &&
                          Array.from({ length: htoB.h }).map((_, i) => (
                            <div key={`b-${i}`} className="w-7 h-7 rounded bg-purple-400/50 border border-dashed border-amber-300" />
                          ))}
                      </div>
                      <span className="font-mono font-black text-lg text-white mt-1">
                        {pvAnimated ? htoRes.h : `${htoA.h} ${pvOp} ${htoB.h}`}
                      </span>
                    </div>

                    {/* Tens */}
                    <div className="bg-[#12082b] border border-cyan-400/35 rounded-xl p-3 flex flex-col items-center">
                      <span className="text-xs font-black text-cyan-300 uppercase mb-1.5">Tens (10)</span>
                      <div className="flex flex-wrap gap-1 justify-center min-h-[42px] items-center">
                        {Array.from({ length: pvAnimated ? htoRes.t : htoA.t }).map((_, i) => (
                          <div key={i} className="w-2.5 h-8 rounded-sm bg-cyan-400 border border-cyan-100/70 shadow" />
                        ))}
                        {!pvAnimated &&
                          pvOp === '+' &&
                          Array.from({ length: htoB.t }).map((_, i) => (
                            <div key={`b-${i}`} className="w-2.5 h-8 rounded-sm bg-cyan-400/45 border border-dashed border-amber-300" />
                          ))}
                      </div>
                      <span className="font-mono font-black text-lg text-white mt-1">
                        {pvAnimated ? htoRes.t : `${htoA.t} ${pvOp} ${htoB.t}`}
                      </span>
                    </div>

                    {/* Ones */}
                    <div className="bg-[#12082b] border border-amber-400/35 rounded-xl p-3 flex flex-col items-center">
                      <span className="text-xs font-black text-amber-300 uppercase mb-1.5">Ones (1)</span>
                      <div className="flex flex-wrap gap-1 justify-center min-h-[42px] items-center max-w-[120px]">
                        {Array.from({ length: pvAnimated ? htoRes.o : htoA.o }).map((_, i) => (
                          <div key={i} className="w-3 h-3 rounded-sm bg-amber-400 border border-yellow-100/80 shadow" />
                        ))}
                        {!pvAnimated &&
                          pvOp === '+' &&
                          Array.from({ length: htoB.o }).map((_, i) => (
                            <div key={`b-${i}`} className="w-3 h-3 rounded-sm bg-amber-400/45 border border-dashed border-white" />
                          ))}
                      </div>
                      <span className="font-mono font-black text-lg text-white mt-1">
                        {pvAnimated ? htoRes.o : `${htoA.o} ${pvOp} ${htoB.o}`}
                      </span>
                    </div>
                  </div>

                  {/* Step explanation + Action button */}
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-[#14082c] border border-amber-400/40 rounded-xl px-4 py-2.5">
                    <div className="text-left">
                      <div className="font-mono font-black text-lg sm:text-xl text-amber-300">
                        {pvA} {pvOp} {pvB} = {pvAnimated ? pvResult : '?'}
                      </div>
                      <div className="text-xs font-bold text-slate-300">
                        {pvAnimated
                          ? pvOp === '+'
                            ? 'Regrouped 10 ones → 1 ten (and 10 tens → 1 hundred where needed)!'
                            : 'Borrowed 1 ten → 10 ones so every column subtracts cleanly!'
                          : needsRegroupOnes
                          ? pvOp === '+'
                            ? `Notice ${htoA.o} + ${htoB.o} ≥ 10! Click below to watch regrouping.`
                            : `Notice ${htoA.o} < ${htoB.o}! Click below to borrow 1 ten = 10 ones.`
                          : 'Click to combine or take away the blocks!'}
                      </div>
                    </div>
                    <button
                      onClick={() => setPvAnimated((v) => !v)}
                      className="btn-gold text-xs sm:text-sm font-900 px-5 py-2.5 cursor-pointer"
                    >
                      {pvAnimated ? '↺ Reset Blocks' : pvOp === '+' ? '✨ Regroup & Add' : '✨ Borrow & Subtract'}
                    </button>
                  </div>
                </div>
              )}

              {/* ================= STATION 1 · ACTIVITY 2: ARRAYS & SHARING ================= */}
              {station === 1 && actIdx === 1 && (
                <div className="flex flex-col gap-3 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-4 shadow-xl flex-1 min-h-0 justify-between">
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-3.5 py-2 rounded-xl border border-cyan-400/30">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setArrMode('mul')}
                        className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-black cursor-pointer transition ${
                          arrMode === 'mul' ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-white'
                        }`}
                      >
                        ✖️ Multiply Array
                      </button>
                      <button
                        onClick={() => setArrMode('div')}
                        className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-black cursor-pointer transition ${
                          arrMode === 'div' ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-white'
                        }`}
                      >
                        ➗ Divide & Remainder
                      </button>
                    </div>

                    {arrMode === 'mul' ? (
                      <div className="flex items-center gap-3 text-xs font-black">
                        <label className="flex items-center gap-1.5 text-cyan-200">
                          Rows ({rows}):
                          <input type="range" min="2" max="6" value={rows} onChange={(e) => setRows(Number(e.target.value))} className="w-20 accent-cyan-400" />
                        </label>
                        <label className="flex items-center gap-1.5 text-amber-200">
                          Cols ({cols}):
                          <input type="range" min="2" max="10" value={cols} onChange={(e) => setCols(Number(e.target.value))} className="w-20 accent-amber-400" />
                        </label>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3 text-xs font-black">
                        <label className="flex items-center gap-1.5 text-cyan-200">
                          Stars ({divTotal}):
                          <input type="range" min="10" max="35" value={divTotal} onChange={(e) => setDivTotal(Number(e.target.value))} className="w-20 accent-cyan-400" />
                        </label>
                        <label className="flex items-center gap-1.5 text-amber-200">
                          Baskets ({divGroups}):
                          <input type="range" min="2" max="6" value={divGroups} onChange={(e) => setDivGroups(Number(e.target.value))} className="w-20 accent-amber-400" />
                        </label>
                      </div>
                    )}
                  </div>

                  {/* Array / Division Visual */}
                  {arrMode === 'mul' ? (
                    <div className="flex flex-col items-center justify-center gap-2 bg-[#12082b] border border-purple-400/35 rounded-xl p-3 flex-1 min-h-0">
                      <div className="flex flex-col gap-1.5">
                        {Array.from({ length: rows }).map((_, rIdx) => (
                          <div key={rIdx} className="flex items-center gap-2">
                            <span className="text-[11px] font-mono font-bold text-slate-400 w-10 text-right">R{rIdx + 1}</span>
                            <div className="flex gap-1.5">
                              {Array.from({ length: cols }).map((__, cIdx) => (
                                <span
                                  key={cIdx}
                                  className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-gradient-to-br from-amber-400 to-orange-400 text-slate-950 font-black text-xs flex items-center justify-center shadow"
                                >
                                  ★
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="font-mono font-black text-lg sm:text-xl text-amber-300 mt-1">
                        {rows} rows × {cols} stars = {rows * cols} total stars!
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-3 bg-[#12082b] border border-purple-400/35 rounded-xl p-3 flex-1 min-h-0">
                      <div className="flex flex-wrap items-center justify-center gap-2.5">
                        {Array.from({ length: divGroups }).map((_, gIdx) => (
                          <div key={gIdx} className="bg-[#1b0f42] border border-cyan-400/45 rounded-xl p-2 flex flex-col items-center min-w-[78px]">
                            <span className="text-[10px] font-black text-cyan-300 mb-1">Basket {gIdx + 1}</span>
                            <div className="flex flex-wrap gap-1 justify-center max-w-[68px]">
                              {Array.from({ length: divQuotient }).map((__, sIdx) => (
                                <span key={sIdx} className="w-4 h-4 rounded-full bg-amber-400 text-[9px] text-slate-950 font-black flex items-center justify-center">
                                  ★
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}

                        {divRemainder > 0 && (
                          <div className="bg-rose-950/60 border border-rose-400/60 rounded-xl p-2 flex flex-col items-center min-w-[78px]">
                            <span className="text-[10px] font-black text-rose-300 mb-1">Leftover (R)</span>
                            <div className="flex flex-wrap gap-1 justify-center">
                              {Array.from({ length: divRemainder }).map((_, rIdx) => (
                                <span key={rIdx} className="w-4 h-4 rounded-full bg-rose-400 text-[9px] text-slate-950 font-black flex items-center justify-center">
                                  ★
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="font-mono font-black text-lg sm:text-xl text-amber-300">
                        {divTotal} ÷ {divGroups} = {divQuotient} in each basket{divRemainder > 0 ? `, Remainder ${divRemainder}` : ' (Exact!)'}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ================= STATION 1 · ACTIVITY 3: CALCULATOR KEY TOUR ================= */}
              {station === 1 && actIdx === 2 && (
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-4 shadow-xl flex-1 min-h-0">
                  <SimpleCalculator
                    compact
                    highlightedKey={tourKey}
                    onKeyInspect={inspectKey}
                    resetSignal={calcReset}
                  />

                  <div className="flex-1 flex flex-col gap-2.5 text-left w-full">
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        ['0-9', '0–9 Digits'],
                        ['ops', '+ − × ÷'],
                        ['=', '= Equals'],
                        ['C', 'C Clear All'],
                        ['CE', 'CE Clear Entry']
                      ].map(([id, label]) => (
                        <button
                          key={id}
                          onClick={() => setTourKey(id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-black cursor-pointer transition ${
                            tourKey === id
                              ? 'bg-amber-400 text-slate-950 shadow-md scale-105'
                              : 'bg-white/10 text-slate-200 hover:bg-white/20'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    <div className="bg-[#12082b] border-2 border-amber-400/45 rounded-2xl p-4 flex flex-col gap-1.5 shadow-inner">
                      <span className="text-xs font-black uppercase tracking-wider text-cyan-300">
                        {activeTour.badge}
                      </span>
                      <h4 className="font-display font-900 text-lg sm:text-xl text-amber-300">
                        {activeTour.title}
                      </h4>
                      <p className="text-sm font-bold text-slate-100 leading-relaxed">
                        {activeTour.text}
                      </p>
                    </div>

                    <div className="bg-cyan-950/50 border border-cyan-400/35 rounded-xl px-3.5 py-2 text-xs font-extrabold text-cyan-200">
                      💡 Try it live! Tap <span className="text-amber-300">4 5 + 2 9</span>, then tap <span className="text-amber-300">CE</span>, then <span className="text-amber-300">2 8 =</span> to see 73!
                    </div>
                  </div>
                </div>
              )}

              {/* ================= STATION 2 · ACTIVITY 1: SANDBOX ================= */}
              {station === 2 && actIdx === 0 && (
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-4 shadow-xl flex-1 min-h-0">
                  <SimpleCalculator
                    compact
                    onResultChange={setSandboxDisplay}
                    resetSignal={calcReset}
                  />

                  <div className="flex-1 flex flex-col gap-2.5 text-left w-full">
                    <div className="flex flex-wrap gap-1.5">
                      {SANDBOX_CHALLENGES.map((ch, idx) => (
                        <button
                          key={ch.id}
                          onClick={() => {
                            setSandboxIdx(idx);
                            setSandboxFeedback(null);
                            setCalcReset((r) => r + 1);
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-black cursor-pointer transition ${
                            sandboxIdx === idx
                              ? 'bg-cyan-400 text-slate-950'
                              : 'bg-white/10 text-slate-200 hover:bg-white/20'
                          }`}
                        >
                          Mission {idx + 1}: {ch.label}
                        </button>
                      ))}
                    </div>

                    <div className="bg-[#12082b] border border-purple-400/40 rounded-2xl p-4 flex flex-col gap-2">
                      <span className="text-xs font-black text-amber-300 uppercase">Target Calculation</span>
                      <div className="font-mono font-black text-2xl sm:text-3xl text-white">
                        {activeSandbox.label} = ?
                      </div>
                      <p className="text-xs font-bold text-slate-300">
                        Use the Simple Calculator on the left, then verify your display!
                      </p>
                      <button
                        onClick={checkSandbox}
                        className="btn-gold text-sm font-900 px-5 py-2.5 cursor-pointer mt-1 self-start"
                      >
                        Check Calculator Screen ✨
                      </button>
                    </div>

                    {sandboxFeedback && (
                      <div
                        className={`p-3 rounded-xl text-xs sm:text-sm font-900 border ${
                          sandboxFeedback.ok
                            ? 'bg-emerald-950/90 text-emerald-300 border-emerald-400/60'
                            : 'bg-rose-950/90 text-rose-300 border-rose-400/60'
                        }`}
                      >
                        {sandboxFeedback.msg}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ================= STATION 2 · ACTIVITY 2: ESTIMATE & VERIFY ================= */}
              {station === 2 && actIdx === 1 && (
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-4 shadow-xl flex-1 min-h-0">
                  <SimpleCalculator
                    compact
                    onResultChange={setEstCalcVal}
                    resetSignal={calcReset}
                  />

                  <div className="flex-1 flex flex-col gap-2.5 text-left w-full">
                    <div className="flex flex-wrap gap-1.5">
                      {ESTIMATE_CASES.map((c, idx) => (
                        <button
                          key={c.id}
                          onClick={() => {
                            setEstIdx(idx);
                            setPickedEst(null);
                            setEstFeedback(null);
                            setCalcReset((r) => r + 1);
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-black cursor-pointer transition ${
                            estIdx === idx ? 'bg-cyan-400 text-slate-950' : 'bg-white/10 text-slate-200'
                          }`}
                        >
                          {c.expr}
                        </button>
                      ))}
                    </div>

                    <div className="bg-[#12082b] border border-purple-400/40 rounded-2xl p-3.5 flex flex-col gap-2">
                      <span className="text-xs font-black text-emerald-300">
                        Step 1: Pick Rounded Mental Estimate ({activeEst.roundedPrompt})
                      </span>
                      <div className="flex gap-2">
                        {activeEst.estimateOptions.map((opt) => (
                          <button
                            key={opt}
                            onClick={() => setPickedEst(opt)}
                            className={`px-3.5 py-1.5 rounded-xl font-mono font-black text-sm cursor-pointer transition ${
                              pickedEst === opt
                                ? 'bg-amber-400 text-slate-950 scale-105'
                                : 'bg-white/10 text-white hover:bg-white/20'
                            }`}
                          >
                            {opt.toLocaleString()}
                          </button>
                        ))}
                      </div>

                      <span className="text-xs font-black text-cyan-300 mt-1">
                        Step 2: Compute {activeEst.expr} on the Calculator (Display: {estCalcVal})
                      </span>

                      <button
                        onClick={checkEstimateLab}
                        className="btn-gold text-sm font-900 px-5 py-2 cursor-pointer self-start mt-1"
                      >
                        Compare Estimate & Exact 🎯
                      </button>
                    </div>

                    {estFeedback && (
                      <div
                        className={`p-3 rounded-xl text-xs sm:text-sm font-900 border ${
                          estFeedback.ok
                            ? 'bg-emerald-950/90 text-emerald-300 border-emerald-400/60'
                            : 'bg-rose-950/90 text-rose-300 border-rose-400/60'
                        }`}
                      >
                        {estFeedback.msg}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ================= STATION 2 · ACTIVITY 3: CALCULATOR DETECTIVE ================= */}
              {station === 2 && actIdx === 2 && (
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-4 shadow-xl flex-1 min-h-0">
                  <SimpleCalculator
                    compact
                    onResultChange={setDetCalcVal}
                    resetSignal={calcReset}
                  />

                  <div className="flex-1 flex flex-col gap-2.5 text-left w-full">
                    <div className="flex flex-wrap gap-1.5">
                      {DETECTIVE_CASES.map((c, idx) => (
                        <button
                          key={c.id}
                          onClick={() => {
                            setDetIdx(idx);
                            setDetErrorPicked(null);
                            setDetFeedback(null);
                            setCalcReset((r) => r + 1);
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-black cursor-pointer transition ${
                            detIdx === idx ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200'
                          }`}
                        >
                          Case {idx + 1}
                        </button>
                      ))}
                    </div>

                    <div className="bg-[#12082b] border border-rose-400/45 rounded-2xl p-3.5 flex flex-col gap-2">
                      <div className="flex items-center justify-between text-xs font-black">
                        <span className="text-emerald-300">Wanted: {activeDet.wanted}</span>
                        <span className="text-rose-300">Robo-Calc got: {activeDet.broken}</span>
                      </div>

                      <span className="text-xs font-black text-slate-200">1. What mistake happened?</span>
                      <div className="flex flex-col gap-1.5">
                        {activeDet.errorChoices.map((choice, cIdx) => (
                          <button
                            key={cIdx}
                            onClick={() => setDetErrorPicked(cIdx)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold text-left cursor-pointer transition ${
                              detErrorPicked === cIdx
                                ? 'bg-cyan-400 text-slate-950'
                                : 'bg-white/10 text-slate-200 hover:bg-white/20'
                            }`}
                          >
                            {choice}
                          </button>
                        ))}
                      </div>

                      <span className="text-xs font-black text-amber-300">
                        2. Fix {activeDet.wanted} on the calculator (Screen: {detCalcVal})
                      </span>

                      <button
                        onClick={checkDetective}
                        className="btn-gold text-sm font-900 px-5 py-2 cursor-pointer self-start"
                      >
                        Verify Fix 🕵️
                      </button>
                    </div>

                    {detFeedback && (
                      <div
                        className={`p-2.5 rounded-xl text-xs sm:text-sm font-900 border ${
                          detFeedback.ok
                            ? 'bg-emerald-950/90 text-emerald-300 border-emerald-400/60'
                            : 'bg-rose-950/90 text-rose-300 border-rose-400/60'
                        }`}
                      >
                        {detFeedback.msg}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ================= STATION 3: MULTI-STEP MISSION BUILDER ================= */}
              {station === 3 && (
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-4 shadow-xl flex-1 min-h-0">
                  <div className="flex-1 flex flex-col gap-2.5 text-left w-full">
                    <div className="bg-[#12082b] border border-cyan-400/35 rounded-2xl p-3.5 flex flex-col gap-2.5">
                      <div>
                        <label className="block text-xs font-black text-cyan-300 mb-1">
                          {activeMission.step1Label}
                        </label>
                        <input
                          type="number"
                          value={step1Input}
                          onChange={(e) => setStep1Input(e.target.value)}
                          placeholder="Enter Step 1 answer"
                          className="w-full bg-[#09041c] border-2 border-purple-400/50 rounded-xl px-3.5 py-2 text-white font-mono font-black text-base outline-none focus:border-amber-400"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-black text-amber-300 mb-1">
                          {activeMission.step2Label}
                        </label>
                        <input
                          type="number"
                          value={step2Input}
                          onChange={(e) => setStep2Input(e.target.value)}
                          placeholder="Enter Final answer"
                          className="w-full bg-[#09041c] border-2 border-purple-400/50 rounded-xl px-3.5 py-2 text-white font-mono font-black text-base outline-none focus:border-amber-400"
                        />
                      </div>

                      <div className="flex items-center gap-2.5 mt-1">
                        <button
                          onClick={checkMission}
                          className="btn-gold text-sm font-900 px-5 py-2 cursor-pointer"
                        >
                          Check Mission ✨
                        </button>
                        <button
                          onClick={() => setMissionHint((h) => !h)}
                          className="bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-200 font-display font-900 text-xs sm:text-sm px-4 py-2 rounded-xl cursor-pointer"
                        >
                          💡 Hint
                        </button>
                      </div>
                    </div>

                    {missionHint && (
                      <div className="p-2.5 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs font-bold">
                        💡 {activeMission.hint}
                      </div>
                    )}

                    {missionFeedback && (
                      <div
                        className={`p-2.5 rounded-xl text-xs sm:text-sm font-900 border ${
                          missionFeedback.ok
                            ? 'bg-emerald-950/90 text-emerald-300 border-emerald-400/60'
                            : 'bg-rose-950/90 text-rose-300 border-rose-400/60'
                        }`}
                      >
                        {missionFeedback.msg}
                      </div>
                    )}
                  </div>

                  <SimpleCalculator compact resetSignal={calcReset} />
                </div>
              )}
            </div>

            {/* Bottom Activity Navigation */}
            <div className="flex items-center justify-between border-t border-white/15 pt-3 mt-2.5 shrink-0">
              <button
                onClick={prevActivity}
                disabled={station === 1 && actIdx === 0}
                className="bg-[#1c0d3a]/90 hover:bg-[#2c1859] border-2 border-white/25 text-white font-display font-900 text-sm sm:text-base px-5 py-2 rounded-full cursor-pointer transition disabled:opacity-30 disabled:cursor-not-allowed shadow-md"
              >
                ← Previous Activity
              </button>

              <button
                onClick={nextActivity}
                className="btn-gold text-sm sm:text-base font-900 px-7 py-2 rounded-full flex items-center gap-2 shadow-lg hover:scale-105 transition cursor-pointer"
              >
                <span>{station === 3 && actIdx === 2 ? 'Go to Practice Phase' : 'Next Activity'}</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
