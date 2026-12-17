import { useState } from 'react';

const HERO_ARTWORK_SRC = '/src/assets/images/hero_connected_intelligence_1797219096044.jpg';

export function ConnectedSystemsVisual() {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#713B4B]/20 bg-[#DDAEAD]/30 shadow-sm">
      {!imageError ? (
        <div className="aspect-square w-full overflow-hidden">
          <img
            src={HERO_ARTWORK_SRC}
            alt="Abstract sculptural artwork of connected artificial intelligence nodes and geometric ribbons"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover [filter:hue-rotate(-34deg)_saturate(0.82)] transition-transform duration-500 hover:scale-[1.02]"
          />
        </div>
      ) : (
        <div className="flex aspect-square w-full flex-col items-center justify-center bg-gradient-to-br from-[#F7EEE5] via-[#DDAEAD]/40 to-[#A65F70]/25 p-8 text-center">
          <div className="h-14 w-14 rounded-full border-2 border-[#713B4B] bg-[#A65F70]" />
          <p className="mt-4 font-display text-lg font-semibold text-[#2B141C]">
            Creative Intelligence
          </p>
          <p className="mt-1 text-xs text-[#6B4752]">
            Connected Systems · BS Artificial Intelligence
          </p>
        </div>
      )}
    </div>
  );
}
