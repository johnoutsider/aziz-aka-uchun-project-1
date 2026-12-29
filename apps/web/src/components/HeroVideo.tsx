"use client";

import { useEffect, useRef, useState } from "react";

export type HeroClip = { src: string; label: string; seconds: number; pos?: string };

type Props = { clips: HeroClip[]; pauseLabel: string; playLabel: string };

/**
 * Bosh ekran foni: bir nechta video navbat bilan almashadi.
 * Keyingi video faqat navbati yaqinlashganda yuklanadi; harakatni kamaytirish yoqilgan bo‘lsa o‘ynamaydi.
 */
export function HeroVideo({ clips, pauseLabel, playLabel }: Props) {
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const [index, setIndex] = useState(0);
  const [seen, setSeen] = useState(1);
  const [paused, setPaused] = useState(false);

  // Sahifa tepasida sarlavha shaffof, pastga tushganda oddiy holatga qaytadi
  useEffect(() => {
    const root = document.documentElement;
    const onScroll = () => root.classList.toggle("scrolled", window.scrollY > 24);
    // Boshqa sahifaga o‘tilganda bosh sahifa DOMda yashirin qolishi mumkin, shuning uchun holat sinf bilan belgilanadi
    root.classList.remove("inner");
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      root.classList.remove("scrolled");
      root.classList.add("inner");
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  useEffect(() => {
    refs.current.forEach((video, i) => {
      if (!video) return;
      if (i === index && !paused) void video.play().catch(() => {});
      else video.pause();
    });
  }, [index, paused, seen]);

  function go(next: number) {
    const video = refs.current[next];
    if (video && next !== index) video.currentTime = 0;
    setSeen((s) => Math.max(s, next + 1));
    setIndex(next);
  }

  const label = paused ? playLabel : pauseLabel;

  return (
    <>
      <div className="vhero-media" aria-hidden="true">
        {clips.map((clip, i) => (
          <video
            key={clip.src}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={i === index ? "on" : ""}
            style={clip.pos ? { objectPosition: clip.pos } : undefined}
            src={i < seen || i === index + 1 ? clip.src : undefined}
            muted
            playsInline
            autoPlay={i === 0}
            preload="auto"
            onEnded={() => go((i + 1) % clips.length)}
          />
        ))}
      </div>
      <div className="vhero-nav">
        <button className="vhero-toggle" onClick={() => setPaused((p) => !p)} aria-label={label} title={label}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h4v14H7zM13 5h4v14h-4z" />}
          </svg>
        </button>
        {clips.map((clip, i) => (
          <button key={clip.src} className={`vhero-tab ${i === index ? "on" : ""}`} onClick={() => go(i)}>
            <span className="bar">
              {i === index && (
                <i
                  key={index}
                  style={{ animationDuration: `${clip.seconds}s`, animationPlayState: paused ? "paused" : "running" }}
                />
              )}
            </span>
            <span className="lbl">{clip.label}</span>
          </button>
        ))}
      </div>
    </>
  );
}
