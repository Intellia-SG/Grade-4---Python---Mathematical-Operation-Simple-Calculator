import React, { useState, useEffect } from 'react';

/**
 * Interactive Grade 4 Simple Calculator
 * Implements true C (Clear All) vs CE (Clear Entry) semantics,
 * sequential simple-calculator evaluation, key tour highlighting,
 * and optional "Use Result" callback for Practice & Lab challenges.
 */
export function SimpleCalculator({
  compact = false,
  highlightedKey = null,
  onKeyInspect = null,
  onUseResult = null,
  onResultChange = null,
  resetSignal = 0
}) {
  const [display, setDisplay] = useState('0');
  const [storedValue, setStoredValue] = useState(null);
  const [pendingOp, setPendingOp] = useState(null);
  const [justEvaluated, setJustEvaluated] = useState(false);
  const [waitingForNext, setWaitingForNext] = useState(false);
  const [tape, setTape] = useState('');

  useEffect(() => {
    setDisplay('0');
    setStoredValue(null);
    setPendingOp(null);
    setJustEvaluated(false);
    setWaitingForNext(false);
    setTape('');
  }, [resetSignal]);

  const notifyResult = (val) => {
    if (onResultChange) onResultChange(val);
  };

  const formatNum = (n) => {
    if (!Number.isFinite(n)) return 'Error';
    const rounded = Math.round(n * 1e6) / 1e6;
    return String(rounded);
  };

  const compute = (a, b, op) => {
    switch (op) {
      case '+':
        return a + b;
      case '−':
        return a - b;
      case '×':
        return a * b;
      case '÷':
        return b === 0 ? NaN : a / b;
      default:
        return b;
    }
  };

  const pressDigit = (d) => {
    if (onKeyInspect) onKeyInspect(d);
    if (display === 'Error') {
      setDisplay(d === '.' ? '0.' : d);
      setStoredValue(null);
      setPendingOp(null);
      setJustEvaluated(false);
      setWaitingForNext(false);
      setTape('');
      return;
    }
    if (waitingForNext || justEvaluated) {
      const next = d === '.' ? '0.' : d;
      setDisplay(next);
      setWaitingForNext(false);
      if (justEvaluated) {
        setStoredValue(null);
        setPendingOp(null);
        setTape('');
        setJustEvaluated(false);
      }
      notifyResult(next);
      return;
    }
    if (d === '.' && display.includes('.')) return;
    if (display.length >= 10) return;
    const next = display === '0' && d !== '.' ? d : display + d;
    setDisplay(next);
    notifyResult(next);
  };

  const pressOp = (op) => {
    if (onKeyInspect) onKeyInspect(op);
    if (display === 'Error') return;
    const current = parseFloat(display);

    if (storedValue !== null && pendingOp && !waitingForNext) {
      const res = compute(storedValue, current, pendingOp);
      const formatted = formatNum(res);
      setDisplay(formatted);
      if (formatted === 'Error') {
        setStoredValue(null);
        setPendingOp(null);
        setTape('Cannot divide by 0');
      } else {
        setStoredValue(res);
        setPendingOp(op);
        setTape(`${formatted} ${op}`);
        notifyResult(formatted);
      }
    } else {
      setStoredValue(current);
      setPendingOp(op);
      setTape(`${formatNum(current)} ${op}`);
    }
    setWaitingForNext(true);
    setJustEvaluated(false);
  };

  const pressEquals = () => {
    if (onKeyInspect) onKeyInspect('=');
    if (display === 'Error') return;
    if (storedValue === null || !pendingOp) {
      setJustEvaluated(true);
      notifyResult(display);
      return;
    }
    const current = parseFloat(display);
    const res = compute(storedValue, current, pendingOp);
    const formatted = formatNum(res);
    setTape(`${formatNum(storedValue)} ${pendingOp} ${formatNum(current)} =`);
    setDisplay(formatted);
    setStoredValue(null);
    setPendingOp(null);
    setWaitingForNext(false);
    setJustEvaluated(true);
    notifyResult(formatted);
  };

  const pressClearAll = () => {
    if (onKeyInspect) onKeyInspect('C');
    setDisplay('0');
    setStoredValue(null);
    setPendingOp(null);
    setJustEvaluated(false);
    setWaitingForNext(false);
    setTape('');
    notifyResult('0');
  };

  const pressClearEntry = () => {
    if (onKeyInspect) onKeyInspect('CE');
    setDisplay('0');
    setWaitingForNext(false);
    notifyResult('0');
  };

  const pressBackspace = () => {
    if (onKeyInspect) onKeyInspect('⌫');
    if (justEvaluated || waitingForNext || display === 'Error') return;
    const next = display.length > 1 ? display.slice(0, -1) : '0';
    setDisplay(next);
    notifyResult(next);
  };

  const isHL = (key) => {
    if (!highlightedKey) return false;
    if (highlightedKey === '0-9' && /^[0-9.]$/.test(key)) return true;
    if (highlightedKey === 'ops' && ['+', '−', '×', '÷'].includes(key)) return true;
    return highlightedKey === key;
  };

  const keyClass = (key, variant = 'num') => {
    const base = compact
      ? 'h-9 sm:h-10 rounded-xl font-display font-900 text-sm sm:text-base transition-all duration-150 cursor-pointer flex items-center justify-center shadow-md active:scale-95 select-none '
      : 'h-11 sm:h-12 rounded-xl font-display font-900 text-base sm:text-lg transition-all duration-150 cursor-pointer flex items-center justify-center shadow-md active:scale-95 select-none ';

    let palette = '';
    if (variant === 'clear') {
      palette = 'bg-rose-600/90 hover:bg-rose-500 text-white border border-rose-300/40';
    } else if (variant === 'ce') {
      palette = 'bg-amber-500/90 hover:bg-amber-400 text-slate-950 border border-amber-200/50';
    } else if (variant === 'op') {
      palette = 'bg-cyan-500/25 hover:bg-cyan-500/40 text-cyan-200 border border-cyan-400/50';
    } else if (variant === 'eq') {
      palette = 'bg-gradient-to-r from-amber-400 to-yellow-300 hover:brightness-110 text-slate-950 border border-yellow-200 shadow-[0_0_16px_rgba(250,204,21,0.45)]';
    } else {
      palette = 'bg-[#1d1145] hover:bg-[#2a1961] text-white border border-purple-400/30';
    }

    const ring = isHL(key)
      ? ' ring-4 ring-amber-300 shadow-[0_0_20px_rgba(250,204,21,0.9)] scale-105 z-10'
      : '';

    return base + palette + ring;
  };

  return (
    <div
      className={`bg-[#11072c]/95 border-2 border-purple-400/45 rounded-2xl ${
        compact ? 'p-3 w-full max-w-[270px]' : 'p-4 w-full max-w-[310px]'
      } shadow-2xl flex flex-col gap-2.5 shrink-0`}
    >
      {/* Calculator LCD Display */}
      <div className="bg-[#070316] border-2 border-cyan-400/40 rounded-xl px-3.5 py-2.5 text-right shadow-inner">
        <div className="text-[11px] sm:text-xs font-mono font-bold text-cyan-300/80 min-h-[16px] truncate">
          {tape || 'READY'}
        </div>
        <div
          className={`font-mono font-black text-amber-300 tabular-nums truncate ${
            compact ? 'text-2xl' : 'text-3xl'
          }`}
        >
          {display}
        </div>
      </div>

      {/* Keypad Grid */}
      <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
        <button type="button" onClick={pressClearAll} className={keyClass('C', 'clear')} title="Clear All">
          C
        </button>
        <button type="button" onClick={pressClearEntry} className={keyClass('CE', 'ce')} title="Clear Entry">
          CE
        </button>
        <button type="button" onClick={pressBackspace} className={keyClass('⌫', 'op')} title="Backspace">
          ⌫
        </button>
        <button type="button" onClick={() => pressOp('÷')} className={keyClass('÷', 'op')}>
          ÷
        </button>

        {['7', '8', '9'].map((d) => (
          <button key={d} type="button" onClick={() => pressDigit(d)} className={keyClass(d)}>
            {d}
          </button>
        ))}
        <button type="button" onClick={() => pressOp('×')} className={keyClass('×', 'op')}>
          ×
        </button>

        {['4', '5', '6'].map((d) => (
          <button key={d} type="button" onClick={() => pressDigit(d)} className={keyClass(d)}>
            {d}
          </button>
        ))}
        <button type="button" onClick={() => pressOp('−')} className={keyClass('−', 'op')}>
          −
        </button>

        {['1', '2', '3'].map((d) => (
          <button key={d} type="button" onClick={() => pressDigit(d)} className={keyClass(d)}>
            {d}
          </button>
        ))}
        <button type="button" onClick={() => pressOp('+')} className={keyClass('+', 'op')}>
          +
        </button>

        <button type="button" onClick={() => pressDigit('0')} className={`col-span-2 ${keyClass('0')}`}>
          0
        </button>
        <button type="button" onClick={() => pressDigit('.')} className={keyClass('.')}>
          .
        </button>
        <button type="button" onClick={pressEquals} className={keyClass('=', 'eq')}>
          =
        </button>
      </div>

      {/* Optional Use Result Button */}
      {onUseResult && (
        <button
          type="button"
          onClick={() => onUseResult(display)}
          disabled={display === 'Error'}
          className="w-full bg-emerald-500/90 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 font-display font-900 text-xs sm:text-sm py-2 rounded-xl transition cursor-pointer shadow-md"
        >
          ✓ Use Calculator Result ({display})
        </button>
      )}
    </div>
  );
}
