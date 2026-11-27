/**
 * Gráficas SVG adicionales (sección 04.5 / Más evidencia visual).
 * Todas consumen el año representativo y los resultados del motor; no recalculan
 * la física, solo la dibujan:
 *  - DailyChart    → barras de lluvia diaria + línea del nivel del tanque (doble eje).
 *  - MonthlyChart   → captado vs. demandado por mes.
 *  - Gauge         → medidor semáforo de la eficiencia media (rojo/amarillo/verde).
 *  - Donut         → proporción lluvia vs. red pública.
 *  - RecoveryBar   → barra de recuperación de la inversión.
 */
import { useMemo } from 'react';
import { representativeYear, monthlyData, percent, money, type Inputs, type Results } from '@/lib/simulation';

function Tooltip({ label }: { label: string }) {
	return <title>{label}</title>;
}

export function DailyChart({ p }: { p: Inputs }) {
	const year = useMemo(() => representativeYear(p), [p]);
	const w = 560;
	const h = 240;
	const left = 40;
	const right = 520;
	const top = 20;
	const bottom = 200;
	const maxRain = Math.max(1, ...year.map((d) => d.rain));
	const bw = (right - left) / 365;
	const tankY = (v: number) => bottom - (v / Math.max(1, p.tank)) * (bottom - top);
	const rainH = (v: number) => (v / maxRain) * (bottom - top) * 0.7;

	const linePts = year.map((d, i) => `${left + i * bw + bw / 2},${tankY(d.stored)}`).join(' ');

	return (
		<article className="extra-chart">
			<h3>Lluvia diaria y nivel del tanque</h3>
			<svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Lluvia diaria y nivel del tanque a lo largo del año">
				<path d={`M${left} ${top}V${bottom}H${right}`} className="axis" />
				<text x={left - 6} y={top + 6} textAnchor="end" fontSize="9">lluvia</text>
				<text x={right} y={top + 6} textAnchor="end" fontSize="9">tanque</text>
				{year.map((d, i) => (
					<g key={i}>
						<rect x={left + i * bw} y={bottom - rainH(d.rain)} width={Math.max(0.6, bw - 0.3)} height={rainH(d.rain)} fill="#6fa3d8" opacity="0.6">
							<Tooltip label={`Día ${i + 1}: ${d.rain.toFixed(1)} mm`} />
						</rect>
					</g>
				))}
				<polyline points={linePts} fill="none" stroke="#0E5A8A" strokeWidth="2">
					<Tooltip label="Nivel del tanque" />
				</polyline>
				{[0, 0.25, 0.5, 0.75, 1].map((f) => (
					<text key={f} x={left - 4} y={tankY(f * p.tank) + 3} textAnchor="end" fontSize="9">{percent(f)}</text>
				))}
				<text x={(left + right) / 2} y={h - 4} textAnchor="middle" fontSize="9">Día del año</text>
			</svg>
		</article>
	);
}

export function MonthlyChart({ p }: { p: Inputs }) {
	const months = useMemo(() => monthlyData(p), [p]);
	const w = 560;
	const h = 240;
	const left = 45;
	const right = 520;
	const top = 20;
	const bottom = 195;
	const max = Math.max(1, ...months.map((m) => Math.max(m.captured, m.demanded)));
	const bw = (right - left) / months.length;
	const barH = (v: number) => (v / max) * (bottom - top);
	return (
		<article className="extra-chart">
			<h3>Captado vs. demandado por mes</h3>
			<svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Agua captada y demandada por mes">
				<path d={`M${left} ${top}V${bottom}H${right}`} className="axis" />
				{months.map((m, i) => (
					<g key={m.m}>
						<rect x={left + i * bw + 2} y={bottom - barH(m.captured)} width={bw / 2 - 3} height={barH(m.captured)} fill="#0E5A8A" opacity="0.8">
							<Tooltip label={`${m.m}: captado ${m.captured.toFixed(0)} m³`} />
						</rect>
						<rect x={left + i * bw + bw / 2 + 1} y={bottom - barH(m.demanded)} width={bw / 2 - 3} height={barH(m.demanded)} fill="#E9A63C" opacity="0.85">
							<Tooltip label={`${m.m}: demandado ${m.demanded.toFixed(0)} m³`} />
						</rect>
						<text x={left + i * bw + bw / 2} y={bottom + 12} textAnchor="middle" fontSize="9">{m.m}</text>
					</g>
				))}
				<text x={(left + right) / 2} y={h - 4} textAnchor="middle" fontSize="9">Verde = captado · Dorado = demandado</text>
			</svg>
		</article>
	);
}

export function Gauge({ r }: { r: Results }) {
	// Medidor semáforo: el ángulo de la aguja va de π (0%) a 0 (100%).
	const value = r.mean;
	const cx = 150;
	const cy = 130;
	const radius = 95;
	const angle = Math.PI * (1 - value); // 0%→180°, 100%→0°
	const needleX = cx + radius * 0.82 * Math.cos(angle);
	const needleY = cy - radius * 0.82 * Math.sin(angle);
	const arc = (a0: number, a1: number, color: string) => {
		const x0 = cx + radius * Math.cos(a0);
		const y0 = cy - radius * Math.sin(a0);
		const x1 = cx + radius * Math.cos(a1);
		const y1 = cy - radius * Math.sin(a1);
		const large = a1 - a0 > Math.PI ? 1 : 0;
		return `M${x0} ${y0}A${radius} ${radius} 0 ${large} 1 ${x1} ${y1}`;
	};
	return (
		<article className="extra-chart gauge-card">
			<h3>Medidor de eficiencia</h3>
			<svg viewBox="0 0 300 170" role="img" aria-label={`Eficiencia volumétrica: ${percent(value)}`}>
				<path d={arc(Math.PI, Math.PI * 0.7, '')} fill="none" stroke="#b03c32" strokeWidth="16" strokeLinecap="round" />
				<path d={arc(Math.PI * 0.7, Math.PI * 0.4, '')} fill="none" stroke="#EAB308" strokeWidth="16" strokeLinecap="round" />
				<path d={arc(Math.PI * 0.4, 0, '')} fill="none" stroke="#0E8A6D" strokeWidth="16" strokeLinecap="round" />
				<line x1={cx} y1={cy} x2={needleX} y2={needleY} stroke="#16323F" strokeWidth="3" strokeLinecap="round" />
				<circle cx={cx} cy={cy} r="6" fill="#16323F" />
				<text x={cx} y={cy - 30} textAnchor="middle" fontSize="22" fontWeight="700" fill="#0E5A8A" fontFamily="Montserrat">{percent(value)}</text>
				<text x={cx - radius} y={cy + 22} textAnchor="middle" fontSize="8" fill="#b03c32">&lt;30%</text>
				<text x={cx} y={cy - radius - 6} textAnchor="middle" fontSize="8" fill="#0B7A93">30–60%</text>
				<text x={cx + radius} y={cy + 22} textAnchor="middle" fontSize="8" fill="#0E5A8A">&gt;60%</text>
			</svg>
		</article>
	);
}

export function Donut({ r, p }: { r: Results; p: Inputs }) {
	// Proporción de la demanda cubierta por lluvia vs. red pública.
	const captured = r.mean * p.demand; // m³/año cubiertos por lluvia
	const network = Math.max(0, p.demand - captured);
	const total = Math.max(1, captured + network);
	const capFrac = captured / total;
	const cx = 90;
	const cy = 90;
	const R = 70;
	const r0 = 44;
	const a = capFrac * Math.PI * 2;
	const x1 = cx + R * Math.cos(-Math.PI / 2);
	const y1 = cy + R * Math.sin(-Math.PI / 2);
	const x2 = cx + R * Math.cos(-Math.PI / 2 + a);
	const y2 = cy + R * Math.sin(-Math.PI / 2 + a);
	const xi1 = cx + r0 * Math.cos(-Math.PI / 2 + a);
	const yi1 = cy + r0 * Math.sin(-Math.PI / 2 + a);
	const xi2 = cx + r0 * Math.cos(-Math.PI / 2);
	const yi2 = cy + r0 * Math.sin(-Math.PI / 2);
	const large = a > Math.PI ? 1 : 0;
	const rainPath = `M${x1} ${y1}A${R} ${R} 0 ${large} 1 ${x2} ${y2}L${xi1} ${yi1}A${r0} ${r0} 0 ${large} 0 ${xi2} ${yi2}Z`;
	return (
		<article className="extra-chart">
			<h3>¿De dónde viene tu agua?</h3>
			<svg viewBox="0 0 180 190" role="img" aria-label={`Lluvia ${percent(capFrac)} · Red ${percent(1 - capFrac)}`}>
				<circle cx={cx} cy={cy} r={R} fill="none" stroke="#e7ebe4" strokeWidth={R - r0} />
				<path d={rainPath} fill="#0E5A8A">
					<Tooltip label={`Lluvia: ${captured.toFixed(0)} m³ (${percent(capFrac)})`} />
				</path>
				<text x={cx} y={cy - 2} textAnchor="middle" fontSize="13" fontWeight="700" fill="#0E5A8A" fontFamily="Montserrat">{percent(capFrac)}</text>
				<text x={cx} y={cy + 14} textAnchor="middle" fontSize="8" fill="#54707E">de lluvia</text>
			</svg>
			<div className="donut-legend">
				<span><i className="dot rain" /> Lluvia: {captured.toFixed(0)} m³</span>
				<span><i className="dot network" /> Red: {network.toFixed(0)} m³</span>
			</div>
		</article>
	);
}

export function RecoveryBar({ r }: { r: Results }) {
	// Barra de recuperación: fracción llenada = payback / horizonte (topado a 50 años).
	const w = 560;
	const h = 150;
	const top = 20;
	const bottom = 110;
	const maxYears = r.payback > 50 ? 50 : Math.max(10, Math.ceil(r.payback));
	const barW = 480;
	const left = 50;
	const fillW = r.payback > 50 ? barW : (r.payback / maxYears) * barW;
	return (
		<article className="extra-chart recovery-card">
			<h3>Recuperación de la inversión</h3>
			<svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`Recuperación en ${r.payback > 50 ? 'más de 50' : r.payback.toFixed(1)} años`}>
				<rect x={left} y={top} width={barW} height={bottom - top} rx="6" fill="#e7ebe4" />
				<rect x={left} y={top} width={fillW} height={bottom - top} rx="6" fill="#0E5A8A" className="recovery-fill">
					<Tooltip label={`Ahorro acumulado hasta ${r.payback > 50 ? 50 : r.payback.toFixed(1)} años`} />
				</rect>
				<text x={left + fillW / 2} y={(top + bottom) / 2 + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">
					{r.payback > 50 ? 'No recuperable' : `${r.payback.toFixed(1)} años`}
				</text>
				<text x={left} y={bottom + 16} fontSize="9" fill="#54707E">Inversión: {money(r.investment)}</text>
				<text x={left + barW} y={bottom + 16} textAnchor="end" fontSize="9" fill="#54707E">Ahorro/año: {money(r.saving)}</text>
				<text x={left} y={bottom + 30} fontSize="9" fill="#54707E">0 años</text>
				<text x={left + barW} y={bottom + 30} textAnchor="end" fontSize="9" fill="#54707E">{maxYears} años</text>
			</svg>
		</article>
	);
}

export function ExtraCharts({ r, p }: { r: Results; p: Inputs }) {
	return (
		<section id="graficas-extra" className="section extra-charts-section">
			<div className="section-heading">
				<span className="eyebrow">04.5 / MÁS EVIDENCIA VISUAL</span>
				<h2>El año en detalle.</h2>
				<p>Cada gráfica usa el mismo año representativo de la simulación. Toca las barras para ver los valores.</p>
			</div>
			<div className="extra-charts-grid">
				<DailyChart p={p} />
				<MonthlyChart p={p} />
				<Gauge r={r} />
				<Donut r={r} p={p} />
				<RecoveryBar r={r} />
			</div>
		</section>
	);
}
