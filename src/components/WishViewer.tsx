import { useEffect, useState } from 'react';
import {
  Cake,
  Check,
  Gift,
  Heart,
  MailOpen,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  ART_ASSETS,
  CHARACTERS,
  GIFTS,
  type GiftId,
  type GiftOption,
  OCCASIONS,
  THEMES,
  type WishData,
} from '../lib/wishData';
import { audioEngine } from '../lib/audio';
import { SafeImage } from './SafeImage';
import { BouquetArt } from './BouquetArt';
import { GiftModal } from './GiftModal';
import { type BurstKind } from './CelebrationBurst';

interface WishViewerProps {
  wish: WishData;
  isPreview?: boolean;
  onExitPreview?: () => void;
  onCreateOwn: () => void;
  onTriggerBurst: (kind: BurstKind) => void;
}

const GIFT_BURST_MAP: Record<GiftOption['animationStyle'], BurstKind> = {
  hug: 'hearts',
  kiss: 'kisses',
  flowers: 'petals',
  cake: 'confetti',
  sparkler: 'stars',
  promise: 'confetti',
  cocoa: 'stars',
};

const HUG_REACTIONS = [
  'Sent a huge cozy hug back!',
  'Double bear hug delivered!',
  'A flurry of sweet kisses sent!',
  'Heart bursting with happiness!',
];

export function WishViewer({
  wish,
  isPreview = false,
  onExitPreview,
  onCreateOwn,
  onTriggerBurst,
}: WishViewerProps) {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'revealed'>('sealed');
  const [musicOn, setMusicOn] = useState(false);
  const [openedGifts, setOpenedGifts] = useState<GiftId[]>([]);
  const [activeGift, setActiveGift] = useState<GiftOption | null>(null);
  const [hugCount, setHugCount] = useState(0);

  const occasion = OCCASIONS[wish.occasion];
  const theme = THEMES[wish.theme];
  const char = CHARACTERS[wish.character];

  useEffect(() => {
    return () => {
      audioEngine.stopMusic();
    };
  }, []);

  const handleOpenEnvelope = () => {
    if (stage !== 'sealed') return;
    setStage('opening');
    audioEngine.playSfx('open');
    audioEngine.startMusic(wish.melody);
    setMusicOn(true);
    onTriggerBurst('confetti');

    window.setTimeout(() => {
      setStage('revealed');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 820);
  };

  const handleToggleMusic = () => {
    if (musicOn) {
      audioEngine.stopMusic();
      setMusicOn(false);
    } else {
      audioEngine.startMusic(wish.melody);
      setMusicOn(true);
    }
  };

  const handleReplay = () => {
    setStage('sealed');
    setActiveGift(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenGift = (gift: GiftOption) => {
    if (!openedGifts.includes(gift.id)) {
      setOpenedGifts((prev) => [...prev, gift.id]);
    }
    setActiveGift(gift);
    onTriggerBurst(GIFT_BURST_MAP[gift.animationStyle]);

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

  const handleSendHugBack = () => {
    setHugCount((c) => c + 1);
    onTriggerBurst(hugCount % 2 === 0 ? 'hearts' : 'kisses');
    audioEngine.playSfx(hugCount % 2 === 0 ? 'hug' : 'kiss');
  };

  const displayRecipient = wish.recipient.trim() || 'you';
  const displaySender = wish.sender.trim();
  const paragraphs = wish.letter.split(/\n+/).filter((line) => line.trim().length > 0);
  const allOpened = wish.gifts.every((id) => openedGifts.includes(id));

  if (stage === 'sealed' || stage === 'opening') {
    return (
      <div className="min-h-[calc(100dvh-64px)] w-full flex flex-col items-center justify-center px-4 py-8 pb-safe">
        {isPreview && onExitPreview && (
          <button
            type="button"
            onClick={() => {
              audioEngine.stopMusic();
              onExitPreview();
            }}
            className="touch-btn mb-6 min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap"
            style={{
              backgroundColor: 'rgba(255,255,255,0.85)',
              color: theme.ink,
              border: `1px solid ${theme.cardBorder}`,
            }}
          >
            Back to editing
          </button>
        )}

        <div className="w-full max-w-sm text-center animate-fade-up">
          <div
            className="w-36 h-36 sm:w-40 sm:h-40 mx-auto -mb-6 relative z-10 rounded-full overflow-hidden shadow-md animate-float-slow"
            style={{
              backgroundColor: char.bgTint,
              border: '4px solid #ffffff',
            }}
          >
            <SafeImage
              src={char.image}
              alt={char.name}
              className="w-full h-full object-cover"
              fallbackBg={char.bgTint}
            />
          </div>

          <button
            type="button"
            onClick={handleOpenEnvelope}
            className="touch-btn envelope-perspective relative w-full aspect-[4/3] rounded-3xl shadow-lg cursor-pointer group block focus-visible:outline-2 focus-visible:outline-offset-4 transition-transform active:scale-[0.98]"
            style={{
              backgroundColor: theme.envelopeBody,
              border: `1px solid ${theme.cardBorder}`,
            }}
            aria-label={occasion.openButtonLabel}
          >
            <div
              className="absolute inset-x-6 top-6 bottom-5 rounded-2xl flex flex-col items-center justify-center p-4 transition-transform duration-700"
              style={{
                backgroundColor: theme.envelopeInner,
                border: `1px solid ${theme.cardBorder}`,
                transform: stage === 'opening' ? 'translate3d(0, -34px, 0)' : 'translate3d(0, 0, 0)',
              }}
            >
              <p className="text-xs font-medium mb-1" style={{ color: theme.inkMuted }}>
                {occasion.envelopeSubtitle}
              </p>
              <p className="font-display text-2xl font-semibold" style={{ color: theme.ink }}>
                For {displayRecipient}
              </p>
              {displaySender && (
                <p className="text-xs mt-1.5" style={{ color: theme.inkMuted }}>
                  From {displaySender}
                </p>
              )}
            </div>

            <div
              className="absolute inset-0 rounded-3xl pointer-events-none"
              style={{
                clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
                backgroundColor: theme.envelopeBody,
                opacity: 0.96,
              }}
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 rounded-3xl pointer-events-none"
              style={{
                clipPath: 'polygon(0 0, 50% 52%, 0 100%)',
                backgroundColor: theme.envelopeFlap,
                opacity: 0.35,
              }}
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 rounded-3xl pointer-events-none"
              style={{
                clipPath: 'polygon(100% 0, 50% 52%, 100% 100%)',
                backgroundColor: theme.envelopeFlap,
                opacity: 0.35,
              }}
              aria-hidden="true"
            />

            <div
              className={`envelope-flap absolute inset-x-0 top-0 h-[56%] rounded-t-3xl pointer-events-none ${
                stage === 'opening' ? 'envelope-flap-open' : ''
              }`}
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                backgroundColor: theme.envelopeFlap,
              }}
              aria-hidden="true"
            />

            <div
              className="absolute left-1/2 top-[52%] w-14 h-14 rounded-full flex items-center justify-center shadow-md animate-seal-pulse transition-opacity duration-300"
              style={{
                backgroundColor: theme.accent,
                color: theme.accentInk,
                opacity: stage === 'opening' ? 0 : 1,
                border: '3px solid rgba(255,255,255,0.65)',
              }}
              aria-hidden="true"
            >
              <Heart className="w-6 h-6 fill-current" />
            </div>
          </button>

          <p className="font-display text-xl font-medium mt-6" style={{ color: theme.ink }}>
            {char.greetingLine}
          </p>
          <p className="text-sm mt-1.5 mb-5" style={{ color: theme.inkMuted }}>
            Turn on sound for a cute melody and tap the seal.
          </p>

          <button
            type="button"
            onClick={handleOpenEnvelope}
            className="touch-btn min-h-[50px] w-full max-w-[260px] mx-auto px-6 py-3 rounded-2xl text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.97] transition-transform cursor-pointer"
            style={{
              backgroundColor: theme.accent,
              color: theme.accentInk,
            }}
          >
            <MailOpen className="w-4 h-4" />
            {occasion.openButtonLabel}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 pt-3 pb-16">
      <div className="flex items-center justify-between gap-2 mb-5">
        {isPreview && onExitPreview ? (
          <button
            type="button"
            onClick={() => {
              audioEngine.stopMusic();
              onExitPreview();
            }}
            className="touch-btn min-h-[44px] px-4 py-2 rounded-2xl text-xs font-semibold cursor-pointer whitespace-nowrap"
            style={{
              backgroundColor: 'rgba(255,255,255,0.85)',
              color: theme.ink,
              border: `1px solid ${theme.cardBorder}`,
            }}
          >
            Back to editor
          </button>
        ) : (
          <span className="text-xs font-medium" style={{ color: theme.inkMuted }}>
            {occasion.name} · For {displayRecipient}
          </span>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReplay}
            aria-label="Replay envelope animation"
            className="touch-btn min-w-[44px] min-h-[44px] px-3 rounded-2xl text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
            style={{
              backgroundColor: 'rgba(255,255,255,0.85)',
              color: theme.inkMuted,
              border: `1px solid ${theme.cardBorder}`,
            }}
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden sm:inline">Replay</span>
          </button>
          <button
            type="button"
            onClick={handleToggleMusic}
            aria-label={musicOn ? 'Mute music' : 'Play music'}
            className="touch-btn min-w-[44px] min-h-[44px] px-3.5 rounded-2xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            style={{
              backgroundColor: musicOn ? theme.accent : 'rgba(255,255,255,0.85)',
              color: musicOn ? theme.accentInk : theme.ink,
              border: musicOn ? 'none' : `1px solid ${theme.cardBorder}`,
            }}
          >
            {musicOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span>{musicOn ? 'Music on' : 'Music off'}</span>
          </button>
        </div>
      </div>

      <section className="text-center mb-8 animate-fade-up">
        <div
          className="relative w-full aspect-[4/3] max-w-lg mx-auto rounded-3xl overflow-hidden shadow-sm mb-6"
          style={{
            backgroundColor: theme.cardBg,
            border: `1px solid ${theme.cardBorder}`,
          }}
        >
          <SafeImage
            src={ART_ASSETS.bearsCelebrate}
            alt="Cute bunny and bear celebrating together"
            className="w-full h-full object-cover"
            fallbackBg={theme.accentSoft}
          />
        </div>

        <p className="text-xs font-medium mb-1.5" style={{ color: theme.accent }}>
          {wish.year.trim() ? `${wish.year.trim()} · ` : ''}Especially for {displayRecipient}
        </p>
        <h1
          className="font-display text-4xl sm:text-5xl font-semibold leading-tight mb-3"
          style={{ color: theme.ink, textWrap: 'balance' }}
        >
          {wish.headline}
          {wish.year.trim() ? ` ${wish.year.trim()}` : ''}!
        </h1>
        <p className="text-[15px] max-w-md mx-auto leading-relaxed" style={{ color: theme.inkMuted }}>
          {char.greetingLine}
        </p>
      </section>

      <section
        className="rounded-3xl p-6 sm:p-9 shadow-sm mb-8 relative overflow-hidden animate-fade-up"
        style={{
          backgroundColor: theme.cardBg,
          border: `1px solid ${theme.cardBorder}`,
        }}
      >
        <div
          className="flex items-center gap-3.5 pb-5 mb-5"
          style={{ borderBottom: `1px solid ${theme.cardBorder}` }}
        >
          <div
            className="w-14 h-14 rounded-2xl overflow-hidden shrink-0 animate-float-gentle"
            style={{ backgroundColor: char.bgTint }}
          >
            <SafeImage
              src={char.image}
              alt={char.name}
              className="w-full h-full object-cover"
              fallbackBg={char.bgTint}
            />
          </div>
          <div>
            <p className="font-display text-xl font-semibold" style={{ color: theme.ink }}>
              Dear {displayRecipient},
            </p>
            <p className="text-xs mt-0.5" style={{ color: theme.inkMuted }}>
              {occasion.letterLabel}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {paragraphs.map((para, i) => (
            <p
              key={i}
              className="text-[16px] leading-[1.78] whitespace-pre-wrap break-words"
              style={{ color: theme.ink }}
            >
              {para}
            </p>
          ))}
        </div>

        <div
          className="mt-7 pt-5 flex items-end justify-between gap-4"
          style={{ borderTop: `1px dashed ${theme.cardBorder}` }}
        >
          <div>
            <p className="text-xs mb-0.5" style={{ color: theme.inkMuted }}>
              With lots of warmth,
            </p>
            <p className="font-display italic text-2xl font-medium" style={{ color: theme.accent }}>
              {displaySender || 'Someone who adores you'}
            </p>
          </div>
          <Heart className="w-6 h-6 fill-current shrink-0 opacity-80" style={{ color: theme.accent }} aria-hidden="true" />
        </div>
      </section>

      <section className="mb-9 animate-fade-up">
        <div className="flex items-end justify-between gap-3 mb-4 px-1">
          <div>
            <h2 className="font-display text-2xl font-semibold" style={{ color: theme.ink }}>
              Your virtual gifts
            </h2>
            <p className="text-sm mt-0.5" style={{ color: theme.inkMuted }}>
              {allOpened
                ? 'You unwrapped every gift—tap any to replay!'
                : 'Tap each wrapped box to unwrap your surprise.'}
            </p>
          </div>
          <span className="text-xs font-medium tabular-nums shrink-0" style={{ color: theme.accent }}>
            {openedGifts.length}/{wish.gifts.length} opened
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
          {wish.gifts.map((giftId) => {
            const gift = GIFTS[giftId];
            const isOpened = openedGifts.includes(giftId);
            return (
              <button
                key={gift.id}
                type="button"
                onClick={() => handleOpenGift(gift)}
                className="touch-btn animate-wiggle-gift relative rounded-3xl p-3 text-center transition-all active:scale-[0.96] shadow-sm cursor-pointer"
                style={{
                  backgroundColor: isOpened ? '#ffffff' : gift.boxColor,
                  border: `1.5px solid ${isOpened ? theme.cardBorder : 'rgba(255,255,255,0.75)'}`,
                }}
              >
                {isOpened ? (
                  <>
                    <span
                      className="absolute top-3.5 right-3.5 w-6 h-6 rounded-full flex items-center justify-center z-10 shadow-sm"
                      style={{ backgroundColor: theme.accent, color: theme.accentInk }}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <div
                      className="w-full aspect-square rounded-2xl overflow-hidden mb-2.5 flex items-center justify-center"
                      style={{ backgroundColor: gift.bgTint }}
                    >
                      {gift.id === 'flowers' ? (
                        <BouquetArt config={wish.bouquet} className="w-[88%] h-[88%]" />
                      ) : gift.id === 'cake' ? (
                        <div className="flex flex-col items-center justify-center p-2">
                          <Cake className="w-11 h-11 mb-1" style={{ color: gift.ribbonColor }} />
                          <span className="text-xs font-semibold" style={{ color: gift.ribbonColor }}>
                            Blow & cut
                          </span>
                        </div>
                      ) : (
                        <SafeImage
                          src={gift.image}
                          alt={gift.name}
                          className="w-full h-full object-cover"
                          fallbackBg={gift.bgTint}
                        />
                      )}
                    </div>
                  </>
                ) : (
                  <div
                    className="relative w-full aspect-square rounded-2xl mb-2.5 flex flex-col items-center justify-center overflow-hidden"
                    style={{ backgroundColor: 'rgba(255,255,255,0.48)' }}
                  >
                    <div
                      className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-3.5 opacity-80"
                      style={{ backgroundColor: gift.ribbonColor }}
                      aria-hidden="true"
                    />
                    <div
                      className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-3.5 opacity-80"
                      style={{ backgroundColor: gift.ribbonColor }}
                      aria-hidden="true"
                    />
                    <div
                      className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center shadow-sm"
                      style={{
                        backgroundColor: '#ffffff',
                        color: gift.ribbonColor,
                      }}
                    >
                      <Gift className="w-6 h-6" />
                    </div>
                  </div>
                )}

                <p className="text-sm font-semibold leading-snug" style={{ color: theme.ink }}>
                  {isOpened ? gift.name : 'Tap to open'}
                </p>
                <p className="text-xs mt-0.5 leading-snug" style={{ color: theme.inkMuted }}>
                  {isOpened ? (gift.id === 'cake' ? 'Tap to play again' : 'Tap to replay') : gift.shortLabel}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <section
        className="rounded-3xl p-6 sm:p-8 text-center shadow-sm animate-fade-up"
        style={{
          backgroundColor: theme.cardBg,
          border: `1px solid ${theme.cardBorder}`,
        }}
      >
        <div
          className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 shadow-sm animate-hug-squeeze"
          style={{ backgroundColor: GIFTS.hug.bgTint, border: '3px solid #ffffff' }}
        >
          <SafeImage
            src={ART_ASSETS.bearHug}
            alt="Honey Bear offering a warm hug"
            className="w-full h-full object-cover"
            fallbackBg={GIFTS.hug.bgTint}
          />
        </div>

        <h2 className="font-display text-2xl font-semibold mb-1.5" style={{ color: theme.ink }}>
          Send a hug & kiss back
        </h2>
        <p className="text-sm mb-5 max-w-xs mx-auto" style={{ color: theme.inkMuted }}>
          {hugCount === 0
            ? 'Tap below to shower the screen with hugs and hearts!'
            : `${HUG_REACTIONS[(hugCount - 1) % HUG_REACTIONS.length]} (${hugCount} sent)`}
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleSendHugBack}
            className="touch-btn min-h-[50px] px-7 py-3 rounded-2xl text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.95] transition-transform cursor-pointer whitespace-nowrap"
            style={{
              backgroundColor: theme.accent,
              color: theme.accentInk,
            }}
          >
            <Heart className="w-4 h-4 fill-current" />
            {hugCount === 0 ? 'Send a big hug back' : 'Send another hug!'}
          </button>

          <button
            type="button"
            onClick={() => {
              onTriggerBurst('stars');
              audioEngine.playSfx('sparkle');
            }}
            className="touch-btn min-h-[50px] px-6 py-3 rounded-2xl text-sm font-semibold inline-flex items-center justify-center gap-2 active:scale-[0.97] transition-transform cursor-pointer whitespace-nowrap"
            style={{
              backgroundColor: theme.accentSoft,
              color: theme.accent,
            }}
          >
            <Sparkles className="w-4 h-4" />
            Toss confetti
          </button>
        </div>

        <div className="mt-7 pt-5" style={{ borderTop: `1px solid ${theme.cardBorder}` }}>
          <button
            type="button"
            onClick={() => {
              audioEngine.stopMusic();
              onCreateOwn();
            }}
            className="touch-btn min-h-[44px] px-4 text-sm font-medium hover:opacity-75 cursor-pointer"
            style={{ color: theme.inkMuted }}
          >
            Create your own wish on Wishyy
          </button>
        </div>
      </section>

      <GiftModal
        gift={activeGift}
        theme={theme}
        senderName={displaySender}
        customPromise={wish.promise}
        bouquet={wish.bouquet}
        cake={wish.cake}
        onClose={() => setActiveGift(null)}
        onTriggerBurst={onTriggerBurst}
      />
    </div>
  );
}
