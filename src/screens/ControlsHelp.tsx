// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Controls Help
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Circle, MousePointerClick, RotateCw } from "lucide-react";


export type ControlsHelpActionId = "button-1-1";

export interface ControlsHelpProps {
  actions?: Partial<Record<ControlsHelpActionId, () => void>>;
}

export function ControlsHelp({ actions }: ControlsHelpProps) {
  return (
    <>
      {/* Sub-page Header */}
      <header className="sticky top-0 z-50 bg-surface/90 backdrop-blur-md border-b border-outline-variant h-16 flex items-center px-container-padding-sm lg:px-container-padding-lg w-full">
      <button aria-label="Go Back" className="flex items-center justify-center w-touch-target h-touch-target text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded-full transition-colors group" type="button" data-action-id="button-1-1" onClick={actions?.["button-1-1"]}>
      <ArrowLeft className="group-active:scale-90 transition-transform" aria-hidden={true} focusable="false" />
      </button>
      <div className="ml-4 flex items-baseline gap-3">
      <h1 className="font-headline-md text-headline-md text-primary tracking-tight">HELP &amp; CONTROLS</h1>
      <span className="font-status-label text-status-label text-on-surface-variant hidden sm:inline-block">TETRIS SUPERVISOR</span>
      </div>
      </header>
      {/* Main Content Canvas */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-container-padding-sm lg:px-container-padding-lg py-section-gap flex flex-col gap-8">
      {/* Keyboard Controls Section */}
      <section className="flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-outline-variant pb-2">
      <Circle  style={{fontVariationSettings: "'FILL' 1"}} className="text-primary" aria-hidden={true} focusable="false" />
      <h2 className="font-headline-md text-headline-md text-on-surface">Keyboard Controls</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Move/Rotate */}
      <div className="bg-surface-container-low border border-outline-variant rounded-lg p-4 flex items-center gap-6 hover:border-outline transition-colors group">
      <div className="flex flex-col items-center gap-1">
      <div className="flex justify-center w-full">
      <div className="w-10 h-10 bg-surface border border-outline-variant rounded flex items-center justify-center text-on-surface group-hover:text-primary group-hover:border-primary transition-colors">
      <ArrowUp className="text-[20px]" aria-hidden={true} focusable="false" />
      </div>
      </div>
      <div className="flex gap-1">
      <div className="w-10 h-10 bg-surface border border-outline-variant rounded flex items-center justify-center text-on-surface group-hover:text-primary group-hover:border-primary transition-colors">
      <ArrowLeft className="text-[20px]" aria-hidden={true} focusable="false" />
      </div>
      <div className="w-10 h-10 bg-surface border border-outline-variant rounded flex items-center justify-center text-on-surface group-hover:text-primary group-hover:border-primary transition-colors">
      <ArrowDown className="text-[20px]" aria-hidden={true} focusable="false" />
      </div>
      <div className="w-10 h-10 bg-surface border border-outline-variant rounded flex items-center justify-center text-on-surface group-hover:text-primary group-hover:border-primary transition-colors">
      <ArrowRight className="text-[20px]" aria-hidden={true} focusable="false" />
      </div>
      </div>
      </div>
      <div className="flex flex-col">
      <span className="font-button-text text-button-text text-primary">Move &amp; Rotate</span>
      <span className="font-body-md text-body-md text-on-surface-variant mt-1">Left/Right to move horizontally. Up to rotate clockwise. Down for Soft Drop.</span>
      </div>
      </div>
      {/* Hard Drop */}
      <div className="bg-surface-container-low border border-outline-variant rounded-lg p-4 flex items-center gap-6 hover:border-outline transition-colors group">
      <div className="w-32 h-10 bg-surface border border-outline-variant rounded flex items-center justify-center text-on-surface group-hover:text-primary group-hover:border-primary transition-colors font-status-label text-status-label shrink-0">
                              SPACE
                          </div>
      <div className="flex flex-col">
      <span className="font-button-text text-button-text text-primary">Hard Drop</span>
      <span className="font-body-md text-body-md text-on-surface-variant mt-1">Instantly drops the active piece to the bottom of the matrix.</span>
      </div>
      </div>
      {/* Hold Piece */}
      <div className="bg-surface-container-low border border-outline-variant rounded-lg p-4 flex items-center gap-6 hover:border-outline transition-colors group">
      <div className="w-12 h-12 bg-surface border border-outline-variant rounded flex items-center justify-center text-on-surface group-hover:text-primary group-hover:border-primary transition-colors font-headline-md text-headline-md shrink-0">
                              C
                          </div>
      <div className="flex flex-col">
      <span className="font-button-text text-button-text text-primary">Hold Piece</span>
      <span className="font-body-md text-body-md text-on-surface-variant mt-1">Swap the current piece with the one in the Hold queue.</span>
      </div>
      </div>
      {/* Pause */}
      <div className="bg-surface-container-low border border-outline-variant rounded-lg p-4 flex items-center gap-6 hover:border-outline transition-colors group">
      <div className="w-12 h-12 bg-surface border border-outline-variant rounded flex items-center justify-center text-on-surface group-hover:text-primary group-hover:border-primary transition-colors font-headline-md text-headline-md shrink-0">
                              P
                          </div>
      <div className="flex flex-col">
      <span className="font-button-text text-button-text text-primary">Pause Game</span>
      <span className="font-body-md text-body-md text-on-surface-variant mt-1">Temporarily halts gameplay and opens the pause menu.</span>
      </div>
      </div>
      </div>
      </section>
      {/* Touch Controls Section */}
      <section className="flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-outline-variant pb-2">
      <MousePointerClick  style={{fontVariationSettings: "'FILL' 1"}} className="text-primary" aria-hidden={true} focusable="false" />
      <h2 className="font-headline-md text-headline-md text-on-surface">Touch Controls</h2>
      </div>
      <div className="bg-surface-container-low border border-outline-variant rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden">
      {/* Background subtle grid for arcade feel */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{backgroundImage: "linear-gradient(#3d494c 1px, transparent 1px), linear-gradient(90deg, #3d494c 1px, transparent 1px)", backgroundSize: "20px 20px"}}></div>
      {/* D-Pad Representation */}
      <div className="flex flex-col items-center gap-4 relative z-10 w-full md:w-auto">
      <span className="font-status-label text-status-label text-on-surface-variant tracking-widest uppercase">Movement</span>
      <div className="relative w-40 h-40">
      {/* Up */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-14 h-14 bg-surface border border-outline-variant rounded-t-lg flex items-center justify-center text-on-surface-variant">
      <RotateCw aria-hidden={true} focusable="false" />
      </div>
      {/* Left */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-14 h-14 bg-surface border border-outline-variant rounded-l-lg flex items-center justify-center text-on-surface-variant">
      <ArrowLeft aria-hidden={true} focusable="false" />
      </div>
      {/* Right */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-14 h-14 bg-surface border border-outline-variant rounded-r-lg flex items-center justify-center text-on-surface-variant">
      <ArrowRight aria-hidden={true} focusable="false" />
      </div>
      {/* Down */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-14 bg-surface border border-outline-variant rounded-b-lg flex items-center justify-center text-on-surface-variant">
      <Circle aria-hidden={true} focusable="false" />
      </div>
      {/* Center Hub */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-surface-container-highest rounded-full border border-outline-variant/50"></div>
      </div>
      </div>
      {/* Divider for Desktop */}
      <div className="hidden md:block w-px h-32 bg-outline-variant/50"></div>
      {/* Action Buttons Representation */}
      <div className="flex flex-col items-center gap-4 relative z-10 w-full md:w-auto">
      <span className="font-status-label text-status-label text-on-surface-variant tracking-widest uppercase">Actions</span>
      <div className="flex gap-8 items-end h-40 pb-4">
      <div className="flex flex-col items-center gap-2">
      <div className="w-16 h-16 rounded-full border border-outline-variant bg-surface flex items-center justify-center text-on-surface-variant shadow-[0_4px_0_0_#3d494c] active:translate-y-1 active:shadow-none transition-colors">
      <Circle className="text-[28px]" aria-hidden={true} focusable="false" />
      </div>
      <span className="font-status-label text-status-label text-on-surface-variant">HOLD</span>
      </div>
      <div className="flex flex-col items-center gap-2 mb-8">
      <div className="w-20 h-20 rounded-full border border-primary bg-primary/10 flex items-center justify-center text-primary shadow-[0_4px_0_0_#06b6d4] active:translate-y-1 active:shadow-none transition-colors neon-glow">
      <Circle className="text-[32px]" aria-hidden={true} focusable="false" />
      </div>
      <span className="font-status-label text-status-label text-primary">HARD DROP</span>
      </div>
      </div>
      </div>
      </div>
      </section>
      {/* How to Play Section */}
      <section className="flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-outline-variant pb-2">
      <Circle  style={{fontVariationSettings: "'FILL' 1"}} className="text-primary" aria-hidden={true} focusable="false" />
      <h2 className="font-headline-md text-headline-md text-on-surface">How to Play</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Clearing Lines */}
      <div className="bg-surface-container-low border border-outline-variant rounded-xl p-6 flex flex-col gap-4">
      <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center border border-primary/50">
      <Circle className="text-primary text-[18px]" aria-hidden={true} focusable="false" />
      </div>
      <h3 className="font-button-text text-button-text text-on-surface">Clearing Lines</h3>
      </div>
      <p className="font-body-md text-body-md text-on-surface-variant">
                              Manipulate falling Tetrominoes to form solid horizontal lines across the matrix. When a line is completely filled with blocks, it clears from the board, freeing up space and earning points.
                          </p>
      {/* Visual abstraction of lines */}
      <div className="mt-auto pt-4 flex flex-col gap-1 w-full max-w-[200px]">
      <div className="h-3 w-full bg-surface-container-highest rounded-sm border border-outline-variant/30"></div>
      <div className="h-3 w-full bg-primary/40 rounded-sm border border-primary/50 neon-glow relative overflow-hidden">
      <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
      </div>
      <div className="h-3 w-full bg-surface-container-highest rounded-sm border border-outline-variant/30"></div>
      </div>
      </div>
      {/* Scoring System */}
      <div className="bg-surface-container-low border border-outline-variant rounded-xl p-6 flex flex-col gap-4">
      <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded bg-tertiary/20 flex items-center justify-center border border-tertiary/50">
      <Circle className="text-tertiary text-[18px]" aria-hidden={true} focusable="false" />
      </div>
      <h3 className="font-button-text text-button-text text-on-surface">Scoring &amp; Levels</h3>
      </div>
      <p className="font-body-md text-body-md text-on-surface-variant mb-2">
                              Points are awarded based on the number of lines cleared simultaneously and the current level.
                          </p>
      <ul className="flex flex-col gap-2 w-full mt-auto">
      <li className="flex justify-between items-center py-1 border-b border-outline-variant/30">
      <span className="font-body-md text-body-md text-on-surface-variant">Single Line</span>
      <span className="font-status-label text-status-label text-on-surface">100 x Lvl</span>
      </li>
      <li className="flex justify-between items-center py-1 border-b border-outline-variant/30">
      <span className="font-body-md text-body-md text-on-surface-variant">Double</span>
      <span className="font-status-label text-status-label text-on-surface">300 x Lvl</span>
      </li>
      <li className="flex justify-between items-center py-1 border-b border-outline-variant/30">
      <span className="font-body-md text-body-md text-on-surface-variant">Triple</span>
      <span className="font-status-label text-status-label text-on-surface">500 x Lvl</span>
      </li>
      <li className="flex justify-between items-center py-1">
      <span className="font-body-md text-body-md text-primary font-bold">TETRIS (4 Lines)</span>
      <span className="font-status-label text-status-label text-primary">800 x Lvl</span>
      </li>
      </ul>
      </div>
      </div>
      </section>
      </main>
    </>
  );
}
