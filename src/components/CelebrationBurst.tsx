import { useMemo } from 'react';

export type BurstKind = 'confetti' | 'hearts' | 'kisses' | 'petals' | 'stars';

export interface BurstTrigger {
  id: number;
  kind: BurstKind;
}

interface CelebrationBurstProps {
  trigger: BurstTrigger | null;
  colors: string[];
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 91.3458 + 47.123) * 43758.5453;
  return x - Math.floor(x);
}

export function CelebrationBurst({ trigger, colors }: CelebrationBurstProps) {
  const particles = useMemo(() => {
    if (!trigger) return [];
    const count = 28;
    return Array.from({ length: count }, (_, i) => {
      const r1 = seededRandom(trigger.id * 100 + i * 3);
      const r2 = seededRandom(trigger.id * 100 + i * 5 + 1);
      const r3 = seededRandom(trigger.id * 100 + i * 7 + 2);
      const r4 = seededRandom(trigger.id * 100 + i * 11 + 3);
      return {
        id: `${trigger.id}-${i}`,
        left: `${6 + r1 * 88}%`,
        delay: `${(r2 * 0.45).toFixed(2)}s`,
        dur: `${(1.7 + r3 * 1.1).toFixed(2)}s`,
        fallX: `${Math.round((r4 - 0.5) * 140)}px`,
        spin: `${Math.round((r2 > 0.5 ? 1 : -1) * (220 + r3 * 360))}deg`,
        size: Math.round(10 + r4 * 12),
        color: colors[i % colors.length],
        shape: i % 3,
      };
    });
  }, [trigger, colors]);

  if (!trigger || particles.length === 0) return null;

  return (
    <div
      key={trigger.id}
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((p) => {
        const isHeartLike = trigger.kind === 'hearts' || trigger.kind === 'kisses';
        const isStar = trigger.kind === 'stars';
        const isPetal = trigger.kind === 'petals';

        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              top: '-24px',
              left: p.left,
              animation: `confetti-fall ${p.dur} cubic-bezier(0.22, 0.61, 0.36, 1) ${p.delay} forwards`,
              ['--fall-x' as string]: p.fallX,
              ['--spin' as string]: p.spin,
            }}
          >
            {isHeartLike ? (
              <svg width={p.size + 4} height={p.size + 4} viewBox="0 0 24 24" style={{ color: p.color }}>
                <path
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                  fill="currentColor"
                />
              </svg>
            ) : isStar ? (
              <svg width={p.size + 4} height={p.size + 4} viewBox="0 0 24 24" style={{ color: p.color }}>
                <path
                  d="M12 2C12.7 7.6 16.4 11.3 22 12C16.4 12.7 12.7 16.4 12 22C11.3 16.4 7.6 12.7 2 12C7.6 11.3 11.3 7.6 12 2Z"
                  fill="currentColor"
                />
              </svg>
            ) : isPetal ? (
              <svg width={p.size + 2} height={p.size + 2} viewBox="0 0 24 24" style={{ color: p.color }}>
                <path
                  d="M12 3C16.5 6.5 19 11 17 16C15.8 19 13.8 20.5 12 21C10.2 20.5 8.2 19 7 16C5 11 7.5 6.5 12 3Z"
                  fill="currentColor"
                />
              </svg>
            ) : p.shape === 0 ? (
              <div
                style={{
                  width: p.size,
                  height: Math.round(p.size * 0.55),
                  backgroundColor: p.color,
                  borderRadius: '3px',
                }}
              />
            ) : p.shape === 1 ? (
              <div
                style={{
                  width: p.size * 0.78,
                  height: p.size * 0.78,
                  backgroundColor: p.color,
                  borderRadius: '999px',
                }}
              />
            ) : (
              <svg width={p.size + 2} height={p.size + 2} viewBox="0 0 24 24" style={{ color: p.color }}>
                <path
                  d="M12 21l-1.2-1.1C6.2 15.8 3 12.9 3 9.2 3 6.3 5.3 4 8.2 4c1.6 0 3.1.8 3.8 2 .7-1.2 2.2-2 3.8-2C18.7 4 21 6.3 21 9.2c0 3.7-3.2 6.6-7.8 10.7L12 21z"
                  fill="currentColor"
                />
              </svg>
            )}
          </div>
        );
      })}
    </div>
  );
}
