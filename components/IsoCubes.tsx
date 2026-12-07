/**
 * Small isometric thin-line cubes, rendered in `currentColor`.
 * Deterministic geometry, rounded to 2 decimals.
 * Maths copied exactly from inspo.html (`cube(s, cx, cy, k)`).
 */

export interface CubePosition {
  cx: number;
  cy: number;
}

interface IsoCubesProps {
  /** Cube centre positions (wireframe origin: 60 + dx, 58 + dy). */
  positions: CubePosition[];
  /** Cube size `k`. Default 26. */
  k?: number;
  /** SVG viewBox. Default "0 0 120 120". */
  viewBox?: string;
  className?: string;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function cubePaths(cx: number, cy: number, k: number): { d: string; fillOpacity: number }[] {
  const u = round2(k * 0.87);
  const h = round2(k / 2);
  const x = round2(cx);
  const y = round2(cy);
  const kk = round2(k);
  return [
    // top face
    {
      d: `M${x} ${round2(y - kk)} L${round2(x + u)} ${round2(y - h)} L${x} ${y} L${round2(x - u)} ${round2(y - h)}Z`,
      fillOpacity: 0.12,
    },
    // left face
    {
      d: `M${round2(x - u)} ${round2(y - h)} L${x} ${y} L${x} ${round2(y + kk)} L${round2(x - u)} ${round2(y + h)}Z`,
      fillOpacity: 0,
    },
    // right face
    {
      d: `M${round2(x + u)} ${round2(y - h)} L${x} ${y} L${x} ${round2(y + kk)} L${round2(x + u)} ${round2(y + h)}Z`,
      fillOpacity: 0.06,
    },
  ];
}

export function IsoCubes({ positions, k = 26, viewBox = "0 0 120 120", className }: IsoCubesProps) {
  return (
    <svg viewBox={viewBox} className={className} aria-hidden="true" focusable="false">
      {positions.map((pos, idx) => (
        <g key={`cube-${idx}`} className="cube" style={{ ["--cube-i" as string]: idx }}>
          {cubePaths(pos.cx, pos.cy, k).map((path, face) => (
            <path
              key={`cube-${idx}-face-${face}`}
              d={path.d}
              fill="currentColor"
              fillOpacity={path.fillOpacity}
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinejoin="round"
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
