import { Check, Lock, Sparkles, X, Zap } from 'lucide-react';
import { useState } from 'react';
import { getAllEyeSkins, getEyeSkinConfig, type EyeSkinConfig } from '../game/eyeSkins';
import type { EyeSkinId } from '../game/types';
import { DiamondIcon } from './GameIcons';
import { SkinPreview3D } from './SkinPreview3D';

interface SkinsModalProps {
  diamondBalance: number;
  unlockedSkins: EyeSkinId[];
  selectedSkin: EyeSkinId;
  onSelectSkin: (id: EyeSkinId) => void;
  onBuySkin: (id: EyeSkinId) => { ok: boolean; reason?: string };
  onClose: () => void;
}

const TIER_FILTERS: Array<'All' | EyeSkinConfig['tierLabel']> = [
  'All',
  'Classic',
  'Rare',
  'Epic',
  'Legendary',
  'Mythic',
];

function SkinThumb({ skin, locked }: { skin: EyeSkinConfig; locked: boolean }) {
  const [failed, setFailed] = useState(false);
  const src = `${import.meta.env.BASE_URL}${skin.thumbnailPath}`;

  if (failed) {
    return (
      <div
        className={`w-full aspect-square rounded-xl flex items-center justify-center ${
          locked ? 'brightness-[0.65]' : ''
        }`}
        style={{ background: 'radial-gradient(circle, #0e1628 0%, #050811 100%)' }}
      >
        <div
          className="w-11 h-11 rounded-full shadow-inner"
          style={{ background: skin.previewGradient }}
        />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={skin.name}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full aspect-square object-cover rounded-xl bg-[#050811] ${
        locked ? 'brightness-[0.72] saturate-[0.88]' : ''
      }`}
    />
  );
}

export function SkinsModal({
  diamondBalance,
  unlockedSkins,
  selectedSkin,
  onSelectSkin,
  onBuySkin,
  onClose,
}: SkinsModalProps) {
  const allSkins = getAllEyeSkins();
  const [previewId, setPreviewId] = useState<EyeSkinId>(selectedSkin);
  const [tierFilter, setTierFilter] = useState<'All' | EyeSkinConfig['tierLabel']>('All');
  const [confirmSkinId, setConfirmSkinId] = useState<EyeSkinId | null>(null);
  const [feedbackError, setFeedbackError] = useState<string | null>(null);
  const [abilityTriggerSeq, setAbilityTriggerSeq] = useState(0);

  const previewSkin = getEyeSkinConfig(previewId);
  const previewUnlocked = previewSkin.price === 0 || unlockedSkins.includes(previewSkin.id);
  const previewEquipped = previewUnlocked && selectedSkin === previewSkin.id;
  const previewCanAfford = diamondBalance >= previewSkin.price;

  const confirmSkin = confirmSkinId ? getEyeSkinConfig(confirmSkinId) : null;
  const confirmCanAfford = confirmSkin ? diamondBalance >= confirmSkin.price : false;

  const filteredSkins =
    tierFilter === 'All' ? allSkins : allSkins.filter((s) => s.tierLabel === tierFilter);

  const handleConfirmPurchase = () => {
    if (!confirmSkinId) return;
    const cfg = getEyeSkinConfig(confirmSkinId);
    const res = onBuySkin(confirmSkinId);
    if (res.ok) {
      setPreviewId(confirmSkinId);
      setConfirmSkinId(null);
      setFeedbackError(null);
      setAbilityTriggerSeq((n) => n + 1);
    } else {
      setFeedbackError(
        `Insufficient diamonds. Need ${cfg.price.toLocaleString()} diamonds to unlock ${cfg.name}.`
      );
    }
  };

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center p-2 sm:p-4 bg-[#040812]/88">
      <div className="animate-modal-in w-full max-w-6xl h-[94dvh] max-h-[820px] flex flex-col rounded-2xl bg-[#0a1120] border border-white/12 shadow-[0_24px_64px_rgba(0,0,0,0.82)] text-slate-100 overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/10 shrink-0">
          <div className="min-w-0">
            <h2 className="font-display text-lg sm:text-2xl font-extrabold tracking-wide text-white truncate">
              Eye Styles Shop
            </h2>
            <p className="text-[11px] sm:text-xs text-slate-400">
              {unlockedSkins.length} of {allSkins.length} unlocked · Diamond currency only
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#061222] border border-cyan-400/40 text-cyan-300 font-mono-num text-sm sm:text-base font-bold">
              <DiamondIcon className="w-4 h-4 drop-shadow-[0_0_6px_rgba(56,189,248,0.75)]" />
              <span>{diamondBalance.toLocaleString()}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/6 hover:bg-white/14 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main split body: Left 3D Preview Studio + Right 20-Skin Catalog */}
        <div className="flex-1 min-h-0 flex flex-col lg:grid lg:grid-cols-[360px_1fr] overflow-y-auto lg:overflow-hidden">
          {/* Left: Live Rotating 3D Eyeball Studio */}
          <div className="flex flex-col gap-3 p-4 sm:p-5 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#070c18] shrink-0 lg:overflow-y-auto">
            <div
              className="relative w-full h-52 sm:h-60 lg:h-64 rounded-2xl overflow-hidden border border-white/10"
              style={{
                background: `radial-gradient(circle at 50% 45%, ${previewSkin.ability.accentHex}2a 0%, #050912 72%)`,
              }}
            >
              <SkinPreview3D skinId={previewId} abilityTriggerSeq={abilityTriggerSeq} />
              <div className="pointer-events-none absolute top-2.5 left-3 text-[11px] font-medium text-slate-300/90">
                #{String(previewSkin.index).padStart(2, '0')} · {previewSkin.tierLabel}
              </div>
              <div className="pointer-events-none absolute bottom-2.5 inset-x-0 text-center text-[10px] text-slate-400">
                Drag to rotate 3D model
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-extrabold text-white truncate">
                  {previewSkin.name}
                </h3>
                <span
                  className="text-xs font-semibold shrink-0"
                  style={{ color: previewUnlocked ? '#38bdf8' : '#67e8f9' }}
                >
                  {previewSkin.price === 0
                    ? 'FREE'
                    : previewUnlocked
                      ? 'Owned'
                      : `${previewSkin.price.toLocaleString()} ◆`}
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{previewSkin.tagline}</p>
            </div>

            {/* Active Ability Details */}
            <div className="rounded-xl bg-[#0c1426] border border-white/10 p-3 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-white">
                  <Zap className="w-3.5 h-3.5" style={{ color: previewSkin.ability.accentHex }} />
                  {previewSkin.ability.name}
                </span>
                {previewSkin.ability.kind !== 'none' && (
                  <span className="font-mono-num text-[11px] text-slate-400">
                    {previewSkin.ability.duration}s · {previewSkin.ability.cooldown}s CD
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-300 leading-snug">{previewSkin.ability.summary}</p>
              {previewSkin.ability.kind !== 'none' && (
                <button
                  type="button"
                  onClick={() => setAbilityTriggerSeq((n) => n + 1)}
                  className="mt-0.5 flex items-center justify-center gap-1.5 h-8 rounded-lg bg-white/8 hover:bg-white/14 border border-white/12 text-xs font-semibold text-slate-100 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" style={{ color: previewSkin.ability.accentHex }} />
                  <span>Preview Power</span>
                </button>
              )}
            </div>

            {/* Action button */}
            {previewUnlocked ? (
              <button
                type="button"
                onClick={() => onSelectSkin(previewSkin.id)}
                className={`flex items-center justify-center gap-2 h-11 rounded-xl font-display text-sm font-extrabold tracking-wider transition-colors cursor-pointer ${
                  previewEquipped
                    ? 'bg-sky-400/20 border border-sky-400/50 text-sky-200'
                    : 'bg-sky-400 hover:bg-sky-300 text-slate-950'
                }`}
              >
                {previewEquipped && <Check className="w-4 h-4 stroke-[3]" />}
                <span>{previewEquipped ? 'EQUIPPED' : 'EQUIP STYLE'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setFeedbackError(null);
                  setConfirmSkinId(previewSkin.id);
                }}
                className={`flex items-center justify-center gap-2 h-11 rounded-xl font-display text-sm font-extrabold tracking-wider transition-colors cursor-pointer ${
                  previewCanAfford
                    ? 'bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.28)]'
                    : 'bg-slate-800 hover:bg-slate-700 border border-white/12 text-slate-200'
                }`}
              >
                <Lock className="w-3.5 h-3.5" />
                <DiamondIcon className="w-4 h-4" />
                <span className="font-mono-num">{previewSkin.price.toLocaleString()}</span>
              </button>
            )}
          </div>

          {/* Right: Filter Bar + 20 Unique Skin Cards */}
          <div className="flex-1 min-h-0 flex flex-col lg:overflow-hidden">
            <div className="flex items-center justify-between sm:justify-start gap-1 sm:gap-1.5 px-3 sm:px-5 py-2.5 sm:py-3 border-b border-white/8 overflow-x-auto shrink-0">
              {TIER_FILTERS.map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setTierFilter(tier)}
                  className={`px-2 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    tierFilter === tier
                      ? 'bg-white/16 text-white'
                      : 'bg-transparent text-slate-400 hover:text-white hover:bg-white/6'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-5">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {filteredSkins.map((skin) => {
                  const isUnlocked = skin.price === 0 || unlockedSkins.includes(skin.id);
                  const isEquipped = isUnlocked && selectedSkin === skin.id;
                  const isPreviewing = previewId === skin.id;

                  return (
                    <button
                      key={skin.id}
                      type="button"
                      onClick={() => {
                        setPreviewId(skin.id);
                        setFeedbackError(null);
                      }}
                      className={`group text-left flex flex-col gap-2 rounded-xl p-2 bg-[#0c1426] border transition-colors cursor-pointer ${
                        isPreviewing
                          ? 'border-sky-400 shadow-[0_0_0_1px_rgba(56,189,248,0.45)]'
                          : isEquipped
                            ? 'border-emerald-400/60'
                            : 'border-white/10 hover:border-white/28'
                      }`}
                    >
                      <div className="relative">
                        <SkinThumb skin={skin} locked={!isUnlocked} />
                        {isEquipped && (
                          <div className="absolute top-1.5 right-1.5 flex items-center justify-center w-6 h-6 rounded-lg bg-emerald-400 text-slate-950">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                        )}
                        {!isUnlocked && (
                          <div className="absolute top-1.5 right-1.5 flex items-center justify-center w-6 h-6 rounded-lg bg-[#050912]/85 border border-white/15 text-cyan-300">
                            <Lock className="w-3 h-3" />
                          </div>
                        )}
                      </div>
                      <div className="px-0.5 pb-0.5 min-w-0">
                        <div className="font-display text-xs sm:text-[13px] font-bold text-white truncate">
                          {skin.name}
                        </div>
                        <div className="flex items-center gap-1 mt-0.5 text-[11px] font-mono-num truncate">
                          {isEquipped ? (
                            <span className="text-emerald-300 font-semibold">Equipped</span>
                          ) : isUnlocked ? (
                            <span className="text-sky-300">Owned</span>
                          ) : (
                            <>
                              <DiamondIcon className="w-3 h-3 shrink-0" />
                              <span className="text-cyan-300 truncate">
                                {skin.price.toLocaleString()}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Purchase Confirmation Modal */}
      {confirmSkin && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-[#02050c]/82">
          <div className="animate-modal-in w-full max-w-sm rounded-2xl bg-[#0c1426] border border-white/15 p-5 shadow-2xl">
            <h3 className="font-display text-xl font-extrabold text-white mb-3">
              Unlock {confirmSkin.name}?
            </h3>
            <div className="w-32 mx-auto mb-4">
              <SkinThumb skin={confirmSkin} locked={false} />
            </div>

            <div className="flex flex-col gap-2 text-sm mb-4">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Price</span>
                <span className="flex items-center gap-1.5 font-mono-num font-bold text-cyan-300">
                  <DiamondIcon className="w-4 h-4" />
                  {confirmSkin.price.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Your Diamonds</span>
                <span className="font-mono-num font-bold text-white">
                  {diamondBalance.toLocaleString()}
                </span>
              </div>
              {confirmCanAfford && (
                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                  <span className="text-slate-400">Balance After</span>
                  <span className="font-mono-num font-bold text-emerald-300">
                    {(diamondBalance - confirmSkin.price).toLocaleString()}
                  </span>
                </div>
              )}
            </div>

            {(!confirmCanAfford || feedbackError) && (
              <div className="rounded-xl bg-rose-500/15 border border-rose-400/35 px-3.5 py-2.5 text-xs font-medium text-rose-200 mb-4">
                {feedbackError ??
                  `Need ${(confirmSkin.price - diamondBalance).toLocaleString()} more diamonds. Coins cannot be used for eye styles.`}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setConfirmSkinId(null);
                  setFeedbackError(null);
                }}
                className="h-11 rounded-xl bg-slate-800 hover:bg-slate-700 border border-white/10 text-slate-100 font-semibold text-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!confirmCanAfford}
                onClick={handleConfirmPurchase}
                className={`h-11 rounded-xl font-display text-sm font-extrabold tracking-wider transition-colors ${
                  confirmCanAfford
                    ? 'bg-cyan-400 hover:bg-cyan-300 text-slate-950 cursor-pointer'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                Unlock
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
