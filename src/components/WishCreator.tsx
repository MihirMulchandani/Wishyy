import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Cake,
  Check,
  Copy,
  Flower2,
  Gift,
  Heart,
  MailOpen,
  Music,
  PenLine,
  Share2,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  ART_ASSETS,
  CAKE_FLAVORS,
  type CakeFlavorId,
  CHARACTER_LIST,
  CHARACTERS,
  FLOWER_OPTIONS,
  type FlowerType,
  GIFT_LIST,
  type GiftId,
  MAX_LETTER_LENGTH,
  MELODIES,
  type MelodyId,
  OCCASION_LIST,
  type OccasionId,
  OCCASIONS,
  RIBBON_OPTIONS,
  type RibbonColorId,
  THEME_LIST,
  THEMES,
  type WishData,
  WRAP_OPTIONS,
  type WrapColorId,
} from '../lib/wishData';
import { audioEngine } from '../lib/audio';
import { copyTextSafely } from '../lib/share';
import { SafeImage } from './SafeImage';
import { BouquetArt } from './BouquetArt';
import { type BurstKind } from './CelebrationBurst';

interface WishCreatorProps {
  wish: WishData;
  onChange: (next: WishData) => void;
  onGenerateLink: () => Promise<string>;
  onPreviewWish: () => void;
  onTriggerBurst: (kind: BurstKind) => void;
  savedUrl: string | null;
  onResetForNew: () => void;
  onClearSavedUrl: () => void;
}

type Step = 0 | 1 | 2 | 3;

const STEP_LABELS = ['Details', 'Style', 'Gifts', 'Letter'];

export function WishCreator({
  wish,
  onChange,
  onGenerateLink,
  onPreviewWish,
  onTriggerBurst,
  savedUrl,
  onResetForNew,
  onClearSavedUrl,
}: WishCreatorProps) {
  const [step, setStep] = useState<Step>(0);
  const [copied, setCopied] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [previewingMelody, setPreviewingMelody] = useState<MelodyId | null>(null);
  const [shareNote, setShareNote] = useState<string | null>(null);

  const occasion = OCCASIONS[wish.occasion];
  const theme = THEMES[wish.theme];
  const selectedChar = CHARACTERS[wish.character];
  const canShareNative = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  useEffect(() => {
    return () => {
      if (previewingMelody) {
        audioEngine.stopMusic();
      }
    };
  }, [previewingMelody]);

  const stopPreviewAudio = () => {
    audioEngine.stopMusic();
    setPreviewingMelody(null);
  };

  const toggleMelodyPreview = (id: MelodyId) => {
    if (previewingMelody === id) {
      stopPreviewAudio();
      return;
    }
    setPreviewingMelody(id);
    audioEngine.startMusic(id);
  };

  const handleSelectOccasion = (id: OccasionId) => {
    audioEngine.playSfx('pop');
    const nextOccasion = OCCASIONS[id];
    onChange({
      ...wish,
      occasion: id,
      headline: nextOccasion.defaultHeadline,
      year: nextOccasion.defaultValue,
      melody: nextOccasion.defaultMelody,
      gifts: nextOccasion.defaultGifts,
    });
  };

  const toggleGift = (id: GiftId) => {
    audioEngine.playSfx('pop');
    const exists = wish.gifts.includes(id);
    if (exists && wish.gifts.length === 1) return;
    const nextGifts = exists ? wish.gifts.filter((g) => g !== id) : [...wish.gifts, id];
    onChange({ ...wish, gifts: nextGifts });
  };

  const toggleFlower = (id: FlowerType) => {
    audioEngine.playSfx('pop');
    const current = wish.bouquet.flowers;
    const exists = current.includes(id);
    if (exists && current.length === 1) return;
    if (!exists && current.length >= 6) return;
    const nextFlowers = exists ? current.filter((f) => f !== id) : [...current, id];
    onChange({ ...wish, bouquet: { ...wish.bouquet, flowers: nextFlowers } });
  };

  const setWrap = (wrap: WrapColorId) => {
    audioEngine.playSfx('pop');
    onChange({ ...wish, bouquet: { ...wish.bouquet, wrap } });
  };

  const setRibbon = (ribbon: RibbonColorId) => {
    audioEngine.playSfx('pop');
    onChange({ ...wish, bouquet: { ...wish.bouquet, ribbon } });
  };

  const setCakeFlavor = (flavor: CakeFlavorId) => {
    audioEngine.playSfx('pop');
    onChange({ ...wish, cake: { ...wish.cake, flavor } });
  };

  const setCakeCandles = (candles: number) => {
    audioEngine.playSfx('pop');
    onChange({ ...wish, cake: { ...wish.cake, candles } });
  };

  const handleDone = async () => {
    if (generating) return;
    stopPreviewAudio();
    setGenerating(true);
    try {
      await onGenerateLink();
      onTriggerBurst('confetti');
      audioEngine.playSfx('open');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setGenerating(false);
    }
  };

  const handleCopy = async () => {
    if (!savedUrl) return;
    const ok = await copyTextSafely(savedUrl);
    if (ok) {
      setCopied(true);
      setShareNote('Link copied! Paste it into any chat or message.');
      audioEngine.playSfx('pop');
      window.setTimeout(() => setCopied(false), 2600);
    } else {
      setShareNote('Select the link box above to copy it manually.');
    }
  };

  const handleNativeShare = async () => {
    if (!savedUrl || !canShareNative) return;
    try {
      await navigator.share({
        title: `${wish.headline}${wish.year ? ` ${wish.year}` : ''}`,
        text: wish.recipient
          ? `I made a cute ${occasion.name.toLowerCase()} wish for you, ${wish.recipient}!`
          : `I made a cute ${occasion.name.toLowerCase()} wish for you!`,
        url: savedUrl,
      });
    } catch {
      // User dismissed share sheet
    }
  };

  const handleNext = () => {
    if (step < 3) {
      audioEngine.playSfx('pop');
      setStep((s) => (s + 1) as Step);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      void handleDone();
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep((s) => (s - 1) as Step);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Share Ready Celebration View
  if (savedUrl) {
    const isLongLink = savedUrl.length > 3500;
    return (
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 pt-4 pb-16 animate-fade-up">
        <div
          className="rounded-3xl p-6 sm:p-10 shadow-sm text-center"
          style={{
            backgroundColor: theme.cardBg,
            border: `1px solid ${theme.cardBorder}`,
          }}
        >
          <div className="w-44 sm:w-52 aspect-[4/3] mx-auto rounded-3xl overflow-hidden mb-5 animate-float-gentle shadow-sm">
            <SafeImage
              src={ART_ASSETS.bearsCelebrate}
              alt="Bunny and bear celebrating together"
              className="w-full h-full object-cover"
              fallbackBg={selectedChar.bgTint}
            />
          </div>

          <p className="text-xs font-medium mb-1.5" style={{ color: theme.inkMuted }}>
            {occasion.name}
            <span className="mx-1.5" aria-hidden="true">·</span>
            For {wish.recipient || 'your special person'}
            <span className="mx-1.5" aria-hidden="true">·</span>
            {wish.gifts.length} virtual gifts
          </p>

          <h1
            className="font-display text-3xl sm:text-4xl font-semibold mb-2.5"
            style={{ color: theme.ink, textWrap: 'balance' }}
          >
            Your Wishyy link is ready!
          </h1>

          <p
            className="text-[15px] max-w-md mx-auto mb-7 leading-relaxed"
            style={{ color: theme.inkMuted }}
          >
            Copy this link and send it on WhatsApp, iMessage, Instagram, or anywhere you chat.
            {isLongLink ? ' Your long letter is compressed right inside the link.' : ' Everything opens with animations, music, and your gifts.'}
          </p>

          <div
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 p-2 rounded-2xl max-w-xl mx-auto mb-4"
            style={{
              backgroundColor: theme.accentSoft,
              border: `1px solid ${theme.cardBorder}`,
            }}
          >
            <input
              type="text"
              readOnly
              value={savedUrl}
              onFocus={(e) => e.currentTarget.select()}
              aria-label="Shareable wish link"
              className="flex-1 bg-transparent px-3 py-2.5 text-sm truncate outline-none rounded-xl"
              style={{ color: theme.ink }}
            />
            <button
              type="button"
              onClick={handleCopy}
              className="touch-btn min-h-[46px] px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-transform active:scale-[0.97] whitespace-nowrap cursor-pointer shrink-0"
              style={{
                backgroundColor: theme.accent,
                color: theme.accentInk,
              }}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy link'}
            </button>
          </div>

          {shareNote && (
            <p className="text-xs font-medium mb-5" style={{ color: theme.accent }}>
              {shareNote}
            </p>
          )}

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mt-6">
            {canShareNative && (
              <button
                type="button"
                onClick={handleNativeShare}
                className="touch-btn min-h-[48px] px-6 py-3 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2 transition-transform active:scale-[0.97] whitespace-nowrap cursor-pointer"
                style={{
                  backgroundColor: theme.accent,
                  color: theme.accentInk,
                }}
              >
                <Share2 className="w-4 h-4" />
                Share via apps
              </button>
            )}
            <button
              type="button"
              onClick={onPreviewWish}
              className="touch-btn min-h-[48px] px-6 py-3 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2 transition-transform active:scale-[0.97] whitespace-nowrap cursor-pointer"
              style={{
                backgroundColor: canShareNative ? theme.accentSoft : theme.accent,
                color: canShareNative ? theme.accent : theme.accentInk,
              }}
            >
              <MailOpen className="w-4 h-4" />
              Open & preview wish
            </button>
          </div>

          <div
            className="flex items-center justify-center gap-6 mt-7 pt-6"
            style={{ borderTop: `1px solid ${theme.cardBorder}` }}
          >
            <button
              type="button"
              onClick={onClearSavedUrl}
              className="touch-btn min-h-[44px] px-3 text-sm font-medium inline-flex items-center gap-1.5 hover:opacity-75 cursor-pointer whitespace-nowrap"
              style={{ color: theme.inkMuted }}
            >
              <PenLine className="w-4 h-4" />
              Edit wish
            </button>
            <button
              type="button"
              onClick={() => {
                setStep(0);
                setShareNote(null);
                onResetForNew();
              }}
              className="touch-btn min-h-[44px] px-3 text-sm font-medium inline-flex items-center gap-1.5 hover:opacity-75 cursor-pointer whitespace-nowrap"
              style={{ color: theme.inkMuted }}
            >
              <Sparkles className="w-4 h-4" />
              Make another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-3 pb-28 lg:pb-14">
      <section className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="max-w-xl">
          <p className="text-xs font-medium mb-1.5" style={{ color: theme.accent }}>
            {occasion.heroEyebrow}
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-tight"
            style={{ color: theme.ink, textWrap: 'balance' }}
          >
            {occasion.heroTitle}
          </h1>
        </div>
        <div
          className="hidden sm:block w-36 lg:w-44 aspect-[4/3] rounded-2xl overflow-hidden shrink-0 animate-float-slow shadow-sm"
          style={{ border: `1px solid ${theme.cardBorder}` }}
        >
          <SafeImage
            src={ART_ASSETS.bearsCelebrate}
            alt="Cute bunny and bear celebrating"
            className="w-full h-full object-cover"
            fallbackBg={theme.accentSoft}
          />
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-7">
          {/* Interactive Step Tabs */}
          <nav
            aria-label="Wish builder steps"
            className="grid grid-cols-4 gap-1 p-1 rounded-2xl mb-5"
            style={{
              backgroundColor: 'rgba(255,255,255,0.72)',
              border: `1px solid ${theme.cardBorder}`,
            }}
          >
            {STEP_LABELS.map((label, idx) => {
              const active = step === idx;
              const completed = idx < step;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    audioEngine.playSfx('pop');
                    setStep(idx as Step);
                  }}
                  className="touch-btn min-h-[44px] px-2 py-2 rounded-xl text-xs sm:text-[13px] font-semibold transition-all flex items-center justify-center gap-1 whitespace-nowrap truncate cursor-pointer"
                  style={{
                    backgroundColor: active ? theme.accent : 'transparent',
                    color: active ? theme.accentInk : completed ? theme.accent : theme.inkMuted,
                  }}
                >
                  <span className="tabular-nums">{idx + 1}.</span>
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
          </nav>

          <div
            className="rounded-3xl p-5 sm:p-7 shadow-sm animate-fade-up"
            key={step}
            style={{
              backgroundColor: theme.cardBg,
              border: `1px solid ${theme.cardBorder}`,
            }}
          >
            {/* STEP 1: Occasion & Names */}
            {step === 0 && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-semibold" style={{ color: theme.ink }}>
                    What are we celebrating?
                  </h2>
                  <p className="text-sm mt-1" style={{ color: theme.inkMuted }}>
                    Pick an occasion, then add your names and envelope greeting.
                  </p>
                </div>

                {/* Occasion Picker */}
                <div className="grid grid-cols-3 gap-2.5">
                  {OCCASION_LIST.map((occ) => {
                    const active = wish.occasion === occ.id;
                    return (
                      <button
                        key={occ.id}
                        type="button"
                        onClick={() => handleSelectOccasion(occ.id)}
                        aria-pressed={active}
                        className="touch-btn min-h-[64px] p-3 rounded-2xl text-center transition-all active:scale-[0.97] cursor-pointer"
                        style={{
                          backgroundColor: active ? theme.accent : '#ffffff',
                          color: active ? theme.accentInk : theme.ink,
                          border: `2px solid ${active ? theme.accent : theme.cardBorder}`,
                        }}
                      >
                        <span className="block text-sm font-semibold leading-tight">{occ.name}</span>
                        <span
                          className="hidden sm:block text-[11px] mt-1 leading-tight"
                          style={{ color: active ? 'rgba(255,255,255,0.88)' : theme.inkMuted }}
                        >
                          {occ.tagline}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="recipient-input"
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: theme.ink }}
                    >
                      Their name
                    </label>
                    <input
                      id="recipient-input"
                      type="text"
                      maxLength={48}
                      placeholder="e.g. Maya"
                      value={wish.recipient}
                      onChange={(e) => onChange({ ...wish, recipient: e.target.value })}
                      className="w-full min-h-[48px] px-4 py-3 rounded-2xl text-base outline-none transition-shadow focus:ring-2"
                      style={{
                        backgroundColor: '#ffffff',
                        border: `1px solid ${theme.cardBorder}`,
                        color: theme.ink,
                      }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="sender-input"
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: theme.ink }}
                    >
                      Your name
                    </label>
                    <input
                      id="sender-input"
                      type="text"
                      maxLength={48}
                      placeholder="e.g. Leo"
                      value={wish.sender}
                      onChange={(e) => onChange({ ...wish, sender: e.target.value })}
                      className="w-full min-h-[48px] px-4 py-3 rounded-2xl text-base outline-none transition-shadow focus:ring-2"
                      style={{
                        backgroundColor: '#ffffff',
                        border: `1px solid ${theme.cardBorder}`,
                        color: theme.ink,
                      }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="headline-input"
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: theme.ink }}
                    >
                      Greeting headline
                    </label>
                    <input
                      id="headline-input"
                      type="text"
                      maxLength={60}
                      value={wish.headline}
                      onChange={(e) => onChange({ ...wish, headline: e.target.value })}
                      className="w-full min-h-[48px] px-4 py-3 rounded-2xl text-base outline-none transition-shadow focus:ring-2"
                      style={{
                        backgroundColor: '#ffffff',
                        border: `1px solid ${theme.cardBorder}`,
                        color: theme.ink,
                      }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="year-input"
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: theme.ink }}
                    >
                      {occasion.fieldLabel}
                    </label>
                    <input
                      id="year-input"
                      type="text"
                      maxLength={20}
                      placeholder={
                        wish.occasion === 'birthday'
                          ? 'e.g. 21st'
                          : wish.occasion === 'anniversary'
                            ? 'e.g. 2 Years'
                            : '2027'
                      }
                      value={wish.year}
                      onChange={(e) => onChange({ ...wish, year: e.target.value })}
                      className="w-full min-h-[48px] px-4 py-3 rounded-2xl text-base tabular-nums outline-none transition-shadow focus:ring-2"
                      style={{
                        backgroundColor: '#ffffff',
                        border: `1px solid ${theme.cardBorder}`,
                        color: theme.ink,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium mb-2" style={{ color: theme.inkMuted }}>
                    Quick greeting ideas
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {occasion.headlinePresets.map((preset) => {
                      const active = wish.headline === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => {
                            audioEngine.playSfx('pop');
                            onChange({ ...wish, headline: preset });
                          }}
                          className="touch-btn min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
                          style={{
                            backgroundColor: active ? theme.accentSoft : '#ffffff',
                            color: active ? theme.accent : theme.inkMuted,
                            border: `1px solid ${active ? theme.accent : theme.cardBorder}`,
                          }}
                        >
                          {preset}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Buddy, Palette & Melody */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-semibold" style={{ color: theme.ink }}>
                    Pick a buddy & pastel vibe
                  </h2>
                  <p className="text-sm mt-1" style={{ color: theme.inkMuted }}>
                    Choose who delivers your letter, your colors, and a gentle melody.
                  </p>
                </div>

                <div>
                  <p className="text-sm font-semibold mb-3" style={{ color: theme.ink }}>
                    Cartoon companion
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {CHARACTER_LIST.map((char) => {
                      const active = wish.character === char.id;
                      return (
                        <button
                          key={char.id}
                          type="button"
                          onClick={() => {
                            audioEngine.playSfx('pop');
                            onChange({ ...wish, character: char.id });
                          }}
                          className="touch-btn relative text-left p-2.5 rounded-2xl transition-all active:scale-[0.98] cursor-pointer"
                          style={{
                            backgroundColor: active ? theme.accentSoft : '#ffffff',
                            border: `2px solid ${active ? theme.accent : theme.cardBorder}`,
                          }}
                        >
                          {active && (
                            <span
                              className="absolute top-3.5 right-3.5 w-6 h-6 rounded-full flex items-center justify-center shadow-sm z-10"
                              style={{ backgroundColor: theme.accent, color: theme.accentInk }}
                              aria-label="Selected"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </span>
                          )}
                          <div
                            className="w-full aspect-square rounded-xl overflow-hidden mb-2.5"
                            style={{ backgroundColor: char.bgTint }}
                          >
                            <SafeImage
                              src={char.image}
                              alt={char.name}
                              className="w-full h-full object-cover"
                              fallbackBg={char.bgTint}
                            />
                          </div>
                          <p className="text-sm font-semibold leading-snug" style={{ color: theme.ink }}>
                            {char.name}
                          </p>
                          <p className="text-xs mt-0.5 leading-snug" style={{ color: theme.inkMuted }}>
                            {char.role}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold mb-3" style={{ color: theme.ink }}>
                    Pastel palette
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {THEME_LIST.map((t) => {
                      const active = wish.theme === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            audioEngine.playSfx('pop');
                            onChange({ ...wish, theme: t.id });
                          }}
                          className="touch-btn min-h-[64px] p-3.5 rounded-2xl text-left transition-all active:scale-[0.98] cursor-pointer"
                          style={{
                            backgroundColor: active ? t.accentSoft : '#ffffff',
                            border: `2px solid ${active ? t.accent : theme.cardBorder}`,
                          }}
                        >
                          <div className="flex items-center gap-1.5 mb-2">
                            {t.swatchColors.map((hex, i) => (
                              <span
                                key={i}
                                className="w-5 h-5 rounded-full border border-black/5"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </div>
                          <p className="text-sm font-semibold" style={{ color: t.ink }}>
                            {t.name}
                          </p>
                          <p className="text-xs" style={{ color: t.inkMuted }}>
                            {t.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold mb-3 flex items-center gap-1.5" style={{ color: theme.ink }}>
                    <Music className="w-4 h-4" style={{ color: theme.accent }} />
                    Background melody
                  </p>
                  <div className="space-y-2">
                    {MELODIES.map((mel) => {
                      const active = wish.melody === mel.id;
                      const isSamplePlaying = previewingMelody === mel.id;
                      return (
                        <div
                          key={mel.id}
                          className="flex items-center gap-2 p-2 rounded-2xl transition-colors"
                          style={{
                            backgroundColor: active ? theme.accentSoft : '#ffffff',
                            border: `2px solid ${active ? theme.accent : theme.cardBorder}`,
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              onChange({ ...wish, melody: mel.id });
                              if (previewingMelody) {
                                audioEngine.switchMelody(mel.id);
                                setPreviewingMelody(mel.id);
                              } else {
                                audioEngine.playSfx('pop');
                              }
                            }}
                            className="touch-btn flex-1 min-h-[44px] px-2.5 text-left cursor-pointer"
                          >
                            <p className="text-sm font-semibold" style={{ color: theme.ink }}>
                              {mel.name}
                            </p>
                            <p className="text-xs" style={{ color: theme.inkMuted }}>
                              {mel.vibe}
                            </p>
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleMelodyPreview(mel.id)}
                            aria-label={isSamplePlaying ? `Stop ${mel.name}` : `Listen to ${mel.name}`}
                            className="touch-btn min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center transition-colors cursor-pointer shrink-0"
                            style={{
                              backgroundColor: isSamplePlaying ? theme.accent : theme.accentSoft,
                              color: isSamplePlaying ? theme.accentInk : theme.accent,
                            }}
                          >
                            {isSamplePlaying ? (
                              <VolumeX className="w-4 h-4" />
                            ) : (
                              <Volume2 className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Virtual Gifts + Bouquet Designer + Cake Customizer */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl font-semibold" style={{ color: theme.ink }}>
                      Pack virtual gifts
                    </h2>
                    <p className="text-sm mt-1" style={{ color: theme.inkMuted }}>
                      Select gifts to wrap inside—customize your bouquet and cake right below!
                    </p>
                  </div>
                  <span
                    className="text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 pt-1"
                    style={{ color: theme.accent }}
                  >
                    {wish.gifts.length} selected
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {GIFT_LIST.map((gift) => {
                    const selected = wish.gifts.includes(gift.id);
                    return (
                      <button
                        key={gift.id}
                        type="button"
                        onClick={() => toggleGift(gift.id)}
                        aria-pressed={selected}
                        className="touch-btn relative text-left p-2.5 rounded-2xl transition-all active:scale-[0.97] cursor-pointer"
                        style={{
                          backgroundColor: selected ? theme.accentSoft : '#ffffff',
                          border: `2px solid ${selected ? theme.accent : theme.cardBorder}`,
                        }}
                      >
                        <span
                          className="absolute top-3.5 right-3.5 w-6 h-6 rounded-full flex items-center justify-center z-10"
                          style={{
                            backgroundColor: selected ? theme.accent : 'rgba(255,255,255,0.85)',
                            color: selected ? theme.accentInk : 'transparent',
                            border: selected ? 'none' : `1px solid ${theme.cardBorder}`,
                          }}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <div
                          className="w-full aspect-square rounded-xl overflow-hidden mb-2 flex items-center justify-center"
                          style={{ backgroundColor: gift.bgTint }}
                        >
                          {gift.id === 'flowers' ? (
                            <BouquetArt config={wish.bouquet} className="w-[88%] h-[88%]" />
                          ) : gift.id === 'cake' ? (
                            <div className="flex flex-col items-center justify-center text-center p-2">
                              <Cake className="w-10 h-10 mb-1" style={{ color: gift.ribbonColor }} />
                              <span className="text-[11px] font-semibold" style={{ color: gift.ribbonColor }}>
                                {wish.cake.candles} {wish.cake.candles === 1 ? 'candle' : 'candles'}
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
                        <p className="text-sm font-semibold leading-snug" style={{ color: theme.ink }}>
                          {gift.name}
                        </p>
                        <p className="text-xs mt-0.5 leading-snug" style={{ color: theme.inkMuted }}>
                          {gift.tagline}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Custom Bouquet Designer */}
                {wish.gifts.includes('flowers') && (
                  <div
                    className="pt-5 space-y-4"
                    style={{ borderTop: `1px solid ${theme.cardBorder}` }}
                  >
                    <div className="flex items-center gap-2">
                      <Flower2 className="w-4 h-4" style={{ color: theme.accent }} />
                      <h3 className="font-display text-lg font-semibold" style={{ color: theme.ink }}>
                        Design your bouquet
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                      <div
                        className="sm:col-span-5 aspect-[200/220] max-w-[200px] mx-auto w-full rounded-2xl p-2 flex items-center justify-center"
                        style={{
                          backgroundColor: '#f6fbf8',
                          border: `1px solid ${theme.cardBorder}`,
                        }}
                      >
                        <BouquetArt config={wish.bouquet} className="w-full h-full" />
                      </div>

                      <div className="sm:col-span-7 space-y-4">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <p className="text-xs font-semibold" style={{ color: theme.ink }}>
                              Flowers (pick 1–6)
                            </p>
                            <span className="text-xs tabular-nums" style={{ color: theme.inkMuted }}>
                              {wish.bouquet.flowers.length}/6
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {FLOWER_OPTIONS.map((fl) => {
                              const active = wish.bouquet.flowers.includes(fl.id);
                              return (
                                <button
                                  key={fl.id}
                                  type="button"
                                  onClick={() => toggleFlower(fl.id)}
                                  className="touch-btn min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                                  style={{
                                    backgroundColor: active ? theme.accentSoft : '#ffffff',
                                    color: active ? theme.accent : theme.ink,
                                    border: `1.5px solid ${active ? theme.accent : theme.cardBorder}`,
                                  }}
                                >
                                  <span
                                    className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                                    style={{ backgroundColor: fl.swatch }}
                                  />
                                  {fl.name}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <p className="text-xs font-semibold mb-2" style={{ color: theme.ink }}>
                            Wrapping paper
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {WRAP_OPTIONS.map((wr) => {
                              const active = wish.bouquet.wrap === wr.id;
                              return (
                                <button
                                  key={wr.id}
                                  type="button"
                                  onClick={() => setWrap(wr.id)}
                                  className="touch-btn min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                                  style={{
                                    backgroundColor: active ? theme.accentSoft : '#ffffff',
                                    color: active ? theme.accent : theme.ink,
                                    border: `1.5px solid ${active ? theme.accent : theme.cardBorder}`,
                                  }}
                                >
                                  <span
                                    className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                                    style={{ backgroundColor: wr.outer }}
                                  />
                                  {wr.name}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <p className="text-xs font-semibold mb-2" style={{ color: theme.ink }}>
                            Ribbon bow
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {RIBBON_OPTIONS.map((rb) => {
                              const active = wish.bouquet.ribbon === rb.id;
                              return (
                                <button
                                  key={rb.id}
                                  type="button"
                                  onClick={() => setRibbon(rb.id)}
                                  className="touch-btn min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                                  style={{
                                    backgroundColor: active ? theme.accentSoft : '#ffffff',
                                    color: active ? theme.accent : theme.ink,
                                    border: `1.5px solid ${active ? theme.accent : theme.cardBorder}`,
                                  }}
                                >
                                  <span
                                    className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                                    style={{ backgroundColor: rb.color }}
                                  />
                                  {rb.name}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Cake Customizer */}
                {wish.gifts.includes('cake') && (
                  <div
                    className="pt-5 space-y-4"
                    style={{ borderTop: `1px solid ${theme.cardBorder}` }}
                  >
                    <div className="flex items-center gap-2">
                      <Cake className="w-4 h-4" style={{ color: theme.accent }} />
                      <h3 className="font-display text-lg font-semibold" style={{ color: theme.ink }}>
                        Customize the cake
                      </h3>
                    </div>

                    <div>
                      <p className="text-xs font-semibold mb-2" style={{ color: theme.ink }}>
                        Cake flavor
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {CAKE_FLAVORS.map((fl) => {
                          const active = wish.cake.flavor === fl.id;
                          return (
                            <button
                              key={fl.id}
                              type="button"
                              onClick={() => setCakeFlavor(fl.id)}
                              className="touch-btn min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                              style={{
                                backgroundColor: active ? theme.accentSoft : '#ffffff',
                                color: active ? theme.accent : theme.ink,
                                border: `1.5px solid ${active ? theme.accent : theme.cardBorder}`,
                              }}
                            >
                              <span
                                className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                                style={{ backgroundColor: fl.frosting }}
                              />
                              {fl.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold mb-2" style={{ color: theme.ink }}>
                        Number of candles to blow out
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {[1, 2, 3, 4, 5, 6, 7].map((count) => {
                          const active = wish.cake.candles === count;
                          return (
                            <button
                              key={count}
                              type="button"
                              onClick={() => setCakeCandles(count)}
                              className="touch-btn min-w-[44px] min-h-[44px] rounded-xl text-sm font-semibold tabular-nums cursor-pointer"
                              style={{
                                backgroundColor: active ? theme.accent : '#ffffff',
                                color: active ? theme.accentInk : theme.ink,
                                border: `1.5px solid ${active ? theme.accent : theme.cardBorder}`,
                              }}
                            >
                              {count}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {wish.gifts.includes('promise') && (
                  <div className="pt-4" style={{ borderTop: `1px solid ${theme.cardBorder}` }}>
                    <label
                      htmlFor="promise-input"
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: theme.ink }}
                    >
                      Your secret promise note
                    </label>
                    <input
                      id="promise-input"
                      type="text"
                      maxLength={300}
                      placeholder="e.g. Weekend pancakes and extra hugs!"
                      value={wish.promise}
                      onChange={(e) => onChange({ ...wish, promise: e.target.value })}
                      className="w-full min-h-[48px] px-4 py-3 rounded-2xl text-base outline-none focus:ring-2"
                      style={{
                        backgroundColor: '#ffffff',
                        border: `1px solid ${theme.cardBorder}`,
                        color: theme.ink,
                      }}
                    />
                  </div>
                )}
              </div>
            )}

            {/* STEP 4: Long Heartfelt Letter (up to 30,000 characters) */}
            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-semibold" style={{ color: theme.ink }}>
                    Write your letter
                  </h2>
                  <p className="text-sm mt-1" style={{ color: theme.inkMuted }}>
                    Write as short or as long as your heart wants—up to 30,000 characters with emojis and paragraphs.
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium mb-2" style={{ color: theme.inkMuted }}>
                    Need inspiration? Tap a {occasion.name.toLowerCase()} starter
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {occasion.letterPrompts.map((p) => (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => {
                          audioEngine.playSfx('pop');
                          onChange({ ...wish, letter: p.text });
                        }}
                        className="touch-btn min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
                        style={{
                          backgroundColor: '#ffffff',
                          color: theme.ink,
                          border: `1px solid ${theme.cardBorder}`,
                        }}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="letter-textarea" className="sr-only">
                    Your letter
                  </label>
                  <textarea
                    id="letter-textarea"
                    rows={10}
                    maxLength={MAX_LETTER_LENGTH}
                    placeholder="Pour your whole heart out..."
                    value={wish.letter}
                    onChange={(e) => onChange({ ...wish, letter: e.target.value })}
                    className="w-full p-4 rounded-2xl text-base leading-relaxed outline-none resize-y focus:ring-2"
                    style={{
                      backgroundColor: '#ffffff',
                      border: `1px solid ${theme.cardBorder}`,
                      color: theme.ink,
                      minHeight: '240px',
                    }}
                  />
                  <div className="flex items-center justify-between gap-2 mt-2 text-xs" style={{ color: theme.inkMuted }}>
                    <span>Auto-compressed privately inside your link</span>
                    <span className="tabular-nums whitespace-nowrap">
                      {wish.letter.length.toLocaleString()} / {MAX_LETTER_LENGTH.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Desktop Action Bar */}
            <div
              className="hidden lg:flex items-center justify-between gap-4 mt-7 pt-5"
              style={{ borderTop: `1px solid ${theme.cardBorder}` }}
            >
              <button
                type="button"
                onClick={handleBack}
                disabled={step === 0}
                className="touch-btn min-h-[46px] px-4 py-2.5 rounded-2xl text-sm font-medium inline-flex items-center gap-2 transition-opacity disabled:opacity-35 cursor-pointer disabled:cursor-default whitespace-nowrap"
                style={{ color: theme.ink }}
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={generating}
                className="touch-btn min-h-[48px] px-7 py-3 rounded-2xl text-sm font-semibold inline-flex items-center gap-2 transition-transform active:scale-[0.97] cursor-pointer whitespace-nowrap shadow-sm disabled:opacity-70"
                style={{
                  backgroundColor: theme.accent,
                  color: theme.accentInk,
                }}
              >
                {step === 3 ? (
                  <>
                    <Heart className="w-4 h-4 fill-current" />
                    {generating ? 'Creating link...' : 'Done · Create link'}
                  </>
                ) : (
                  <>
                    Next step
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Sticky Live Envelope Preview */}
        <aside className="lg:col-span-5 lg:sticky lg:top-20">
          <div
            className="rounded-3xl p-5 sm:p-6 shadow-sm overflow-hidden"
            style={{
              backgroundColor: theme.cardBg,
              border: `1px solid ${theme.cardBorder}`,
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs font-medium" style={{ color: theme.inkMuted }}>
                Live preview · {occasion.name}
              </p>
              <button
                type="button"
                onClick={onPreviewWish}
                className="touch-btn min-h-[36px] px-3 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                style={{
                  backgroundColor: theme.accentSoft,
                  color: theme.accent,
                }}
              >
                Full preview
              </button>
            </div>

            <div
              className="rounded-2xl p-5 text-center relative overflow-hidden"
              style={{
                background: theme.pageBg,
                border: `1px solid ${theme.cardBorder}`,
              }}
            >
              <div
                className="w-28 h-28 mx-auto rounded-full overflow-hidden mb-3 shadow-sm animate-float-gentle"
                style={{
                  backgroundColor: selectedChar.bgTint,
                  border: '3px solid #ffffff',
                }}
              >
                <SafeImage
                  src={selectedChar.image}
                  alt={selectedChar.name}
                  className="w-full h-full object-cover"
                  fallbackBg={selectedChar.bgTint}
                />
              </div>

              <p className="text-xs font-medium mb-1" style={{ color: theme.inkMuted }}>
                For {wish.recipient.trim() || 'Someone Special'}
              </p>
              <h3
                className="font-display text-2xl font-semibold leading-snug mb-1"
                style={{ color: theme.ink, textWrap: 'balance' }}
              >
                {wish.headline || occasion.defaultHeadline}
                {wish.year.trim() ? ` ${wish.year.trim()}` : ''}
              </h3>
              <p className="text-xs mb-4" style={{ color: theme.inkMuted }}>
                {wish.sender.trim() ? `With love, ${wish.sender.trim()}` : 'With love from you'}
              </p>

              <div
                className="text-left rounded-2xl p-3.5 mb-4 text-xs leading-relaxed line-clamp-3"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.82)',
                  border: `1px solid ${theme.cardBorder}`,
                  color: theme.inkMuted,
                }}
              >
                {wish.letter || 'Your heartfelt message will appear here...'}
              </div>

              <div className="flex items-center justify-center gap-3 text-xs" style={{ color: theme.inkMuted }}>
                <span className="inline-flex items-center gap-1">
                  <Gift className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                  {wish.gifts.length} {wish.gifts.length === 1 ? 'gift' : 'gifts'}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 truncate max-w-[160px]">
                  <Music className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                  {MELODIES.find((m) => m.id === wish.melody)?.name}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Slim Mobile Thumb-Zone Bottom Bar */}
      <div
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 px-4 pt-2.5 pb-safe backdrop-blur-md"
        style={{
          backgroundColor: 'rgba(255, 252, 253, 0.92)',
          borderTop: `1px solid ${theme.cardBorder}`,
        }}
      >
        <div className="max-w-md mx-auto flex items-center gap-2.5">
          {step > 0 && (
            <button
              type="button"
              onClick={handleBack}
              aria-label="Previous step"
              className="touch-btn min-w-[48px] min-h-[48px] rounded-2xl flex items-center justify-center shrink-0 cursor-pointer"
              style={{
                backgroundColor: theme.accentSoft,
                color: theme.accent,
              }}
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <button
            type="button"
            onClick={handleNext}
            disabled={generating}
            className="touch-btn flex-1 min-h-[48px] px-5 py-3 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform whitespace-nowrap cursor-pointer disabled:opacity-70"
            style={{
              backgroundColor: theme.accent,
              color: theme.accentInk,
            }}
          >
            {step === 3 ? (
              <>
                <Heart className="w-4 h-4 fill-current" />
                {generating ? 'Creating link...' : 'Done · Create link'}
              </>
            ) : (
              <>
                Continue to {STEP_LABELS[step + 1]}
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
