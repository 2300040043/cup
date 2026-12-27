import { useState } from 'react';
import { getMapConfig } from '../game/mapConfiguration';
import type { MapId } from '../game/types';

/**
 * Displays each map's individual optimized WebP artwork from `public/assets/maps/<mapId>.webp`.
 * Lazy-loaded with a clean CSS gradient fallback so broken image frames never appear.
 */
export function MapThumbnail({ mapId, locked }: { mapId: MapId; locked?: boolean }) {
  const [failed, setFailed] = useState(false);
  const cfg = getMapConfig(mapId);
  const src = `${import.meta.env.BASE_URL}assets/maps/${mapId}.webp`;

  return (
    <div
      className="relative w-full aspect-[4/3] overflow-hidden"
      style={{
        background: `linear-gradient(135deg, #060913 0%, ${cfg.accentHex}38 55%, #060913 100%)`,
      }}
    >
      {!failed ? (
        <img
          src={src}
          alt={cfg.name}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover block transition-transform duration-300 group-hover:scale-105 ${
            locked ? 'brightness-[0.58] saturate-[0.72]' : ''
          }`}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-xs font-display font-bold text-slate-200 px-3 text-center">
          {cfg.name}
        </div>
      )}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10"
        style={{ background: 'linear-gradient(180deg, rgba(12,20,38,0) 0%, rgba(12,20,38,0.88) 100%)' }}
      />
    </div>
  );
}
