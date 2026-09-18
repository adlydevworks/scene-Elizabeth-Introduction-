import React from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Film,
  Layers,
  Sparkles,
  Info,
} from 'lucide-react';

interface TimelineControlsProps {
  currentTime: number;
  duration: number;
  isPlaying: boolean;
  onPlayToggle: () => void;
  onReplay: () => void;
  onSeek: (time: number) => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  isMuted: boolean;
  onMuteToggle: () => void;
  volume: number;
  onVolumeChange: (vol: number) => void;
  isLetterboxed: boolean;
  onLetterboxToggle: () => void;
  hasScreentone: boolean;
  onScreentoneToggle: () => void;
  hasGrain: boolean;
  onGrainToggle: () => void;
  isFullscreen: boolean;
  onFullscreenToggle: () => void;
  onOpenReferenceModal: () => void;
}

export const TimelineControls: React.FC<TimelineControlsProps> = ({
  currentTime,
  duration,
  isPlaying,
  onPlayToggle,
  onReplay,
  onSeek,
  speed,
  onSpeedChange,
  isMuted,
  onMuteToggle,
  volume,
  onVolumeChange,
  isLetterboxed,
  onLetterboxToggle,
  hasScreentone,
  onScreentoneToggle,
  hasGrain,
  onGrainToggle,
  isFullscreen,
  onFullscreenToggle,
  onOpenReferenceModal,
}) => {
  const currentFrame = Math.floor(currentTime * 30);
  const totalFrames = Math.floor(duration * 30);

  const keyframes = [
    { time: 0.0, label: '0:00 Opening Still' },
    { time: 2.0, label: '0:02 Gaze & Smile' },
    { time: 4.0, label: '0:04 Title Reveal' },
    { time: 6.0, label: '0:06 Hold Pose' },
    { time: 8.0, label: '0:08 Climax' },
  ];

  return (
    <div
      id="cinematic-timeline-panel"
      className="w-full max-w-6xl mx-auto mt-4 bg-neutral-900 border border-neutral-800 rounded-lg p-4 text-neutral-200 shadow-xl"
    >
      {/* Timeline Scrub Bar with Keyframe Markers */}
      <div className="relative mb-4">
        {/* Scrubber Track */}
        <div className="relative w-full h-2.5 bg-neutral-950 rounded-full overflow-hidden cursor-pointer group">
          {/* Progress fill */}
          <div
            className="absolute top-0 left-0 bottom-0 bg-neutral-200 transition-all duration-75"
            style={{ width: `${(currentTime / duration) * 100}%` }}
          />
          {/* Input Range Slider */}
          <input
            id="timeline-scrubber"
            type="range"
            min="0"
            max={duration}
            step="0.05"
            value={currentTime}
            onChange={(e) => onSeek(parseFloat(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            aria-label="Timeline Scrubber"
          />
        </div>

        {/* Keyframe Markers Bar */}
        <div className="relative w-full h-6 mt-1 flex justify-between text-[11px] font-mono text-neutral-400 select-none">
          {keyframes.map((kf) => {
            const pct = (kf.time / duration) * 100;
            const isActive = Math.abs(currentTime - kf.time) < 0.35;
            return (
              <button
                key={kf.time}
                onClick={() => onSeek(kf.time)}
                className={`flex flex-col items-center hover:text-white transition-colors cursor-pointer ${
                  isActive ? 'text-white font-semibold' : ''
                }`}
                style={{
                  position: 'absolute',
                  left: `${pct}%`,
                  transform: 'translateX(-50%)',
                }}
                title={`Jump to ${kf.label}`}
              >
                <div
                  className={`w-1.5 h-1.5 rounded-full mb-1 ${
                    isActive ? 'bg-white ring-2 ring-neutral-400' : 'bg-neutral-600'
                  }`}
                />
                <span className="hidden sm:inline">{kf.label}</span>
                <span className="sm:hidden">{kf.time.toFixed(0)}s</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-neutral-800">
        {/* Left: Play/Pause, Replay, Timecode */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Play/Pause Button */}
          <button
            id="play-pause-btn"
            onClick={onPlayToggle}
            className="flex items-center justify-center w-10 h-10 rounded-md bg-neutral-100 hover:bg-white text-neutral-900 font-medium transition-all active:scale-95 cursor-pointer shadow-sm"
            title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
          </button>

          {/* Replay Button */}
          <button
            id="replay-btn"
            onClick={onReplay}
            className="flex items-center justify-center w-9 h-9 rounded-md bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-colors cursor-pointer"
            title="Replay from 00:00"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Time & Frame Counter */}
          <div className="font-mono text-xs sm:text-sm text-neutral-300 ml-1 select-none">
            <span className="text-white font-semibold">
              00:0{currentTime.toFixed(2)}
            </span>
            <span className="text-neutral-500"> / 00:0{duration.toFixed(2)}</span>
            <span className="hidden md:inline-block ml-2 px-1.5 py-0.5 text-[10px] bg-neutral-800 text-neutral-400 rounded">
              Frame {currentFrame}/{totalFrames}
            </span>
          </div>
        </div>

        {/* Center: Playback Speed */}
        <div className="flex items-center gap-1.5 bg-neutral-950 p-1 rounded-md border border-neutral-800">
          <span className="text-[11px] font-mono text-neutral-400 px-2">SPEED:</span>
          {[0.5, 1.0].map((s) => (
            <button
              key={s}
              onClick={() => onSpeedChange(s)}
              className={`px-2 py-0.5 text-xs font-mono rounded cursor-pointer transition-colors ${
                speed === s
                  ? 'bg-neutral-200 text-neutral-900 font-semibold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {s.toFixed(1)}x
            </button>
          ))}
        </div>

        {/* Right: Audio, Filters, Fullscreen */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Audio Mute & Slider */}
          <div className="flex items-center gap-1.5 bg-neutral-950 px-2 py-1 rounded-md border border-neutral-800">
            <button
              id="mute-btn"
              onClick={onMuteToggle}
              className="text-neutral-300 hover:text-white transition-colors cursor-pointer"
              title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              id="volume-slider"
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
              className="w-14 sm:w-16 h-1 bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-neutral-200"
              aria-label="Volume"
            />
          </div>

          {/* Letterbox Toggle */}
          <button
            id="toggle-letterbox"
            onClick={onLetterboxToggle}
            className={`p-1.5 rounded-md border transition-colors cursor-pointer ${
              isLetterboxed
                ? 'bg-neutral-800 border-neutral-600 text-white'
                : 'border-neutral-800 text-neutral-400 hover:text-white'
            }`}
            title="Toggle Cinemascope Letterbox (2.39:1)"
          >
            <Film className="w-4 h-4" />
          </button>

          {/* Screentone Toggle */}
          <button
            id="toggle-screentone"
            onClick={onScreentoneToggle}
            className={`p-1.5 rounded-md border transition-colors cursor-pointer ${
              hasScreentone
                ? 'bg-neutral-800 border-neutral-600 text-white'
                : 'border-neutral-800 text-neutral-400 hover:text-white'
            }`}
            title="Toggle Seinen Manga Screentone Texture"
          >
            <Layers className="w-4 h-4" />
          </button>

          {/* Film Grain Toggle */}
          <button
            id="toggle-grain"
            onClick={onGrainToggle}
            className={`p-1.5 rounded-md border transition-colors cursor-pointer ${
              hasGrain
                ? 'bg-neutral-800 border-neutral-600 text-white'
                : 'border-neutral-800 text-neutral-400 hover:text-white'
            }`}
            title="Toggle 35mm Film Grain"
          >
            <Sparkles className="w-4 h-4" />
          </button>

          {/* Reference Modal Trigger */}
          <button
            id="open-reference-btn"
            onClick={onOpenReferenceModal}
            className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-neutral-800 hover:bg-neutral-700 text-xs text-neutral-200 font-sans-clean transition-colors cursor-pointer border border-neutral-700"
            title="Inspect Reference Comparison"
          >
            <Info className="w-3.5 h-3.5 text-neutral-400" />
            <span className="hidden sm:inline">Reference</span>
          </button>

          {/* Fullscreen Button */}
          <button
            id="toggle-fullscreen"
            onClick={onFullscreenToggle}
            className="p-1.5 rounded-md border border-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};
