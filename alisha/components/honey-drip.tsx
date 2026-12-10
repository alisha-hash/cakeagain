/**
 * The caramel band across the bottom of the hero.
 *
 * Every drip is its own shape that slowly stretches, swells at the tip, lets a
 * drop fall, and pulls back. Spacing, widths, speeds and delays are deliberately
 * uneven so nothing reads as a repeated pattern. A "goo" filter fuses the drips
 * into the band and makes the falling drops pinch off like real liquid.
 *
 * Motion is CSS only (see .drip / .drip-drop in globals.css) and switches off
 * for people who prefer reduced motion.
 */

const WIDTH = 1440
const BASE = 46 // y where the drips leave the band

type Drip = {
  x: number // centre
  w: number // neck width
  len: number // resting length below BASE
  dur: number // seconds per cycle
  delay: number // seconds
  drop?: boolean // lets a drop fall at the end of each stretch
  lean?: number // small sideways lean of the tip, in units
}

const DRIPS: Drip[] = [
  { x: 38, w: 30, len: 58, dur: 7.2, delay: -1 },
  { x: 98, w: 50, len: 168, dur: 9.4, delay: -6.1, drop: true, lean: 3 },
  { x: 152, w: 24, len: 46, dur: 6.1, delay: -2.4 },
  { x: 236, w: 42, len: 118, dur: 8.3, delay: -0.4, drop: true, lean: -2 },
  { x: 284, w: 20, len: 66, dur: 7.7, delay: -4.8 },
  { x: 372, w: 56, len: 196, dur: 11.2, delay: -3.3, lean: -4 },
  { x: 452, w: 26, len: 54, dur: 6.6, delay: -5.2 },
  { x: 522, w: 38, len: 104, dur: 9.1, delay: -7.6, lean: 2 },
  { x: 606, w: 22, len: 38, dur: 6.0, delay: -1.7 },
  { x: 668, w: 48, len: 152, dur: 10.3, delay: -8.4, lean: 3 },
  { x: 760, w: 30, len: 80, dur: 7.4, delay: -2.9 },
  { x: 842, w: 44, len: 130, dur: 9.8, delay: -5.7, lean: -3 },
  { x: 884, w: 18, len: 42, dur: 6.4, delay: -0.9, drop: true },
  { x: 962, w: 54, len: 182, dur: 10.8, delay: -1.3, lean: -2 },
  { x: 1050, w: 28, len: 62, dur: 7.0, delay: -6.6 },
  { x: 1120, w: 40, len: 112, dur: 8.7, delay: -3.9, lean: 2 },
  { x: 1198, w: 24, len: 48, dur: 6.3, delay: -4.4 },
  { x: 1268, w: 54, len: 172, dur: 11.6, delay: -9.2, drop: true, lean: 4 },
  { x: 1352, w: 32, len: 88, dur: 8.0, delay: -2.1 },
  { x: 1414, w: 38, len: 124, dur: 9.2, delay: -7.1, drop: true, lean: -2 },
]

const STRETCH = 1.14 // matches the peak scale in the drip keyframes
const FALL = 90 // how far a drop falls before it fades
export const DRIP_HEIGHT =
  BASE + Math.max(...DRIPS.map((d) => d.len)) * STRETCH + FALL

/** One drip in local coordinates: x=0 is its centre, y=0 is BASE. */
function dripPath({ w, len, lean = 0 }: Drip) {
  const top = w * 0.8 // half-width where it flares out of the band
  const neck = w * 0.34 // narrowest point
  const r = w * 0.5 // the bead at the tip
  const cy = len - r
  const waist = Math.max(len * 0.32, 10)
  return [
    `M ${-top} -14`,
    `C ${-top} 2 ${-neck} 4 ${-neck} ${waist}`,
    `C ${-neck} ${cy - r * 1.2} ${-r + lean} ${cy - r * 0.9} ${-r + lean} ${cy}`,
    `A ${r} ${r} 0 0 0 ${r + lean} ${cy}`,
    `C ${r + lean} ${cy - r * 0.9} ${neck} ${cy - r * 1.2} ${neck} ${waist}`,
    `C ${neck} 4 ${top} 2 ${top} -14`,
    "Z",
  ].join(" ")
}

/** The band: a gently uneven poured edge on top, a soft wave underneath. */
function bandPath() {
  const top: [number, number][] = [
    [-60, 10], // runs past both edges so copies join without a seam
    [0, 10],
    [130, 2],
    [260, 14],
    [410, 4],
    [560, 12],
    [700, 1],
    [860, 13],
    [990, 5],
    [1130, 15],
    [1290, 3],
    [1440, 10],
    [WIDTH + 60, 10],
  ]
  let d = `M ${top[0][0]} ${top[0][1]} `
  for (let i = 1; i < top.length; i++) {
    const [x0, y0] = top[i - 1]
    const [x1, y1] = top[i]
    d += `C ${x0 + (x1 - x0) / 2} ${y0} ${x0 + (x1 - x0) / 2} ${y1} ${x1} ${y1} `
  }
  d += `L ${WIDTH + 60} ${BASE} `
  for (let x = WIDTH + 60; x > -60; x -= 90) {
    d += `Q ${x - 45} ${BASE + (x % 180 === 0 ? 8 : -2)} ${x - 90} ${BASE} `
  }
  return d + "Z"
}

const BAND = bandPath()

export function HoneyDrip({
  className = "",
  style,
  idPrefix = "drip",
}: {
  className?: string
  style?: React.CSSProperties
  /** unique per copy on the page, so each copy uses its own gradients */
  idPrefix?: string
}) {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${DRIP_HEIGHT}`}
      className={className}
      style={style}
      aria-hidden
    >
      <defs>
        {/* one gradient for the whole piece, so drips darken as they get longer */}
        <linearGradient
          id={`${idPrefix}-caramel`}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="0"
          y2={BASE + 230}
        >
          <stop offset="0" stopColor="#f1d79b" />
          <stop offset="0.18" stopColor="#dfb768" />
          <stop offset="0.55" stopColor="#c48a36" />
          <stop offset="1" stopColor="#94601e" />
        </linearGradient>
        <linearGradient
          id={`${idPrefix}-caramel-sheen`}
          x1="0"
          y1="0"
          x2="1"
          y2="0"
        >
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.35" stopColor="#fff6dc" stopOpacity="0.5" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        {/* the goo: blur, then sharpen the alpha so shapes fuse like liquid */}
        <filter
          id={`${idPrefix}-goo`}
          x="-10%"
          y="-10%"
          width="120%"
          height="130%"
        >
          <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
          <feColorMatrix
            in="blur"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
        <filter
          id={`${idPrefix}-caramel-shadow`}
          x="-5%"
          y="-10%"
          width="110%"
          height="140%"
        >
          <feDropShadow
            dx="0"
            dy="8"
            stdDeviation="8"
            floodColor="#7a4d14"
            floodOpacity="0.22"
          />
        </filter>
      </defs>

      <g filter={`url(#${idPrefix}-caramel-shadow)`}>
        <g filter={`url(#${idPrefix}-goo)`} fill={`url(#${idPrefix}-caramel)`}>
          <path d={BAND} />
          {DRIPS.map((d) => (
            <g
              key={d.x}
              className="drip"
              style={
                {
                  "--dur": `${d.dur}s`,
                  "--delay": `${d.delay}s`,
                  transformOrigin: `${d.x}px ${BASE}px`,
                } as React.CSSProperties
              }
            >
              <path d={dripPath(d)} transform={`translate(${d.x} ${BASE})`} />
            </g>
          ))}
          {DRIPS.filter((d) => d.drop).map((d) => (
            <circle
              key={`drop-${d.x}`}
              className="drip-drop"
              cx={d.x + (d.lean ?? 0)}
              cy={BASE + d.len * STRETCH - d.w * 0.5}
              r={d.w * 0.36}
              style={
                {
                  "--dur": `${d.dur}s`,
                  "--delay": `${d.delay}s`,
                  "--fall": `${FALL}px`,
                } as React.CSSProperties
              }
            />
          ))}
        </g>
      </g>

      {/* soft highlights, stretching with their drips */}
      <path
        d="M 40 12 C 300 4 520 16 760 8 S 1200 14 1400 9"
        stroke="#fff8e4"
        strokeOpacity="0.45"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      {DRIPS.filter((d) => d.len > 70).map((d) => (
        <g
          key={`hl-${d.x}`}
          className="drip"
          style={
            {
              "--dur": `${d.dur}s`,
              "--delay": `${d.delay}s`,
              transformOrigin: `${d.x}px ${BASE}px`,
            } as React.CSSProperties
          }
        >
          <path
            d={`M ${d.x - d.w * 0.22} ${BASE + 4} Q ${d.x - d.w * 0.26} ${BASE + d.len * 0.5} ${d.x - d.w * 0.2 + (d.lean ?? 0)} ${BASE + d.len - d.w * 0.75}`}
            stroke={`url(#${idPrefix}-caramel-sheen)`}
            strokeWidth={d.w * 0.13}
            strokeLinecap="round"
            fill="none"
            opacity="0.8"
          />
        </g>
      ))}
    </svg>
  )
}
