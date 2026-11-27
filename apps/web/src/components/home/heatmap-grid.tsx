/**
 * Cuadrícula de mapa de calor sobre canvas (para la sección Mapas de decisión).
 * Dibuja celdas coloreadas por valor, marcas de eje, isolíneas (contourLevel),
 * estrella del óptimo y marcador pulsante "Estás aquí". El overlay superior
 * captura el puntero para tooltips y carga de escenarios. No calcula valores;
 * solo pinta la grilla `grid` que recibe del motor de mapas.
 */
import { useEffect, useRef, useState, useCallback } from 'react';
import { heatColor, contourSegments } from '@/lib/heatmap';
import { Download } from 'lucide-react';

export type Cell = { xi: number; yi: number };

export type HeatmapGridProps = {
	title: string;
	grid: number[][] | null;
	xValues: number[];
	yValues: number[];
	normalize: (v: number) => number;
	gray?: (v: number) => boolean;
	colorblind: boolean;
	xLabel: string;
	yLabel: string;
	valueLabel: string;
	formatX: (v: number) => string;
	formatY: (v: number) => string;
	formatV: (v: number) => string;
	legendLabels: [string, string, string];
	marker?: Cell | null;
	star?: Cell | null;
	contourLevel?: number | null;
	onPick?: (xi: number, yi: number) => void;
	howToRead: string[];
	interpretation: string | null;
};

const M = { l: 56, r: 12, t: 14, b: 42 };

function geom(w: number, h: number, cols: number, rows: number) {
	return {
		cw: (w - M.l - M.r) / cols,
		ch: (h - M.t - M.b) / rows,
	};
}

function cellRect(xi: number, yi: number, w: number, h: number, cols: number, rows: number) {
	const { cw, ch } = geom(w, h, cols, rows);
	return {
		x: M.l + xi * cw,
		y: M.t + (rows - 1 - yi) * ch,
		w: cw,
		h: ch,
	};
}

export function HeatmapGrid(props: HeatmapGridProps) {
	const {
		title, grid, xValues, yValues, normalize, gray, colorblind,
		xLabel, yLabel, valueLabel, formatX, formatY, formatV, legendLabels,
		marker, star, contourLevel, onPick, howToRead, interpretation,
	} = props;
	const wrapRef = useRef<HTMLDivElement>(null);
	const baseRef = useRef<HTMLCanvasElement>(null);
	const overRef = useRef<HTMLCanvasElement>(null);
	const [size, setSize] = useState({ w: 560, h: 380 });
	const [hover, setHover] = useState<{ xi: number; yi: number; px: number; py: number } | null>(null);
	const [reduced, setReduced] = useState(false);

	const rows = yValues.length;
	const cols = xValues.length;

	useEffect(() => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		setReduced(mq.matches);
		const el = wrapRef.current;
		if (!el) return;
		const ro = new ResizeObserver(() => {
			const w = Math.max(300, el.clientWidth);
			setSize({ w, h: Math.max(280, Math.min(420, w * 0.72)) });
		});
		ro.observe(el);
		return () => ro.disconnect();
	}, []);

	const drawBase = useCallback(() => {
		const cv = baseRef.current;
		if (!cv || !grid) return;
		const dpr = Math.min(2, window.devicePixelRatio || 1);
		cv.width = size.w * dpr;
		cv.height = size.h * dpr;
		const ctx = cv.getContext('2d');
		if (!ctx) return;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.clearRect(0, 0, size.w, size.h);
		// cells
		for (let yi = 0; yi < rows; yi++) {
			for (let xi = 0; xi < cols; xi++) {
				const v = grid[yi][xi];
				const r = cellRect(xi, yi, size.w, size.h, cols, rows);
				ctx.fillStyle = gray && gray(v) ? '#C9D6DE' : heatColor(normalize(v), colorblind);
				ctx.fillRect(r.x + 0.5, r.y + 0.5, Math.max(1, r.w - 1), Math.max(1, r.h - 1));
			}
		}
		// frame + ticks
		ctx.strokeStyle = '#8FA9B8';
		ctx.lineWidth = 1;
		ctx.strokeRect(M.l, M.t, size.w - M.l - M.r, size.h - M.t - M.b);
		ctx.fillStyle = '#54707E';
		ctx.font = '9px Inter, sans-serif';
		const xTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(f * (cols - 1)));
		for (const xi of xTicks) {
			const r = cellRect(xi, 0, size.w, size.h, cols, rows);
			ctx.textAlign = 'center';
			ctx.fillText(formatX(xValues[xi]), r.x + r.w / 2, size.h - M.b + 14);
		}
		ctx.textAlign = 'center';
		ctx.font = '600 10px Inter, sans-serif';
		ctx.fillStyle = '#0E5A8A';
		ctx.fillText(xLabel, M.l + (size.w - M.l - M.r) / 2, size.h - 6);
		const yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(f * (rows - 1)));
		ctx.font = '9px Inter, sans-serif';
		ctx.fillStyle = '#54707E';
		ctx.textAlign = 'right';
		for (const yi of yTicks) {
			const r = cellRect(0, yi, size.w, size.h, cols, rows);
			ctx.fillText(formatY(yValues[yi]), M.l - 6, r.y + r.h / 2 + 3);
		}
		ctx.save();
		ctx.translate(10, M.t + 8);
		ctx.rotate(-Math.PI / 2);
		ctx.textAlign = 'right';
		ctx.font = '600 10px Inter, sans-serif';
		ctx.fillStyle = '#0E5A8A';
		ctx.fillText(yLabel, 0, 0);
		ctx.restore();
	}, [grid, size, rows, cols, normalize, gray, colorblind, xValues, yValues, xLabel, yLabel, formatX, formatY]);

	const drawOverlay = useCallback((t: number) => {
		const cv = overRef.current;
		if (!cv || !grid) return;
		const dpr = Math.min(2, window.devicePixelRatio || 1);
		if (cv.width !== size.w * dpr) {
			cv.width = size.w * dpr;
			cv.height = size.h * dpr;
		}
		const ctx = cv.getContext('2d');
		if (!ctx) return;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.clearRect(0, 0, size.w, size.h);
		// contour (e = 1)
		if (contourLevel != null) {
			ctx.strokeStyle = '#12A5BB';
			ctx.lineWidth = 3;
			ctx.lineCap = 'round';
			for (const s of contourSegments(grid, contourLevel)) {
				const a = cellRect(s[0], s[1], size.w, size.h, cols, rows);
				const b = cellRect(s[2], s[3], size.w, size.h, cols, rows);
				ctx.beginPath();
				ctx.moveTo(a.x + a.w / 2, a.y + a.h / 2);
				ctx.lineTo(b.x + b.w / 2, b.y + b.h / 2);
				ctx.stroke();
			}
		}
		// star (optimum)
		if (star) {
			const r = cellRect(star.xi, star.yi, size.w, size.h, cols, rows);
			const cx = r.x + r.w / 2;
			const cy = r.y + r.h / 2;
			ctx.font = '15px Inter, sans-serif';
			ctx.textAlign = 'center';
			ctx.textBaseline = 'middle';
			ctx.fillStyle = '#12A5BB';
			ctx.strokeStyle = '#fff';
			ctx.lineWidth = 3;
			ctx.strokeText('★', cx, cy);
			ctx.fillText('★', cx, cy);
		}
		// pulsing marker "Estás aquí"
		if (marker) {
			const r = cellRect(marker.xi, marker.yi, size.w, size.h, cols, rows);
			const cx = r.x + r.w / 2;
			const cy = r.y + r.h / 2;
			const pulse = reduced ? 0.5 : (Math.sin(t / 500) + 1) / 2;
			ctx.strokeStyle = '#12A5BB';
			ctx.lineWidth = 2.5;
			ctx.beginPath();
			ctx.arc(cx, cy, 5 + pulse * 6, 0, Math.PI * 2);
			ctx.globalAlpha = 1 - pulse * 0.6;
			ctx.stroke();
			ctx.globalAlpha = 1;
			ctx.beginPath();
			ctx.arc(cx, cy, 4, 0, Math.PI * 2);
			ctx.fillStyle = '#12A5BB';
			ctx.fill();
			ctx.strokeStyle = '#fff';
			ctx.lineWidth = 1.5;
			ctx.stroke();
			ctx.font = '700 9px Inter, sans-serif';
			ctx.textAlign = 'center';
			ctx.textBaseline = 'top';
			const label = 'Estás aquí';
			const ty = Math.max(M.t + 2, cy - 22);
			const tw = ctx.measureText(label).width + 10;
			ctx.fillStyle = '#0E5A8A';
			ctx.fillRect(cx - tw / 2, ty - 2, tw, 13);
			ctx.fillStyle = '#fff';
			ctx.fillText(label, cx, ty);
		}
	}, [grid, size, rows, cols, marker, star, contourLevel, reduced]);

	useEffect(() => {
		drawBase();
	}, [drawBase]);

	useEffect(() => {
		if (!grid) return;
		let raf = 0;
		const loop = (t: number) => {
			drawOverlay(t);
			raf = requestAnimationFrame(loop);
		};
		raf = requestAnimationFrame(loop);
		return () => cancelAnimationFrame(raf);
	}, [drawOverlay, grid]);

	const cellFromEvent = (e: React.PointerEvent<HTMLCanvasElement>) => {
		const cv = overRef.current;
		if (!cv || !grid) return null;
		const rect = cv.getBoundingClientRect();
		const x = ((e.clientX - rect.left) / rect.width) * size.w;
		const y = ((e.clientY - rect.top) / rect.height) * size.h;
		const { cw, ch } = geom(size.w, size.h, cols, rows);
		const xi = Math.floor((x - M.l) / cw);
		const yi = rows - 1 - Math.floor((y - M.t) / ch);
		if (xi < 0 || xi >= cols || yi < 0 || yi >= rows) return null;
		return { xi, yi, px: x, py: y };
	};

	const download = () => {
		const base = baseRef.current;
		const over = overRef.current;
		if (!base || !over) return;
		const tmp = document.createElement('canvas');
		tmp.width = base.width;
		tmp.height = base.height + 30 * (window.devicePixelRatio > 1 ? 2 : 2);
		const ctx = tmp.getContext('2d');
		if (!ctx) return;
		ctx.fillStyle = '#fff';
		ctx.fillRect(0, 0, tmp.width, tmp.height);
		ctx.drawImage(base, 0, 0);
		ctx.drawImage(over, 0, 0);
		ctx.fillStyle = '#0E5A8A';
		ctx.font = '600 14px Inter, sans-serif';
		ctx.fillText(`${title} · PluviaDecide UAEMéx (resultados ilustrativos)`, 12, base.height + 20);
		const a = document.createElement('a');
		a.href = tmp.toDataURL('image/png');
		a.download = `pluvia-decide-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
		a.click();
	};

	const c0 = heatColor(0, colorblind);
	const cMid = heatColor(0.5, colorblind);
	const c1 = heatColor(1, colorblind);

	return (
		<article className="map-card">
			<header className="map-card-head">
				<h3>{title}</h3>
				<button className="map-download" onClick={download} aria-label={`Descargar ${title} como imagen PNG`}>
					<Download size={15} /> Descargar este mapa
				</button>
			</header>
			<div className="heat-wrap" ref={wrapRef}>
				{grid ? (
					<>
						<canvas ref={baseRef} style={{ width: size.w, height: size.h }} className="heat-canvas" />
						<canvas
							ref={overRef}
							style={{ width: size.w, height: size.h }}
							className="heat-canvas heat-overlay"
							onPointerMove={(e) => setHover(cellFromEvent(e))}
							onPointerDown={(e) => setHover(cellFromEvent(e))}
							onPointerLeave={() => setHover(null)}
						/>
						{hover && grid[hover.yi][hover.xi] !== undefined && (
							<div
								className="heat-tooltip"
								style={{
									left: Math.min(size.w - 170, Math.max(0, hover.px + 12)),
									top: Math.max(0, hover.py - 54),
								}}
							>
								<b>{xLabel} {formatX(xValues[hover.xi])} · {yLabel} {formatY(yValues[hover.yi])}</b>
								<span>→ {valueLabel} {formatV(grid[hover.yi][hover.xi])}</span>
								{onPick && (
									<button onClick={() => onPick(hover.xi, hover.yi)}>Usar este escenario</button>
								)}
							</div>
						)}
					</>
				) : (
					<div className="heat-skeleton" style={{ height: size.h }}>
						<span className="spinner" /> Calculando tu mapa…
					</div>
				)}
			</div>
			<div className="map-legend" aria-hidden="true">
				<span className="map-legend-min">{legendLabels[0]}</span>
				<span
					className="map-legend-bar"
					style={{ background: `linear-gradient(90deg, ${c0}, ${cMid} 50%, ${c1})` }}
				/>
				<span className="map-legend-max">{legendLabels[2]}</span>
			</div>
			{interpretation && <p className="map-interpretation">{interpretation}</p>}
			<details className="howto">
				<summary>¿Cómo leerlo?</summary>
				{howToRead.map((t) => <p key={t}>{t}</p>)}
			</details>
		</article>
	);
}
