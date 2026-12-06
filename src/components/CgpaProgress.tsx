import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

export type ProgressPoint = {
    id: string,
    name: string,
    /** CGPA over every graded course up to and including this semester. */
    cgpa: number,
    /** Credits counted toward that CGPA. */
    credits: number,
};

const HEIGHT = 168;
const PAD = { top: 14, right: 48, bottom: 30, left: 34 };

/**
 * The y-domain runs from the lowest CGPA to the highest, so the movement fills
 * the plot instead of flattening into a line. Ticks mark just those two values.
 * A flat history (one semester, or no change) gets a hair of room so it still draws.
 */
function extentDomain(values: number[]) {
    const min = Math.min(...values), max = Math.max(...values);
    if (max - min < 0.005) {
        return { lo: min - 0.05, hi: max + 0.05, ticks: [min] };
    }
    return { lo: min, hi: max, ticks: [min, max] };
}

/**
 * A smooth line through the points using monotone cubic interpolation
 * (Fritsch–Carlson): it never overshoots between points, so the curve never
 * shows a CGPA above the highest or below the lowest one actually reached.
 */
function monotonePath(pts: ReadonlyArray<readonly [number, number]>) {
    const n = pts.length;
    if (n === 0) return "";
    const f = (v: number) => v.toFixed(1);
    if (n < 3) return pts.map(([px, py], i) => `${i ? "L" : "M"}${f(px)},${f(py)}`).join("");

    const dx: number[] = [], m: number[] = [];
    for (let i = 0; i < n - 1; i++) {
        dx.push(pts[i + 1][0] - pts[i][0]);
        m.push((pts[i + 1][1] - pts[i][1]) / dx[i]);
    }
    // Tangents: zero at turning points, harmonic mean of neighbouring slopes elsewhere.
    const t: number[] = [m[0]];
    for (let i = 1; i < n - 1; i++) {
        if (m[i - 1] * m[i] <= 0) t.push(0);
        else {
            const w1 = 2 * dx[i] + dx[i - 1], w2 = dx[i] + 2 * dx[i - 1];
            t.push((w1 + w2) / (w1 / m[i - 1] + w2 / m[i]));
        }
    }
    t.push(m[n - 2]);

    let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
    for (let i = 0; i < n - 1; i++) {
        const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], h = dx[i] / 3;
        d += `C${f(x0 + h)},${f(y0 + t[i] * h)} ${f(x1 - h)},${f(y1 - t[i + 1] * h)} ${f(x1)},${f(y1)}`;
    }
    return d;
}

/**
 * How the CGPA moved: one point per semester, each the cumulative CGPA after it.
 * Single series, so no legend; hover or arrow keys move a crosshair, and the
 * accessible name lists every value.
 */
function CgpaProgress({ points }: { points: ProgressPoint[] }) {
    const wrapRef = useRef<HTMLDivElement>(null);
    const [width, setWidth] = useState(0);
    const [active, setActive] = useState<number | null>(null);

    useEffect(() => {
        const el = wrapRef.current;
        if (!el) return;
        const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    const geo = useMemo(() => {
        if (!width || points.length === 0) return null;
        const { lo, hi, ticks } = extentDomain(points.map(p => p.cgpa));
        const plotW = width - PAD.left - PAD.right;
        const plotH = HEIGHT - PAD.top - PAD.bottom;
        const x = (i: number) => PAD.left + (points.length === 1 ? plotW / 2 : (i / (points.length - 1)) * plotW);
        const y = (v: number) => PAD.top + (1 - (v - lo) / (hi - lo)) * plotH;
        const path = monotonePath(points.map((p, i) => [x(i), y(p.cgpa)] as const));
        // Name every semester only when each gets room; otherwise first and last.
        const labelAll = plotW / Math.max(points.length - 1, 1) >= 120;
        return { ticks, x, y, path, labelAll };
    }, [width, points]);

    if (points.length === 0) return null;

    const last = points.length - 1;
    const shown = active ?? last;

    const nearest = (clientX: number) => {
        if (!geo || !wrapRef.current) return null;
        const left = wrapRef.current.getBoundingClientRect().left;
        let best = 0, bestD = Infinity;
        points.forEach((_, i) => {
            const d = Math.abs(geo.x(i) - (clientX - left));
            if (d < bestD) { bestD = d; best = i; }
        });
        return best;
    };

    const onKey = (e: KeyboardEvent) => {
        const cur = active ?? last;
        if (e.key === "ArrowLeft") { e.preventDefault(); setActive(Math.max(0, cur - 1)); }
        if (e.key === "ArrowRight") { e.preventDefault(); setActive(Math.min(last, cur + 1)); }
        if (e.key === "Home") { e.preventDefault(); setActive(0); }
        if (e.key === "End") { e.preventDefault(); setActive(last); }
        if (e.key === "Escape") setActive(null);
    };

    const p = points[shown];
    const prev = shown > 0 ? points[shown - 1] : null;
    const delta = prev ? p.cgpa - prev.cgpa : null;

    return (
        <figure className="grid gap-3" aria-label="cgpa after each semester">

            <div
                ref={wrapRef}
                role="img"
                tabIndex={0}
                aria-label={`cgpa after each semester: ${points.map(pt => `${pt.name} ${pt.cgpa.toFixed(2)}`).join(", ")}. use left and right arrows to step through.`}
                onKeyDown={onKey}
                onPointerMove={(e: PointerEvent) => setActive(nearest(e.clientX))}
                onPointerLeave={() => setActive(null)}
                onBlur={() => setActive(null)}
                className="relative touch-pan-y outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-4 focus-visible:outline-ring"
                style={{ height: HEIGHT }}
            >
                {geo && (
                    <svg width={width} height={HEIGHT} aria-hidden className="block overflow-visible">
                        {/* Recessive hairline grid and y ticks. */}
                        {geo.ticks.map(t => (
                            <g key={t}>
                                <line x1={PAD.left} x2={width - PAD.right} y1={geo.y(t)} y2={geo.y(t)} stroke="var(--border)" strokeWidth={1} shapeRendering="crispEdges" />
                                <text x={PAD.left - 8} y={geo.y(t)} dy="0.32em" textAnchor="end" className="figure fill-muted-foreground font-mono" style={{ fontSize: 9 }}>
                                    {t.toFixed(2)}
                                </text>
                            </g>
                        ))}

                        {/* x labels: semester names. */}
                        {points.map((pt, i) => (geo.labelAll || i === 0 || i === last) && (
                            <text
                                key={pt.id}
                                x={geo.x(i)}
                                y={HEIGHT - 8}
                                textAnchor={points.length === 1 ? "middle" : i === 0 ? "start" : i === last ? "end" : "middle"}
                                className={cn("font-mono uppercase", i === shown ? "fill-foreground" : "fill-muted-foreground")}
                                style={{ fontSize: 9, letterSpacing: "0.1em" }}
                            >
                                {pt.name.length > 14 ? `${pt.name.slice(0, 13)}…` : pt.name}
                            </text>
                        ))}

                        {/* Crosshair on the selected semester. */}
                        {active !== null && (
                            <line x1={geo.x(active)} x2={geo.x(active)} y1={PAD.top - 6} y2={HEIGHT - PAD.bottom} stroke="var(--foreground)" strokeWidth={1} strokeOpacity={0.35} shapeRendering="crispEdges" />
                        )}

                        {points.length > 1 && (
                            <path d={geo.path} pathLength={1} fill="none" stroke="var(--foreground)" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" className="progress-line" />
                        )}

                        {points.map((pt, i) => (
                            <circle
                                key={pt.id}
                                cx={geo.x(i)}
                                cy={geo.y(pt.cgpa)}
                                r={i === shown ? 5 : 4}
                                fill="var(--foreground)"
                                stroke="var(--background)"
                                strokeWidth={2}
                            />
                        ))}

                        {/* Direct label: the latest value at the end of the line. */}
                        <text x={geo.x(last) + 10} y={geo.y(points[last].cgpa)} dy="0.35em" className="figure fill-foreground" style={{ fontSize: 15 }}>
                            {points[last].cgpa.toFixed(2)}
                        </text>
                    </svg>
                )}

                {/* Tooltip: value first, semester second. */}
                {geo && active !== null && (
                    <div
                        aria-hidden
                        className="pointer-events-none absolute top-0 z-10 min-w-[132px] border border-foreground bg-card px-3 py-2 shadow-[0_10px_24px_-14px_rgb(22_24_26/0.45)]"
                        style={{
                            left: Math.min(Math.max(geo.x(active) - 66, 0), Math.max(width - 140, 0)),
                            transform: `translateY(${Math.max(geo.y(p.cgpa) - 78, -64)}px)`,
                        }}
                    >
                        <p className="figure text-2xl leading-none tracking-[-0.02em]">{p.cgpa.toFixed(2)}</p>
                        <p className="label-caps mt-1.5 text-muted-foreground">{p.name}</p>
                        <p className="label-caps mt-0.5 text-muted-foreground">
                            <span className="figure">{Number(p.credits.toFixed(1))}</span> cr
                            {delta !== null && <> · <span className="figure">{delta >= 0 ? "+" : "−"}{Math.abs(delta).toFixed(2)}</span></>}
                        </p>
                    </div>
                )}
            </div>

            {points.length === 1 && (
                <p className="text-sm text-muted-foreground">the line starts once a second semester has grades.</p>
            )}

        </figure>
    );
}

export default CgpaProgress;
