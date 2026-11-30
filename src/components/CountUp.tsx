import { useLayoutEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

const STAT = /^(\d+(?:\.\d+)?)(.*)$/;

type Parsed = { target: number; suffix: string; decimals: number };

/** "620ms", "8+", "1.8s", "2016" → number plus the trailing unit. */
function parseStat(value: string): Parsed | null {
  const match = STAT.exec(value.trim());
  if (!match) return null;
  const digits = match[1];
  const decimals = digits.includes(".") ? digits.length - digits.indexOf(".") - 1 : 0;
  return { target: Number(digits), suffix: match[2], decimals };
}

function format(n: number, parsed: Parsed) {
  const shown = parsed.decimals > 0 ? n.toFixed(parsed.decimals) : String(Math.round(n));
  return `${shown}${parsed.suffix}`;
}

/**
 * Counts a stat up from zero once it enters the viewport.
 * The final string stays in the accessibility tree and reserves the width.
 */
const CountUp = ({ value, delay = 0 }: { value: string; delay?: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [text, setText] = useState(() => {
    const parsed = parseStat(value);
    return parsed ? format(0, parsed) : value;
  });

  useLayoutEffect(() => {
    const parsed = parseStat(value);
    if (!parsed || reduce) {
      setText(value);
      return;
    }
    if (!inView) return;

    let frame = 0;
    let start: number | null = null;
    const duration = 1500;
    const delayMs = delay * 1000;

    const tick = (now: number) => {
      if (start === null) start = now;
      const elapsed = now - start - delayMs;
      if (elapsed < 0) {
        frame = requestAnimationFrame(tick);
        return;
      }
      const t = Math.min(1, elapsed / duration);
      // Ease-out quart: climbs quickly, then settles on the final digit.
      const eased = 1 - (1 - t) ** 4;
      setText(t === 1 ? value : format(parsed.target * eased, parsed));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [delay, inView, reduce, value]);

  return (
    <span ref={ref} className="inline-grid">
      <span className="invisible col-start-1 row-start-1" aria-hidden>
        {value}
      </span>
      <span className="col-start-1 row-start-1" aria-hidden>
        {text}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
};

export default CountUp;
