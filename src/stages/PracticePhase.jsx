import React, { useState, useEffect, useRef } from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { PRACTICE_WORLDS, WORLD_QUESTIONS } from '../mathData.js';
import { OperationDiagram } from '../components/OperationDiagram.jsx';
import { SimpleCalculator } from '../components/SimpleCalculator.jsx';
import { narrate, stopNarration, ask, think, cheer, instruct } from '../utils/audio.js';
import { UI_FEEDBACK } from '../utils/narration.js';

function shuffleOptions(options) {
  if (!Array.isArray(options)) return [];
  const copy = [...options];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeAnswer(val) {
  return String(val ?? '')
    .trim()
    .replace(/,/g, '')
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

/* =========================================================================
   PRACTICE WORLD SELECT GRID (ONLY SHOW REFLECT BUTTON WHEN ALL 10 WORLDS DONE)
   ========================================================================= */
export function PracticeWorldSelect({ worldResults, onPlay, onGoReflect }) {
  const totalStars = worldResults.reduce((a, b) => a + (b || 0), 0);
  const allWorldsCompleted =
    worldResults.length === 10 && worldResults.every((r) => r != null && r > 0);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-hidden select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-5xl max-h-[94vh] glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-5 px-6 overflow-hidden">
        {/* Phase Band */}
        <div className="phase-band phase-band--play mb-2 shrink-0" />

        {/* Top Title & Stars Summary */}
        <div className="w-full flex items-center justify-between mb-3.5 shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-3xl sm:text-4xl">🎮</span>
            <div className="text-left">
              <h2 className="text-section-heading text-emerald-200 text-2xl sm:text-3xl font-900">
                Operations & Calculator Worlds
              </h2>
              <span className="text-xs sm:text-sm font-extrabold text-emerald-300">
                10 Themed Worlds · 100 Unique Questions · Need 4/10 to Unlock Next World
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-[#14082c]/90 border-2 border-emerald-400/40 rounded-full px-5 py-2 flex items-center gap-2 shadow-lg">
              <span className="text-amber-400 text-lg">⭐</span>
              <span className="font-display font-900 text-white text-base sm:text-lg">
                {totalStars} / 30
              </span>
            </div>

            {allWorldsCompleted && (
              <button
                onClick={onGoReflect}
                className="btn-gold text-base font-900 px-6 py-2.5 shadow-lg cursor-pointer animate-bounce"
              >
                Go to Reflect 📝
              </button>
            )}
          </div>
        </div>

        {/* 10 Worlds Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 w-full my-auto flex-1 min-h-0 overflow-y-auto p-1">
          {PRACTICE_WORLDS.map((w, idx) => {
            const isUnlocked =
              idx === 0 || (worldResults[idx - 1] != null && worldResults[idx - 1] > 0);
            const stars = worldResults[idx];

            return (
              <div
                key={w.id}
                onClick={() => isUnlocked && onPlay(idx)}
                className={`p-3.5 rounded-2xl border-2 flex flex-col items-center justify-between text-center transition-all duration-300 h-38 sm:h-44 ${
                  isUnlocked
                    ? 'bg-[#14082c]/95 border-emerald-400/50 hover:border-emerald-300 hover:scale-105 cursor-pointer shadow-xl'
                    : 'bg-[#100724]/40 border-white/10 opacity-50 cursor-not-allowed'
                }`}
              >
                <div className="w-full flex items-center justify-between text-xs font-black text-slate-300">
                  <span className="bg-white/10 px-2 py-0.5 rounded-md">W{idx + 1}</span>
                  <span className="text-emerald-300 font-mono font-bold">{w.range}</span>
                </div>

                <span className="text-3xl sm:text-5xl my-0.5 drop-shadow-md">
                  {isUnlocked ? w.icon : '🔒'}
                </span>

                <div>
                  <span className="font-display font-900 text-white text-sm sm:text-base leading-tight line-clamp-1 block">
                    {w.name}
                  </span>
                  <span className="text-[11px] font-bold text-slate-300 line-clamp-1">
                    {w.subtitle}
                  </span>
                </div>

                <div className="mt-0.5">
                  {isUnlocked ? (
                    stars != null && stars > 0 ? (
                      <span className="text-amber-400 text-base tracking-widest font-black">
                        {'★'.repeat(stars)}
                        {'☆'.repeat(3 - stars)}
                      </span>
                    ) : (
                      <span className="text-emerald-400 text-xs sm:text-sm font-900">Play →</span>
                    )
                  ) : (
                    <span className="text-slate-400 text-[11px] font-extrabold">
                      Locked (Need 4/10)
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   PRACTICE QUIZ COMPONENT (MCQ, NUMERIC INPUT, & CALCULATOR INPUT + HINTS)
   ========================================================================= */
export function PracticeQuiz({ worldIndex, muted, addXp, onFinish }) {
  const world = PRACTICE_WORLDS[worldIndex];
  const worldQuestions = WORLD_QUESTIONS[worldIndex] || WORLD_QUESTIONS[0];

  const [qIndex, setQIndex] = useState(0);
  const [shuffledMcq, setShuffledMcq] = useState([]);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [calcReset, setCalcReset] = useState(0);

  const [lives, setLives] = useState(3);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [popupState, setPopupState] = useState(null);

  const timerRef = useRef(null);
  const qData = worldQuestions[qIndex];
  const isGameOver = lives <= 0;

  // Reset per question & narrate question cleanly
  useEffect(() => {
    if (!qData || isGameOver) return;
    setSelectedOpt(null);
    setTypedAnswer('');
    setShowHint(false);
    setPopupState(null);
    setCalcReset((r) => r + 1);
    setShuffledMcq(qData.type === 'mcq' ? shuffleOptions(qData.options) : []);

    narrate([ask(qData.spokenText)], !muted);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      stopNarration();
    };
  }, [qIndex, worldIndex, muted, isGameOver]);

  const restartQuiz = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    stopNarration();
    setQIndex(0);
    setLives(3);
    setStreak(0);
    setCorrectCount(0);
    setSelectedOpt(null);
    setTypedAnswer('');
    setShowHint(false);
    setPopupState(null);
    setCalcReset((r) => r + 1);
  };

  const handleToggleHint = () => {
    const next = !showHint;
    setShowHint(next);
    if (next && qData) {
      narrate([think(qData.hintSpoken)], !muted);
    }
  };

  const handleReplayQuestion = () => {
    if (qData) {
      narrate([ask(qData.spokenText)], !muted);
    }
  };

  const submitAnswer = (rawUserAnswer, pickedOption = null) => {
    if (lives <= 0 || popupState != null) return;
    if (qData.type === 'mcq' && selectedOpt != null) return;

    if (pickedOption !== null) {
      setSelectedOpt(pickedOption);
    }

    const isCorrect =
      normalizeAnswer(rawUserAnswer) === normalizeAnswer(qData.correctAnswer);

    let updatedLives = lives;
    let updatedCorrectCount = correctCount;

    stopNarration();

    if (isCorrect) {
      updatedCorrectCount = correctCount + 1;
      setCorrectCount(updatedCorrectCount);
      setStreak((s) => s + 1);
      addXp(10);
      narrate([cheer(UI_FEEDBACK.correct)], !muted);
      setPopupState({
        type: 'correct',
        title: 'Correct! 🎉',
        text: qData.explanation
      });
    } else {
      updatedLives = lives - 1;
      setLives(updatedLives);
      setStreak(0);
      narrate([instruct(UI_FEEDBACK.incorrect)], !muted);
      setPopupState({
        type: 'incorrect',
        title: 'Not quite!',
        text: `Answer: ${qData.explanation}`
      });
    }

    timerRef.current = setTimeout(() => {
      setPopupState(null);
      if (updatedLives > 0) {
        if (qIndex < worldQuestions.length - 1) {
          setQIndex((i) => i + 1);
        } else {
          let stars = 0;
          if (updatedCorrectCount >= 8) stars = 3;
          else if (updatedCorrectCount >= 6) stars = 2;
          else if (updatedCorrectCount >= 4) stars = 1;
          stopNarration();
          onFinish(worldIndex, stars);
        }
      }
    }, 1300);
  };

  const handleExitWorld = (starsValue = null) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    stopNarration();
    onFinish(worldIndex, starsValue);
  };

  const progressPercent = Math.round(((qIndex + 1) / worldQuestions.length) * 100);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-4 relative overflow-hidden select-none z-10">
      <BgSymbols />

      {/* Center Animated Feedback Pop-up Overlay */}
      {popupState && !isGameOver && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4 fade-in-up">
          <div
            className={`w-88 sm:w-[420px] rounded-3xl p-7 sm:p-8 shadow-2xl flex flex-col items-center text-center border-4 border-white/20 scale-105 transition-all duration-300 ${
              popupState.type === 'correct'
                ? 'bg-gradient-to-b from-emerald-500 via-green-600 to-emerald-700 text-white shadow-[0_0_50px_rgba(52,211,153,0.7)]'
                : 'bg-gradient-to-b from-rose-500 via-red-600 to-rose-700 text-white shadow-[0_0_50px_rgba(244,63,94,0.7)]'
            }`}
          >
            <span className="text-7xl sm:text-8xl mb-3 drop-shadow-lg animate-bounce">
              {popupState.type === 'correct' ? '🎉' : '🥺'}
            </span>
            <h3 className="font-display font-900 text-3xl sm:text-4xl text-white mb-2 leading-tight">
              {popupState.title}
            </h3>
            <p className="font-extrabold text-base sm:text-lg text-slate-100 leading-relaxed max-w-sm">
              {popupState.text}
            </p>
          </div>
        </div>
      )}

      <div className="w-full max-w-5xl max-h-[94vh] flex flex-col items-center text-center fade-in-up z-20 my-auto overflow-hidden">
        {/* Top Navigation Row */}
        <div className="w-full flex items-center justify-start mb-1.5 shrink-0">
          <button
            onClick={() => handleExitWorld(null)}
            className="bg-[#1c0e3a]/90 hover:bg-[#2e175c] border border-purple-400/40 text-slate-200 font-display font-900 text-sm sm:text-base px-5 py-1.5 rounded-full flex items-center gap-1.5 cursor-pointer shadow-md transition"
          >
            <span>← Worlds</span>
          </button>
        </div>

        {/* Outer Main Quiz Card */}
        <div className="w-full bg-[#150a36]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col items-center relative overflow-y-auto max-h-[86vh]">
          {/* Top World Header Pill */}
          <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 text-white font-display font-900 text-base sm:text-xl px-6 py-1.5 rounded-full shadow-[0_0_25px_rgba(244,63,94,0.75)] mb-3 flex items-center gap-2 shrink-0">
            <span>{world.icon}</span>
            <span>{world.name}</span>
          </div>

          {/* Stats Bar */}
          <div className="w-full flex items-center justify-between px-2 sm:px-10 mb-2 shrink-0">
            <div className="bg-[#10072a] border border-purple-400/30 rounded-full px-4 py-1.5 flex items-center gap-2 shadow-inner">
              <span className="text-amber-400 text-base">⭐</span>
              <span className="font-display font-900 text-white text-sm sm:text-base">
                {correctCount * 10}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {[1, 2, 3].map((h) => (
                <span
                  key={h}
                  className="text-2xl sm:text-3xl drop-shadow-[0_0_12px_rgba(239,68,68,0.75)]"
                >
                  {h <= lives ? '❤️' : '🖤'}
                </span>
              ))}
            </div>

            <div className="bg-[#10072a] border border-purple-400/30 rounded-full px-4 py-1.5 flex items-center gap-2 shadow-inner">
              <span className="text-amber-400 text-base">🔥</span>
              <span className="font-display font-900 text-amber-300 text-sm sm:text-base">
                {streak}x
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full flex items-center justify-between text-xs sm:text-sm font-display font-900 text-slate-300 px-1 mb-1 shrink-0">
            <span>
              Question {qIndex + 1}/{worldQuestions.length}
            </span>
            <span>{progressPercent}%</span>
          </div>
          <div className="w-full h-2.5 bg-purple-950/80 rounded-full mb-4 overflow-hidden border border-purple-500/20 shrink-0">
            <div
              className="h-full bg-cyan-400 rounded-full transition-all duration-300 shadow-[0_0_14px_rgba(56,189,248,0.85)]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {isGameOver ? (
            <div className="w-full my-auto flex flex-col items-center justify-center gap-4 py-6 shrink-0 fade-in-up">
              <span className="text-6xl sm:text-7xl drop-shadow-lg">🥺</span>
              <h3 className="font-display font-900 text-rose-500 text-3xl sm:text-4xl">
                Out of Hearts!
              </h3>
              <p className="font-extrabold text-slate-200 text-sm sm:text-base max-w-lg text-center leading-relaxed">
                Robo-Calc says: "No worries! Practice builds math superpowers. Try again to master this world!"
              </p>

              <div className="flex items-center gap-4 mt-2">
                <button
                  onClick={restartQuiz}
                  className="btn-gold font-display font-900 text-sm sm:text-base px-6 py-2.5 rounded-full flex items-center gap-2 shadow-lg cursor-pointer hover:scale-105 transition"
                >
                  <span>🔁</span>
                  <span>Retry World</span>
                </button>
                <button
                  onClick={() => handleExitWorld(0)}
                  className="bg-[#1c0d3a] hover:bg-[#2e175c] border border-purple-400/40 text-slate-200 font-display font-900 text-sm sm:text-base px-6 py-2.5 rounded-full flex items-center gap-2 shadow-md cursor-pointer transition"
                >
                  <span>🚪</span>
                  <span>Quit World</span>
                </button>
              </div>
            </div>
          ) : (
            <div
              className={`w-full flex ${
                qData.type === 'calculator'
                  ? 'flex-col md:flex-row items-center md:items-stretch gap-5'
                  : 'flex-col items-center gap-3.5'
              } flex-1 min-h-0`}
            >
              {/* Left / Main Question Column */}
              <div className="flex-1 w-full flex flex-col items-center gap-3.5">
                {/* Inner Dark Question Box */}
                <div className="w-full bg-[#0c0520] border-2 border-purple-400/30 rounded-3xl p-4 sm:p-5 flex flex-col items-center relative shadow-inner">
                  <div className="bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 font-display font-900 text-xs px-5 py-1 rounded-full shadow-[0_0_18px_rgba(250,204,21,0.7)] absolute -top-3.5 tracking-wider uppercase">
                    {qData.type === 'calculator'
                      ? '🧮 CALCULATOR CHALLENGE'
                      : qData.type === 'numeric'
                      ? '✍️ TYPE YOUR ANSWER'
                      : '✦ CHOOSE BEST ANSWER'}
                  </div>

                  {/* Visual Aid */}
                  <div className="my-2 shrink-0">
                    <OperationDiagram visual={qData.visual} />
                  </div>

                  {/* Question Text */}
                  <p className="font-display font-900 text-white text-lg sm:text-2xl max-w-3xl text-center leading-snug mt-1">
                    {qData.questionText}
                  </p>

                  {/* Replay Audio & Hint Controls */}
                  <div className="flex items-center gap-2.5 mt-3">
                    <button
                      type="button"
                      onClick={handleReplayQuestion}
                      className="bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-400/50 text-cyan-200 font-display font-900 text-xs px-3.5 py-1.5 rounded-full cursor-pointer transition"
                    >
                      🔊 Read Aloud
                    </button>
                    <button
                      type="button"
                      onClick={handleToggleHint}
                      className="bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-200 font-display font-900 text-xs px-3.5 py-1.5 rounded-full cursor-pointer transition"
                    >
                      💡 {showHint ? 'Hide Hint' : 'Hint'}
                    </button>
                  </div>

                  {showHint && (
                    <div className="mt-3 p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold w-full text-center fade-in-up">
                      💡 {qData.hint}
                    </div>
                  )}
                </div>

                {/* Answer Area by Type */}
                {qData.type === 'mcq' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                    {shuffledMcq.map((opt, idx) => {
                      let btnStyle =
                        'bg-[#14082e]/95 border-2 border-purple-400/30 text-white hover:border-cyan-400 hover:bg-[#1f0f45]';
                      if (selectedOpt != null) {
                        if (normalizeAnswer(opt) === normalizeAnswer(qData.correctAnswer)) {
                          btnStyle =
                            'bg-emerald-600 text-white border-2 border-emerald-300 font-900 shadow-[0_0_20px_rgba(52,211,153,0.65)] scale-[1.02]';
                        } else if (opt === selectedOpt) {
                          btnStyle =
                            'bg-rose-600 text-white border-2 border-rose-300 font-900 animate-shake';
                        } else {
                          btnStyle =
                            'bg-[#100724]/40 border-2 border-white/10 text-slate-400 opacity-40';
                        }
                      }

                      return (
                        <button
                          key={idx}
                          disabled={selectedOpt != null}
                          onClick={() => submitAnswer(opt, opt)}
                          className={`py-3.5 sm:py-4 px-5 rounded-2xl font-display font-900 text-base sm:text-lg transition-all duration-200 cursor-pointer text-center shadow-lg ${btnStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                )}

                {(qData.type === 'numeric' || qData.type === 'calculator') && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (typedAnswer.trim()) submitAnswer(typedAnswer);
                    }}
                    className="w-full flex flex-col sm:flex-row items-center justify-center gap-3"
                  >
                    <input
                      type="text"
                      inputMode="numeric"
                      value={typedAnswer}
                      onChange={(e) => setTypedAnswer(e.target.value)}
                      placeholder={
                        qData.type === 'calculator'
                          ? 'Compute on calculator or type answer'
                          : 'Type your answer...'
                      }
                      className="w-full sm:w-64 bg-[#0c0520] border-2 border-cyan-400/60 rounded-2xl px-5 py-3 text-white font-mono font-black text-xl text-center outline-none focus:border-amber-400 shadow-inner"
                    />
                    <button
                      type="submit"
                      disabled={!typedAnswer.trim() || popupState != null}
                      className="btn-gold text-base font-900 px-8 py-3 rounded-full cursor-pointer disabled:opacity-40"
                    >
                      Check Answer ✨
                    </button>
                  </form>
                )}
              </div>

              {/* Right Column: On-Screen Simple Calculator for Calculator Questions */}
              {qData.type === 'calculator' && (
                <div className="flex flex-col items-center justify-center shrink-0">
                  <SimpleCalculator
                    compact
                    resetSignal={calcReset}
                    onUseResult={(val) => setTypedAnswer(val)}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
