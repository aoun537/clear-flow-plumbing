"use client";

import { useId, useState } from "react";
import Image from "next/image";

interface BeforeAfterProps {
  beforeSrc: string;
  afterSrc: string;
  /** Describe the job, e.g. "Bathroom renovation in Redland". */
  alt: string;
  className?: string;
}

/**
 * Before/after image comparison slider.
 *
 * Accessibility: the control is a real <input type="range">, so it works with
 * keyboard arrows and screen readers for free. The visual handle is decorative
 * and rendered underneath the (transparent) input.
 */
export function BeforeAfter({
  beforeSrc,
  afterSrc,
  alt,
  // The caller owns positioning. This must NOT hardcode `relative`: Tailwind
  // emits `.relative` after `.absolute`, so a caller passing `absolute inset-0`
  // would lose, `inset-0` would stop sizing the box, and it would collapse to
  // zero height with no images visible.
  className = "relative w-full h-full",
}: BeforeAfterProps) {
  const [position, setPosition] = useState(50);
  const labelId = useId();

  return (
    <div
      className={`overflow-hidden select-none ${className}`}
      data-before-after
    >
      {/* After (the finished result) sits underneath, fully visible. */}
      <Image
        src={afterSrc}
        alt={`${alt} — after`}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />

      {/* Before is clipped from the right edge according to the slider. */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={beforeSrc}
          alt={`${alt} — before`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      {/* Divider line + grip. Decorative: the range input below is the control. */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.5)] pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-lg flex items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4 text-ink"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 18-6-6 6-6" />
            <path d="m9 6 6 6-6 6" transform="translate(6)" />
          </svg>
        </div>
      </div>

      {/* Corner labels */}
      <span className="absolute top-3 left-3 px-2 py-1 rounded-md bg-black/60 text-white text-[11px] font-semibold uppercase tracking-wide pointer-events-none">
        Before
      </span>
      <span className="absolute top-3 right-3 px-2 py-1 rounded-md bg-brand text-brand-foreground text-[11px] font-semibold uppercase tracking-wide pointer-events-none">
        After
      </span>

      <label htmlFor={labelId} className="sr-only">
        {alt}: drag to compare before and after
      </label>
      <input
        id={labelId}
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-valuetext={`${position}% revealed`}
        className="absolute inset-0 w-full h-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
