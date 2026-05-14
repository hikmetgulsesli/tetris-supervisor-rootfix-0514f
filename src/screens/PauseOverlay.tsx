// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Pause Overlay
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, Play } from "lucide-react";


export type PauseOverlayActionId = "resume-1" | "restart-2" | "quit-to-menu-3";

export interface PauseOverlayProps {
  actions?: Partial<Record<PauseOverlayActionId, () => void>>;
}

export function PauseOverlay({ actions }: PauseOverlayProps) {
  return (
    <>
      {/* Mock Background Game State (Behind Blur) */}
      <div className="absolute inset-0 grid grid-cols-10 grid-rows-20 gap-grid-gap p-8 opacity-20 pointer-events-none" style={{maxWidth: "400px", margin: "auto"}}>
      {/* Generating some random blocks to simulate game state */}
      <div className="bg-primary/20 col-start-4 row-start-15 col-span-3 h-8 border border-primary/50"></div>
      <div className="bg-primary/20 col-start-5 row-start-14 col-span-1 h-8 border border-primary/50"></div>
      <div className="bg-tertiary/20 col-start-7 row-start-15 col-span-2 h-8 border border-tertiary/50"></div>
      <div className="bg-tertiary/20 col-start-7 row-start-14 col-span-2 h-8 border border-tertiary/50"></div>
      <div className="bg-secondary/20 col-start-2 row-start-15 col-span-2 h-8 border border-secondary/50"></div>
      <div className="bg-secondary/20 col-start-2 row-start-16 col-span-2 h-8 border border-secondary/50"></div>
      </div>
      {/* Pause Overlay Canvas */}
      <div className="absolute inset-0 bg-[#0F172A]/80 backdrop-blur-sm z-50 flex items-center justify-center p-container-padding-sm md:p-container-padding-lg">
      {/* Modal Container */}
      <div className="bg-[#111827] border border-[#334155] p-8 md:p-12 w-full max-w-md flex flex-col items-center gap-section-gap relative overflow-hidden shadow-[0_0_15px_rgba(6,182,212,0.1)]">
      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary"></div>
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-primary"></div>
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-primary"></div>
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary"></div>
      {/* Header */}
      <div className="text-center flex flex-col gap-2 w-full">
      <Circle className="text-primary text-[48px] filled-icon mb-2" aria-hidden={true} focusable="false" />
      <h1 className="font-display-score text-display-score text-on-surface tracking-tighter uppercase drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]">GAME PAUSED</h1>
      <p className="font-status-label text-status-label text-on-surface-variant uppercase tracking-[0.2em] mt-2">Current Score: 045920</p>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col gap-4 w-full mt-4">
      {/* Primary Action: Resume */}
      <button className="group relative w-full h-[56px] bg-transparent border border-primary text-[#F8FAFC] font-button-text text-button-text uppercase tracking-wider flex items-center justify-center gap-3 overflow-hidden transition-colors hover:border-primary-container focus:border-primary-container focus:outline-none" type="button" data-action-id="resume-1" onClick={actions?.["resume-1"]}>
      <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-20 group-active:opacity-30 transition-opacity"></div>
      <Play className="text-[20px] group-hover:text-primary-container transition-colors" aria-hidden={true} focusable="false" />
      <span className="relative z-10 group-hover:text-primary-container transition-colors">RESUME</span>
      {/* Inner Glow on Hover */}
      <div className="absolute inset-0 shadow-[inset_0_0_10px_rgba(6,182,212,0.0)] group-hover:shadow-[inset_0_0_10px_rgba(6,182,212,0.5)] transition-shadow pointer-events-none"></div>
      </button>
      {/* Secondary Action: Restart */}
      <button className="group w-full h-[56px] bg-transparent text-[#F8FAFC]/60 border border-transparent hover:border-[#334155] hover:text-[#F8FAFC] font-button-text text-button-text uppercase tracking-wider flex items-center justify-center gap-3 transition-colors focus:outline-none" type="button" data-action-id="restart-2" onClick={actions?.["restart-2"]}>
      <Circle className="text-[20px]" aria-hidden={true} focusable="false" />
      <span>RESTART</span>
      </button>
      {/* Tertiary Action: Quit */}
      <button className="group w-full h-[56px] bg-transparent text-[#F8FAFC]/60 border border-transparent hover:border-error-container hover:text-error hover:bg-error-container/10 font-button-text text-button-text uppercase tracking-wider flex items-center justify-center gap-3 transition-colors focus:outline-none mt-2" type="button" data-action-id="quit-to-menu-3" onClick={actions?.["quit-to-menu-3"]}>
      <Circle className="text-[20px]" aria-hidden={true} focusable="false" />
      <span>QUIT TO MENU</span>
      </button>
      </div>
      </div>
      </div>
    </>
  );
}
