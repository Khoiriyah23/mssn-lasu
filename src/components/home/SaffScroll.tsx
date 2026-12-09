"use client";

import { cubicBezier, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const ease = cubicBezier(0.22, 1, 0.36, 1);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const range = (p: number, start: number, end: number) => clamp01((p - start) / (end - start));

/** 13 places in the row. Index GAP is the place kept open for the visitor. */
const GAP = 9;
/** sx/sy: scattered offset from the dot's place in the row (vw / vh). d: arrival delay (0–1). */
// Scattered positions sit to the right of the headline (≈70–94vw), so dots arrive from that side.
const DOTS = [
  { sx: 37, sy: -40, d: 0.2 },
  { sx: 50, sy: -55, d: 0.6 },
  { sx: 36, sy: -18, d: 0.1 },
  { sx: 50, sy: -30, d: 0.8 },
  { sx: 35, sy: -50, d: 0.4 },
  { sx: 22, sy: -8, d: 0 },
  { sx: 36, sy: -42, d: 0.7 },
  { sx: 41, sy: -14, d: 0.3 },
  { sx: 19, sy: -28, d: 0.9 },
  { sx: 0, sy: 0, d: 0 },
  { sx: 24, sy: -22, d: 0.5 },
  { sx: 27, sy: -48, d: 0.15 },
  { sx: 13, sy: -6, d: 0.65 },
];

function applyProgress(
  p: number,
  dots: (HTMLSpanElement | null)[],
  lineA: HTMLElement | null,
  lineB: HTMLElement | null,
) {
  dots.forEach((el, i) => {
    if (!el) return;
    if (i === GAP) {
      el.style.opacity = String(range(p, 0.6, 0.7));
      return;
    }
    const { sx, sy, d } = DOTS[i];
    const t = ease(range(p, 0.1 + d * 0.12, 0.5 + d * 0.12));
    const s = 1 - t;
    el.style.transform = `translate(${sx * s}vw, ${sy * s}vh)`;
    el.style.opacity = String(0.5 + 0.5 * t);
  });

  // Beat 2: Line A rises in, holds, leaves
  if (lineA) {
    const inA = range(p, 0.18, 0.26);
    const outA = range(p, 0.46, 0.54);
    lineA.style.opacity = String(inA * (1 - outA));
    lineA.style.transform = `translateY(${(1 - inA) * 16 - outA * 16}px)`;
  }

  // Beat 3: Line B arrives with the finished row and holds to the end
  if (lineB) {
    const inB = range(p, 0.6, 0.7);
    lineB.style.opacity = String(inB);
    lineB.style.transform = `translateY(${(1 - inB) * 16}px)`;
  }
}

function clearStyles(els: (HTMLElement | null)[]) {
  els.forEach((el) => {
    if (!el) return;
    el.style.transform = "";
    el.style.opacity = "";
  });
}

type Props = { intro: ReactNode; lineA: string; lineB: string };

export function SaffScroll({ intro, lineA, lineB }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const lineARef = useRef<HTMLParagraphElement>(null);
  const lineBRef = useRef<HTMLParagraphElement>(null);
  const [enabled, setEnabled] = useState(false);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  // Scroll story only on desktop with motion allowed; everyone else gets the formed row.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (enabled) {
      applyProgress(scrollYProgress.get(), dotRefs.current, lineARef.current, lineBRef.current);
    } else {
      clearStyles([...dotRefs.current, lineARef.current, lineBRef.current]);
    }
  }, [enabled, scrollYProgress]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (enabled) applyProgress(p, dotRefs.current, lineARef.current, lineBRef.current);
  });

  return (
    <section ref={sectionRef} className="relative bg-ink text-sand lg:motion-safe:h-[260vh]">
      <div className="saff-stage relative overflow-hidden px-6 pb-16 pt-14 md:px-12 lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:flex lg:motion-safe:h-svh lg:motion-safe:flex-col lg:motion-safe:pb-10 lg:motion-safe:pt-28">
        <div className="relative z-10 mx-auto w-full max-w-6xl">{intro}</div>

        <div className="relative mx-auto mt-16 w-full max-w-6xl lg:motion-safe:mt-auto lg:motion-safe:pt-8">
          <div aria-hidden="true" className="mx-auto flex max-w-md justify-between lg:max-w-xl">
            {DOTS.map((dot, i) =>
              i === GAP ? (
                <span
                  key={i}
                  ref={(el) => {
                    dotRefs.current[i] = el;
                  }}
                  className="saff-gap size-2.5 rounded-full border border-copper-light lg:size-3.5 lg:motion-safe:opacity-0"
                />
              ) : (
                <span
                  key={i}
                  ref={(el) => {
                    dotRefs.current[i] = el;
                  }}
                  style={{ "--sx": dot.sx, "--sy": dot.sy } as CSSProperties}
                  className="size-2.5 rounded-full bg-copper-light will-change-transform lg:size-3.5 lg:motion-safe:opacity-50 lg:motion-safe:[transform:translate(calc(var(--sx)*1vw),calc(var(--sy)*1vh))]"
                />
              ),
            )}
          </div>

          <div className="mt-8 grid gap-1 text-center font-display text-xl md:text-2xl lg:text-3xl">
            <p ref={lineARef} className="lg:motion-safe:opacity-0 lg:motion-safe:[grid-area:1/1]">
              {lineA}
            </p>
            <p ref={lineBRef} className="text-copper-light lg:motion-safe:opacity-0 lg:motion-safe:[grid-area:1/1]">
              {lineB}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}