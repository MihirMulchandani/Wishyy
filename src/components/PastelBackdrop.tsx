import { type ThemePalette } from '../lib/wishData';

interface PastelBackdropProps {
  theme: ThemePalette;
}

const STARS = [
  { top: '8%', left: '7%', size: 14, delay: '0s', dur: '3.2s' },
  { top: '14%', left: '88%', size: 18, delay: '0.7s', dur: '3.8s' },
  { top: '28%', left: '16%', size: 10, delay: '1.2s', dur: '2.9s' },
  { top: '34%', left: '92%', size: 12, delay: '0.3s', dur: '3.5s' },
  { top: '52%', left: '5%', size: 16, delay: '1.8s', dur: '4.1s' },
  { top: '66%', left: '84%', size: 14, delay: '0.9s', dur: '3.4s' },
  { top: '79%', left: '12%', size: 12, delay: '1.5s', dur: '3.1s' },
  { top: '88%', left: '76%', size: 16, delay: '0.5s', dur: '3.9s' },
];

const DOTS = [
  { top: '18%', left: '28%', size: 7, delay: '0s' },
  { top: '24%', left: '72%', size: 6, delay: '1.1s' },
  { top: '44%', left: '89%', size: 8, delay: '0.6s' },
  { top: '58%', left: '19%', size: 6, delay: '1.7s' },
  { top: '73%', left: '64%', size: 7, delay: '0.9s' },
  { top: '86%', left: '34%', size: 5, delay: '1.4s' },
];

export function PastelBackdrop({ theme }: PastelBackdropProps) {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
      style={{ background: theme.pageBg }}
      aria-hidden="true"
    >
      {/* Subtle stationery dot grid */}
      <div className="absolute inset-0 paper-grain opacity-70" />

      {/* Drifting soft pastel clouds */}
      <div
        className="absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl animate-drift-cloud"
        style={{ background: theme.heroGlowA }}
      />
      <div
        className="absolute top-1/3 -right-24 w-64 h-64 sm:w-96 sm:h-96 rounded-full blur-3xl animate-drift-cloud-reverse"
        style={{ background: theme.heroGlowB }}
      />
      <div
        className="absolute -bottom-24 left-1/4 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl animate-drift-cloud"
        style={{ background: theme.heroGlowA, opacity: 0.6 }}
      />

      {/* Twinkling pastel four-point stars */}
      {STARS.map((star, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          className="absolute animate-twinkle"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
            animationDuration: star.dur,
            color: theme.confetti[idx % theme.confetti.length],
          }}
        >
          <path
            d="M12 1.5C12.7 7.2 16.8 11.3 22.5 12C16.8 12.7 12.7 16.8 12 22.5C11.3 16.8 7.2 12.7 1.5 12C7.2 11.3 11.3 7.2 12 1.5Z"
            fill="currentColor"
          />
        </svg>
      ))}

      {/* Gentle floating pastel confetti specks */}
      {DOTS.map((dot, idx) => (
        <span
          key={idx}
          className="absolute rounded-full animate-float-gentle"
          style={{
            top: dot.top,
            left: dot.left,
            width: dot.size,
            height: dot.size,
            backgroundColor: theme.confetti[(idx + 2) % theme.confetti.length],
            opacity: 0.72,
            animationDelay: dot.delay,
          }}
        />
      ))}
    </div>
  );
}
