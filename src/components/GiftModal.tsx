import { useEffect, useState } from 'react';
import { Heart, Sparkles, X } from 'lucide-react';
import {
  type BouquetConfig,
  type CakeConfig,
  type GiftOption,
  type ThemePalette,
} from '../lib/wishData';
import { audioEngine } from '../lib/audio';
import { SafeImage } from './SafeImage';
import { BouquetArt } from './BouquetArt';
import { InteractiveCake } from './InteractiveCake';
import { type BurstKind } from './CelebrationBurst';

interface GiftModalProps {
  gift: GiftOption | null;
  theme: ThemePalette;
  senderName: string;
  customPromise?: string;
  bouquet: BouquetConfig;
  cake: CakeConfig;
  onClose: () => void;
  onTriggerBurst: (kind: BurstKind) => void;
}

const BURST_MAP: Record<GiftOption['animationStyle'], BurstKind> = {
  hug: 'hearts',
  kiss: 'kisses',
  flowers: 'petals',
  cake: 'confetti',
  sparkler: 'stars',
  promise: 'confetti',
  cocoa: 'stars',
};

const FLOATING_POSITIONS = [
  { left: '14%', delay: '0s', drift: '-18px' },
  { left: '30%', delay: '0.25s', drift: '14px' },
  { left: '52%', delay: '0.1s', drift: '-10px' },
  { left: '70%', delay: '0.35s', drift: '20px' },
  { left: '84%', delay: '0.2s', drift: '-14px' },
];

export function GiftModal({
  gift,
  theme,
  senderName,
  customPromise,
  bouquet,
  cake,
  onClose,
  onTriggerBurst,
}: GiftModalProps) {
  const [pulseCount, setPulseCount] = useState(0);

  useEffect(() => {
    if (!gift) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [gift, onClose]);

  if (!gift) return null;

  const isHeartBurst = gift.animationStyle === 'hug' || gift.animationStyle === 'kiss';
  const isCake = gift.animationStyle === 'cake';
  const isBouquet = gift.animationStyle === 'flowers';
  const displayMessage =
    gift.id === 'promise' && customPromise && customPromise.trim().length > 0
      ? customPromise.trim()
      : gift.revealMessage;

  const handleReplay = () => {
    setPulseCount((c) => c + 1);
    onTriggerBurst(BURST_MAP[gift.animationStyle]);
    if (gift.animationStyle === 'kiss') {
      audioEngine.playSfx('kiss');
    } else if (gift.animationStyle === 'hug') {
      audioEngine.playSfx('hug');
    } else if (gift.animationStyle === 'sparkler' || gift.animationStyle === 'cake') {
      audioEngine.playSfx('sparkle');
    } else {
      audioEngine.playSfx('gift');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gift-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full sm:max-w-md max-h-[90dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl p-6 pb-safe shadow-2xl animate-pop-in"
        style={{
          backgroundColor: theme.cardBg,
          border: `1px solid ${theme.cardBorder}`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 rounded-full bg-black/10 mx-auto mb-3 sm:hidden" aria-hidden="true" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close gift"
          className="touch-btn absolute top-4 right-4 z-20 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center transition-colors hover:bg-black/5 cursor-pointer"
          style={{ color: theme.inkMuted }}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Artwork Stage: Interactive Cake / Custom Bouquet / Cartoon Character */}
        {isCake ? (
          <div className="mb-4 pt-2">
            <div className="text-center mb-3 pr-8 pl-8">
              <p className="text-xs font-medium mb-1" style={{ color: theme.inkMuted }}>
                {senderName ? `From ${senderName}` : 'Special virtual gift'}
                <span className="mx-1.5" aria-hidden="true">·</span>
                {gift.name}
              </p>
              <h3
                id="gift-modal-title"
                className="font-display text-2xl font-semibold leading-snug"
                style={{ color: theme.ink, textWrap: 'balance' }}
              >
                {gift.revealTitle}
              </h3>
            </div>
            <InteractiveCake config={cake} theme={theme} onTriggerBurst={onTriggerBurst} />
            <p className="text-xs leading-relaxed text-center mt-4 mb-5 max-w-xs mx-auto" style={{ color: theme.inkMuted }}>
              {displayMessage}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="touch-btn w-full min-h-[46px] px-5 py-2.5 rounded-2xl text-sm font-medium transition-colors cursor-pointer"
              style={{
                backgroundColor: theme.accentSoft,
                color: theme.accent,
              }}
            >
              Back to wish
            </button>
          </div>
        ) : (
          <>
            <div
              className="relative mx-auto w-full max-w-[240px] aspect-square rounded-3xl overflow-hidden flex items-center justify-center mb-5"
              style={{
                backgroundColor: gift.bgTint,
                border: `1px solid ${theme.cardBorder}`,
              }}
            >
              <div
                key={pulseCount}
                className={`w-full h-full flex items-center justify-center ${
                  gift.animationStyle === 'hug'
                    ? 'animate-hug-squeeze'
                    : 'animate-float-gentle'
                }`}
              >
                {isBouquet ? (
                  <BouquetArt config={bouquet} className="w-[88%] h-[88%] object-contain" />
                ) : (
                  <SafeImage
                    src={gift.image}
                    alt={gift.name}
                    className="w-full h-full object-cover"
                    fallbackBg={gift.bgTint}
                  />
                )}
              </div>

              {FLOATING_POSITIONS.map((pos, idx) => (
                <span
                  key={`${pulseCount}-${idx}`}
                  className="pointer-events-none absolute bottom-3"
                  style={{
                    left: pos.left,
                    animation: `float-up-fade 2.1s ease-out ${pos.delay} infinite`,
                    ['--drift-x' as string]: pos.drift,
                    color: theme.accent,
                  }}
                  aria-hidden="true"
                >
                  {isHeartBurst ? (
                    <Heart className="w-5 h-5 fill-current opacity-85" />
                  ) : (
                    <Sparkles className="w-5 h-5 opacity-85" />
                  )}
                </span>
              ))}
            </div>

            <div className="text-center">
              <p className="text-xs font-medium mb-1" style={{ color: theme.inkMuted }}>
                {senderName ? `From ${senderName}` : 'Special virtual gift'}
                <span className="mx-1.5" aria-hidden="true">·</span>
                {gift.name}
              </p>
              <h3
                id="gift-modal-title"
                className="font-display text-2xl font-semibold mb-2.5 leading-snug"
                style={{ color: theme.ink, textWrap: 'balance' }}
              >
                {gift.revealTitle}
              </h3>
              <p
                className="text-[15px] leading-relaxed mb-6 mx-auto max-w-xs"
                style={{ color: theme.inkMuted }}
              >
                {displayMessage}
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={handleReplay}
                  className="touch-btn flex-1 min-h-[48px] px-5 py-3 rounded-2xl text-sm font-semibold transition-transform active:scale-[0.97] whitespace-nowrap cursor-pointer"
                  style={{
                    backgroundColor: theme.accent,
                    color: theme.accentInk,
                  }}
                >
                  {gift.buttonLabel}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="touch-btn sm:w-auto min-h-[48px] px-5 py-3 rounded-2xl text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                  style={{
                    backgroundColor: theme.accentSoft,
                    color: theme.accent,
                  }}
                >
                  Back to wish
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
