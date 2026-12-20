"use client";

import { useEffect, useRef, useState } from "react";

const EVERY_MS = 6000;

/**
 * Product slides with autoplay, arrows, swipe and thumbnails. Slides are rendered on the server and
 * only shown/hidden here. Autoplay stops on hover, focus, the pause button and reduced motion.
 * @param {{ label: string, slides: React.ReactNode[], thumbs: { name: string, node: React.ReactNode }[] }} props
 */
export function HeroCarousel({ slides, thumbs, label }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const touch = useRef(0);
  const n = slides.length;
  const go = (i) => setActive((i + n) % n);
  const running = !paused && !held && n > 1;

  useEffect(() => {
    if (!running || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t = setInterval(() => document.hidden || setActive((i) => (i + 1) % n), EVERY_MS);
    return () => clearInterval(t);
  }, [running, active, n]);

  const button = (label, d, onClick) => (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="inline-flex size-11 items-center justify-center rounded-full bg-white text-ink shadow-md transition-colors duration-200 hover:bg-primary hover:text-primary-ink"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
      </svg>
    </button>
  );
  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      className="relative"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      onTouchStart={(e) => {
        touch.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 60) go(active + (dx < 0 ? 1 : -1));
      }}
    >
      <div className="grid">
        {slides.map((slide, i) => (
          <div
            key={thumbs[i].name}
            className="hero-slide"
            data-on={i === active}
            inert={i !== active}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}: ${thumbs[i].name}`}
          >
            {slide}
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="container-site flex items-center gap-4 pb-6 md:pb-8">
          <ul
            className="no-scrollbar flex flex-1 gap-2.5 overflow-x-auto py-1"
            aria-label="Choose a product"
            onTouchStart={(e) => e.stopPropagation()}
            onTouchEnd={(e) => e.stopPropagation()}
          >
            {thumbs.map((t, i) => (
              <li key={t.name} className="shrink-0">
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show ${t.name}`}
                  aria-current={i === active ? "true" : undefined}
                  className="relative flex overflow-hidden rounded-2xl bg-white/60 p-1.5 transition-[background-color,box-shadow] duration-300 hover:bg-white aria-[current]:bg-white aria-[current]:shadow-[inset_0_0_0_1px_rgb(0_0_0/0.12)]"
                >
                  <span className="relative size-12 overflow-hidden rounded-xl md:size-14">{t.node}</span>
                  {i === active && running ? <span aria-hidden="true" className="hero-progress" /> : null}
                </button>
              </li>
            ))}
          </ul>
          <div className="hidden shrink-0 gap-2 sm:flex">
            {button("Previous product", "m15 18-6-6 6-6", () => go(active - 1))}
            {button(paused ? "Play slides" : "Pause slides", paused ? "M7 4v16l13-8z" : "M8 5v14M16 5v14", () => setPaused((p) => !p))}
            {button("Next product", "m9 18 6-6-6-6", () => go(active + 1))}
          </div>
        </div>
      </div>
    </div>
  );
}
