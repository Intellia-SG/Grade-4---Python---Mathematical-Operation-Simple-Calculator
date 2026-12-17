import React from 'react';

/**
 * Visual diagram component for Practice Quiz questions (Grade 4 Operations & Calculator)
 */
export function OperationDiagram({ visual }) {
  if (!visual) return null;

  if (visual.kind === 'column') {
    return (
      <div className="bg-[#150b38] border-2 border-purple-400/35 rounded-2xl px-6 py-3 flex flex-col items-end font-mono font-black text-2xl sm:text-3xl text-white shadow-inner min-w-[160px]">
        <div className="tracking-widest text-cyan-200">{visual.a}</div>
        <div className="flex items-center justify-between w-full gap-4 border-b-2 border-amber-400/70 pb-1">
          <span className="text-amber-400">{visual.op}</span>
          <span className="tracking-widest text-cyan-200">{visual.b}</span>
        </div>
        <div className="text-amber-300 text-xl sm:text-2xl pt-1 tracking-widest">?</div>
      </div>
    );
  }

  if (visual.kind === 'equation') {
    return (
      <div className="bg-[#150b38] border-2 border-cyan-400/40 rounded-2xl px-6 py-3 shadow-inner flex items-center justify-center">
        <span className="font-mono font-black text-2xl sm:text-3xl text-amber-300 tracking-wide">
          {visual.expr}
        </span>
      </div>
    );
  }

  if (visual.kind === 'calc_screen') {
    return (
      <div className="bg-[#09041c] border-2 border-cyan-400/45 rounded-2xl px-5 py-2.5 shadow-inner flex flex-col items-end min-w-[220px]">
        <span className="text-xs font-mono font-bold text-cyan-300">{visual.tape}</span>
        <span className="text-2xl sm:text-3xl font-mono font-black text-amber-300 tabular-nums">
          {visual.screen}
        </span>
      </div>
    );
  }

  if (visual.kind === 'estimate') {
    return (
      <div className="bg-[#150b38] border-2 border-emerald-400/40 rounded-2xl px-5 py-2.5 shadow-inner flex flex-col items-center gap-1">
        <span className="text-xs font-display font-900 uppercase tracking-wider text-emerald-300">
          🎯 {visual.note}
        </span>
        <span className="font-mono font-black text-xl sm:text-2xl text-white">
          {visual.expr}
        </span>
      </div>
    );
  }

  if (visual.kind === 'steps') {
    return (
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <div className="bg-[#150b38] border border-cyan-400/45 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-mono font-black text-cyan-200">
          Step 1: {visual.step1}
        </div>
        <span className="text-amber-400 font-black text-lg">→</span>
        <div className="bg-[#150b38] border border-amber-400/45 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-mono font-black text-amber-300">
          Step 2: {visual.step2}
        </div>
      </div>
    );
  }

  return null;
}
