import { Maximize2, Minimize2, Pause, Volume2, VolumeX, Zap } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { HudSnapshot } from '../game/types';
import { CoinIcon, CrystalIcon, DiamondIcon } from './GameIcons';

interface GameHUDProps {
  hud: HudSnapshot;
  muted: boolean;
  onPause: () => void;
  onToggleMute: () => void;
  onToggleFullscreen: () => void;
  onTouchButton: (dir: 'up' | 'down', pressed: boolean) => void;
  onTriggerAbility: () => void;
}

type TouchLayout = 'phone-compact' | 'phone' | 'phone-landscape' | 'tablet';

interface TouchControlConfig {
  showControls: boolean;
  layout: TouchLayout;
  isShortLandscape: boolean;
  isCompactWidth: boolean;
}

function detectTouchControlConfig(): TouchControlConfig {
  if (typeof window === 'undefined') {
    return { showControls: false, layout: 'tablet', isShortLandscape: false, isCompactWidth: false };
  }
  const w = window.innerWidth;
  const h = window.innerHeight;
  const hasTouch =
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0 ||
    (typeof window.matchMedia === 'function' && window.matchMedia('(any-pointer: coarse)').matches);

  const showControls = hasTouch || w <= 1024;
  const shortSide = Math.min(w, h);
  const isLandscape = w > h;
  const isShortLandscape = isLandscape && h < 480;
  const isCompactWidth = w < 385;

  let layout: TouchLayout = 'tablet';
  if (shortSide < 600) {
    if (isLandscape) {
      layout = 'phone-landscape';
    } else if (w <= 345) {
      layout = 'phone-compact';
    } else {
      layout = 'phone';
    }
  }

  return { showControls, layout, isShortLandscape, isCompactWidth };
}

interface TouchMoveButtonProps {
  dir: 'up' | 'down';
  accent: string;
  sizeClass: string;
  onTouchButton: (dir: 'up' | 'down', pressed: boolean) => void;
}

function TouchMoveButton({ dir, accent, sizeClass, onTouchButton }: TouchMoveButtonProps) {
  const [pressed, setPressed] = useState(false);
  const activePointerId = useRef<number | null>(null);
  const activeTouchActive = useRef(false);

  const pressStart = useCallback(() => {
    setPressed(true);
    onTouchButton(dir, true);
  }, [dir, onTouchButton]);

  const releaseHold = useCallback(() => {
    if (activePointerId.current === null && !activeTouchActive.current) return;
    activePointerId.current = null;
    activeTouchActive.current = false;
    setPressed(false);
    onTouchButton(dir, false);
  }, [dir, onTouchButton]);

  useEffect(() => {
    const handleBlur = () => releaseHold();
    const handleVisibility = () => {
      if (document.hidden) releaseHold();
    };
    window.addEventListener('blur', handleBlur);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('blur', handleBlur);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (activePointerId.current !== null || activeTouchActive.current) {
        activePointerId.current = null;
        activeTouchActive.current = false;
        onTouchButton(dir, false);
      }
    };
  }, [dir, onTouchButton, releaseHold]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (activePointerId.current !== null || activeTouchActive.current) return;
    activePointerId.current = e.pointerId;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic or non-capturable pointers
    }
    pressStart();
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (activePointerId.current !== e.pointerId) return;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }
    releaseHold();
  };

  const handleLostCapture = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (activePointerId.current !== e.pointerId) return;
    releaseHold();
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (activePointerId.current !== null || activeTouchActive.current) return;
    activeTouchActive.current = true;
    pressStart();
  };

  const handleTouchEndOrCancel = (e: React.TouchEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!activeTouchActive.current) return;
    releaseHold();
  };

  const isUp = dir === 'up';

  return (
    <button
      type="button"
      data-touch-control={dir}
      aria-label={isUp ? 'Move Up' : 'Move Down'}
      aria-pressed={pressed}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUpOrCancel}
      onPointerCancel={handlePointerUpOrCancel}
      onLostPointerCapture={handleLostCapture}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEndOrCancel}
      onTouchCancel={handleTouchEndOrCancel}
      onContextMenu={(e) => e.preventDefault()}
      style={{
        touchAction: 'none',
        borderColor: pressed ? accent : 'rgba(255, 255, 255, 0.34)',
        boxShadow: pressed
          ? `0 0 26px ${accent}80, inset 0 0 20px ${accent}45`
          : '0 8px 24px rgba(3, 7, 18, 0.72)',
      }}
      className={`pointer-events-auto select-none flex flex-col items-center justify-center rounded-2xl border-2 transition-all duration-75 cursor-pointer ${sizeClass} ${
        pressed ? 'scale-92 bg-[#102447]/95' : 'scale-100 bg-[#070d1a]/78 hover:bg-[#0d172c]/88'
      }`}
    >
      <span
        aria-hidden="true"
        className="leading-none text-2xl sm:text-3xl font-bold select-none"
        style={{
          color: pressed ? '#ffffff' : accent,
          textShadow: pressed ? `0 0 12px ${accent}` : '0 2px 6px rgba(0,0,0,0.75)',
        }}
      >
        {isUp ? '▲' : '▼'}
      </span>
      <span
        className={`font-display text-[10px] sm:text-[11px] font-extrabold tracking-widest uppercase leading-none mt-1 ${
          pressed ? 'text-white' : 'text-slate-100'
        }`}
      >
        {isUp ? 'UP' : 'DOWN'}
      </span>
    </button>
  );
}

export function GameHUD({
  hud,
  muted,
  onPause,
  onToggleMute,
  onToggleFullscreen,
  onTouchButton,
  onTriggerAbility,
}: GameHUDProps) {
  const [showHint, setShowHint] = useState(true);
  const [touchCfg, setTouchCfg] = useState<TouchControlConfig>(() => detectTouchControlConfig());

  useEffect(() => {
    const syncLayout = () => {
      setTouchCfg(detectTouchControlConfig());
    };
    syncLayout();
    const handleDelayedSync = () => window.setTimeout(syncLayout, 120);
    window.addEventListener('resize', syncLayout, { passive: true });
    window.addEventListener('orientationchange', handleDelayedSync, { passive: true });
    document.addEventListener('fullscreenchange', syncLayout);
    document.addEventListener('webkitfullscreenchange', syncLayout);

    setShowHint(true);
    const t = window.setTimeout(() => setShowHint(false), 6500);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('resize', syncLayout);
      window.removeEventListener('orientationchange', handleDelayedSync);
      document.removeEventListener('fullscreenchange', syncLayout);
      document.removeEventListener('webkitfullscreenchange', syncLayout);
    };
  }, []);

  // Subtle peripheral high-speed tunnel vignette & edge glow (NO backdrop-filter over WebGL)
  const rushAlpha = Math.max(0, Math.min(0.34, (hud.speedMultiplier - 1.2) * 0.34));
  const speedPct = Math.max(4, Math.min(100, Math.round(hud.speedRatio * 100)));

  const btnSizeClass =
    touchCfg.layout === 'phone-compact'
      ? 'w-[62px] h-[62px]'
      : touchCfg.isShortLandscape
        ? 'w-[58px] h-[58px]'
        : touchCfg.layout === 'phone'
          ? 'w-[72px] h-[72px]'
          : 'w-[78px] h-[78px] md:w-22 md:h-22';

  const sideOffsetClass =
    touchCfg.layout === 'tablet'
      ? 'mb-2 md:mb-3'
      : touchCfg.isShortLandscape
        ? 'mb-0.5'
        : 'mb-1';

  const compactTop = touchCfg.isShortLandscape || touchCfg.isCompactWidth;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-between overflow-hidden"
      style={{
        paddingTop: compactTop ? 'max(0.45rem, env(safe-area-inset-top))' : 'max(0.625rem, env(safe-area-inset-top))',
        paddingBottom: compactTop ? 'max(0.45rem, env(safe-area-inset-bottom))' : 'max(0.75rem, env(safe-area-inset-bottom))',
        paddingLeft: 'max(0.5rem, env(safe-area-inset-left))',
        paddingRight: 'max(0.5rem, env(safe-area-inset-right))',
      }}
    >
      {/* Subtle dynamic speed vignette at high multipliers */}
      {rushAlpha > 0.02 && (
        <div
          className="pointer-events-none fixed inset-0 -z-10 transition-opacity duration-300"
          style={{
            boxShadow: `inset 0 0 ${70 + speedPct * 0.9}px rgba(14, 165, 233, ${rushAlpha * 0.55}), inset 0 0 140px rgba(0, 0, 0, ${rushAlpha * 0.85})`,
          }}
        />
      )}

      {/* Top perimeter HUD — leaves >85% of the cave completely unobstructed */}
      <div className="flex flex-nowrap items-start justify-between gap-1.5 sm:gap-3 sm:px-2 lg:px-3">
        {/* Top-left: Distance (m), Score, Live Speed Multiplier Gauge & Active Level */}
        <div
          className={`flex flex-col gap-1 bg-[#070d1a]/78 border border-white/10 rounded-xl shrink-0 ${
            compactTop ? 'px-2.5 py-1.5 min-w-[108px]' : 'px-3 sm:px-4 py-1.5 sm:py-2.5 min-w-[116px] sm:min-w-[186px] sm:gap-1.5'
          }`}
        >
          <div className="flex items-baseline justify-between gap-2 sm:gap-3">
            <span
              className={`font-mono-num font-bold text-white leading-none ${
                compactTop ? 'text-base sm:text-xl' : 'text-lg sm:text-3xl'
              }`}
            >
              {hud.distance.toLocaleString()}
              <span className="text-xs sm:text-sm font-semibold ml-0.5" style={{ color: hud.biomeAccent }}>
                m
              </span>
            </span>
            <span className="inline-flex items-center gap-0.5 sm:gap-1 font-mono-num text-[11px] sm:text-xs font-bold text-sky-300">
              <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5" style={{ color: hud.speedMultiplier >= 1.5 ? '#fbbf24' : hud.biomeAccent }} />
              {hud.speedMultiplier.toFixed(1)}×
            </span>
          </div>

          {/* Slim smooth GPU-composited speed progression bar (zero layout recalc) */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="relative h-1.5 flex-1 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full w-full origin-left rounded-full"
                style={{
                  transform: `scaleX(${speedPct / 100})`,
                  background:
                    hud.speedMultiplier >= 1.8
                      ? 'linear-gradient(90deg, #f59e0b 0%, #ef4444 100%)'
                      : hud.speedMultiplier >= 1.5
                        ? 'linear-gradient(90deg, #38bdf8 0%, #f59e0b 100%)'
                        : hud.biomeAccent,
                }}
              />
            </div>
            <span className="font-mono-num text-[9px] sm:text-[10px] font-semibold text-slate-300 whitespace-nowrap">
              {hud.currentSpeed} m/s
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-slate-300">
            <span>
              Score <strong className="font-mono-num text-white">{hud.score.toLocaleString()}</strong>
            </span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span className="font-medium truncate max-w-[82px] sm:max-w-none" style={{ color: hud.biomeAccent }}>
              Lv.{hud.difficultyLevel} {hud.difficulty}
            </span>
          </div>

          {hud.crystalZoneName && (
            <div className="text-[10px] font-medium tracking-wide text-slate-300/90 border-t border-white/8 pt-1 mt-0.5 truncate max-w-[145px] sm:max-w-none">
              {hud.crystalZoneName}
            </div>
          )}
        </div>

        {/* Center-top: Distance Milestone bonus banner or map callout */}
        <div className="flex flex-col items-center gap-2">
          {hud.milestoneBanner && (
            <div
              key={hud.milestoneBanner.id}
              className="animate-modal-in flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-[#1a1405]/92 border border-amber-400/55 shadow-[0_6px_24px_rgba(250,204,21,0.22)]"
            >
              <CoinIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span className="font-display text-[11px] sm:text-sm font-extrabold tracking-wider text-amber-300 uppercase">
                {hud.milestoneBanner.distance.toLocaleString()}m Milestone · +{hud.milestoneBanner.coins} Coins
                {hud.milestoneBanner.diamonds > 0 && (
                  <span className="text-cyan-300 ml-1.5">· +{hud.milestoneBanner.diamonds} Diamonds</span>
                )}
              </span>
            </div>
          )}

          {!hud.milestoneBanner && hud.biomeBanner && (
            <div
              key={hud.biomeBanner.id}
              className="animate-modal-in hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-[#070d1a]/78 border border-white/12 text-xs font-display font-bold tracking-[0.2em] uppercase"
              style={{ color: hud.biomeBanner.accent }}
            >
              <span>{hud.biomeBanner.name}</span>
            </div>
          )}
        </div>

        {/* Top-right: Best Distance, Wallet Coins, Diamonds, Crystals, Fullscreen, Mute, Pause */}
        <div className="flex flex-col-reverse items-end gap-1.5 sm:flex-row sm:items-center sm:gap-2 shrink-0">
          <div className="flex items-center gap-1 sm:gap-2">
            <div className="hidden lg:flex flex-col items-end justify-center h-11 px-3.5 rounded-xl bg-[#070d1a]/76 border border-white/10">
              <span className="text-[10px] leading-tight text-slate-400">Best</span>
              <span className="font-mono-num text-sm font-bold text-white leading-tight">
                {Math.max(hud.bestDistance, hud.distance).toLocaleString()}m
              </span>
            </div>

            <div
              className={`flex items-center gap-1 sm:gap-2 rounded-xl bg-[#0d1420]/82 border border-amber-400/35 ${
                compactTop ? 'h-7 sm:h-8 px-1.5 sm:px-2.5' : 'h-7 sm:h-11 px-2 sm:px-3.5'
              }`}
              title={`Run: +${hud.coinsRun + hud.bonusCoinsRun} coins`}
            >
              <CoinIcon className="w-3.5 h-3.5 sm:w-5 sm:h-5 shrink-0" />
              <div className="flex flex-col items-end leading-none">
                <span className="font-mono-num text-[10px] sm:text-base font-bold text-amber-300">
                  {hud.walletBalance.toLocaleString()}
                </span>
                {hud.coinsRun + hud.bonusCoinsRun > 0 && (
                  <span className="font-mono-num text-[9px] sm:text-[10px] font-semibold text-amber-200/80">
                    +{(hud.coinsRun + hud.bonusCoinsRun).toLocaleString()}
                  </span>
                )}
              </div>
            </div>

            <div
              className={`flex items-center gap-1 sm:gap-2 rounded-xl bg-[#071324]/86 border border-cyan-400/40 ${
                compactTop ? 'h-7 sm:h-8 px-1.5 sm:px-2.5' : 'h-7 sm:h-11 px-2 sm:px-3.5'
              }`}
              title={`Run: +${hud.diamondsRun + hud.bonusDiamondsRun} diamonds`}
            >
              <DiamondIcon className="w-3.5 h-3.5 sm:w-5 sm:h-5 shrink-0 drop-shadow-[0_0_6px_rgba(56,189,248,0.75)]" />
              <div className="flex flex-col items-end leading-none">
                <span className="font-mono-num text-[10px] sm:text-base font-bold text-cyan-300">
                  {hud.diamondBalance.toLocaleString()}
                </span>
                {hud.diamondsRun + hud.bonusDiamondsRun > 0 && (
                  <span className="font-mono-num text-[9px] sm:text-[10px] font-semibold text-cyan-200/85">
                    +{(hud.diamondsRun + hud.bonusDiamondsRun).toLocaleString()}
                  </span>
                )}
              </div>
            </div>

            <div
              className={`hidden md:flex items-center gap-2 rounded-xl bg-[#070d1a]/76 border border-white/10 ${
                compactTop ? 'h-8 px-2.5' : 'h-11 px-3.5'
              }`}
            >
              <CrystalIcon color={hud.biomeAccent} className="w-5 h-5" />
              <span className="font-mono-num text-base font-bold text-white leading-none">
                {hud.crystals}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {hud.fullscreenSupported && (
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFullscreen();
                }}
                aria-label={hud.isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                className={`pointer-events-auto hidden sm:flex items-center justify-center rounded-xl bg-[#070d1a]/76 hover:bg-slate-800/90 border border-white/12 text-slate-100 transition-colors cursor-pointer ${
                  compactTop ? 'w-8 h-8' : 'w-9 h-9 sm:w-11 sm:h-11'
                }`}
              >
                {hud.isFullscreen ? (
                  <Minimize2 className="w-4 h-4 text-sky-300" />
                ) : (
                  <Maximize2 className="w-4 h-4 text-slate-200" />
                )}
              </button>
            )}

            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onToggleMute();
              }}
              aria-label={muted ? 'Unmute audio' : 'Mute audio'}
              className={`pointer-events-auto flex items-center justify-center rounded-xl bg-[#070d1a]/76 hover:bg-slate-800/90 border border-white/12 text-slate-100 transition-colors cursor-pointer shrink-0 ${
                compactTop ? 'w-8 h-8' : 'w-9 h-9 sm:w-11 sm:h-11'
              }`}
            >
              {muted ? <VolumeX className="w-4 h-4 text-slate-300" /> : <Volume2 className="w-4 h-4 text-sky-300" />}
            </button>

            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onPause();
              }}
              aria-label="Pause game"
              className={`pointer-events-auto flex items-center justify-center rounded-xl bg-[#070d1a]/76 hover:bg-slate-800/90 border border-white/12 text-slate-100 transition-colors cursor-pointer shrink-0 ${
                compactTop ? 'w-8 h-8' : 'w-9 h-9 sm:w-11 sm:h-11'
              }`}
            >
              <Pause className="w-4 h-4 fill-slate-100" />
            </button>
          </div>
        </div>
      </div>

      {/* Floating bonus popup */}
      {hud.bonusPopup && (
        <div
          key={hud.bonusPopup.id}
          className="animate-float-popup pointer-events-none fixed left-[32%] sm:left-[28%] top-[34%] font-display text-lg sm:text-xl font-extrabold tracking-wide drop-shadow-[0_3px_12px_rgba(0,0,0,0.85)]"
          style={{ color: hud.bonusPopup.color }}
        >
          {hud.bonusPopup.label}
        </div>
      )}

      {/* Bottom HUD row: bottom-left active power button + centered cue + bottom-right stacked ▲ UP / ▼ DOWN */}
      <div className="relative flex items-end justify-between gap-2 sm:px-2 lg:px-3">
        {hud.abilityName ? (
          <button
            type="button"
            data-ability-button="true"
            disabled={!hud.abilityReady}
            onPointerDown={(e) => {
              e.stopPropagation();
              if (hud.abilityReady) onTriggerAbility();
            }}
            onClick={(e) => {
              e.stopPropagation();
              if (hud.abilityReady) onTriggerAbility();
            }}
            aria-label={hud.abilityReady ? `Activate ${hud.abilityName}` : `${hud.abilityName} recharging`}
            style={{
              borderColor: hud.abilityActive
                ? hud.abilityAccent
                : hud.abilityReady
                  ? `${hud.abilityAccent}bb`
                  : 'rgba(255,255,255,0.18)',
              boxShadow: hud.abilityActive
                ? `0 0 22px ${hud.abilityAccent}70`
                : hud.abilityReady
                  ? `0 6px 20px ${hud.abilityAccent}38`
                  : '0 6px 18px rgba(3,7,18,0.65)',
            }}
            className={`pointer-events-auto relative z-20 ${sideOffsetClass} flex flex-col items-center justify-center rounded-2xl border-2 px-2.5 sm:px-3 py-2 min-w-[76px] sm:min-w-[96px] bg-[#070d1a]/84 transition-transform active:scale-95 ${
              hud.abilityReady ? 'cursor-pointer hover:bg-[#101c34]/92' : 'cursor-default opacity-80'
            }`}
          >
            <Zap
              className="w-4 h-4 sm:w-5 sm:h-5"
              style={{ color: hud.abilityActive || hud.abilityReady ? hud.abilityAccent : '#64748b' }}
            />
            <span className="font-display text-[9px] sm:text-[10px] font-extrabold text-white leading-tight mt-0.5 whitespace-nowrap">
              {hud.abilityActive
                ? `${hud.abilityTimeLeft.toFixed(1)}s`
                : hud.abilityReady
                  ? 'POWER'
                  : `${Math.ceil(hud.abilityCooldownLeft)}s`}
            </span>
            <span className="text-[8px] sm:text-[9px] text-slate-300 leading-none mt-0.5 whitespace-nowrap max-w-[82px] truncate">
              {hud.abilityReady && !touchCfg.showControls ? 'Space / E' : hud.abilityName}
            </span>
          </button>
        ) : (
          <div className="w-1 shrink-0" aria-hidden="true" />
        )}

        <div
          className={`flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[10px] sm:text-xs font-medium text-slate-200 bg-[#070d1a]/78 border border-white/12 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-center transition-opacity duration-700 max-w-[60vw] sm:max-w-none ${
            showHint ? 'opacity-95' : 'opacity-0'
          }`}
        >
          <span className="font-semibold text-sky-300">
            {touchCfg.showControls ? 'Hold ▲ / ▼ or Drag' : 'Mouse or W/S / ↑↓ to Fly'}
          </span>
          <span className="hidden sm:inline text-slate-500" aria-hidden="true">·</span>
          <span className="hidden sm:inline">Avoid Obstacles</span>
          <span className="hidden sm:inline text-slate-500" aria-hidden="true">·</span>
          <span className="hidden sm:inline text-amber-300">Collect Coins</span>
          <span className="hidden sm:inline text-slate-500" aria-hidden="true">&amp;</span>
          <span className="hidden sm:inline text-cyan-300">Diamonds</span>
        </div>

        {touchCfg.showControls ? (
          <div
            data-touch-cluster="bottom-right"
            className={`relative z-20 ${sideOffsetClass} flex flex-col items-end ${
              touchCfg.isShortLandscape ? 'gap-2' : 'gap-3'
            }`}
            style={{ marginRight: 'max(0.25rem, env(safe-area-inset-right))' }}
          >
            <TouchMoveButton
              dir="up"
              accent={hud.biomeAccent}
              sizeClass={btnSizeClass}
              onTouchButton={onTouchButton}
            />
            <TouchMoveButton
              dir="down"
              accent={hud.biomeAccent}
              sizeClass={btnSizeClass}
              onTouchButton={onTouchButton}
            />
          </div>
        ) : (
          <div className="w-1 shrink-0" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}
