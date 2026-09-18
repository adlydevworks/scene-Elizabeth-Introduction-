/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { CinematicScene } from './components/CinematicScene';
import { TimelineControls } from './components/TimelineControls';
import { ReferenceInspectorModal } from './components/ReferenceInspectorModal';
import { soundEngine } from './utils/audioEngine';
import { Shield, Sparkles } from 'lucide-react';

export default function App() {
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speed, setSpeed] = useState<number>(1.0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.65);
  const [isLetterboxed, setIsLetterboxed] = useState<boolean>(true);
  const [hasScreentone, setHasScreentone] = useState<boolean>(true);
  const [hasGrain, setHasGrain] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const duration = 8.0; // Exact 8.00 seconds scene sequence
  const lastTimeRef = useRef<number | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const titleImpactTriggeredRef = useRef<boolean>(false);
  const appContainerRef = useRef<HTMLDivElement>(null);

  // Play / Pause toggle
  const handlePlayToggle = useCallback(() => {
    setIsPlaying((prev) => {
      const next = !prev;
      if (next) {
        soundEngine.startAtmosphere();
      } else {
        soundEngine.stopAtmosphere();
      }
      return next;
    });
  }, []);

  // Replay from beginning (0.00)
  const handleReplay = useCallback(() => {
    setCurrentTime(0);
    titleImpactTriggeredRef.current = false;
    soundEngine.reset();
    soundEngine.startAtmosphere();
    setIsPlaying(true);
  }, []);

  // Seek to specific time (scrubber or keyframe jumps)
  const handleSeek = useCallback((time: number) => {
    const clamped = Math.max(0, Math.min(duration, time));
    setCurrentTime(clamped);
    if (clamped < 4.0) {
      titleImpactTriggeredRef.current = false;
    }
  }, [duration]);

  // Volume & Mute handling
  const handleMuteToggle = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      return next;
    });
  }, []);

  const handleVolumeChange = useCallback((vol: number) => {
    setVolume(vol);
    if (isMuted && vol > 0) {
      setIsMuted(false);
      soundEngine.setMuted(false);
    }
    soundEngine.setVolume(vol);
  }, [isMuted]);

  // Fullscreen toggle
  const handleFullscreenToggle = useCallback(() => {
    if (!document.fullscreenElement) {
      if (appContainerRef.current?.requestFullscreen) {
        appContainerRef.current.requestFullscreen();
        setIsFullscreen(true);
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  }, []);

  // Sync fullscreen change event
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Main animation frame loop
  useEffect(() => {
    if (!isPlaying) {
      lastTimeRef.current = null;
      return;
    }

    const loop = (timestamp: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = timestamp;
      }
      const deltaTime = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      setCurrentTime((prevTime) => {
        const nextTime = prevTime + deltaTime * speed;

        // Trigger sound impact when reaching the 4.0s mark (Title Reveal)
        if (nextTime >= 4.0 && !titleImpactTriggeredRef.current) {
          titleImpactTriggeredRef.current = true;
          soundEngine.playTitleRevealImpact();
        }

        // Timeline tick event for dynamic ambient swells & clock tick
        soundEngine.onTimeUpdate(nextTime);

        // Climax hold and loop/pause
        if (nextTime >= duration) {
          // Pause at end
          setIsPlaying(false);
          soundEngine.stopAtmosphere();
          return duration;
        }

        return nextTime;
      });

      animationFrameRef.current = requestAnimationFrame(loop);
    };

    animationFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying, speed, duration]);

  // Keyboard shortcut listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          handlePlayToggle();
          break;
        case 'KeyR':
          e.preventDefault();
          handleReplay();
          break;
        case 'KeyM':
          e.preventDefault();
          handleMuteToggle();
          break;
        case 'KeyF':
          e.preventDefault();
          handleFullscreenToggle();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          handleSeek(currentTime - 0.5);
          break;
        case 'ArrowRight':
          e.preventDefault();
          handleSeek(currentTime + 0.5);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentTime, handlePlayToggle, handleReplay, handleMuteToggle, handleFullscreenToggle, handleSeek]);

  // Start sound on first user gesture if currently playing
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (isPlaying) {
        soundEngine.startAtmosphere();
      }
      window.removeEventListener('click', handleFirstInteraction);
    };
    window.addEventListener('click', handleFirstInteraction);
    return () => window.removeEventListener('click', handleFirstInteraction);
  }, [isPlaying]);

  return (
    <div
      ref={appContainerRef}
      id="main-app-canvas"
      className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col justify-between selection:bg-neutral-800 selection:text-white"
    >
      {/* Top Header: JHDD Executive Department Bar */}
      <header
        id="jhdd-executive-header"
        className="w-full border-b border-neutral-800/80 bg-neutral-950/90 backdrop-blur-md px-4 sm:px-8 py-3 sticky top-0 z-40"
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded border border-neutral-700 bg-neutral-900 flex items-center justify-center">
              <Shield className="w-4 h-4 text-neutral-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-cinzel text-sm sm:text-base font-bold tracking-[0.18em] text-white">
                  JAPAN HUMAN DEFENSE DEPARTMENT
                </span>
                <span className="hidden sm:inline-block px-1.5 py-0.2 bg-neutral-800 text-neutral-300 text-[10px] font-mono border border-neutral-700">
                  CLASSIFIED // JHDD-01
                </span>
              </div>
              <p className="text-[11px] text-neutral-400 font-sans-clean tracking-wider">
                EXECUTIVE DIRECTOR INTRODUCTION SEQUENCE • SEINEN PSYCHOLOGICAL THRILLER
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded border border-neutral-700 hover:border-neutral-500 bg-neutral-900 text-xs font-sans-clean font-medium text-neutral-200 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-neutral-300" />
              <span>Dossier Checklist</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Cinematic Viewport Stage */}
      <main className="flex-1 flex flex-col justify-center items-center px-3 sm:px-6 py-4 max-w-7xl mx-auto w-full">
        {/* 16:9 Cinematic Video Viewport */}
        <CinematicScene
          currentTime={currentTime}
          isLetterboxed={isLetterboxed}
          hasScreentone={hasScreentone}
          hasGrain={hasGrain}
        />

        {/* Timeline, Scrubber, Frame Display, and Cinematic Controls */}
        <TimelineControls
          currentTime={currentTime}
          duration={duration}
          isPlaying={isPlaying}
          onPlayToggle={handlePlayToggle}
          onReplay={handleReplay}
          onSeek={handleSeek}
          speed={speed}
          onSpeedChange={setSpeed}
          isMuted={isMuted}
          onMuteToggle={handleMuteToggle}
          volume={volume}
          onVolumeChange={handleVolumeChange}
          isLetterboxed={isLetterboxed}
          onLetterboxToggle={() => setIsLetterboxed(!isLetterboxed)}
          hasScreentone={hasScreentone}
          onScreentoneToggle={() => setHasScreentone(!hasScreentone)}
          hasGrain={hasGrain}
          onGrainToggle={() => setHasGrain(!hasGrain)}
          isFullscreen={isFullscreen}
          onFullscreenToggle={handleFullscreenToggle}
          onOpenReferenceModal={() => setIsModalOpen(true)}
        />
      </main>

      {/* Bottom Information Footer */}
      <footer className="w-full border-t border-neutral-900 bg-neutral-950 px-4 py-2.5 text-center text-[11px] font-mono text-neutral-500 select-none">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>SHORT CINEMATIC REVEAL (5–8 SECONDS) • PURE B&amp;W SEINEN MANGA INK LINELINE</span>
          <span className="hidden md:inline">KEYBOARD: [SPACE] PLAY/PAUSE • [R] REPLAY • [M] MUTE • [F] FULLSCREEN • [←/→] SEEK</span>
          <span className="text-neutral-400">JHDD EXECUTIVE BRANCH</span>
        </div>
      </footer>

      {/* Reference & Fidelity Modal */}
      <ReferenceInspectorModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
