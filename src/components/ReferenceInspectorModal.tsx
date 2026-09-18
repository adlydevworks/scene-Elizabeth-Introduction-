import React from 'react';
import { X, CheckCircle2, ShieldCheck, FileText, Camera } from 'lucide-react';
import elizabethJhddScene from '../assets/images/elizabeth_jhdd_scene_1789736430061.jpg';

interface ReferenceInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReferenceInspectorModal: React.FC<ReferenceInspectorModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const fidelityCheckpoints = [
    {
      title: 'Facial Structure & Proportions',
      status: 'Preserved',
      desc: 'Refined jawline, youthful yet composed senior executive authority, delicate nose line, calm poised expression.',
    },
    {
      title: 'Hairstyle & Texture',
      status: 'Preserved',
      desc: 'Sleek jet-black hair tied back neatly, characteristic parted bangs framing forehead, long twin strands descending past the jaw.',
    },
    {
      title: 'Eye Contact & Expression',
      status: 'Preserved',
      desc: 'Sharp, focused, direct unwavering gaze, polite closed-mouth controlled smile that exudes total confidence without exaggerated villainy.',
    },
    {
      title: 'Attire & Formal Dress Code',
      status: 'Preserved',
      desc: 'Crisp white collared dress shirt, snug black necktie, high-waisted executive dark skirt/trouser line.',
    },
    {
      title: 'JHDD Executive Office Environment',
      status: 'Preserved',
      desc: 'Large dark wooden executive desk, confidential folders, desk lamp, bookshelves with legal codes, Tokyo metropolitan daylight, Japanese Hinomaru flag on pole, metallic JHDD emblem.',
    },
    {
      title: 'Cinematic Typography Overlay',
      status: 'Verified Exact',
      desc: 'ELIZABETH (large header) / Director of JHDD (sub-header) / Japan Human Defense Department (supporting text) on the LEFT side.',
    },
  ];

  return (
    <div
      id="reference-inspector-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-neutral-900 border border-neutral-700 rounded-xl overflow-hidden shadow-2xl text-neutral-100 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-neutral-950">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-neutral-300" />
            <div>
              <h2 className="font-cinzel text-lg font-bold tracking-wider text-white">
                DIRECTOR ELIZABETH • FIDELITY SPECIFICATION
              </h2>
              <p className="text-xs text-neutral-400 font-sans-clean">
                Japan Human Defense Department (JHDD) Executive Character Dossier
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto p-6 space-y-6">
          {/* Main Visual & Scene Preview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Seinen Manga Still */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 uppercase">
                <Camera className="w-3.5 h-3.5 text-neutral-300" />
                <span>Rendered Seinen Manga Scene (16:9 Frame)</span>
              </div>
              <div className="aspect-video w-full rounded-lg overflow-hidden border border-neutral-700 bg-black relative shadow-md">
                <img
                  src={elizabethJhddScene}
                  alt="Elizabeth Seinen Scene"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale"
                />
                <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/80 text-[10px] font-mono text-neutral-300 border border-neutral-700">
                  FINAL STILL • 0:06–0:08 HOLD
                </div>
              </div>
            </div>

            {/* Official Designation Card */}
            <div className="flex flex-col justify-between p-5 rounded-lg bg-neutral-950 border border-neutral-800">
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                  <span className="text-[11px] font-mono uppercase text-neutral-400">
                    CLASSIFICATION: LEVEL-1 APEX
                  </span>
                  <span className="text-[11px] font-mono text-neutral-400">DOC: JHDD-ELIZ-001</span>
                </div>
                <div>
                  <h3 className="font-cinzel text-2xl font-bold tracking-widest text-white">
                    ELIZABETH
                  </h3>
                  <p className="font-sans-clean text-sm font-semibold text-neutral-300 mt-0.5">
                    Director of JHDD
                  </p>
                  <p className="font-sans-clean text-xs tracking-wider uppercase text-neutral-400 mt-0.5">
                    Japan Human Defense Department
                  </p>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed font-sans-clean pt-1">
                  Holding the highest-ranking executive command position within the Japan Human
                  Defense Department. Poised, disciplined, and psychologically immovable, operating
                  from her high-security metropolitan executive office.
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-neutral-800/80 flex items-center justify-between text-xs text-neutral-400 font-mono">
                <span>SEINEN PSYCHOLOGICAL THRILLER</span>
                <span className="text-neutral-200 font-semibold">100% FAITHFUL</span>
              </div>
            </div>
          </div>

          {/* Verification Points Checklist */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-3 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-neutral-300" />
              DIRECT FIDELITY CHECKPOINTS
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {fidelityCheckpoints.map((cp) => (
                <div
                  key={cp.title}
                  className="p-3.5 rounded-lg bg-neutral-950/70 border border-neutral-800 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-neutral-200 font-sans-clean">
                        {cp.title}
                      </span>
                      <span className="text-[10px] font-mono uppercase text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800/40">
                        {cp.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-neutral-400 mt-1 leading-snug">
                      {cp.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-neutral-950 border-t border-neutral-800 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-md bg-neutral-200 hover:bg-white text-neutral-900 font-semibold text-xs transition-colors cursor-pointer"
          >
            Close Dossier
          </button>
        </div>
      </div>
    </div>
  );
};
