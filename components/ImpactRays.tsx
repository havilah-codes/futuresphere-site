/**
 * Radial rays graphic. ~150 lines radiating over a half circle from bottom
 * centre. Deterministic lengths/opacities; lime stroke. Geometry copied from
 * inspo.html; output rounded to 2dp; no randomness.
 *
 * Motion (add-on): each ray `scale(0→1)`, `transform-origin` at circle
 * centre, staggered by angle left→right; alternating groups shimmer (slow
 * opacity, 6s, infinite); pause when offscreen; reduced motion instant.
 */

const RAY_COUNT = 150;
const VIEW_WIDTH = 800;
const VIEW_HEIGHT = 400;
const CENTER_X = 400;
const CENTER_Y = 400;
const INNER_RADIUS = 70;
const OUTER_BASE = 110;
const OUTER_RANGE = 240;

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export interface Ray {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  opacity: number;
}

export function generateRays(): Ray[] {
  const rays: Ray[] = [];
  for (let j = 0; j < RAY_COUNT; j++) {
    const a = Math.PI + (Math.PI * j) / (RAY_COUNT - 1);
    const r = Math.abs(Math.sin(j * 12.9898));
    const r1 = INNER_RADIUS;
    const r2 = OUTER_BASE + r * OUTER_RANGE;
    rays.push({
      x1: round2(CENTER_X + Math.cos(a) * r1),
      y1: round2(CENTER_Y + Math.sin(a) * r1),
      x2: round2(CENTER_X + Math.cos(a) * r2),
      y2: round2(CENTER_Y + Math.sin(a) * r2),
      opacity: round2(0.15 + r * 0.5),
    });
  }
  return rays;
}

export function ImpactRays() {
  const rays = generateRays();
  const even: React.ReactNode[] = [];
  const odd: React.ReactNode[] = [];

  rays.forEach((ray, i) => {
    const node = (
      <g
        key={i}
        className="ray"
        style={
          {
            "--ray-delay": `${Math.min(i * 4, 600)}ms`,
            "--i": i,
          } as React.CSSProperties
        }
      >
        <line
          x1={ray.x1}
          y1={ray.y1}
          x2={ray.x2}
          y2={ray.y2}
          stroke="#8dc63f"
          strokeWidth={1.2}
          opacity={ray.opacity}
          strokeLinecap="round"
        />
      </g>
    );
    (i % 2 ? odd : even).push(node);
  });

  return (
    <svg
      className="fs-impact-rays"
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      aria-hidden="true"
      focusable="false"
    >
      <g className="rayEven">{even}</g>
      <g className="rayOdd">{odd}</g>
    </svg>
  );
}
