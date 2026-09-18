import React from 'react';
import { motion } from 'motion/react';

interface TitleRevealProps {
  currentTime: number; // 0 to 8 seconds
}

export const TitleReveal: React.FC<TitleRevealProps> = ({ currentTime }) => {
  // Title reveal timeline:
  // Starts fading in at 4.0s
  // Fully stationary and revealed by 5.5s
  // Remains fully visible through 8.0s
  const isVisible = currentTime >= 4.0;
  
  // Calculate relative progress from 4.0s to 5.4s (0.0 to 1.0)
  const revealProgress = Math.max(0, Math.min(1, (currentTime - 4.0) / 1.4));

  if (!isVisible) return null;

  return (
    <div
      id="character-title-overlay"
      className="absolute left-8 sm:left-14 md:left-20 top-1/2 -translate-y-1/2 z-20 pointer-events-none select-none max-w-sm sm:max-w-md"
      style={{
        opacity: revealProgress,
        transform: `translateY(-50%) translateX(${(1 - revealProgress) * -16}px)`,
        transition: 'opacity 0.2s ease-out, transform 0.2s ease-out',
      }}
    >
      {/* Formal Ministry / Agency Department Seal Bar */}
      <div className="flex items-center gap-2 mb-3">
        <div className="h-px w-8 bg-neutral-900 dark:bg-neutral-100" />
        <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-800 font-sans-clean font-semibold">
          PERSONNEL DESIGNATION
        </span>
        <div className="h-px w-16 bg-neutral-900/30" />
      </div>

      {/* Primary Name: ELIZABETH (Largest Text) */}
      <h1
        id="character-name"
        className="font-cinzel text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[0.14em] text-neutral-950 leading-none drop-shadow-[0_2px_4px_rgba(255,255,255,0.9)]"
      >
        ELIZABETH
      </h1>

      {/* Thin formal geometric divider */}
      <div className="w-24 h-[1.5px] bg-neutral-900 my-3.5" />

      {/* Designation: Director of JHDD (Smaller Text) */}
      <h2
        id="character-role"
        className="font-sans-clean text-lg sm:text-xl md:text-2xl font-semibold tracking-[0.08em] text-neutral-900 drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]"
      >
        Director of JHDD
      </h2>

      {/* Supporting Text: Japan Human Defense Department (Smallest Text) */}
      <p
        id="character-organization"
        className="font-sans-clean text-xs sm:text-sm tracking-[0.18em] uppercase text-neutral-700 font-medium mt-1 drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]"
      >
        Japan Human Defense Department
      </p>

      {/* Department Classification Badge */}
      <div className="mt-4 inline-flex items-center gap-2 px-2.5 py-1 border border-neutral-900/40 bg-neutral-100/80 backdrop-blur-[2px] text-[10px] font-sans-clean tracking-wider text-neutral-800 uppercase font-medium">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-neutral-900" />
        DIRECTOR GENERAL • LEVEL-1 CLEARANCE
      </div>
    </div>
  );
};
