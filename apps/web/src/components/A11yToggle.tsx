"use client";

import { useState } from "react";

/** Maxsus rejim: 1-bosish shriftni kattalashtiradi, 2-bosish oq-qora qiladi, 3-bosish qaytaradi. */
export function A11yToggle({ label }: { label: string }) {
  const [mode, setMode] = useState(0);
  function next() {
    const m = (mode + 1) % 3;
    setMode(m);
    document.body.classList.toggle("big", m >= 1);
    document.body.classList.toggle("mono", m === 2);
  }
  return (
    <button className="icon-btn" onClick={next} title={label} aria-pressed={mode > 0}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
      <span>{label}</span>
    </button>
  );
}
