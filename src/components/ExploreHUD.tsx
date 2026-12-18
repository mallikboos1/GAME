import React from 'react';
import {
  Compass,
  Sun,
  Sunset,
  Moon,
  Clock,
  Footprints,
  Zap,
  Home,
  Play,
  Sparkles,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  RotateCw,
  CloudRain,
  Wind,
  CloudSun,
} from 'lucide-react';
import { ExploreState, TimeOfDayPreset, WeatherType } from '../types/game';

interface ExploreHUDProps {
  exploreState: ExploreState;
  totalVaultCoins: number;
  onCycleTimeOfDay: () => void;
  onCycleWeather: () => void;
  onToggleSprint: () => void;
  onInteract: () => void;
  onJump: () => void;
  onSwitchToRunner: () => void;
  onMainMenu: () => void;
  onInputChange: (
    key: 'forward' | 'backward' | 'left' | 'right' | 'sprint' | 'camLeft' | 'camRight',
    pressed: boolean
  ) => void;
}

const getTimeIcon = (preset: TimeOfDayPreset, isNight: boolean) => {
  if (preset === 'NIGHT' || (preset === 'AUTO' && isNight)) return Moon;
  if (preset === 'SUNSET') return Sunset;
  if (preset === 'DAY') return Sun;
  return Clock;
};

const getWeatherIcon = (preset: WeatherType, isRaining: boolean) => {
  if (preset === 'RAIN' || isRaining) return CloudRain;
  if (preset === 'BREEZY') return Wind;
  return CloudSun;
};

export const ExploreHUD: React.FC<ExploreHUDProps> = ({
  exploreState,
  totalVaultCoins,
  onCycleTimeOfDay,
  onCycleWeather,
  onToggleSprint,
  onInteract,
  onJump,
  onSwitchToRunner,
  onMainMenu,
  onInputChange,
}) => {
  const TimeIcon = getTimeIcon(exploreState.timeOfDayPreset, exploreState.isNight);
  const WeatherIcon = getWeatherIcon(exploreState.weatherPreset, exploreState.isRaining);

  const bindHold = (key: 'forward' | 'backward' | 'left' | 'right' | 'camLeft' | 'camRight') => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.stopPropagation();
      onInputChange(key, true);
    },
    onPointerUp: (e: React.PointerEvent) => {
      e.stopPropagation();
      onInputChange(key, false);
    },
    onPointerLeave: () => onInputChange(key, false),
    onPointerCancel: () => onInputChange(key, false),
  });

  return (
    <div className="absolute inset-0 pointer-events-none select-none flex flex-col justify-between p-4 md:p-5 overflow-hidden">
      {/* Top Bar: Location + Gold Vault (Left) | Sky Cycle + Mode Controls (Right) */}
      <div className="flex flex-wrap items-start justify-between gap-2 w-full">
        {/* Left: Current Biome / Location & Stats */}
        <div className="flex flex-col gap-1.5 pointer-events-auto">
          <div className="flex items-center gap-2.5 bg-slate-950/85 border border-emerald-500/40 px-3.5 py-2 rounded-2xl shadow-xl">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center text-emerald-300 shrink-0">
              <Compass size={18} />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-wider text-emerald-400 font-bold leading-none">
                Open World • {exploreState.surfaceType}
              </span>
              <span className="text-sm md:text-base font-extrabold text-white leading-tight mt-0.5">
                {exploreState.locationName}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-slate-950/85 border border-amber-500/35 px-3 py-1 rounded-xl text-xs font-mono font-bold text-amber-300 shadow">
              <span>🪙</span>
              <span>{totalVaultCoins.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-950/85 border border-cyan-500/35 px-3 py-1 rounded-xl text-xs font-mono font-bold text-cyan-300 shadow">
              <Sparkles size={13} />
              <span>
                {exploreState.interactionsCompleted}/{exploreState.totalInteractions} Landmarks
              </span>
            </div>
          </div>
        </div>

        {/* Right: Day/Night Sky Control, Walk/Run Toggle, Runner Switch & Menu */}
        <div className="flex flex-wrap items-center gap-2 pointer-events-auto">
          <button
            onClick={onCycleTimeOfDay}
            onPointerDown={(e) => e.stopPropagation()}
            className="flex items-center gap-2 bg-slate-950/85 hover:bg-slate-900 border border-sky-400/40 px-3 py-2 rounded-xl text-xs font-bold text-sky-200 shadow-lg transition cursor-pointer"
            title="Cycle Sky Time of Day (Key: T)"
          >
            <TimeIcon size={16} className={exploreState.isNight ? 'text-indigo-300' : 'text-amber-300'} />
            <div className="flex flex-col text-left leading-tight">
              <span className="text-[9px] uppercase tracking-wider text-slate-400">
                Sky: {exploreState.timeOfDayPreset}
              </span>
              <span className="text-xs font-bold text-white">{exploreState.timeOfDayLabel}</span>
            </div>
          </button>

          <button
            onClick={onCycleWeather}
            onPointerDown={(e) => e.stopPropagation()}
            className="flex items-center gap-2 bg-slate-950/85 hover:bg-slate-900 border border-cyan-400/40 px-3 py-2 rounded-xl text-xs font-bold text-cyan-200 shadow-lg transition cursor-pointer"
            title="Cycle Weather: Clear / Breezy / Rain (Key: R)"
          >
            <WeatherIcon size={16} className={exploreState.isRaining ? 'text-cyan-300' : 'text-emerald-300'} />
            <div className="flex flex-col text-left leading-tight">
              <span className="text-[9px] uppercase tracking-wider text-slate-400">
                Weather: {exploreState.weatherPreset}
              </span>
              <span className="text-xs font-bold text-white">{exploreState.weatherLabel}</span>
            </div>
          </button>

          <button
            onClick={onToggleSprint}
            onPointerDown={(e) => e.stopPropagation()}
            className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-extrabold shadow-lg transition cursor-pointer ${
              exploreState.isSprinting
                ? 'bg-amber-500/90 border-amber-300 text-slate-950'
                : 'bg-slate-950/85 hover:bg-slate-900 border-slate-700 text-slate-200'
            }`}
            title="Toggle Walk / Run (Hold Shift)"
          >
            {exploreState.isSprinting ? <Zap size={15} /> : <Footprints size={15} />}
            <span>{exploreState.isSprinting ? 'RUN' : 'WALK'}</span>
          </button>

          <button
            onClick={onSwitchToRunner}
            onPointerDown={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 px-3 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-black shadow-lg transition cursor-pointer"
            title="Switch to Endless Chase Runner Mode"
          >
            <Play size={14} className="fill-slate-950" />
            <span className="hidden sm:inline">Runner Mode</span>
          </button>

          <button
            onClick={onMainMenu}
            onPointerDown={(e) => e.stopPropagation()}
            className="w-10 h-10 bg-slate-950/85 hover:bg-slate-900 border border-slate-700 rounded-xl flex items-center justify-center text-slate-200 hover:text-white shadow-lg transition cursor-pointer"
            title="Return to Main Menu (Esc)"
          >
            <Home size={18} />
          </button>
        </div>
      </div>

      {/* Bottom Area: Contextual Interact Prompt, Feedback Toast & Controls */}
      <div className="flex flex-col items-center gap-2.5 w-full">
        {/* Discovery / Interaction Feedback Banner */}
        {exploreState.interactFeedback && (
          <div className="max-w-lg px-4 py-2 rounded-2xl bg-emerald-950/90 border border-emerald-400/60 text-emerald-100 text-xs md:text-sm font-bold text-center shadow-2xl">
            {exploreState.interactFeedback}
          </div>
        )}

        {/* Contextual Interact Button when near Chest / Brazier / Shrine / Signpost */}
        {exploreState.nearbyPrompt && (
          <button
            onClick={onInteract}
            onPointerDown={(e) => e.stopPropagation()}
            className="pointer-events-auto px-5 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-950 font-black text-sm tracking-wide shadow-[0_6px_24px_rgba(245,158,11,0.45)] border-t-2 border-amber-200 flex items-center gap-2.5 transition cursor-pointer"
          >
            <span className="px-2 py-0.5 rounded-md bg-slate-950 text-amber-300 font-mono text-xs">E</span>
            <span>{exploreState.nearbyPrompt}</span>
          </button>
        )}

        {/* Mobile / Touch D-Pad + Camera + Jump Controls */}
        <div className="flex justify-between items-end w-full md:hidden pointer-events-auto">
          <div className="grid grid-cols-3 gap-1.5 w-36">
            <div />
            <button
              {...bindHold('forward')}
              className="h-11 bg-slate-950/80 active:bg-emerald-600/80 border border-slate-700 rounded-xl flex items-center justify-center text-white"
            >
              <ArrowUp size={20} />
            </button>
            <div />
            <button
              {...bindHold('left')}
              className="h-11 bg-slate-950/80 active:bg-emerald-600/80 border border-slate-700 rounded-xl flex items-center justify-center text-white"
            >
              <ArrowLeft size={20} />
            </button>
            <button
              {...bindHold('backward')}
              className="h-11 bg-slate-950/80 active:bg-emerald-600/80 border border-slate-700 rounded-xl flex items-center justify-center text-white"
            >
              <ArrowDown size={20} />
            </button>
            <button
              {...bindHold('right')}
              className="h-11 bg-slate-950/80 active:bg-emerald-600/80 border border-slate-700 rounded-xl flex items-center justify-center text-white"
            >
              <ArrowRight size={20} />
            </button>
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="flex gap-1.5">
              <button
                {...bindHold('camLeft')}
                className="w-11 h-10 bg-slate-950/80 active:bg-sky-600/80 border border-slate-700 rounded-xl flex items-center justify-center text-sky-300"
                title="Rotate Camera Left"
              >
                <RotateCcw size={17} />
              </button>
              <button
                {...bindHold('camRight')}
                className="w-11 h-10 bg-slate-950/80 active:bg-sky-600/80 border border-slate-700 rounded-xl flex items-center justify-center text-sky-300"
                title="Rotate Camera Right"
              >
                <RotateCw size={17} />
              </button>
            </div>
            <button
              onClick={onJump}
              onPointerDown={(e) => e.stopPropagation()}
              className="px-5 h-12 bg-amber-500 active:bg-amber-400 border border-amber-300 rounded-2xl text-slate-950 font-black text-xs uppercase tracking-wider shadow-xl"
            >
              Jump
            </button>
          </div>
        </div>

        {/* Desktop Compact Controls Bar */}
        <div className="hidden md:flex items-center gap-2.5 bg-slate-950/80 border border-slate-800 px-4 py-1.5 rounded-full text-[11px] font-mono text-slate-300 shadow-lg">
          <span>[WASD / Arrows] Move</span>
          <span className="text-slate-600">•</span>
          <span>[Shift] Run</span>
          <span className="text-slate-600">•</span>
          <span>[Space] Jump / Climb</span>
          <span className="text-slate-600">•</span>
          <span>[Drag / Q-C] Camera</span>
          <span className="text-slate-600">•</span>
          <span>[E] Interact</span>
          <span className="text-slate-600">•</span>
          <span>[T] Day/Night</span>
          <span className="text-slate-600">•</span>
          <span>[R] Weather</span>
        </div>
      </div>
    </div>
  );
};
