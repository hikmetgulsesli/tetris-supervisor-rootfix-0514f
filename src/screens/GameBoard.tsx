// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Game Board
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { ArrowDown, ArrowLeft, ArrowRight, Circle, Download, Pause, RotateCw, Settings, User } from "lucide-react";


export type GameBoardActionId = "button-1-1" | "button-2-2" | "button-3-3" | "upgrade-pro-4" | "button-5-5" | "button-6-6" | "button-7-7" | "button-8-8" | "button-9-9";

export interface GameBoardProps {
  actions?: Partial<Record<GameBoardActionId, () => void>>;
}

export function GameBoard({ actions }: GameBoardProps) {
  return (
    <>
      {/* TopAppBar from JSON */}
      <header className="fixed top-0 w-full bg-surface dark:bg-surface border-b border-outline-variant flex justify-between items-center px-container-padding-sm lg:px-container-padding-lg h-16 w-full z-50">
      <div className="font-display-score text-headline-lg tracking-tighter text-primary dark:text-primary">
                  TETRIS SUPERVISOR
              </div>
      <div className="flex items-center space-x-4">
      <button aria-label="pause" className="text-on-surface-variant hover:text-primary-container transition-colors active:scale-95 transition-transform" type="button" data-action-id="button-1-1" onClick={actions?.["button-1-1"]}>
      <Pause  data-icon="pause" aria-hidden={true} focusable="false" />
      </button>
      <button aria-label="help" className="text-on-surface-variant hover:text-primary-container transition-colors active:scale-95 transition-transform hidden md:block" type="button" data-action-id="button-2-2" onClick={actions?.["button-2-2"]}>
      <Circle  data-icon="help" aria-hidden={true} focusable="false" />
      </button>
      <button aria-label="settings" className="text-on-surface-variant hover:text-primary-container transition-colors active:scale-95 transition-transform hidden md:block" type="button" data-action-id="button-3-3" onClick={actions?.["button-3-3"]}>
      <Settings  data-icon="settings" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      {/* SideNavBar from JSON (Hidden on Mobile) */}
      <nav className="h-full w-64 hidden lg:flex flex-col bg-surface-dim dark:bg-surface-dim border-r border-outline-variant fixed left-0 top-0 h-full pt-16 z-40">
      <div className="p-container-padding-sm border-b border-outline-variant">
      <h2 className="font-display-score text-headline-md text-primary">SUPERVISOR</h2>
      <p className="font-status-label text-status-label text-on-surface-variant">V 2.0.4</p>
      </div>
      <div className="flex-1 py-4 flex flex-col space-y-2">
      <a className="text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors active:translate-x-1 duration-200 px-container-padding-sm py-3 flex items-center space-x-3" href="#">
      <Circle  data-icon="dashboard" aria-hidden={true} focusable="false" />
      <span className="font-button-text text-button-text">Dashboard</span>
      </a>
      <a className="text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors active:translate-x-1 duration-200 px-container-padding-sm py-3 flex items-center space-x-3" href="#">
      <Circle  data-icon="military_tech" aria-hidden={true} focusable="false" />
      <span className="font-button-text text-button-text">Global Ranks</span>
      </a>
      <a className="text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors active:translate-x-1 duration-200 px-container-padding-sm py-3 flex items-center space-x-3" href="#">
      <Circle  data-icon="emoji_events" aria-hidden={true} focusable="false" />
      <span className="font-button-text text-button-text">Tournament</span>
      </a>
      <a className="text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors active:translate-x-1 duration-200 px-container-padding-sm py-3 flex items-center space-x-3" href="#">
      <Circle  data-icon="workspace_premium" aria-hidden={true} focusable="false" />
      <span className="font-button-text text-button-text">Achievements</span>
      </a>
      <a className="text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors active:translate-x-1 duration-200 px-container-padding-sm py-3 flex items-center space-x-3 mt-auto border-t border-outline-variant pt-4" href="#">
      <Settings  data-icon="settings" aria-hidden={true} focusable="false" />
      <span className="font-button-text text-button-text">Settings</span>
      </a>
      </div>
      <div className="p-container-padding-sm border-t border-outline-variant">
      <button className="w-full py-2 px-4 border border-primary text-primary hover:bg-primary/20 font-button-text text-button-text transition-colors" type="button" data-action-id="upgrade-pro-4" onClick={actions?.["upgrade-pro-4"]}>
                      UPGRADE PRO
                  </button>
      </div>
      </nav>
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-center lg:ml-64 relative p-container-padding-sm h-[calc(100vh-64px)] overflow-hidden">
      {/* Game Dashboard Container */}
      <div className="flex flex-row items-start justify-center gap-container-padding-sm md:gap-container-padding-lg w-full max-w-5xl">
      {/* Left Side: Hold Panel (Hidden on small mobile, shown side by side on larger) */}
      <div className="hidden sm:flex flex-col gap-unit w-24 md:w-32 items-end">
      <span className="font-status-label text-status-label text-primary">HOLD</span>
      <div className="bg-[#111827] border border-[#334155] rounded-DEFAULT p-2 w-full aspect-square flex items-center justify-center">
      {/* Placeholder for Hold Piece (T shape) */}
      <div className="grid grid-cols-3 gap-[1px]">
      <div className="w-4 h-4 md:w-6 md:h-6"></div>
      <div className="w-4 h-4 md:w-6 md:h-6 tetromino-T"></div>
      <div className="w-4 h-4 md:w-6 md:h-6"></div>
      <div className="w-4 h-4 md:w-6 md:h-6 tetromino-T"></div>
      <div className="w-4 h-4 md:w-6 md:h-6 tetromino-T"></div>
      <div className="w-4 h-4 md:w-6 md:h-6 tetromino-T"></div>
      </div>
      </div>
      </div>
      {/* Center: Game Matrix */}
      <div className="flex flex-col items-center">
      {/* Mobile top status (visible only on small screens) */}
      <div className="flex justify-between w-full mb-4 sm:hidden px-4">
      <div className="flex flex-col">
      <span className="font-status-label text-status-label text-on-surface-variant">SCORE</span>
      <span className="font-headline-md text-headline-md text-primary">02450</span>
      </div>
      <div className="flex flex-col items-end">
      <span className="font-status-label text-status-label text-on-surface-variant">LEVEL</span>
      <span className="font-headline-md text-headline-md text-secondary">04</span>
      </div>
      </div>
      <div className="bg-[#0F172A] border border-[#334155] tetris-grid w-[200px] h-[400px] sm:w-[260px] sm:h-[520px] md:w-[300px] md:h-[600px] relative rounded-DEFAULT overflow-hidden">
      {/* Example active piece falling (L shape) */}
      <div className="absolute top-[20%] left-[40%] grid grid-cols-3 gap-[1px]">
      <div className="w-[20px] h-[20px] sm:w-[26px] sm:h-[26px] md:w-[30px] md:h-[30px]"></div>
      <div className="w-[20px] h-[20px] sm:w-[26px] sm:h-[26px] md:w-[30px] md:h-[30px]"></div>
      <div className="w-[20px] h-[20px] sm:w-[26px] sm:h-[26px] md:w-[30px] md:h-[30px] tetromino-L"></div>
      <div className="w-[20px] h-[20px] sm:w-[26px] sm:h-[26px] md:w-[30px] md:h-[30px] tetromino-L"></div>
      <div className="w-[20px] h-[20px] sm:w-[26px] sm:h-[26px] md:w-[30px] md:h-[30px] tetromino-L"></div>
      <div className="w-[20px] h-[20px] sm:w-[26px] sm:h-[26px] md:w-[30px] md:h-[30px] tetromino-L"></div>
      </div>
      {/* Example placed blocks at bottom */}
      <div className="absolute bottom-0 left-0 w-full flex">
      <div className="w-[10%] h-[20px] sm:h-[26px] md:h-[30px] tetromino-I"></div>
      <div className="w-[10%] h-[20px] sm:h-[26px] md:h-[30px] tetromino-I"></div>
      <div className="w-[10%] h-[20px] sm:h-[26px] md:h-[30px] tetromino-I"></div>
      <div className="w-[10%] h-[20px] sm:h-[26px] md:h-[30px] tetromino-I"></div>
      <div className="w-[10%] h-[20px] sm:h-[26px] md:h-[30px] bg-[#111827]"></div>
      <div className="w-[10%] h-[20px] sm:h-[26px] md:h-[30px] tetromino-O"></div>
      <div className="w-[10%] h-[20px] sm:h-[26px] md:h-[30px] tetromino-O"></div>
      <div className="w-[10%] h-[20px] sm:h-[26px] md:h-[30px] bg-[#111827]"></div>
      <div className="w-[10%] h-[20px] sm:h-[26px] md:h-[30px] tetromino-Z"></div>
      <div className="w-[10%] h-[20px] sm:h-[26px] md:h-[30px] tetromino-Z"></div>
      </div>
      </div>
      </div>
      {/* Right Side: Status Panels (Hidden on small mobile, shown side by side on larger) */}
      <div className="hidden sm:flex flex-col gap-section-gap w-32 md:w-48 items-start">
      {/* NEXT Panel */}
      <div className="flex flex-col gap-unit w-full">
      <span className="font-status-label text-status-label text-primary">NEXT</span>
      <div className="bg-[#111827] border border-[#334155] rounded-DEFAULT p-2 w-24 aspect-square md:w-32 md:h-32 flex items-center justify-center mb-2">
      {/* Next Piece (I shape) */}
      <div className="grid grid-cols-4 gap-[1px]">
      <div className="w-4 h-4 md:w-6 md:h-6 tetromino-I"></div>
      <div className="w-4 h-4 md:w-6 md:h-6 tetromino-I"></div>
      <div className="w-4 h-4 md:w-6 md:h-6 tetromino-I"></div>
      <div className="w-4 h-4 md:w-6 md:h-6 tetromino-I"></div>
      </div>
      </div>
      <div className="bg-[#111827] border border-[#334155] rounded-DEFAULT p-2 w-16 aspect-square md:w-20 md:h-20 flex items-center justify-center opacity-70">
      {/* Next Next Piece (O shape) */}
      <div className="grid grid-cols-2 gap-[1px]">
      <div className="w-3 h-3 md:w-4 md:h-4 tetromino-O"></div>
      <div className="w-3 h-3 md:w-4 md:h-4 tetromino-O"></div>
      <div className="w-3 h-3 md:w-4 md:h-4 tetromino-O"></div>
      <div className="w-3 h-3 md:w-4 md:h-4 tetromino-O"></div>
      </div>
      </div>
      </div>
      {/* SCORE Panel */}
      <div className="flex flex-col gap-unit w-full">
      <span className="font-status-label text-status-label text-on-surface-variant">SCORE</span>
      <span className="font-display-score text-headline-lg text-on-surface bg-[#111827] border border-[#334155] rounded-DEFAULT px-3 py-2">02450</span>
      </div>
      {/* LEVEL Panel */}
      <div className="flex flex-col gap-unit w-full">
      <span className="font-status-label text-status-label text-on-surface-variant">LEVEL</span>
      <span className="font-display-score text-headline-lg text-secondary bg-[#111827] border border-[#334155] rounded-DEFAULT px-3 py-2">04</span>
      </div>
      {/* LINES Panel */}
      <div className="flex flex-col gap-unit w-full">
      <span className="font-status-label text-status-label text-on-surface-variant">LINES</span>
      <span className="font-display-score text-headline-lg text-on-surface bg-[#111827] border border-[#334155] rounded-DEFAULT px-3 py-2">012</span>
      </div>
      </div>
      </div>
      {/* Mobile Controls (Visible only on small screens) */}
      <div className="sm:hidden absolute bottom-24 left-0 w-full px-4 flex justify-between items-center h-32">
      {/* D-Pad Left/Right/Down */}
      <div className="grid grid-cols-3 grid-rows-2 gap-2">
      <div className="col-start-1 row-start-2">
      <button className="w-[60px] h-[60px] bg-[#111827] border border-[#334155] rounded-full flex items-center justify-center active:bg-primary/20 active:border-primary transition-colors touch-target" type="button" data-action-id="button-5-5" onClick={actions?.["button-5-5"]}>
      <ArrowLeft  data-icon="arrow_back" className="text-on-surface" aria-hidden={true} focusable="false" />
      </button>
      </div>
      <div className="col-start-2 row-start-2">
      <button className="w-[60px] h-[60px] bg-[#111827] border border-[#334155] rounded-full flex items-center justify-center active:bg-primary/20 active:border-primary transition-colors touch-target" type="button" data-action-id="button-6-6" onClick={actions?.["button-6-6"]}>
      <ArrowDown  data-icon="arrow_downward" className="text-on-surface" aria-hidden={true} focusable="false" />
      </button>
      </div>
      <div className="col-start-3 row-start-2">
      <button className="w-[60px] h-[60px] bg-[#111827] border border-[#334155] rounded-full flex items-center justify-center active:bg-primary/20 active:border-primary transition-colors touch-target" type="button" data-action-id="button-7-7" onClick={actions?.["button-7-7"]}>
      <ArrowRight  data-icon="arrow_forward" className="text-on-surface" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      {/* Action Buttons Rotate/Drop */}
      <div className="flex gap-4">
      <button className="w-[60px] h-[60px] bg-[#111827] border border-[#334155] rounded-full flex items-center justify-center active:bg-primary/20 active:border-primary transition-colors touch-target" type="button" data-action-id="button-8-8" onClick={actions?.["button-8-8"]}>
      <RotateCw  data-icon="rotate_right" className="text-on-surface" aria-hidden={true} focusable="false" />
      </button>
      <button className="w-[70px] h-[70px] bg-[#111827] border border-[#334155] rounded-full flex items-center justify-center active:bg-error/20 active:border-error transition-colors touch-target" type="button" data-action-id="button-9-9" onClick={actions?.["button-9-9"]}>
      <Download  data-icon="download" className="text-on-surface" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      </main>
      {/* BottomNavBar from JSON (Visible on Mobile only) */}
      {/* Note: Bottom nav implies a menu structure, but this is a gameplay screen. Following rule: "If the page intent is Linear/Transactional... Automatic Suppression" However, "PLAY" is in the nav. Assuming we are "in" the play tab but the prompt asks for the gameplay screen. Usually navs disappear during gameplay. Will render it hidden by default but present in DOM as requested by JSON shell rules, or just render it active for "PLAY". I will render it visible for mobile to follow JSON strictness, but in reality, a game would hide it. */}
      <nav className="md:hidden bg-surface-container-low dark:bg-surface-container-low border-t border-outline-variant fixed bottom-0 left-0 w-full flex justify-around items-center h-20 px-2 pb-safe z-50">
      <a className="flex flex-col items-center justify-center text-primary bg-primary-container/20 rounded-xl p-2 active:scale-90 transition-colors duration-150" href="#">
      <span className="material-symbols-outlined font-variation-settings: 'FILL' 1;" data-icon="videogame_asset" data-weight="fill">videogame_asset</span>
      <span className="font-status-label text-status-label mt-1">PLAY</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:bg-surface-container-highest active:scale-90 transition-colors duration-150 rounded-xl" href="#">
      <Circle  data-icon="leaderboard" aria-hidden={true} focusable="false" />
      <span className="font-status-label text-status-label mt-1">LEADERBOARD</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:bg-surface-container-highest active:scale-90 transition-colors duration-150 rounded-xl" href="#">
      <Circle  data-icon="shopping_cart" aria-hidden={true} focusable="false" />
      <span className="font-status-label text-status-label mt-1">SHOP</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:bg-surface-container-highest active:scale-90 transition-colors duration-150 rounded-xl" href="#">
      <User  data-icon="person" aria-hidden={true} focusable="false" />
      <span className="font-status-label text-status-label mt-1">PROFILE</span>
      </a>
      </nav>
    </>
  );
}
