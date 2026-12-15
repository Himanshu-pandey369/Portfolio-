import { useEffect, useRef } from 'react';

interface CapsuleStroke {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  cx: number;
  cy: number;
  baseAngle: number;
  width: number;
  color: string;
}

/**
 * Recreates the wide sweeping rainbow arch on the right side of the reference hero:
 * 7 concentric rows of long, thick rounded capsule strokes progressing from
 * sky/royal blue (outer) through indigo/violet/purple to magenta/pink (inner).
 */
function buildRainbowCapsules(): CapsuleStroke[] {
  const strokes: CapsuleStroke[] = [];
  const centerX = 1100;
  const centerY = 392;
  const xScale = 1.24;

  // Ordered OUTERMOST (blue) to INNERMOST (hot pink)
  const rings = [
    { radius: 298, width: 11, len: 56, count: 16, color: 'var(--hero-stroke-1)' },
    { radius: 274, width: 11, len: 54, count: 15, color: 'var(--hero-stroke-2)' },
    { radius: 250, width: 10.5, len: 52, count: 14, color: 'var(--hero-stroke-3)' },
    { radius: 226, width: 10.5, len: 50, count: 13, color: 'var(--hero-stroke-4)' },
    { radius: 202, width: 10.5, len: 48, count: 12, color: 'var(--hero-stroke-5)' },
    { radius: 178, width: 10, len: 46, count: 11, color: 'var(--hero-stroke-6)' },
    { radius: 154, width: 10, len: 44, count: 10, color: 'var(--hero-stroke-7)' },
    { radius: 130, width: 9.5, len: 42, count: 9, color: 'var(--hero-stroke-8)' },
  ];

  const startDeg = 186;
  const endDeg = 356;

  rings.forEach((ring, rIdx) => {
    const rowOffsetDeg = rIdx % 2 === 0 ? 0 : 2.1;
    const spanDeg = endDeg - startDeg;
    const radiusX = ring.radius * xScale;
    const radiusY = ring.radius;

    for (let i = 0; i < ring.count; i++) {
      const t = ring.count === 1 ? 0.5 : i / (ring.count - 1);
      const deg = startDeg + t * spanDeg + rowOffsetDeg;
      const rad = (deg * Math.PI) / 180;

      const cx = centerX + Math.cos(rad) * radiusX;
      const cy = centerY + Math.sin(rad) * radiusY;

      const tangentRad = Math.atan2(radiusY * Math.cos(rad), -radiusX * Math.sin(rad));
      const halfLen = ring.len / 2;

      const x1 = cx - Math.cos(tangentRad) * halfLen;
      const y1 = cy - Math.sin(tangentRad) * halfLen;
      const x2 = cx + Math.cos(tangentRad) * halfLen;
      const y2 = cy + Math.sin(tangentRad) * halfLen;

      strokes.push({
        x1: Number(x1.toFixed(1)),
        y1: Number(y1.toFixed(1)),
        x2: Number(x2.toFixed(1)),
        y2: Number(y2.toFixed(1)),
        cx: Number(cx.toFixed(1)),
        cy: Number(cy.toFixed(1)),
        baseAngle: tangentRad,
        width: ring.width,
        color: ring.color,
      });
    }
  });

  return strokes;
}

const CAPSULE_STROKES = buildRainbowCapsules();
const MAX_INFLUENCE_RADIUS = 240;

/**
 * Theme-adaptive hero landscape artwork closely matching the reference composition:
 * - Layered organic cloud/hill silhouettes filling the extreme left side
 * - Far-right distant cloud mound behind the rainbow
 * - Wide sweeping rainbow of long rounded capsule strokes on the right
 * - Smooth organic foreground curves blending seamlessly into --bg-canvas
 */
export function HeroBackdrop() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const strokeRefs = useRef<Array<SVGLineElement | null>>([]);
  const rafRef = useRef<number | null>(null);
  const canInteractRef = useRef(false);

  useEffect(() => {
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncCapability = () => {
      canInteractRef.current = hoverQuery.matches && !motionQuery.matches;
      if (!canInteractRef.current) {
        for (const el of strokeRefs.current) {
          if (el) el.style.transform = '';
        }
      }
    };

    syncCapability();
    hoverQuery.addEventListener('change', syncCapability);
    motionQuery.addEventListener('change', syncCapability);

    return () => {
      hoverQuery.removeEventListener('change', syncCapability);
      motionQuery.removeEventListener('change', syncCapability);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const resetStrokes = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    for (const el of strokeRefs.current) {
      if (el) el.style.transform = '';
    }
  };

  const handlePointerMove = (event: React.PointerEvent<SVGGElement>) => {
    if (!canInteractRef.current || !svgRef.current) return;

    const svg = svgRef.current;
    const ctm = svg.getScreenCTM();
    if (!ctm) return;

    const pt = svg.createSVGPoint();
    pt.x = event.clientX;
    pt.y = event.clientY;
    const svgPt = pt.matrixTransform(ctm.inverse());

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;

      for (let i = 0; i < CAPSULE_STROKES.length; i++) {
        const el = strokeRefs.current[i];
        if (!el) continue;

        const stroke = CAPSULE_STROKES[i];
        const dx = svgPt.x - stroke.cx;
        const dy = svgPt.y - stroke.cy;
        const dist = Math.hypot(dx, dy);

        if (dist >= MAX_INFLUENCE_RADIUS || dist === 0) {
          el.style.transform = '';
          continue;
        }

        const strength = (1 - dist / MAX_INFLUENCE_RADIUS) ** 2;
        const angleToCursor = Math.atan2(dy, dx);
        let deltaRad = angleToCursor - stroke.baseAngle;
        while (deltaRad > Math.PI / 2) deltaRad -= Math.PI;
        while (deltaRad < -Math.PI / 2) deltaRad += Math.PI;

        const rotateDeg = Math.max(-24, Math.min(24, ((deltaRad * 180) / Math.PI) * strength * 0.65));
        const leanX = (dx / dist) * 7 * strength;
        const leanY = (dy / dist) * 7 * strength;

        el.style.transform = `translate(${leanX.toFixed(1)}px, ${leanY.toFixed(1)}px) rotate(${rotateDeg.toFixed(1)}deg)`;
      }
    });
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg
        ref={svgRef}
        viewBox="0 0 1440 440"
        fill="none"
        preserveAspectRatio="xMidYMax slice"
        className="block h-full w-[155%] max-w-none -translate-x-[34%] sm:w-full sm:translate-x-0"
      >
        {/* Flat sky background */}
        <rect x="0" y="0" width="1440" height="440" fill="var(--hero-sky)" />

        {/* Back-most cloud mound across left-center & far right behind the rainbow */}
        <path
          d="M0 164 C65 112, 165 76, 260 98 C330 114, 375 140, 445 126 C535 108, 635 128, 725 186 C780 222, 845 204, 910 218 C1000 238, 1140 206, 1260 154 C1330 124, 1388 86, 1440 78 L1440 440 L0 440 Z"
          fill="var(--hero-cloud-back)"
          className="pointer-events-none"
        />

        {/* Large sweeping cloud silhouette filling the extreme left corner */}
        <path
          d="M0 92 C72 82, 146 118, 202 186 C235 226, 270 250, 320 264 L320 440 L0 440 Z"
          fill="var(--hero-cloud-far-left)"
          className="pointer-events-none"
        />

        {/* Center-left rolling cloud mound connecting into the middle hills */}
        <path
          d="M170 296 C235 186, 375 114, 520 132 C645 148, 725 208, 825 256 L825 440 L170 440 Z"
          fill="var(--hero-cloud-mid)"
          className="pointer-events-none"
        />

        {/* Sweeping rainbow arch of dense, parallel long capsule strokes */}
        <g
          className="pointer-events-auto"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetStrokes}
        >
          {/* Transparent elliptical hit zone matching the rainbow arch */}
          <path
            d="M 718 392 A 382 316 0 0 1 1482 392 L 1262 392 A 162 134 0 0 0 938 392 Z"
            fill="transparent"
            pointerEvents="all"
          />
          {CAPSULE_STROKES.map((stroke, idx) => (
            <line
              key={idx}
              ref={(el) => {
                strokeRefs.current[idx] = el;
              }}
              className="hero-capsule"
              style={{ transformOrigin: `${stroke.cx}px ${stroke.cy}px` }}
              x1={stroke.x1}
              y1={stroke.y1}
              x2={stroke.x2}
              y2={stroke.y2}
              stroke={stroke.color}
              strokeWidth={stroke.width}
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* Continuous overlapping landscape hill 1 (in front of rainbow base) */}
        <path
          d="M0 286 C115 244, 215 198, 345 212 C455 224, 535 282, 650 264 C745 248, 830 226, 935 268 C1045 312, 1180 288, 1300 222 C1365 186, 1410 198, 1440 208 L1440 440 L0 440 Z"
          fill="var(--hero-hill-1)"
          className="pointer-events-none"
        />

        {/* Continuous overlapping landscape hill 2 */}
        <path
          d="M0 328 C120 278, 250 288, 370 302 C500 318, 630 274, 770 296 C910 318, 1055 270, 1205 292 C1310 306, 1385 282, 1440 270 L1440 440 L0 440 Z"
          fill="var(--hero-hill-2)"
          className="pointer-events-none"
        />

        {/* Continuous overlapping landscape hill 3 */}
        <path
          d="M0 364 C170 316, 330 356, 510 338 C685 320, 825 352, 995 332 C1155 314, 1305 338, 1440 318 L1440 440 L0 440 Z"
          fill="var(--hero-hill-3)"
          className="pointer-events-none"
        />

        {/* Prominent foreground curve blending seamlessly into --bg-canvas */}
        <path
          d="M0 398 C195 334, 415 398, 690 374 C935 352, 1165 376, 1440 342 L1440 442 L0 442 Z"
          fill="var(--hero-hill-4)"
          className="pointer-events-none"
        />
      </svg>
    </div>
  );
}