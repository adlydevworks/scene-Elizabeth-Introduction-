import React, { useMemo } from 'react';
import { TitleReveal } from './TitleReveal';
import elizabethGazeDown from '../assets/images/elizabeth_gaze_down_1789736450338.jpg';
import elizabethJhddScene from '../assets/images/elizabeth_jhdd_scene_1789736430061.jpg';

interface CinematicSceneProps {
  currentTime: number; // 0 to 8 seconds
  isLetterboxed: boolean;
  hasScreentone: boolean;
  hasGrain: boolean;
}

export const CinematicScene: React.FC<CinematicSceneProps> = ({
  currentTime,
  isLetterboxed,
  hasScreentone,
  hasGrain,
}) => {
  // Timeline calculation:
  // 0.00 to 8.00 seconds
  // Camera push-in: progresses smoothly from scale 1.000 to scale 1.075
  const pushInProgress = Math.max(0, Math.min(1, currentTime / 8.0));
  // Smooth cubic ease-out for camera push-in
  const easedPushIn = 1 - Math.pow(1 - pushInProgress, 1.8);
  const cameraScale = 1.0 + easedPushIn * 0.075;
  // Very subtle upward tilt pan as camera glides closer (center on eyes)
  const cameraTranslateY = -easedPushIn * 1.5;

  // Transition from gazing down (0:00-0:02) to raising gaze directly into camera (0:02-0:04)
  // Crossfade completes smoothly between 1.8s and 3.2s
  const gazeTransitionProgress = useMemo(() => {
    if (currentTime < 1.8) return 0;
    if (currentTime > 3.2) return 1;
    return (currentTime - 1.8) / 1.4;
  }, [currentTime]);

  // Subtle breathing / posture adjustment at 0:02–0:04
  const postureOffset = useMemo(() => {
    if (currentTime < 2.0) return 0;
    if (currentTime < 3.5) {
      const p = (currentTime - 2.0) / 1.5;
      return Math.sin(p * Math.PI) * -0.5; // slight straighten
    }
    return 0;
  }, [currentTime]);

  return (
    <div
      id="cinematic-viewport-container"
      className="relative w-full max-w-6xl mx-auto aspect-video bg-black overflow-hidden shadow-2xl rounded-sm border border-neutral-800"
    >
      {/* Visual Scene Stage with Push-In Transform */}
      <div
        id="camera-push-stage"
        className="relative w-full h-full will-change-transform"
        style={{
          transform: `scale(${cameraScale}) translateY(${cameraTranslateY + postureOffset}%)`,
          transformOrigin: '58% 44%', // Anchored slightly right-center toward Elizabeth's eye-line
          transition: 'transform 0.08s linear',
        }}
      >
        {/* Layer 1: Opening Still (Gaze Downward at Documents, 0:00 - 0:02) */}
        <img
          src={elizabethGazeDown}
          alt="Elizabeth Director of JHDD - Seinen Manga Opening Frame"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover grayscale contrast-115 brightness-95"
          style={{
            opacity: 1 - gazeTransitionProgress,
          }}
        />

        {/* Layer 2: Main Still (Direct Focused Gaze, Controlled Smile, Hand on Desk, 0:02 - 0:08) */}
        <img
          src={elizabethJhddScene}
          alt="Elizabeth Director of JHDD - Raising Gaze and Controlled Smile"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover grayscale contrast-115 brightness-95"
          style={{
            opacity: gazeTransitionProgress,
          }}
        />

        {/* Subtle Manga Contrast & Vignette Mask (Darkening room edges, soft daylight on face) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 56% 45%, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0.65) 100%)',
          }}
        />

        {/* Left-side subtle shadow gradient to provide pristine contrast for typography */}
        <div
          className="absolute inset-y-0 left-0 w-1/2 pointer-events-none"
          style={{
            background:
              'linear-gradient(to right, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.3) 45%, transparent 100%)',
            mixBlendMode: 'soft-light',
          }}
        />

        {/* Seinen Screentone / Halftone Dot Texture Layer */}
        {hasScreentone && (
          <div className="absolute inset-0 screentone-dots opacity-25 pointer-events-none mix-blend-multiply" />
        )}

        {/* Delicate Hand-Drawn Hatching Effect Layer */}
        {hasScreentone && (
          <div className="absolute inset-0 manga-hatch-pattern opacity-30 pointer-events-none mix-blend-multiply" />
        )}

        {/* Subtle 35mm / Manga Ink Film Grain */}
        {hasGrain && (
          <div className="absolute inset-0 film-grain pointer-events-none opacity-40 mix-blend-overlay" />
        )}
      </div>

      {/* Typography Overlay (0:04 - 0:08 on Left Side) */}
      <TitleReveal currentTime={currentTime} />

      {/* Timecode & Department Watermark Stamp (Anime broadcast / classified docket format) */}
      <div className="absolute top-4 right-5 z-20 flex items-center gap-3 text-neutral-800 text-[11px] font-mono select-none drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
        <div className="flex items-center gap-1.5 px-2 py-0.5 bg-neutral-100/90 border border-neutral-900/30">
          <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
          <span className="font-semibold tracking-wider">JHDD-SEC-01</span>
        </div>
        <span className="tracking-widest font-medium bg-neutral-100/80 px-1.5 py-0.5 border border-neutral-900/20">
          REC {Math.min(8.0, currentTime).toFixed(2)}s / 08.00s
        </span>
      </div>

      {/* Cinematic Letterbox Bars (Toggleable 2.39:1 Cinemascope style) */}
      {isLetterboxed && (
        <>
          <div
            id="letterbox-top"
            className="absolute top-0 left-0 right-0 h-[7%] bg-black z-30 pointer-events-none transition-all duration-300"
          />
          <div
            id="letterbox-bottom"
            className="absolute bottom-0 left-0 right-0 h-[7%] bg-black z-30 pointer-events-none transition-all duration-300"
          />
        </>
      )}

      {/* Phase Indicator Badge (0:00 Opening / 0:02 Gaze Shift / 0:04 Title Reveal / 0:06 Hold) */}
      <div className="absolute bottom-3 left-4 z-20 pointer-events-none">
        <div className="text-[10px] uppercase font-mono tracking-wider text-neutral-800 bg-white/80 backdrop-blur-xs px-2 py-0.5 border border-neutral-300/80 shadow-xs">
          {currentTime < 2.0
            ? 'PHASE 1: OPENING — QUIET EXECUTIVE OFFICE [0:00–0:02]'
            : currentTime < 4.0
            ? "PHASE 2: ELIZABETH'S GAZE SHIFT & SMILE [0:02–0:04]"
            : currentTime < 6.0
            ? 'PHASE 3: TITLE REVEAL — DIRECTOR OF JHDD [0:04–0:06]'
            : 'PHASE 4: FINAL MOMENT — AUTHORITY ESTABLISHED [0:06–0:08]'}
        </div>
      </div>
    </div>
  );
};
