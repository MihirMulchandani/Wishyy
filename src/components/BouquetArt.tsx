import {
  type BouquetConfig,
  type FlowerType,
  RIBBON_OPTIONS,
  WRAP_OPTIONS,
} from '../lib/wishData';

interface BouquetArtProps {
  config: BouquetConfig;
  className?: string;
}

const OUTLINE = '#4a353c';

// Fixed balanced bouquet coordinates so any selection (1..6 stems) looks full and hand-arranged
const BLOOM_SLOTS = [
  { x: 100, y: 80, scale: 1.08, rot: 0, stemX: 100, stemEnd: 152 },
  { x: 70, y: 92, scale: 0.94, rot: -16, stemX: 90, stemEnd: 152 },
  { x: 130, y: 92, scale: 0.94, rot: 16, stemX: 110, stemEnd: 152 },
  { x: 54, y: 112, scale: 0.86, rot: -26, stemX: 84, stemEnd: 152 },
  { x: 146, y: 112, scale: 0.86, rot: 26, stemX: 116, stemEnd: 152 },
  { x: 84, y: 106, scale: 0.88, rot: -8, stemX: 96, stemEnd: 152 },
  { x: 116, y: 106, scale: 0.88, rot: 8, stemX: 104, stemEnd: 152 },
  { x: 100, y: 114, scale: 0.92, rot: 2, stemX: 100, stemEnd: 152 },
  { x: 64, y: 74, scale: 0.8, rot: -20, stemX: 86, stemEnd: 150 },
  { x: 136, y: 74, scale: 0.8, rot: 20, stemX: 114, stemEnd: 150 },
];

function FlowerHead({ type }: { type: FlowerType }) {
  switch (type) {
    case 'tulip':
      return (
        <g>
          <path
            d="M-12 6 C-14 -8 -7 -16 -3 -16 C-1 -16 0 -10 0 -10 C0 -10 1 -16 3 -16 C7 -16 14 -8 12 6 C11 13 6 16 0 16 C-6 16 -11 13 -12 6 Z"
            fill="#f7a8c0"
            stroke={OUTLINE}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M-6 10 C-6 -2 -2 -10 0 -12 C2 -10 6 -2 6 10 C4 14 -4 14 -6 10 Z"
            fill="#fbd0de"
            stroke={OUTLINE}
            strokeWidth="1.4"
            opacity="0.9"
          />
        </g>
      );
    case 'rose':
      return (
        <g>
          <circle cx="0" cy="0" r="14" fill="#ea7e9b" stroke={OUTLINE} strokeWidth="2" />
          <path
            d="M-8 -1 C-8 -6 -3 -9 2 -8 C7 -7 9 -2 7 3 C5 8 -1 9 -5 6 C-8 4 -7 -1 -3 -3 C0 -4 3 -2 2 1 C1 3 -2 3 -2 1"
            fill="#f6b2c5"
            stroke={OUTLINE}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </g>
      );
    case 'peony':
      return (
        <g>
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-8"
              rx="8"
              ry="10"
              transform={`rotate(${deg})`}
              fill="#f6c7da"
              stroke={OUTLINE}
              strokeWidth="1.7"
            />
          ))}
          <circle cx="0" cy="0" r="7" fill="#fce4ec" stroke={OUTLINE} strokeWidth="1.4" />
          <circle cx="0" cy="0" r="3.6" fill="#fde082" stroke={OUTLINE} strokeWidth="1.1" />
        </g>
      );
    case 'daisy':
      return (
        <g>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-10"
              rx="4.6"
              ry="7.5"
              transform={`rotate(${deg})`}
              fill="#fffdf5"
              stroke={OUTLINE}
              strokeWidth="1.6"
            />
          ))}
          <circle cx="0" cy="0" r="6" fill="#f7c454" stroke={OUTLINE} strokeWidth="1.7" />
        </g>
      );
    case 'lavender':
      return (
        <g>
          <path d="M0 18 L0 -18" stroke="#6c9a79" strokeWidth="2.4" strokeLinecap="round" />
          {[-14, -7, 0, 7].map((y, idx) => (
            <g key={y}>
              <ellipse
                cx={idx % 2 === 0 ? -4.5 : -3.5}
                cy={y}
                rx="3.8"
                ry="5"
                transform={`rotate(-25 ${idx % 2 === 0 ? -4.5 : -3.5} ${y})`}
                fill="#b89ce9"
                stroke={OUTLINE}
                strokeWidth="1.5"
              />
              <ellipse
                cx={idx % 2 === 0 ? 4.5 : 3.5}
                cy={y - 2}
                rx="3.8"
                ry="5"
                transform={`rotate(25 ${idx % 2 === 0 ? 4.5 : 3.5} ${y - 2})`}
                fill="#cbb5f2"
                stroke={OUTLINE}
                strokeWidth="1.5"
              />
            </g>
          ))}
          <ellipse cx="0" cy="-19" rx="3.4" ry="4.5" fill="#d9caf7" stroke={OUTLINE} strokeWidth="1.5" />
        </g>
      );
    case 'sunflower':
      return (
        <g>
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-11"
              rx="3.8"
              ry="7.5"
              transform={`rotate(${deg})`}
              fill="#f9ca56"
              stroke={OUTLINE}
              strokeWidth="1.5"
            />
          ))}
          <circle cx="0" cy="0" r="7.2" fill="#7c5236" stroke={OUTLINE} strokeWidth="1.8" />
          <circle cx="-2" cy="-2" r="1.1" fill="#a87654" />
          <circle cx="2" cy="1.5" r="1.1" fill="#a87654" />
        </g>
      );
    case 'poppy':
      return (
        <g>
          {[0, 90, 180, 270].map((deg) => (
            <circle
              key={deg}
              cx="0"
              cy="-7.5"
              r="8.2"
              transform={`rotate(${deg})`}
              fill="#f7a085"
              stroke={OUTLINE}
              strokeWidth="1.7"
            />
          ))}
          <circle cx="0" cy="0" r="5" fill="#5e3a32" stroke={OUTLINE} strokeWidth="1.4" />
          <circle cx="0" cy="0" r="2" fill="#f7cf6a" />
        </g>
      );
    case 'babysbreath':
      return (
        <g>
          <path d="M0 16 L0 -2 M0 4 L-9 -7 M0 2 L9 -8 M0 -2 L-4 -14 M0 -2 L6 -13" stroke="#76a382" strokeWidth="1.8" strokeLinecap="round" />
          {[
            [-9, -8, 4.2],
            [9, -9, 4.2],
            [-4, -14, 4.5],
            [6, -13, 4],
            [0, -4, 3.8],
            [-11, 2, 3.6],
            [11, 1, 3.6],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="#ffffff" stroke={OUTLINE} strokeWidth="1.5" />
          ))}
        </g>
      );
  }
}

export function BouquetArt({ config, className = '' }: BouquetArtProps) {
  const wrap = WRAP_OPTIONS.find((w) => w.id === config.wrap) ?? WRAP_OPTIONS[0];
  const ribbon = RIBBON_OPTIONS.find((r) => r.id === config.ribbon) ?? RIBBON_OPTIONS[0];
  const baseFlowers = config.flowers.length > 0 ? config.flowers : (['tulip'] as FlowerType[]);

  // Repeat selected flowers gently to create a lush 9–10 stem arrangement
  const arranged = BLOOM_SLOTS.map((slot, i) => ({
    ...slot,
    type: baseFlowers[i % baseFlowers.length],
  }));

  return (
    <svg
      viewBox="0 0 200 225"
      className={className}
      role="img"
      aria-label="Custom pastel flower bouquet"
    >
      {/* Back wrapping cone */}
      <path
        d="M100 18 L168 92 L120 176 L80 176 L32 92 Z"
        fill={wrap.outer}
        stroke={OUTLINE}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M100 26 L157 90 L118 166 L82 166 L43 90 Z"
        fill={wrap.inner}
        opacity="0.92"
      />

      {/* Fresh foliage leaves */}
      {[
        { x: 52, y: 112, rot: -48 },
        { x: 148, y: 112, rot: 48 },
        { x: 74, y: 74, rot: -28 },
        { x: 126, y: 74, rot: 28 },
        { x: 100, y: 66, rot: 0 },
      ].map((leaf, idx) => (
        <ellipse
          key={idx}
          cx={leaf.x}
          cy={leaf.y}
          rx="11"
          ry="24"
          transform={`rotate(${leaf.rot} ${leaf.x} ${leaf.y})`}
          fill={idx % 2 === 0 ? '#97c7a2' : '#aed4b5'}
          stroke={OUTLINE}
          strokeWidth="2"
        />
      ))}

      {/* Stems descending into wrap */}
      {arranged.map((item, idx) => (
        <line
          key={`stem-${idx}`}
          x1={item.x}
          y1={item.y + 6}
          x2={item.stemX}
          y2={item.stemEnd}
          stroke="#6d9c79"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      ))}

      {/* Render back row blooms first, then front row */}
      {[...arranged].reverse().map((item, idx) => (
        <g
          key={`bloom-${idx}`}
          transform={`translate(${item.x} ${item.y}) rotate(${item.rot}) scale(${item.scale})`}
        >
          <FlowerHead type={item.type} />
        </g>
      ))}

      {/* Front wrapping folds */}
      <path
        d="M36 114 L96 146 L112 204 L82 204 Z"
        fill={wrap.outer}
        stroke={OUTLINE}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M164 114 L104 146 L88 204 L118 204 Z"
        fill={wrap.outer}
        stroke={OUTLINE}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Subtle diagonal stripes across front paper */}
      <path
        d="M52 126 L74 176 M66 134 L88 188 M148 126 L126 176 M134 134 L112 188"
        stroke={wrap.stripe}
        strokeWidth="4.2"
        strokeLinecap="round"
        opacity="0.72"
      />

      {/* Bottom pinched wrap stems */}
      <path
        d="M84 166 L116 166 L122 206 Q100 214 78 206 Z"
        fill={wrap.inner}
        stroke={OUTLINE}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Tied Ribbon Bow */}
      <g transform="translate(100 166)">
        {/* Tails */}
        <path
          d="M-6 4 L-22 32 L-11 27 L-2 36 L-2 6 Z"
          fill={ribbon.color}
          stroke={OUTLINE}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M6 4 L22 32 L11 27 L2 36 L2 6 Z"
          fill={ribbon.color}
          stroke={OUTLINE}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Loops */}
        <path
          d="M-2 0 C-18 -16 -32 -6 -28 8 C-25 18 -10 12 -2 4 Z"
          fill={ribbon.color}
          stroke={OUTLINE}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M2 0 C18 -16 32 -6 28 8 C25 18 10 12 2 4 Z"
          fill={ribbon.color}
          stroke={OUTLINE}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Center knot */}
        <rect
          x="-8"
          y="-7"
          width="16"
          height="14"
          rx="6"
          fill={ribbon.shadow}
          stroke={OUTLINE}
          strokeWidth="2.2"
        />
      </g>
    </svg>
  );
}
