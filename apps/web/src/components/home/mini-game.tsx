/**
 * Minijuego didáctico "Reto Captación Pluvial" (sección 09).
 *
 * Un juego corto que enseña, mediante decisiones, el corazón del proyecto:
 * elegir bien el TAMAÑO del tanque y el TECHO según el contexto climático.
 *
 * Cómo se juega:
 *  1. Se elige un nivel (casa, escuela, edificio) con su clima, demanda y presupuesto.
 *  2. En la fase de preparación se elige: material del techo, forma del techo y
 *     tamaño del tanque (con costo real C(S) en MXN), sin pasarse del presupuesto.
 *  3. Al pulsar «Simular el año» se ejecuta el MISMO motor `simulate()` de 500 años
 *     y el año representativo `representativeYear()` para la animación mensual.
 *  4. Se muestra eficiencia, agua captada, desperdiciada y faltante, con estrellas
 *     y un mensaje educativo. Todo está etiquetado como ilustrativo.
 *
 * Los resultados son ILUSTRATIVOS: usan el mismo modelo sintético del simulador,
 * no mediciones reales de campo. La idea es que el jugador entienda el trade-off
 * entre tamaño de tanque, costo y aprovechamiento del agua.
 */
import { useState, useMemo, useEffect, useRef } from 'react';
import {
	Play,
	RotateCcw,
	Star,
	Trophy,
	Droplets,
	CloudRain,
	Wallet,
	AlertTriangle,
	CheckCircle2,
	Home,
	School,
	Building2,
	Shapes,
	ChevronRight,
} from 'lucide-react';
import {
	simulate,
	representativeYear,
	percent,
	money,
	cost,
	type Inputs,
	type Results,
} from '@/lib/simulation';
import { ROOF_TYPES, ROOF_SHAPES, getRoofType } from '@/data/roof-types';

const EXCHANGE = 18; // MXN por USD, mismo supuesto que el simulador.

type Level = {
	id: number;
	name: string;
	icon: typeof Home;
	rain: number;
	deviation: number;
	area: number;
	demand: number;
	altitude: number;
	budget: number;
	hint: string;
};

const LEVELS: Level[] = [
	{
		id: 0,
		name: 'Casa familiar',
		icon: Home,
		rain: 1000,
		deviation: 200,
		area: 80,
		demand: 60,
		altitude: 0,
		budget: 300000,
		hint: 'Una casa en clima medio. Poco techo, demanda modesta de sanitarios.',
	},
	{
		id: 1,
		name: 'Escuela primaria',
		icon: School,
		rain: 600,
		deviation: 150,
		area: 600,
		demand: 800,
		altitude: 0,
		budget: 300000,
		hint: 'Una escuela en zona semiárida. Poca lluvia y mucha demanda: ¡cuidado con quedarte corto!',
	},
	{
		id: 2,
		name: 'Edificio urbano',
		icon: Building2,
		rain: 1500,
		deviation: 250,
		area: 1500,
		demand: 3000,
		altitude: 0,
		budget: 520000,
		hint: 'Un edificio en la costa, con mucha lluvia. El reto es no desperdiciar agua.',
	},
];

const TANK_OPTIONS = [
	{ label: 'Pequeño', size: 20 },
	{ label: 'Mediano', size: 50 },
	{ label: 'Grande', size: 100 },
	{ label: 'Muy grande', size: 150 },
];

/** Construye las entradas del motor a partir del nivel y las elecciones. */
function buildInputs(level: Level, roofType: string, roofShape: string, tank: number): Inputs {
	const mat = getRoofType(roofType);
	return {
		rain: level.rain,
		deviation: level.deviation,
		area: level.area,
		rc: mat.rc,
		roofType,
		roofShape,
		demand: level.demand,
		tank,
		exchange: EXCHANGE,
		tariff: 25,
		manual: 0,
		altitude: level.altitude,
	};
}

/** Costo MXN de un tanque de tamaño S (función C(S) del simulador). */
const tankCost = (s: number) => cost(s) * EXCHANGE;

/** Calcula estrellas (1–3) según eficiencia, desperdicio y presupuesto. */
function stars(r: Results, overflow: number, captured: number, budget: number, spent: number) {
	const wasteRatio = captured > 0 ? overflow / captured : 0;
	const budgetRatio = budget > 0 ? spent / budget : 1;
	// Puntaje 0–100: eficiencia (60) + poco desperdicio (20) + uso eficiente del presupuesto (20).
	const score = Math.round(
		Math.max(0, r.mean) * 60 + (1 - Math.min(1, wasteRatio)) * 20 + (1 - Math.min(1, budgetRatio)) * 20,
	);
	if (score >= 75) return { score, stars: 3 };
	if (score >= 50) return { score, stars: 2 };
	return { score, stars: 1 };
}

/** Mensaje educativo según el resultado. */
function feedback(r: Results, overflow: number, deficit: number, spent: number, budget: number) {
	if (r.mean < 0.3)
		return 'El tanque es muy pequeño o el techo capta poco agua: faltó agua la mayor parte del año. Prueba un tanque más grande o un techo que escurra más (como la lámina metálica).';
	if (overflow > deficit * 2 && overflow > 0)
		return '¡Buen aprovechamiento, pero se desperdició agua! El tanque se llenó y el sobrante se fue. Un tanque más grande aprovecharía más lluvia… si cabe en tu presupuesto.';
	if (spent / budget > 0.9)
		return 'Casi gastas todo tu presupuesto. A veces un tanque un poco más barato da una eficiencia parecida: revisa la elasticidad en el simulador.';
	return '¡Excelente equilibrio! Cubriste buena parte de la demanda sin desperdiciar agua ni gastar de más. Así se toman decisiones con evidencia.';
}

function MonthPlayback({ inputs }: { inputs: Inputs }) {
	// Año representativo: 365 días; lo agregamos a 12 meses para la animación.
	const year = useMemo(() => representativeYear(inputs), [inputs]);
	const months = useMemo(() => {
		const dim = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
		const names = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
		const out = names.map((n) => ({ n, rain: 0, captured: 0, max: 0 }));
		let mi = 0;
		let dc = 0;
		let peak = 0;
		for (const d of year) {
			out[mi].rain += d.rain;
			out[mi].captured += d.capture;
			peak = Math.max(peak, d.stored);
			dc++;
			if (dc >= dim[mi]) {
				out[mi].max = peak;
				peak = 0;
				dc = 0;
				mi++;
			}
		}
		return out;
	}, [year]);
	const [shown, setShown] = useState(0);
	const ref = useRef(0);

	useEffect(() => {
		ref.current = 0;
		setShown(0);
		const id = setInterval(() => {
			ref.current = Math.min(12, ref.current + 1);
			setShown(ref.current);
			if (ref.current >= 12) clearInterval(id);
		}, 220);
		return () => clearInterval(id);
	}, [year]);

	const maxRain = Math.max(1, ...months.map((m) => m.rain));
	const tankCap = inputs.tank;

	return (
		<div className="mg-playback">
			<div className="mg-bars">
				{months.map((m, i) => {
					const visible = i < shown;
					const h = visible ? (m.rain / maxRain) * 100 : 0;
					const capH = visible ? Math.min(100, (m.captured / maxRain) * 100) : 0;
					const lvl = visible ? Math.min(1, m.max / tankCap) : 0;
					return (
						<div key={m.n} className="mg-bar-col">
							<div className="mg-bar-track">
								<div className="mg-bar-rain" style={{ height: `${h}%` }} />
								<div className="mg-bar-cap" style={{ height: `${capH}%` }} />
								<div className="mg-bar-level" style={{ bottom: `${lvl * 100}%` }} />
							</div>
							<span>{m.n}</span>
						</div>
					);
				})}
			</div>
			<div className="mg-legend">
				<span><i className="dot rain" /> Lluvia mensual</span>
				<span><i className="dot capture" /> Captado</span>
				<span><i className="dot stored" /> Nivel máx. del tanque</span>
			</div>
		</div>
	);
}

export function MiniGame() {
	const [levelIdx, setLevelIdx] = useState(0);
	const [phase, setPhase] = useState<'intro' | 'setup' | 'result'>('intro');
	const [roofType, setRoofType] = useState('concrete');
	const [roofShape, setRoofShape] = useState('pitched');
	const [tank, setTank] = useState(50);
	const [unlocked, setUnlocked] = useState(0); // niveles desbloqueados

	const level = LEVELS[levelIdx];
	const inputs = useMemo(
		() => buildInputs(level, roofType, roofShape, tank),
		[level, roofType, roofShape, tank],
	);
	const spent = tankCost(tank);
	const overBudget = spent > level.budget;

	const result = useMemo(() => (phase === 'result' ? simulate(inputs) : null), [phase, inputs]);
	const yearStats = useMemo(() => {
		if (phase !== 'result') return null;
		const y = representativeYear(inputs);
		const overflow = y.reduce((a, d) => a + d.overflow, 0);
		const deficit = y.reduce((a, d) => a + d.deficit, 0);
		const captured = y.reduce((a, d) => a + d.capture, 0);
		return { overflow, deficit, captured };
	}, [phase, inputs]);

	const rating = useMemo(() => {
		if (!result || !yearStats) return null;
		return stars(result, yearStats.overflow, yearStats.captured, level.budget, spent);
	}, [result, yearStats, level.budget, spent]);

	const startLevel = (i: number) => {
		setLevelIdx(i);
		setRoofType('concrete');
		setRoofShape('pitched');
		setTank(50);
		setPhase('setup');
	};

	const finish = () => {
		if (overBudget) return;
		setPhase('result');
		if (rating && rating.stars >= 2 && levelIdx + 1 > unlocked) {
			setUnlocked(levelIdx + 1);
		}
	};

	const retry = () => setPhase('setup');
	const next = () => {
		if (levelIdx + 1 < LEVELS.length) {
			startLevel(levelIdx + 1);
		}
	};

	return (
		<section id="juego" className="section mini-game-section">
			<div className="section-heading">
				<span className="eyebrow">09 / MINIJUEGO DIDÁCTICO</span>
				<h2>Reto Captación Pluvial</h2>
				<p>
					Aprende jugando: elige el techo y el tamaño del tanque que mejor se adapten a cada
					contexto, sin pasarte del presupuesto. El año se simula con el mismo motor de 500 años
					del simulador. <b>Resultados ilustrativos</b>, no mediciones reales.
				</p>
			</div>

			{phase === 'intro' && (
				<div className="mg-intro">
					<div className="mg-level-grid">
						{LEVELS.map((l, i) => {
							const locked = i > unlocked;
							return (
								<button
									key={l.id}
									className={locked ? 'mg-level-card locked' : 'mg-level-card'}
									disabled={locked}
									onClick={() => startLevel(i)}
								>
									<div className="mg-level-head">
										<l.icon size={26} />
										<span>Nivel {i + 1}</span>
									</div>
									<strong>{l.name}</strong>
									<small>{l.hint}</small>
									<div className="mg-level-meta">
										<span><CloudRain size={13} /> {l.rain} mm</span>
										<span><Wallet size={13} /> {money(l.budget)}</span>
									</div>
									{locked ? <span className="mg-lock">🔒 Completa el nivel anterior con 2★</span> : <span className="mg-go">Jugar <ChevronRight size={14} /></span>}
								</button>
							);
						})}
					</div>
					<div className="mg-howto">
						<h3>¿Cómo se juega?</h3>
						<ol>
							<li>Elige el <b>material</b> y la <b>forma</b> del techo: cambian cuánta lluvia llega al tanque.</li>
							<li>Elige el <b>tamaño del tanque</b>. Más grande capta más, pero cuesta más.</li>
							<li>No te pases del <b>presupuesto</b>.</li>
							<li>Pulsa <b>«Simular el año»</b> y mira tu puntuación. ¡Busca 3 estrellas!</li>
						</ol>
					</div>
				</div>
			)}

			{phase !== 'intro' && (
				<div className="mg-board">
					<div className="mg-setup">
						<div className="mg-setup-head">
							<strong><level.icon size={20} /> {level.name}</strong>
							<span className="mg-budget">
								<Wallet size={15} /> Presupuesto: <b>{money(level.budget)}</b>
							</span>
						</div>
						<p className="mg-hint">{level.hint}</p>

						<div className="mg-block">
							<span className="mg-label"><Home size={14} /> Material del techo</span>
							<div className="roof-chips">
								{ROOF_TYPES.filter((r) => r.key !== 'custom').map((r) => (
									<button
										key={r.key}
										className={roofType === r.key ? 'roof-chip active' : 'roof-chip'}
										onClick={() => setRoofType(r.key)}
										title={r.note}
										disabled={phase === 'result'}
									>
										<i style={{ background: r.color }} />
										{r.name}
										<small>rc {r.rc.toFixed(2)}</small>
									</button>
								))}
							</div>
						</div>

						<div className="mg-block">
							<span className="mg-label"><Shapes size={14} /> Forma del techo</span>
							<div className="roof-chips">
								{ROOF_SHAPES.map((s) => (
									<button
										key={s.key}
										className={roofShape === s.key ? 'roof-chip active' : 'roof-chip'}
										onClick={() => setRoofShape(s.key)}
										title={s.note}
										disabled={phase === 'result'}
									>
										{s.name}
									</button>
								))}
							</div>
						</div>

						<div className="mg-block">
							<span className="mg-label"><Droplets size={14} /> Tamaño del tanque</span>
							<div className="mg-tank-grid">
								{TANK_OPTIONS.map((t) => {
									const c = tankCost(t.size);
									const afford = c <= level.budget;
									return (
										<button
											key={t.size}
											className={tank === t.size ? 'mg-tank-card active' : 'mg-tank-card'}
											onClick={() => setTank(t.size)}
											disabled={phase === 'result'}
										>
											<strong>{t.label}</strong>
											<span className="mg-tank-size">{t.size} m³</span>
											<small className={afford ? '' : 'mg-unafford'}>{money(c)}</small>
										</button>
									);
								})}
							</div>
							<div className="mg-budget-bar">
								<div className="mg-budget-track">
									<div
										className={overBudget ? 'mg-budget-fill over' : 'mg-budget-fill'}
										style={{ width: `${Math.min(100, (spent / level.budget) * 100)}%` }}
									/>
								</div>
								<span className={overBudget ? 'mg-budget-text over' : 'mg-budget-text'}>
									{money(spent)} / {money(level.budget)}
								</span>
							</div>
							{overBudget && (
								<p className="mg-warn"><AlertTriangle size={14} /> Ese tanque supera tu presupuesto. Elige uno más pequeño.</p>
							)}
						</div>

						{phase === 'setup' && (
							<button className="gold-button mg-play" onClick={finish} disabled={overBudget}>
								<Play size={18} /> Simular el año
							</button>
						)}
						{phase === 'result' && (
							<div className="mg-result-actions">
								<button className="reset" onClick={retry}><RotateCcw size={16} /> Reintentar</button>
								{levelIdx + 1 < LEVELS.length && (
									<button className="gold-button" onClick={next}>Siguiente nivel <ChevronRight size={16} /></button>
								)}
								<button className="reset" onClick={() => setPhase('intro')}>Cambiar nivel</button>
							</div>
						)}
					</div>

					{phase === 'result' && result && yearStats && rating && (
						<div className="mg-result">
							<div className="mg-stars">
								{[1, 2, 3].map((s) => (
									<Star key={s} className={s <= rating.stars ? 'star filled' : 'star'} size={42} />
								))}
								<span>{rating.score}/100</span>
							</div>

							<div className="mg-metrics">
								<article>
									<span><CheckCircle2 size={15} /> Eficiencia media</span>
									<strong>{percent(result.mean)}</strong>
									<small>Seco {percent(result.dry)} · húmedo {percent(result.wet)}</small>
								</article>
								<article>
									<span><Droplets size={15} /> Agua captada</span>
									<strong>{Math.round(yearStats.captured).toLocaleString('es-MX')} m³</strong>
									<small>{(yearStats.captured * 1000).toLocaleString('es-MX')} litros al año</small>
								</article>
								<article>
									<span><AlertTriangle size={15} /> Desperdiciada</span>
									<strong className={yearStats.overflow > 1 ? 'mg-bad' : ''}>{Math.round(yearStats.overflow)} m³</strong>
									<small>Agua que se derramó del tanque lleno</small>
								</article>
								<article>
									<span><CloudRain size={15} /> Faltante</span>
									<strong className={yearStats.deficit > 1 ? 'mg-bad' : ''}>{Math.round(yearStats.deficit)} m³</strong>
									<small>Demandas no cubiertas (se usaría red)</small>
								</article>
							</div>

							<MonthPlayback inputs={inputs} />

							<div className="mg-feedback">
								<Trophy size={20} />
								<p>{feedback(result, yearStats.overflow, yearStats.deficit, spent, level.budget)}</p>
							</div>
						</div>
					)}
				</div>
			)}

			<p className="disclaimer">
				Minijuego educativo. Los resultados usan el mismo modelo sintético e ilustrativo del
				simulador (semilla fija 2026, 500 años). No representan mediciones reales de un sitio
				específico ni sustituyen un estudio hidrológico.
			</p>
		</section>
	);
}
