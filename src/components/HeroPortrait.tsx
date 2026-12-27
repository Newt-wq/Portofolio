"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    src: "/image.png",
    alt: "Muhammad Ariel Dien — Portrait",
    label: "Portrait",
  },
  {
    src: "/ular.png",
    alt: "Muhammad Ariel Dien — 3D Chrome & Python",
    label: "3D Chrome",
  },
];

export default function HeroPortrait() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 10,
      rotateY: x * 10,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setIsPaused(false);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex w-full max-w-[400px] items-center justify-center perspective-[1000px]"
    >
      <div
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="relative w-full"
      >
        {/* Clean white studio frame behind the transparent cutouts */}
        <div className="group relative overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-gradient-to-b from-white via-zinc-50/70 to-zinc-100/90 pt-6 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.08)]">
          {/* Subtle architectural halo */}
          <div className="pointer-events-none absolute inset-x-8 top-8 h-64 rounded-full bg-white blur-2xl" />

          {/* Stacked crossfade slides */}
          <div className="relative z-10 aspect-square w-full">
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={slide.src}
                  className={`absolute inset-0 flex items-end justify-center transition-all duration-700 ease-out ${
                    isActive
                      ? "scale-100 opacity-100"
                      : "pointer-events-none scale-[0.97] opacity-0"
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    width={460}
                    height={460}
                    priority={idx === 0}
                    className="h-full w-[92%] select-none object-contain object-bottom drop-shadow-[0_14px_24px_rgba(0,0,0,0.08)]"
                  />
                </div>
              );
            })}
          </div>

          {/* Slide controls */}
          <div className="absolute inset-x-4 bottom-4 z-20 flex items-center justify-between">
            <div className="flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white/90 px-2.5 py-1.5 shadow-xs backdrop-blur-md">
              {slides.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show ${slide.label}`}
                  className={`flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium transition-all ${
                    idx === activeIndex
                      ? "bg-zinc-900 text-white"
                      : "text-zinc-500 hover:text-zinc-900"
                  }`}
                >
                  {slide.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photo"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200/90 bg-white/90 text-zinc-700 shadow-xs backdrop-blur-md transition-colors hover:border-zinc-900 hover:text-zinc-950"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photo"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200/90 bg-white/90 text-zinc-700 shadow-xs backdrop-blur-md transition-colors hover:border-zinc-900 hover:text-zinc-950"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Floating minimal white badges */}
        <div className="animate-float-slow absolute -left-3 top-10 z-20 hidden rounded-2xl border border-zinc-200/90 bg-white/95 px-3.5 py-2 shadow-sm backdrop-blur-md sm:block">
          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-zinc-400">
            Focus
          </p>
          <p className="text-xs font-semibold text-zinc-900">
            Web, Flutter & UI/UX
          </p>
        </div>

        <div className="animate-float-slow-delayed absolute -right-3 bottom-16 z-20 hidden rounded-2xl border border-zinc-200/90 bg-white/95 px-3.5 py-2 shadow-sm backdrop-blur-md sm:block">
          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-zinc-400">
            Based in
          </p>
          <p className="text-xs font-semibold text-zinc-900">
            Jakarta Selatan, ID
          </p>
        </div>
      </div>
    </div>
  );
}
