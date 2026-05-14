// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Game Over
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, Menu } from "lucide-react";


export type GameOverActionId = "play-again-1" | "main-menu-2";

export interface GameOverProps {
  actions?: Partial<Record<GameOverActionId, () => void>>;
}

export function GameOver({ actions }: GameOverProps) {
  return (
    <>
      {/* Game Over Container */}
      <main className="w-full max-w-md flex flex-col items-center gap-section-gap">
      {/* Header */}
      <div className="text-center">
      <h1 className="font-display-score text-display-score neon-red mb-2 uppercase tracking-widest">GAME OVER</h1>
      {/* New High Score Badge */}
      <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary text-primary px-3 py-1 rounded-full animate-pulse">
      <Circle  style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
      <span className="font-status-label text-status-label">NEW HIGH SCORE!</span>
      </div>
      </div>
      {/* Stats Panel */}
      <div className="w-full bg-[#111827] border border-outline-variant rounded-lg p-6 flex flex-col gap-4 neon-border relative overflow-hidden">
      {/* Grid overlay faint */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{backgroundImage: "linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)", backgroundSize: "20px 20px"}}></div>
      {/* Final Score */}
      <div className="flex flex-col items-center border-b border-outline-variant pb-4 relative z-10">
      <span className="font-status-label text-status-label text-on-surface-variant mb-1">FINAL SCORE</span>
      <span className="font-display-score text-display-score text-primary">145,200</span>
      </div>
      {/* Secondary Stats */}
      <div className="grid grid-cols-2 gap-4 relative z-10">
      <div className="flex flex-col items-center p-3 bg-surface-dim rounded border border-outline-variant">
      <span className="font-status-label text-status-label text-on-surface-variant mb-1">LINES CLEARED</span>
      <span className="font-headline-lg text-headline-lg text-on-surface">112</span>
      </div>
      <div className="flex flex-col items-center p-3 bg-surface-dim rounded border border-outline-variant">
      <span className="font-status-label text-status-label text-on-surface-variant mb-1">LEVEL REACHED</span>
      <span className="font-headline-lg text-headline-lg text-on-surface">11</span>
      </div>
      </div>
      </div>
      {/* Actions */}
      <div className="w-full flex flex-col gap-3 mt-4">
      <button className="w-full h-touch-target flex items-center justify-center gap-2 border border-primary text-surface-tint font-button-text text-button-text rounded transition-colors glow-button uppercase tracking-wide bg-transparent" type="button" data-action-id="play-again-1" onClick={actions?.["play-again-1"]}>
      <Circle aria-hidden={true} focusable="false" />
                      PLAY AGAIN
                  </button>
      <button className="w-full h-touch-target flex items-center justify-center gap-2 text-on-surface-variant hover:text-on-surface font-button-text text-button-text transition-colors uppercase tracking-wide" type="button" data-action-id="main-menu-2" onClick={actions?.["main-menu-2"]}>
      <Menu aria-hidden={true} focusable="false" />
                      MAIN MENU
                  </button>
      </div>
      </main>
    </>
  );
}
