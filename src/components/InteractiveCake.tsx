import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, RotateCcw, Sparkles, UtensilsCrossed, Wind } from 'lucide-react';
import { CAKE_FLAVORS, type CakeConfig, type ThemePalette } from '../lib/wishData';
import { audioEngine } from '../lib/audio';
import { type BurstKind } from './CelebrationBurst';

interface InteractiveCakeProps {
  config: CakeConfig;
  theme: ThemePalette;
  onTriggerBurst: (kind: BurstKind) => void;
}

const OUTLINE = '#4a353c';

function getCandlePositions(count: number): number[] {
  const safe = Math.min(7, Math.max(1, count));
  if (safe === 1) return [120];
  const span = Math.min(116, (safe - 1) * 24);
  const start = 120 - span / 2;
  return Array.from({ length: safe }, (_, i) => start + (i * span) / (safe - 1));
}

export function InteractiveCake({ config, theme, onTriggerBurst }: InteractiveCakeProps) {
  const flavor = CAKE_FLAVORS.find((f) => f.id === config.flavor) ?? CAKE_FLAVORS[0];
  const candleXs = getCandlePositions(config.candles);

  const [lit, setLit] = useState<boolean[]>(() => candleXs.map(() => true));
  const [smoking, setSmoking] = useState<boolean[]>(() => candleXs.map(() => false));
  const [isCutting, setIsCutting] = useState(false);
  const [isCut, setIsCut] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [micMessage, setMicMessage] = useState<string | null>(null);

  const micStreamRef = useRef<MediaStream | null>(null);
  const micRafRef = useRef<number | null>(null);
  const micCtxRef = useRef<AudioContext | null>(null);
  const litRef = useRef<boolean[]>(lit);
  litRef.current = lit;

  const litCount = lit.filter(Boolean).length;
  const allOut = litCount === 0;

  const stopMic = () => {
    if (micRafRef.current !== null) {
      cancelAnimationFrame(micRafRef.current);
      micRafRef.current = null;
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    if (micCtxRef.current) {
      void micCtxRef.current.close();
      micCtxRef.current = null;
    }
    setMicActive(false);
  };

  useEffect(() => {
    return () => stopMic();
  }, []);

  const extinguishIndices = (indices: number[]) => {
    if (indices.length === 0) return;
    audioEngine.playSfx('blow');
    setLit((prev) => {
      const next = [...prev];
      indices.forEach((i) => {
        next[i] = false;
      });
      if (next.every((v) => !v)) {
        window.setTimeout(() => {
          onTriggerBurst('confetti');
          audioEngine.playSfx('sparkle');
        }, 120);
        stopMic();
      }
      return next;
    });
    setSmoking((prev) => {
      const next = [...prev];
      indices.forEach((i) => {
        next[i] = true;
      });
      return next;
    });
    window.setTimeout(() => {
      setSmoking((prev) => {
        const next = [...prev];
        indices.forEach((i) => {
          next[i] = false;
        });
        return next;
      });
    }, 1250);
  };

  const handleTapCandle = (idx: number) => {
    if (!lit[idx]) return;
    extinguishIndices([idx]);
  };

  const handleBlowAll = () => {
    const remaining = lit.map((v, i) => (v ? i : -1)).filter((i) => i >= 0);
    extinguishIndices(remaining);
  };

  const handleCutCake = () => {
    if (isCutting) return;
    if (litCount > 0) {
      // Gently blow out any remaining candles before cutting
      handleBlowAll();
    }
    if (isCut) {
      onTriggerBurst('stars');
      audioEngine.playSfx('sparkle');
      return;
    }
    setIsCutting(true);
    audioEngine.playSfx('slice');
    window.setTimeout(() => {
      setIsCut(true);
      setIsCutting(false);
      onTriggerBurst('confetti');
    }, 680);
  };

  const handleReset = () => {
    setIsCut(false);
    setIsCutting(false);
    setLit(candleXs.map(() => true));
    setSmoking(candleXs.map(() => false));
    setMicMessage(null);
    audioEngine.playSfx('pop');
  };

  const handleToggleMic = async () => {
    if (micActive) {
      stopMic();
      return;
    }
    if (allOut) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicMessage('Tap candles or press Blow out candles instead.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      micStreamRef.current = stream;
      micCtxRef.current = ctx;
      setMicActive(true);
      setMicMessage('Blow softly toward your mic!');

      const data = new Uint8Array(analyser.frequencyBinCount);
      let consecutiveHits = 0;

      const tick = () => {
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((sum, v) => sum + v, 0) / data.length;
        if (avg > 44) {
          consecutiveHits += 1;
          if (consecutiveHits >= 3) {
            const remaining = litRef.current.map((v, i) => (v ? i : -1)).filter((i) => i >= 0);
            if (remaining.length > 0) {
              extinguishIndices(remaining);
            }
            setMicMessage('Yay! Wish made!');
            return;
          }
        } else {
          consecutiveHits = Math.max(0, consecutiveHits - 1);
        }
        micRafRef.current = requestAnimationFrame(tick);
      };
      micRafRef.current = requestAnimationFrame(tick);
    } catch {
      setMicMessage('Mic is off—just tap the candles or press Blow out candles.');
    }
  };

  const statusText = isCut
    ? 'First slice is all yours!'
    : allOut
      ? 'All candles out! Ready to cut a slice.'
      : `${litCount} ${litCount === 1 ? 'candle' : 'candles'} lit — tap or blow them out!`;

  return (
    <div className="w-full">
      {/* Interactive SVG Cake Stage */}
      <div
        className="relative w-full max-w-[290px] mx-auto aspect-[240/215] rounded-3xl overflow-hidden flex items-center justify-center mb-3"
        style={{
          backgroundColor: theme.accentSoft,
          border: `1px solid ${theme.cardBorder}`,
        }}
      >
        <svg viewBox="0 0 240 215" className="w-full h-full select-none" role="img" aria-label="Interactive celebration cake">
          {/* Soft plate shadow */}
          <ellipse cx="120" cy="186" rx="92" ry="12" fill="rgba(74, 53, 60, 0.08)" />
          {/* Ceramic cake plate */}
          <ellipse cx="120" cy="180" rx="88" ry="13" fill="#fffefe" stroke={OUTLINE} strokeWidth="2.2" />
          <ellipse cx="120" cy="177" rx="76" ry="8" fill="#f7f1f4" />

          {/* Main cake body */}
          <g>
            {/* Cake base cylinder */}
            <path
              d="M48 118 L48 168 C48 178 192 178 192 168 L192 118 Z"
              fill={flavor.sponge}
              stroke={OUTLINE}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Cream filling middle stripe */}
            <path
              d="M48 144 C48 153 192 153 192 144 L192 151 C192 160 48 160 48 151 Z"
              fill={flavor.cream}
              stroke={OUTLINE}
              strokeWidth="1.4"
            />
            {/* Side frosting coat */}
            <path
              d="M48 116 L48 136 Q62 146 74 134 Q86 149 99 135 Q113 148 128 135 Q142 149 156 134 Q170 146 184 134 Q190 138 192 132 L192 116 Z"
              fill={flavor.frosting}
              stroke={OUTLINE}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />

            {/* Top frosting ellipse */}
            <ellipse
              cx="120"
              cy="116"
              rx="72"
              ry="16"
              fill={flavor.frosting}
              stroke={OUTLINE}
              strokeWidth="2.4"
            />
            <ellipse cx="120" cy="114" rx="60" ry="10" fill={flavor.frostingDark} opacity="0.28" />

            {/* Sprinkles */}
            {[
              [78, 114, 24],
              [96, 122, -18],
              [138, 113, 32],
              [158, 120, -24],
              [114, 124, 12],
              [128, 108, -12],
            ].map(([x, y, rot], idx) => (
              <rect
                key={idx}
                x={x - 4}
                y={y - 1.5}
                width="8"
                height="3"
                rx="1.5"
                fill={flavor.sprinkles[idx % flavor.sprinkles.length]}
                transform={`rotate(${rot} ${x} ${y})`}
              />
            ))}

            {/* Cute strawberries / berries on rim */}
            {[
              [62, 110],
              [178, 110],
            ].map(([bx, by], idx) => (
              <g key={idx} transform={`translate(${bx} ${by})`}>
                <circle cx="0" cy="0" r="8" fill={flavor.berry} stroke={OUTLINE} strokeWidth="2" />
                <circle cx="-2.5" cy="-2.5" r="2" fill="rgba(255,255,255,0.45)" />
                <path d="M-4 -8 Q0 -12 4 -8" stroke="#6aa079" strokeWidth="2.2" fill="none" strokeLinecap="round" />
              </g>
            ))}
          </g>

          {/* Cut-out wedge cavity & lifted layered slice */}
          {isCut && (
            <g>
              {/* Darkened interior wedge on right side of cake */}
              <path
                d="M120 116 L176 126 L176 168 Q152 175 120 174 Z"
                fill="rgba(74, 53, 60, 0.14)"
                stroke={OUTLINE}
                strokeWidth="1.6"
              />
              {/* Exposed layered slice inside the cake */}
              <path
                d="M120 116 L120 174 L162 162 L162 119 Z"
                fill={flavor.sponge}
                stroke={OUTLINE}
                strokeWidth="1.8"
              />
              <path d="M120 144 L162 138 L162 146 L120 152 Z" fill={flavor.cream} />

              {/* Cute lifted cake slice on plate foreground */}
              <g
                transform="translate(154 128)"
                style={{
                  transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                  filter: 'drop-shadow(0 8px 10px rgba(74,53,60,0.16))',
                }}
              >
                <path d="M0 12 L48 2 L48 42 L0 54 Z" fill={flavor.sponge} stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round" />
                <path d="M0 32 L48 22 L48 29 L0 39 Z" fill={flavor.cream} stroke={OUTLINE} strokeWidth="1.3" />
                <path d="M0 12 L48 2 L32 -10 Z" fill={flavor.frosting} stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round" />
                <circle cx="29" cy="-4" r="5" fill={flavor.berry} stroke={OUTLINE} strokeWidth="1.6" />
              </g>
            </g>
          )}

          {/* Animated gliding knife while cutting */}
          {isCutting && (
            <g className="animate-knife-glide" transform="translate(128 96)">
              <path d="M-2 0 L42 18 L34 26 L-4 8 Z" fill="#eef2f6" stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
              <rect x="-24" y="-6" width="24" height="9" rx="4" fill={theme.accent} stroke={OUTLINE} strokeWidth="2" />
            </g>
          )}

          {/* Interactive Candles */}
          {candleXs.map((cx, idx) => {
            const isLit = lit[idx];
            const isSmoking = smoking[idx];
            return (
              <g
                key={idx}
                transform={`translate(${cx} 108)`}
                onClick={() => handleTapCandle(idx)}
                className={isLit ? 'cursor-pointer' : ''}
              >
                {/* Wider invisible touch hitbox */}
                <rect x="-14" y="-56" width="28" height="62" fill="transparent" />
                {/* Candle body */}
                <rect
                  x="-5"
                  y="-30"
                  width="10"
                  height="32"
                  rx="3.5"
                  fill={idx % 2 === 0 ? '#fff9fb' : '#fff3db'}
                  stroke={OUTLINE}
                  strokeWidth="2"
                />
                {/* Cute pastel diagonal stripe */}
                <path
                  d="M-4 -20 L4 -24 M-4 -10 L4 -14 M-4 -1 L4 -5"
                  stroke={idx % 2 === 0 ? '#f4a2be' : '#a8d9c0'}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                {/* Wick */}
                <line x1="0" y1="-30" x2="0" y2="-36" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />

                {/* Flickering Flame */}
                {isLit && (
                  <g className="animate-candle-flicker" style={{ animationDelay: `${idx * 0.14}s` }}>
                    <ellipse cx="0" cy="-45" rx="7.5" ry="10.5" fill="#fde68a" opacity="0.5" />
                    <path
                      d="M0 -55 C5 -48 6.5 -41 0 -37 C-6.5 -41 -5 -48 0 -55 Z"
                      fill="#fbbf24"
                      stroke="#d97706"
                      strokeWidth="1"
                    />
                    <path
                      d="M0 -49 C2.5 -45 3 -41 0 -39 C-3 -41 -2.5 -45 0 -49 Z"
                      fill="#fffbeb"
                    />
                  </g>
                )}

                {/* Gentle puff of smoke when blown out */}
                {isSmoking && (
                  <g className="animate-smoke-rise">
                    <circle cx="0" cy="-38" r="4" fill="#d8ced4" opacity="0.7" />
                    <circle cx="-3" cy="-44" r="3" fill="#e5dde2" opacity="0.55" />
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        {/* Subtle celebration badge inside top center after cut */}
        {isCut && (
          <div
            className="absolute top-2.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-semibold shadow-sm animate-pop-in flex items-center gap-1 whitespace-nowrap"
            style={{ backgroundColor: theme.accent, color: theme.accentInk }}
          >
            <Sparkles className="w-3 h-3" />
            Yay! Make a wish!
          </div>
        )}
      </div>

      <p className="text-xs font-medium text-center mb-3" style={{ color: theme.accent }}>
        {statusText}
      </p>

      {micMessage && (
        <p className="text-xs text-center mb-3" style={{ color: theme.inkMuted }}>
          {micMessage}
        </p>
      )}

      {/* Interactive action controls */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {!allOut && (
          <>
            <button
              type="button"
              onClick={handleBlowAll}
              className="touch-btn flex-1 min-w-[150px] min-h-[46px] px-4 py-2.5 rounded-2xl text-sm font-semibold inline-flex items-center justify-center gap-2 active:scale-[0.97] transition-transform cursor-pointer whitespace-nowrap"
              style={{ backgroundColor: theme.accent, color: theme.accentInk }}
            >
              <Wind className="w-4 h-4" />
              Blow out candles
            </button>
            <button
              type="button"
              onClick={handleToggleMic}
              aria-label={micActive ? 'Stop microphone blowing' : 'Use microphone to blow candles'}
              className="touch-btn min-w-[46px] min-h-[46px] px-3 rounded-2xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              style={{
                backgroundColor: micActive ? '#fde8ef' : theme.accentSoft,
                color: theme.accent,
                border: micActive ? `1.5px solid ${theme.accent}` : 'none',
              }}
            >
              {micActive ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              <span>{micActive ? 'Listening' : 'Mic'}</span>
            </button>
          </>
        )}

        {allOut && !isCut && (
          <button
            type="button"
            onClick={handleCutCake}
            disabled={isCutting}
            className="touch-btn flex-1 min-h-[48px] px-5 py-3 rounded-2xl text-sm font-semibold inline-flex items-center justify-center gap-2 active:scale-[0.97] transition-transform cursor-pointer whitespace-nowrap"
            style={{ backgroundColor: theme.accent, color: theme.accentInk }}
          >
            <UtensilsCrossed className="w-4 h-4" />
            {isCutting ? 'Cutting slice...' : 'Cut a slice'}
          </button>
        )}

        {(allOut || isCut) && (
          <button
            type="button"
            onClick={handleReset}
            className="touch-btn min-h-[46px] px-4 py-2.5 rounded-2xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
            style={{ backgroundColor: theme.accentSoft, color: theme.accent }}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Light again
          </button>
        )}
      </div>
    </div>
  );
}
