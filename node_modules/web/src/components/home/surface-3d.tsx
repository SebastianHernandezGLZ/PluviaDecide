/**
 * Superficie de respuesta 3D sobre canvas (sección Mapas de decisión).
 * Proyecta la grilla `grid` como una malla de cuadriláteros con perspectiva,
 * ordenados por profundidad (painter's algorithm). Soporta rotar/zoom y una
 * vista superior con curvas de nivel. No calcula valores; solo los visualiza.
 */
import { useEffect, useRef, useState, useCallback } from 'react';
import { heatColor, contourSegments } from '@/lib/heatmap';
import { Download, RotateCw, Eye, RotateCcw } from 'lucide-react';

export type SurfaceProps = {
	title: string;
	grid: number[][] | null; // [yi][xi], yi = y-axis (rows), xi = x-axis (cols)
	xLabel: string;
	yLabel: string;
	zLabel: string;
	xValues: number[];
	yValues: number[];
	formatX: (v: number) => string;
	formatY: (v: number) => string;
	colorblind: boolean;
	current?: { xi: number; yi: number } | null;
	star?: { xi: number; yi: number } | null;
	howToRead: string[];
	interpretation: string | null;
};

const M = { l: 50, r: 16, t: 16, b: 40 };

export function Surface3D(props: SurfaceProps) {
	const {
		title, grid, xLabel, yLabel, zLabel, xValues, yValues,
		formatX, formatY, colorblind, current, star, howToRead, interpretation,
	} = props;
	const wrapRef = useRef<HTMLDivElement>(null);
	const cvRef = useRef<HTMLCanvasElement>(null);
	const [size, setSize] = useState({ w: 560, h: 380 });
	const [rot, setRot] = useState({ x: 0.55, y: -0.7 });
	const [zoom, setZoom] = useState(1);
	const [top, setTop] = useState(false);
	const [auto, setAuto] = useState(false);
	const drag = useRef<{ x: number; y: number } | null>(null);
	const pinch = useRef<number | null>(null);

	const rows = yValues.length;
	const cols = xValues.length;

	useEffect(() => {
		const el = wrapRef.current;
		if (!el) return;
		const ro = new ResizeObserver(() => {
			const w = Math.max(300, el.clientWidth);
			setSize({ w, h: Math.max(300, Math.min(440, w * 0.74)) });
		});
		ro.observe(el);
		return () => ro.disconnect();
	}, []);

	useEffect(() => {
		if (!auto) return;
		let raf = 0;
		const loop = () => {
			setRot((r) => ({ ...r, y: r.y + 0.008 }));
			raf = requestAnimationFrame(loop);
		};
		raf = requestAnimationFrame(loop);
		return () => cancelAnimationFrame(raf);
	}, [auto]);

	const project = useCallback(
		(x: number, y: number, z: number) => {
			const cy = Math.cos(rot.y);
			const sy = Math.sin(rot.y);
			const x1 = x * cy - z * sy;
			const z1 = x * sy + z * cy;
			const cx = Math.cos(rot.x);
			const sx = Math.sin(rot.x);
			const y1 = y * cx - z1 * sx;
			const z2 = y * sx + z1 * cx;
			const dist = 3.2;
			const f = (size.w * 0.42 * zoom) / (dist - z2);
			return {
				sx: size.w / 2 + x1 * f,
				sy: size.h * 0.62 - y1 * f,
				depth: z2,
			};
		},
		[rot, zoom, size],
	);

	const draw = useCallback(() => {
		const cv = cvRef.current;
		if (!cv || !grid) return;
		const dpr = Math.min(2, window.devicePixelRatio || 1);
		cv.width = size.w * dpr;
		cv.height = size.h * dpr;
		const ctx = cv.getContext('2d');
		if (!ctx) return;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.clearRect(0, 0, size.w, size.h);
		ctx.fillStyle = '#F7FBFD';
		ctx.fillRect(0, 0, size.w, size.h);

		let min = Infinity;
		let max = -Infinity;
		for (let yi = 0; yi < rows; yi++) {
			for (let xi = 0; xi < cols; xi++) {
				const v = grid[yi][xi];
				if (Number.isFinite(v)) {
					if (v < min) min = v;
					if (v > max) max = v;
				}
			}
		}
		if (!Number.isFinite(min)) return;
		const span = max - min || 1;
		const norm = (v: number) => (v - min) / span;
		const hScale = 1.05;

		const corner = (xi: number, yi: number) => {
			const wx = xi / (cols - 1) - 0.5;
			const wz = yi / (rows - 1) - 0.5;
			const wy = norm(grid[yi][xi]) * hScale;
			return { wx, wy, wz };
		};

		if (top) {
			// top view: colored cells + contour lines
			const pw = size.w - M.l - M.r;
			const ph = size.h - M.t - M.b;
			for (let yi = 0; yi < rows; yi++) {
				for (let xi = 0; xi < cols; xi++) {
					const v = grid[yi][xi];
					ctx.fillStyle = heatColor(norm(v), colorblind);
					ctx.fillRect(
						M.l + (xi / cols) * pw,
						M.t + ((rows - 1 - yi) / rows) * ph,
						pw / cols + 0.5,
						ph / rows + 0.5,
					);
				}
			}
			const levels = [0.2, 0.4, 0.6, 0.8];
			ctx.strokeStyle = '#0E5A8A';
			ctx.lineWidth = 1.2;
			ctx.font = '9px Inter, sans-serif';
			ctx.fillStyle = '#0E5A8A';
			for (const lv of levels) {
				const segs = contourSegments(grid, min + lv * span);
				for (const s of segs) {
					ctx.beginPath();
					ctx.moveTo(M.l + (s[0] / (cols - 1)) * pw, M.t + ((rows - 1 - s[1]) / (rows - 1)) * ph);
					ctx.lineTo(M.l + (s[2] / (cols - 1)) * pw, M.t + ((rows - 1 - s[3]) / (rows - 1)) * ph);
					ctx.stroke();
				}
			}
			if (star) {
				const sx = M.l + (star.xi / (cols - 1)) * pw;
				const sy = M.t + ((rows - 1 - star.yi) / (rows - 1)) * ph;
				ctx.font = '16px Inter, sans-serif';
				ctx.textAlign = 'center';
				ctx.textBaseline = 'middle';
				ctx.fillStyle = '#12A5BB';
				ctx.strokeStyle = '#fff';
				ctx.lineWidth = 3;
				ctx.strokeText('★', sx, sy);
				ctx.fillText('★', sx, sy);
			}
			if (current) {
				const sx = M.l + (current.xi / (cols - 1)) * pw;
				const sy = M.t + ((rows - 1 - current.yi) / (rows - 1)) * ph;
				ctx.beginPath();
				ctx.arc(sx, sy, 5, 0, Math.PI * 2);
				ctx.fillStyle = '#12A5BB';
				ctx.fill();
				ctx.strokeStyle = '#fff';
				ctx.lineWidth = 1.5;
				ctx.stroke();
			}
			ctx.fillStyle = '#0E5A8A';
			ctx.font = '600 10px Inter, sans-serif';
			ctx.textAlign = 'center';
			ctx.fillText(xLabel, M.l + pw / 2, size.h - 8);
			ctx.save();
			ctx.translate(12, M.t + ph / 2);
			ctx.rotate(-Math.PI / 2);
			ctx.fillText(yLabel, 0, 0);
			ctx.restore();
			return;
		}

		// 3D view
		const quads: {
			pts: { sx: number; sy: number }[];
			depth: number;
			color: string;
		}[] = [];
		for (let yi = 0; yi < rows - 1; yi++) {
			for (let xi = 0; xi < cols - 1; xi++) {
				const c00 = corner(xi, yi);
				const c10 = corner(xi + 1, yi);
				const c11 = corner(xi + 1, yi + 1);
				const c01 = corner(xi, yi + 1);
				const p00 = project(c00.wx, c00.wy, c00.wz);
				const p10 = project(c10.wx, c10.wy, c10.wz);
				const p11 = project(c11.wx, c11.wy, c11.wz);
				const p01 = project(c01.wx, c01.wy, c01.wz);
				const avgV = (norm(grid[yi][xi]) + norm(grid[yi][xi + 1]) + norm(grid[yi + 1][xi + 1]) + norm(grid[yi + 1][xi])) / 4;
				quads.push({
					pts: [p00, p10, p11, p01],
					depth: (p00.depth + p10.depth + p11.depth + p01.depth) / 4,
					color: heatColor(avgV, colorblind),
				});
			}
		}
		quads.sort((a, b) => a.depth - b.depth);
		for (const q of quads) {
			ctx.beginPath();
			ctx.moveTo(q.pts[0].sx, q.pts[0].sy);
			for (let i = 1; i < q.pts.length; i++) ctx.lineTo(q.pts[i].sx, q.pts[i].sy);
			ctx.closePath();
			ctx.fillStyle = q.color;
			ctx.fill();
			ctx.strokeStyle = 'rgba(14,90,138,0.18)';
			ctx.lineWidth = 0.5;
			ctx.stroke();
		}
		// axes
		const o = project(-0.5, 0, -0.5);
		const ax = project(0.5, 0, -0.5);
		const ay = project(-0.5, 0, 0.5);
		const az = project(-0.5, hScale, -0.5);
		ctx.strokeStyle = '#0E5A8A';
		ctx.lineWidth = 1.5;
		ctx.beginPath();
		ctx.moveTo(o.sx, o.sy);
		ctx.lineTo(ax.sx, ax.sy);
		ctx.moveTo(o.sx, o.sy);
		ctx.lineTo(ay.sx, ay.sy);
		ctx.moveTo(o.sx, o.sy);
		ctx.lineTo(az.sx, az.sy);
		ctx.stroke();
		ctx.fillStyle = '#0E5A8A';
		ctx.font = '9px Inter, sans-serif';
		ctx.textAlign = 'center';
		ctx.fillText(`${xLabel} ${formatX(xValues[0])}–${formatX(xValues[cols - 1])}`, ax.sx, ax.sy + 12);
		ctx.textAlign = 'left';
		ctx.fillText(`${yLabel} ${formatY(yValues[0])}–${formatY(yValues[rows - 1])}`, ay.sx + 4, ay.sy);
		ctx.fillText(zLabel, az.sx + 4, az.sy);
		// current point
		if (current) {
			const c = corner(current.xi, current.yi);
			const p = project(c.wx, c.wy, c.wz);
			ctx.beginPath();
			ctx.arc(p.sx, p.sy, 5, 0, Math.PI * 2);
			ctx.fillStyle = '#12A5BB';
			ctx.fill();
			ctx.strokeStyle = '#fff';
			ctx.lineWidth = 1.5;
			ctx.stroke();
		}
		if (star) {
			const c = corner(star.xi, star.yi);
			const p = project(c.wx, c.wy, c.wz);
			ctx.font = '15px Inter, sans-serif';
			ctx.textAlign = 'center';
			ctx.textBaseline = 'middle';
			ctx.fillStyle = '#12A5BB';
			ctx.strokeStyle = '#fff';
			ctx.lineWidth = 3;
			ctx.strokeText('★', p.sx, p.sy - 8);
			ctx.fillText('★', p.sx, p.sy - 8);
		}
	}, [grid, project, size, rows, cols, top, colorblind, xLabel, yLabel, zLabel, xValues, yValues, formatX, formatY, current, star]);

	useEffect(() => {
		draw();
	}, [draw]);

	const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
		(e.target as HTMLElement).setPointerCapture(e.pointerId);
		drag.current = { x: e.clientX, y: e.clientY };
	};
	const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
		if (!drag.current) return;
		const dx = e.clientX - drag.current.x;
		const dy = e.clientY - drag.current.y;
		drag.current = { x: e.clientX, y: e.clientY };
		setRot((r) => ({ x: Math.max(-1.2, Math.min(1.2, r.x + dy * 0.01)), y: r.y + dx * 0.01 }));
	};
	const onUp = () => { drag.current = null; };
	const onWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
		setZoom((z) => Math.max(0.5, Math.min(2.5, z * (e.deltaY < 0 ? 1.1 : 0.9))));
	};

	const download = () => {
		const cv = cvRef.current;
		if (!cv) return;
		const a = document.createElement('a');
		a.href = cv.toDataURL('image/png');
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
					<Download size={15} /> Descargar
				</button>
			</header>
			<div className="surface-controls">
				<button className={auto ? 'surface-btn active' : 'surface-btn'} onClick={() => setAuto((v) => !v)}>
					<RotateCw size={15} /> Girar automático
				</button>
				<button className={top ? 'surface-btn active' : 'surface-btn'} onClick={() => setTop((v) => !v)}>
					<Eye size={15} /> {top ? 'Vista 3D' : 'Vista desde arriba'}
				</button>
				<button className="surface-btn" onClick={() => { setRot({ x: 0.55, y: -0.7 }); setZoom(1); setTop(false); }}>
					<RotateCcw size={15} /> Restablecer vista
				</button>
			</div>
			<div className="heat-wrap" ref={wrapRef}>
				{grid ? (
					<canvas
						ref={cvRef}
						style={{ width: size.w, height: size.h, touchAction: 'none' }}
						className="heat-canvas"
						onPointerDown={onDown}
						onPointerMove={onMove}
						onPointerUp={onUp}
						onWheel={onWheel}
					/>
				) : (
					<div className="heat-skeleton" style={{ height: size.h }}>
						<span className="spinner" /> Calculando tu mapa…
					</div>
				)}
			</div>
			<div className="map-legend" aria-hidden="true">
				<span className="map-legend-min">bajo</span>
				<span className="map-legend-bar" style={{ background: `linear-gradient(90deg, ${c0}, ${cMid} 50%, ${c1})` }} />
				<span className="map-legend-max">alto</span>
			</div>
			<p className="surface-hint">Arrastra para girar · rueda o pellizca para acercar</p>
			{interpretation && <p className="map-interpretation">{interpretation}</p>}
			<details className="howto">
				<summary>¿Cómo leerlo?</summary>
				{howToRead.map((t) => <p key={t}>{t}</p>)}
			</details>
		</article>
	);
}
