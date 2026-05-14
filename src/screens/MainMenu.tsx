// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Main Menu
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, Gamepad2, Pause, Play, Settings, User } from "lucide-react";


export type MainMenuActionId = "button-1-1" | "button-2-2" | "button-3-3" | "start-game-4" | "high-scores-5" | "controls-and-help-6" | "play-7" | "leaderboard-8" | "shop-9" | "profile-10";

export interface MainMenuProps {
  actions?: Partial<Record<MainMenuActionId, () => void>>;
}

export function MainMenu({ actions }: MainMenuProps) {
  return (
    <>
      {/* Top Navigation from Shared Components */}
      <header className="fixed top-0 w-full bg-surface dark:bg-surface border-b border-outline-variant flex justify-between items-center px-container-padding-sm lg:px-container-padding-lg h-16 w-full z-50">
      <div className="font-display-score text-headline-lg tracking-tighter text-primary dark:text-primary neon-text">
                  TETRIS SUPERVISOR
              </div>
      <div className="flex gap-4">
      <button aria-label="Pause" className="text-on-surface-variant hover:text-primary-container transition-colors active:scale-95 transition-transform" type="button" data-action-id="button-1-1" onClick={actions?.["button-1-1"]}>
      <Pause aria-hidden={true} focusable="false" />
      </button>
      <button aria-label="Help" className="text-on-surface-variant hover:text-primary-container transition-colors active:scale-95 transition-transform" type="button" data-action-id="button-2-2" onClick={actions?.["button-2-2"]}>
      <Circle aria-hidden={true} focusable="false" />
      </button>
      <button aria-label="Settings" className="text-on-surface-variant hover:text-primary-container transition-colors active:scale-95 transition-transform" type="button" data-action-id="button-3-3" onClick={actions?.["button-3-3"]}>
      <Settings aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      {/* Main Content Canvas */}
      <main className="flex-grow flex flex-col items-center justify-center px-container-padding-sm pt-16 pb-20 relative z-10">
      {/* Center Console Concept */}
      <div className="bg-level-1 border border-grid p-8 rounded flex flex-col items-center w-full max-w-md shadow-[0_0_15px_rgba(6,182,212,0.1)]">
      {/* Main Title Area */}
      <div className="mb-12 text-center">
      <h1 className="font-display-score text-display-score text-primary neon-text tracking-tighter leading-none mb-2">TETRIS</h1>
      <h2 className="font-display-score text-headline-md text-on-surface tracking-widest opacity-80">SUPERVISOR</h2>
      </div>
      {/* Action Menu */}
      <nav className="w-full flex flex-col gap-unit">
      {/* START GAME - Primary Focus */}
      <button className="btn-primary w-full h-[64px] mb-4 flex items-center justify-center gap-2 group relative overflow-hidden" type="button" data-action-id="start-game-4" onClick={actions?.["start-game-4"]}>
      <Play className="text-primary group-hover:text-white transition-colors" aria-hidden={true} focusable="false" />
      <span className="font-button-text text-button-text tracking-widest uppercase">START GAME</span>
      {/* Decorative corner markers */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary opacity-50"></div>
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-primary opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-primary opacity-50"></div>
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary opacity-50"></div>
      </button>
      {/* HIGH SCORES */}
      <button className="w-full h-touch-target border border-grid text-on-surface-variant hover:border-primary hover:text-primary hover:bg-primary/10 transition-colors flex items-center justify-center gap-2 font-button-text text-button-text uppercase tracking-widest" type="button" data-action-id="high-scores-5" onClick={actions?.["high-scores-5"]}>
      <Circle className="text-[20px]" aria-hidden={true} focusable="false" />
                          HIGH SCORES
                      </button>
      {/* CONTROLS & HELP */}
      <button className="w-full h-touch-target border border-grid text-on-surface-variant hover:border-primary hover:text-primary hover:bg-primary/10 transition-colors flex items-center justify-center gap-2 font-button-text text-button-text uppercase tracking-widest mt-2" type="button" data-action-id="controls-and-help-6" onClick={actions?.["controls-and-help-6"]}>
      <Gamepad2 className="text-[20px]" aria-hidden={true} focusable="false" />
                          CONTROLS &amp; HELP
                      </button>
      </nav>
      {/* Small Status Footer in Console */}
      <div className="mt-8 pt-4 border-t border-grid w-full flex justify-between items-center text-on-surface-variant">
      <span className="font-status-label text-status-label uppercase">System: Online</span>
      <span className="font-status-label text-status-label uppercase">v 2.0.4</span>
      </div>
      </div>
      </main>
      {/* Bottom Navigation from Shared Components */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center h-20 px-2 pb-safe bg-surface-container-low dark:bg-surface-container-low border-t border-outline-variant z-50 md:hidden">
      <button className="flex flex-col items-center justify-center text-primary bg-primary-container/20 rounded-xl p-2 active:scale-90 transition-colors duration-150" type="button" data-action-id="play-7" onClick={actions?.["play-7"]}>
      <Gamepad2  style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
      <span className="font-status-label text-status-label mt-1">PLAY</span>
      </button>
      <button className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:bg-surface-container-highest active:scale-90 transition-colors duration-150" type="button" data-action-id="leaderboard-8" onClick={actions?.["leaderboard-8"]}>
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-status-label text-status-label mt-1">LEADERBOARD</span>
      </button>
      <button className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:bg-surface-container-highest active:scale-90 transition-colors duration-150" type="button" data-action-id="shop-9" onClick={actions?.["shop-9"]}>
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-status-label text-status-label mt-1">SHOP</span>
      </button>
      <button className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:bg-surface-container-highest active:scale-90 transition-colors duration-150" type="button" data-action-id="profile-10" onClick={actions?.["profile-10"]}>
      <User aria-hidden={true} focusable="false" />
      <span className="font-status-label text-status-label mt-1">PROFILE</span>
      </button>
      </nav>
    </>
  );
}
