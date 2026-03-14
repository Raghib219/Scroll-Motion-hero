"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: "58%", label: "Increase in pick up point use" },
  { value: "23%", label: "Decreased in customer phone calls" },
  { value: "27%", label: "Increase in pick up point use" },
  { value: "40%", label: "Decreased in customer phone calls" },
];

const letters = "W E L C O M E   I T Z F I Z Z".split("");

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const statsRef = useRef<(HTMLDivElement | null)[]>([]);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        lettersRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.04 }
      ).fromTo(
        statsRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.12 },
        "-=0.3"
      ).fromTo(
        carRef.current,
        { x: 200, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2, ease: "power4.out" },
        "-=0.8"
      );

      gsap.to(carRef.current, {
        x: -300,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      gsap.to(overlayRef.current, {
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "60% top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="relative w-full h-screen bg-[#0a0a0a] overflow-hidden flex flex-col justify-between px-8 md:px-16 py-10">
      <div ref={overlayRef} className="absolute inset-0 bg-black/60 opacity-0 z-10 pointer-events-none" />

      <nav className="relative z-20 flex items-center justify-between">
        <span className="text-white text-sm tracking-[0.3em] uppercase font-light">ITZFIZZ</span>
        <div className="flex gap-8">
          {["Services", "Work", "About", "Contact"].map((item) => (
            <a key={item} href="#" className="text-white/60 text-sm tracking-widest uppercase hover:text-white transition-colors duration-300">
              {item}
            </a>
          ))}
        </div>
      </nav>

      <div className="relative z-20 flex flex-col gap-6">
        <h1 className="flex flex-wrap gap-x-[0.15em] overflow-hidden">
          {letters.map((char, i) =>
            char === " " ? (
              <span key={i} className="w-4 md:w-6" />
            ) : (
              <span
                key={i}
                ref={(el) => { lettersRef.current[i] = el; }}
                className="inline-block text-white text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight opacity-0"
              >
                {char}
              </span>
            )
          )}
        </h1>

        <div className="flex flex-wrap gap-6 md:gap-10 mt-2">
          {stats.map((stat, i) => (
            <div
              key={i}
              ref={(el) => { statsRef.current[i] = el; }}
              className="opacity-0"
            >
              <p className="text-white text-2xl md:text-3xl font-semibold">{stat.value}</p>
              <p className="text-white/50 text-xs md:text-sm tracking-wide mt-1 max-w-[140px]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div
        ref={carRef}
        className="absolute right-0 bottom-0 w-[65%] md:w-[55%] opacity-0 z-0"
        style={{ transform: "translateX(200px)" }}
      >
        <svg viewBox="0 0 900 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto drop-shadow-2xl">
          <g opacity="0.95">
            <rect x="80" y="180" width="740" height="140" rx="30" fill="#1a1a2e" />
            <rect x="200" y="100" width="420" height="130" rx="24" fill="#16213e" />
            <rect x="220" y="115" width="180" height="100" rx="12" fill="#0f3460" opacity="0.8" />
            <rect x="415" y="115" width="190" height="100" rx="12" fill="#0f3460" opacity="0.8" />
            <rect x="225" y="120" width="170" height="90" rx="10" fill="#1a4a8a" opacity="0.5" />
            <rect x="420" y="120" width="180" height="90" rx="10" fill="#1a4a8a" opacity="0.5" />
            <circle cx="220" cy="320" r="55" fill="#111" stroke="#333" strokeWidth="8" />
            <circle cx="220" cy="320" r="35" fill="#1a1a1a" stroke="#444" strokeWidth="4" />
            <circle cx="220" cy="320" r="12" fill="#555" />
            <circle cx="680" cy="320" r="55" fill="#111" stroke="#333" strokeWidth="8" />
            <circle cx="680" cy="320" r="35" fill="#1a1a1a" stroke="#444" strokeWidth="4" />
            <circle cx="680" cy="320" r="12" fill="#555" />
            <rect x="80" y="270" width="60" height="20" rx="6" fill="#e63946" opacity="0.9" />
            <rect x="760" y="270" width="60" height="20" rx="6" fill="#e63946" opacity="0.9" />
            <rect x="82" y="272" width="56" height="16" rx="5" fill="#ff6b6b" opacity="0.6" />
            <rect x="762" y="272" width="56" height="16" rx="5" fill="#ff6b6b" opacity="0.6" />
            <rect x="100" y="200" width="700" height="8" rx="4" fill="#ffffff" opacity="0.04" />
            <path d="M200 180 Q250 160 300 180" stroke="#ffffff" strokeWidth="1" opacity="0.1" fill="none" />
          </g>
        </svg>
      </div>

      <div className="relative z-20 flex items-center justify-between">
        <p className="text-white/30 text-xs tracking-[0.2em] uppercase">Scroll to explore</p>
        <div className="flex items-center gap-2">
          <div className="w-8 h-[1px] bg-white/20" />
          <span className="text-white/30 text-xs">01 / 04</span>
        </div>
      </div>
    </div>
  );
}
