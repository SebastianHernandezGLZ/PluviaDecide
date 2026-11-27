/**
 * Sección "Mapas de decisión" (sección 07): mapas de calor y superficies 3D.
 * Cada celda evalúa el MISMO balance diario + Monte Carlo del simulador, pero con
 * 40 años (más ligero) para que las cuadrículas interactivas carguen rápido. Los
 * cálculos se hacen por bloques (steps) con setTimeout para no bloquear la UI, y
 * se cachean por la clave de entradas para evitar recalcular al cambiar pestañas.
 */
import { useEffect, useRef, useState } from 'react';
import { Map as MapIcon, Layers, Loader2 } from 'lucide-react';
import type { Inputs, Results, DayPoint } from '@/lib/simulation';
import { representativeYear, cost, percent, effectiveRain } from '@/lib/simulation';
import {
	generateRainYears,
	efficiencyFor,
	monthlyMatrix,
	linspace,
} from '@/lib/heatmap';
import { HeatmapGrid } from '@/components/home/heatmap-grid';
import { Surface3D } from '@/components/home/surface-3d';

const N = 20;
const S_AXIS = linspace(5, 200, N);
const AREA_FRAC = linspace(0.25, 2.0, N);
const DEMAND_FRAC = linspace(0.5, 1.5, N);
const TARIFF_AXIS = linspace(5, 200, N);
const RAIN_AXIS = linspace(400, 2600, N);
const MONTHS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

type MapData = {
	eff: number[][];        // [yi=areaFrac][xi=S] mean efficiency
	elas: number[][];       // [yi=demandFrac][xi=S] elasticity
	rec: number[][];        // [yi=tariff][xi=S] payback years
	calendar: DayPoint[];   // representative year, 365 days
	yearMatrix: number[][]; // [year][month]
	surfEff: number[][];    // [yi=areaFrac][xi=S] mean efficiency (for 3D)
	surfBenefit: number[][];// [yi=rain][xi=S] Y/C(S)
	surfSaving: number[][]; // [yi=demandFrac][xi=S] saving MXN
};

const fmtS = (v: number) => `${Math.round(v)} m³`;
const fmtArea = (v: number) => `${Math.round(v)} m²`;
const fmtDemand = (v: number) => `${Math.round(v)} m³`;
const fmtTariff = (v: number) => `$${Math.round(v)}`;
const fmtRain = (v: number) => `${Math.round(v)} mm`;

export function DecisionMaps({
	p,
	setP,
	mode,
	r,
}: {
	p: Inputs;
	setP: React.Dispatch<React.SetStateAction<Inputs>>;
	mode: 'expert' | 'easy';
	r: Results;
}) {
	const [colorblind, setColorblind] = useState(false);
	const [tab, setTab] = useState(0);
	const [surfTab, setSurfTab] = useState(0);
	const [calMetric, setCalMetric] = useState<'tank' | 'rain' | 'deficit'>('tank');
	const [calDay, setCalDay] = useState(0);
	const [progress, setProgress] = useState(0);
	const [data, setData] = useState<MapData | null>(null);
	const cacheKey = useRef('');

	const easy = mode === 'easy';
	const heatTab = easy ? 0 : tab;
	const sTab = easy ? 0 : surfTab;

	useEffect(() => {
		const key = `${p.rain}|${p.deviation}|${p.rc}|${p.area}|${p.demand}|${p.tank}|${p.exchange}|${p.tariff}|${p.altitude}`;
		if (key === cacheKey.current) return;
		cacheKey.current = key;
		let cancelled = false;
		setProgress(0);
		setData(null);
		const out: Partial<MapData> = {};
		let rainYears: number[][] = [];
		const steps: { fn: () => void }[] = [
			{
				fn: () => {
					rainYears = generateRainYears(effectiveRain(p.rain, p.altitude), p.deviation, 40);
					const eff: number[][] = [];
					for (let yi = 0; yi < N; yi++) {
						const area = p.area * AREA_FRAC[yi];
						const row: number[] = [];
						for (let xi = 0; xi < N; xi++) {
							row.push(efficiencyFor(rainYears, p.rc, area, p.demand, S_AXIS[xi]).mean);
						}
						eff.push(row);
					}
					out.eff = eff;
					out.surfEff = eff;
				},
			},
			{
				fn: () => {
					const yGrid: number[][] = [];
					for (let yi = 0; yi < N; yi++) {
						const demand = p.demand * DEMAND_FRAC[yi];
						const row: number[] = [];
						for (let xi = 0; xi < N; xi++) {
							row.push(efficiencyFor(rainYears, p.rc, p.area, demand, S_AXIS[xi]).mean);
						}
						yGrid.push(row);
					}
					const elas: number[][] = [];
					for (let yi = 0; yi < N; yi++) {
						const row: number[] = [];
						for (let xi = 0; xi < N; xi++) {
							if (xi >= N - 1) { row.push(NaN); continue; }
							const y0 = yGrid[yi][xi];
							const y1 = yGrid[yi][xi + 1];
							const c0 = cost(S_AXIS[xi]);
							const c1 = cost(S_AXIS[xi + 1]);
							const dy = y0 > 0 ? (y1 - y0) / y0 : 0;
							const dc = c0 > 0 ? (c1 - c0) / c0 : 0;
							row.push(dc !== 0 ? dy / dc : NaN);
						}
						elas.push(row);
					}
					out.elas = elas;
				},
			},
			{
				fn: () => {
					const meanByS: number[] = [];
					for (let xi = 0; xi < N; xi++) {
						meanByS.push(efficiencyFor(rainYears, p.rc, p.area, p.demand, S_AXIS[xi]).mean);
					}
					const rec: number[][] = [];
					for (let yi = 0; yi < N; yi++) {
						const tariff = TARIFF_AXIS[yi];
						const row: number[] = [];
						for (let xi = 0; xi < N; xi++) {
							const saving = meanByS[xi] * p.demand * tariff;
							const investment = cost(S_AXIS[xi]) * p.exchange;
							row.push(saving > 0 ? investment / saving : Infinity);
						}
						rec.push(row);
					}
					out.rec = rec;
				},
			},
			{
				fn: () => {
					out.calendar = representativeYear(p);
				},
			},
			{
				fn: () => {
					out.yearMatrix = monthlyMatrix(rainYears.slice(0, 30), p.rc, p.area, p.demand, p.tank);
				},
			},
			{
				fn: () => {
					const grid: number[][] = [];
					for (let yi = 0; yi < N; yi++) {
						const rain = RAIN_AXIS[yi];
						const ry = generateRainYears(effectiveRain(rain, p.altitude), p.deviation, 40);
						const row: number[] = [];
						for (let xi = 0; xi < N; xi++) {
							const mean = efficiencyFor(ry, p.rc, p.area, p.demand, S_AXIS[xi]).mean;
							row.push(mean / cost(S_AXIS[xi]));
						}
						grid.push(row);
					}
					out.surfBenefit = grid;
				},
			},
			{
				fn: () => {
					const grid: number[][] = [];
					for (let yi = 0; yi < N; yi++) {
						const demand = p.demand * DEMAND_FRAC[yi];
						const row: number[] = [];
						for (let xi = 0; xi < N; xi++) {
							const mean = efficiencyFor(rainYears, p.rc, p.area, demand, S_AXIS[xi]).mean;
							row.push(mean * demand * p.tariff);
						}
						grid.push(row);
					}
					out.surfSaving = grid;
				},
			},
		];
		let i = 0;
		const tick = () => {
			if (cancelled) return;
			if (i >= steps.length) {
				setData(out as MapData);
				setProgress(100);
				return;
			}
			steps[i].fn();
			i++;
			setProgress(Math.round((i / steps.length) * 100));
			setTimeout(tick, 0);
		};
		tick();
		return () => { cancelled = true; };
	}, [p.rain, p.deviation, p.rc, p.area, p.demand, p.tank, p.exchange, p.tariff, p.altitude]);

	const curS = S_AXIS.reduce((best, s, i) => (Math.abs(s - p.tank) < Math.abs(S_AXIS[best] - p.tank) ? i : best), 0);
	const curArea = AREA_FRAC.reduce((best, f, i) => (Math.abs(f - 1) < Math.abs(AREA_FRAC[best] - 1) ? i : best), 0);
	const curDemand = DEMAND_FRAC.reduce((best, f, i) => (Math.abs(f - 1) < Math.abs(DEMAND_FRAC[best] - 1) ? i : best), 0);
	const curTariff = TARIFF_AXIS.reduce((best, t, i) => (Math.abs(t - p.tariff) < Math.abs(TARIFF_AXIS[best] - p.tariff) ? i : best), 0);
	const curRain = RAIN_AXIS.reduce((best, t, i) => (Math.abs(t - p.rain) < Math.abs(RAIN_AXIS[best] - p.rain) ? i : best), 0);
	const optS = r.optimum ? S_AXIS.reduce((best, s, i) => (Math.abs(s - (r.optimum as number)) < Math.abs(S_AXIS[best] - (r.optimum as number)) ? i : best), 0) : null;

	const pick = (patch: Partial<Inputs>) => setP((prev) => ({ ...prev, ...patch }));

	// calendar grid
	const calGrid = (() => {
		if (!data) return null;
		const days = data.calendar;
		const grid: number[][] = [];
		for (let m = 0; m < 12; m++) {
			const row: number[] = [];
			for (let d = 0; d < 31; d++) {
				const idx = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334][m] + d;
				const day = days[idx];
				if (!day) { row.push(NaN); continue; }
				if (calMetric === 'tank') row.push(p.tank > 0 ? day.stored / p.tank : 0);
				else if (calMetric === 'rain') row.push(Math.min(1, day.rain / 25));
				else row.push(Math.min(1, day.deficit / (p.demand / 365)));
			}
			grid.push(row);
		}
		return grid;
	})();

	const calMonth = (() => {
		const acc = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
		for (let m = 11; m >= 0; m--) if (calDay >= acc[m]) return m;
		return 0;
	})();
	const calDayOfMonth = calDay - [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334][calMonth];

	const heatTabs = [
		'Mapa de eficiencia',
		'Mapa de elasticidad',
		'Mapa de recuperación',
		'Calendario de lluvia y tanque',
		'Mapa de años',
	];
	const surfTabs = [
		'Superficie de eficiencia',
		'Superficie de costo-beneficio',
		'Superficie de ahorro',
	];

	return (
		<section id="mapas" className="section decision-maps">
			<div className="section-heading">
				<span className="eyebrow">07 / MAPAS DE DECISIÓN</span>
				<h2>Mapas de calor y superficies de respuesta</h2>
				<p>
					Cada celda usa el mismo motor de balance diario y Monte Carlo del simulador, con 40 años
					simulados por celda. Mueve el cursor sobre un mapa para ver los valores y cargar ese
					escenario.
				</p>
			</div>

			<div className="maps-toolbar">
				<label className="cb-toggle">
					<input type="checkbox" checked={colorblind} onChange={(e) => setColorblind(e.target.checked)} />
					<span>Paleta para daltónicos (azul–blanco–dorado)</span>
				</label>
				{progress < 100 && (
					<span className="map-progress">
						<Loader2 size={15} className="spin" /> Calculando tu mapa… {progress}%
						<span className="map-progress-bar"><span style={{ width: `${progress}%` }} /></span>
					</span>
				)}
			</div>

			<div className="maps-sub">
				<span className="maps-sub-title"><MapIcon size={16} /> Mapas de calor</span>
				{!easy && (
					<div className="map-tabs">
						{heatTabs.map((t, i) => (
							<button key={t} className={heatTab === i ? 'map-tab active' : 'map-tab'} onClick={() => setTab(i)}>
								{t}
							</button>
						))}
					</div>
				)}
			</div>

			<div className="maps-grid">
				{heatTab === 0 && (
					<HeatmapGrid
						title="Mapa de eficiencia"
						grid={data?.eff ?? null}
						xValues={S_AXIS}
						yValues={AREA_FRAC.map((f) => p.area * f)}
						normalize={(v) => v}
						colorblind={colorblind}
						xLabel="Tanque (S)"
						yLabel="Superficie (A)"
						valueLabel="Eficiencia"
						formatX={fmtS}
						formatY={fmtArea}
						formatV={percent}
						legendLabels={['0%', '50%', '100%']}
						marker={{ xi: curS, yi: curArea }}
						star={optS != null ? { xi: optS, yi: curArea } : null}
						onPick={(xi, yi) => pick({ tank: S_AXIS[xi], area: p.area * AREA_FRAC[yi] })}
						howToRead={[
							'Mientras más verde, más agua de lluvia aprovechas.',
							'Busca la estrella dorada: es el tamaño de tanque más conveniente para tu techo.',
							'El punto pulsante "Estás aquí" es tu escenario actual.',
						]}
						interpretation={
							data
								? `Con tu techo actual, pasar de ${fmtS(p.tank)} a ${fmtS(S_AXIS[Math.min(N - 1, curS + 4)])} sube la eficiencia de ${percent(data.eff[curArea][curS])} a ${percent(data.eff[curArea][Math.min(N - 1, curS + 4)])}.`
								: null
						}
					/>
				)}
				{heatTab === 1 && (
					<HeatmapGrid
						title="Mapa de elasticidad"
						grid={data?.elas ?? null}
						xValues={S_AXIS}
						yValues={DEMAND_FRAC.map((f) => p.demand * f)}
						normalize={(v) => Math.max(0, Math.min(1, v / 2))}
						gray={(v) => !Number.isFinite(v)}
						colorblind={colorblind}
						xLabel="Tanque (S)"
						yLabel="Demanda"
						valueLabel="Elasticidad e"
						formatX={fmtS}
						formatY={fmtDemand}
						formatV={(v) => (Number.isFinite(v) ? v.toFixed(2) : '—')}
						legendLabels={['e<1 (sobredim.)', 'e≈1', 'e>1 (crecer)']}
						marker={{ xi: curS, yi: curDemand }}
						star={optS != null ? { xi: optS, yi: curDemand } : null}
						contourLevel={1}
						onPick={(xi, yi) => pick({ tank: S_AXIS[xi], demand: p.demand * DEMAND_FRAC[yi] })}
						howToRead={[
							'Zona verde (e > 1): conviene crecer el tanque, la eficiencia gana más que el costo.',
							'Zona roja (e < 1): el tanque está sobredimensionado.',
							'La línea dorada es la frontera óptima donde e = 1.',
						]}
						interpretation={
							data
								? `Tu elasticidad actual es e ≈ ${Number.isFinite(data.elas[curDemand][curS]) ? data.elas[curDemand][curS].toFixed(2) : '—'}. ${data.elas[curDemand][curS] < 1 ? 'Tanque sobredimensionado: aumentar tamaño cuesta más de lo que aporta.' : 'Aún conviene crecer el tanque.'}`
								: null
						}
					/>
				)}
				{heatTab === 2 && (
					<HeatmapGrid
						title="Mapa de recuperación de la inversión"
						grid={data?.rec ?? null}
						xValues={S_AXIS}
						yValues={TARIFF_AXIS}
						normalize={(v) => (v > 50 ? 0 : 1 - Math.min(1, v / 50))}
						gray={(v) => v > 50}
						colorblind={colorblind}
						xLabel="Tanque (S)"
						yLabel="Tarifa (MXN/m³)"
						valueLabel="Recuperación"
						formatX={fmtS}
						formatY={fmtTariff}
						formatV={(v) => (v > 50 ? 'No recuperable' : `${v.toFixed(1)} años`)}
						legendLabels={['>50 años', '25 años', '<5 años']}
						marker={{ xi: curS, yi: curTariff }}
						star={optS != null ? { xi: optS, yi: curTariff } : null}
						onPick={(xi, yi) => pick({ tank: S_AXIS[xi], tariff: TARIFF_AXIS[yi] })}
						howToRead={[
							'Verde = se recupera rápido; rojo = tarda muchos años; gris = no recuperable.',
							'Cada celda combina un tamaño de tanque con una tarifa de agua.',
							'Toca "Usar este escenario" para cargar esos valores en el simulador.',
						]}
						interpretation={
							data
								? `Con tu tarifa actual, la recuperación es ${data.rec[curTariff][curS] > 50 ? 'mayor a 50 años (no recuperable en horizonte razonable)' : `${data.rec[curTariff][curS].toFixed(1)} años`}.`
								: null
						}
					/>
				)}
				{heatTab === 3 && (
					<article className="map-card">
						<header className="map-card-head">
							<h3>Calendario de lluvia y tanque</h3>
						</header>
						<div className="cal-controls">
							{(['tank', 'rain', 'deficit'] as const).map((m) => (
								<button key={m} className={calMetric === m ? 'map-tab active' : 'map-tab'} onClick={() => setCalMetric(m)}>
									{m === 'tank' ? 'Nivel del tanque' : m === 'rain' ? 'Lluvia diaria' : 'Déficit'}
								</button>
							))}
						</div>
						<HeatmapGrid
							title="Calendario"
							grid={calGrid}
							xValues={Array.from({ length: 31 }, (_, i) => i + 1)}
							yValues={Array.from({ length: 12 }, (_, i) => i + 1)}
							normalize={(v) => v}
							colorblind={colorblind}
							xLabel="Día"
							yLabel="Mes"
							valueLabel={calMetric === 'tank' ? 'Tanque' : calMetric === 'rain' ? 'Lluvia' : 'Déficit'}
							formatX={(v) => `${Math.round(v)}`}
							formatY={(v) => MONTHS[Math.round(v) - 1] ?? ''}
							formatV={(v) => percent(v)}
							legendLabels={['vacío', 'medio', 'lleno']}
							marker={{ xi: calDayOfMonth, yi: calMonth }}
							howToRead={[
								'Cada celda es un día del año representativo (mismo que la escena animada).',
								'El punto dorado marca el día seleccionado; muévelo con el deslizador.',
								calMetric === 'tank' ? 'Verde = tanque lleno; rojo = tanque vacío.' : '',
							]}
							interpretation={null}
						/>
						<input
							className="cal-slider"
							type="range"
							min="0"
							max="364"
							value={calDay}
							onChange={(e) => setCalDay(Number(e.target.value))}
							aria-label="Día del año"
						/>
						<p className="cal-day-label">
							Día {calDay + 1} · {MONTHS[calMonth]} {calDayOfMonth + 1}
							{data && calMetric === 'tank' && ` · Tanque ${data.calendar[calDay]?.stored.toFixed(1) ?? '—'} de ${p.tank} m³`}
						</p>
					</article>
				)}
				{heatTab === 4 && (
					<HeatmapGrid
						title="Mapa de años"
						grid={data?.yearMatrix ?? null}
						xValues={Array.from({ length: 12 }, (_, i) => i + 1)}
						yValues={Array.from({ length: 30 }, (_, i) => i + 1)}
						normalize={(v) => v}
						colorblind={colorblind}
						xLabel="Mes"
						yLabel="Año simulado"
						valueLabel="Eficiencia mensual"
						formatX={(v) => MONTHS[Math.round(v) - 1] ?? ''}
						formatY={(v) => `A${Math.round(v)}`}
						formatV={percent}
						legendLabels={['0%', '50%', '100%']}
						howToRead={[
							'Cada fila es un año simulado; cada columna un mes.',
							'Los años secos muestran meses rojos; los húmedos, verdes.',
							'Sirve para ver la variabilidad entre años.',
						]}
						interpretation={null}
					/>
				)}
			</div>

			<div className="maps-sub">
				<span className="maps-sub-title"><Layers size={16} /> Superficies de respuesta 3D</span>
				{!easy && (
					<div className="map-tabs">
						{surfTabs.map((t, i) => (
							<button key={t} className={sTab === i ? 'map-tab active' : 'map-tab'} onClick={() => setSurfTab(i)}>
								{t}
							</button>
						))}
					</div>
				)}
			</div>

			<div className="maps-grid">
				{sTab === 0 && (
					<Surface3D
						title="Superficie de eficiencia"
						grid={data?.surfEff ?? null}
						xValues={S_AXIS}
						yValues={AREA_FRAC.map((f) => p.area * f)}
						xLabel="Tanque (S)"
						yLabel="Superficie (A)"
						zLabel="Eficiencia Y"
						formatX={fmtS}
						formatY={fmtArea}
						colorblind={colorblind}
						current={{ xi: curS, yi: curArea }}
						star={optS != null ? { xi: optS, yi: curArea } : null}
						howToRead={[
							'La altura representa la eficiencia volumétrica.',
							'El punto dorado es tu escenario actual; la estrella, el óptimo.',
							'Arrastra para girar y observa dónde se aplana la superficie.',
						]}
						interpretation={data ? `La eficiencia se estabiliza al crecer el tanque: la pendiente disminuye hacia la derecha.` : null}
					/>
				)}
				{sTab === 1 && (
					<Surface3D
						title="Superficie de costo-beneficio"
						grid={data?.surfBenefit ?? null}
						xValues={S_AXIS}
						yValues={RAIN_AXIS}
						xLabel="Tanque (S)"
						yLabel="Lluvia anual"
						zLabel="Y / C(S) (eficiencia por dólar)"
						formatX={fmtS}
						formatY={fmtRain}
						colorblind={colorblind}
						current={{ xi: curS, yi: curRain }}
						star={optS != null ? { xi: optS, yi: curRain } : null}
						howToRead={[
							'La altura es la eficiencia obtenida por cada dólar invertido.',
							'La estrella marca el máximo: el mejor retorno.',
							'La "Vista desde arriba" muestra curvas de nivel del beneficio.',
						]}
						interpretation={data ? `Mayor lluvia y tanques pequeños suelen dar mejor retorno por dólar, hasta que la eficiencia se satura.` : null}
					/>
				)}
				{sTab === 2 && (
					<Surface3D
						title="Superficie de ahorro"
						grid={data?.surfSaving ?? null}
						xValues={S_AXIS}
						yValues={DEMAND_FRAC.map((f) => p.demand * f)}
						xLabel="Tanque (S)"
						yLabel="Demanda"
						zLabel="Ahorro anual (MXN)"
						formatX={fmtS}
						formatY={fmtDemand}
						colorblind={colorblind}
						current={{ xi: curS, yi: curDemand }}
						star={optS != null ? { xi: optS, yi: curDemand } : null}
						howToRead={[
							'La altura es el ahorro anual estimado en pesos.',
							'Mayor demanda y mayor tanque elevan el ahorro hasta saturarse.',
							'Compara con el costo para decidir si conviene invertir.',
						]}
						interpretation={null}
					/>
				)}
			</div>

			<p className="disclaimer">
				Resultados ilustrativos. Herramienta demostrativa; no sustituye un estudio hidrológico ni
				financiero específico del sitio. Cada celda se calcula con 40 años simulados para cargar
				rápido; los valores exactos del simulador usan 500 años.
			</p>
		</section>
	);
}
