/**
 * Modo fácil (sección 03): asistente de 4 pasos para personas sin formación técnica.
 * Convierte respuestas cotidianas (techo, personas, usos, lluvia) en las mismas
 * entradas del simulador. La demanda se estima con las fórmulas del artículo:
 *  - Sanitarios: V_s = V_d · C · P · t_d  (V_d=4.85 L/descarga, C=2 descargas/día,
 *    P=personas, t_d=365 días).
 *  - Riego y lavado: valores por defecto razonables (editables en modo experto).
 */
import { useState, useMemo } from 'react';
import { Home, Users, ShowerHead, Car, Flower2, CloudRain, Check, RotateCcw, Mountain } from 'lucide-react';
import { simulate, percent, type Inputs, type Results } from '@/lib/simulation';
import { ROOF_TYPES, getRoofType } from '@/data/roof-types';
import { AnimatedNumber } from '@/components/animated-number';

const ROOFS = [
	{ label: 'Casa chica', area: 40, icon: Home },
	{ label: 'Casa mediana', area: 80, icon: Home },
	{ label: 'Casa grande', area: 150, icon: Home },
	{ label: 'Escuela o edificio', area: 600, icon: Home },
];

const RAINS = [
	{ label: 'Poca', value: 600 },
	{ label: 'Media', value: 1000 },
	{ label: 'Mucha', value: 1500 },
];

// Opciones de altitud sobre el nivel del mar (efecto orográfico sobre la lluvia).
const ALTS = [
	{ label: 'Costa', value: 0 },
	{ label: 'Valle', value: 1000 },
	{ label: 'Sierra', value: 2500 },
];

const USES = [
	{ key: 'bano', label: 'Baño (sanitarios)', icon: ShowerHead, m3: (people: number) => (4.85 * 2 * people * 365) / 1000 }, // V_s = V_d·C·P·t_d en m³
	{ key: 'regar', label: 'Regar plantas', icon: Flower2, m3: () => 150 },
	{ key: 'lavar', label: 'Lavar patio o auto', icon: Car, m3: () => 200 },
];

export function EasyMode({ p, setP }: { p: Inputs; setP: (fn: (prev: Inputs) => Inputs) => void }) {
	const [people, setPeople] = useState(4);
	const [uses, setUses] = useState<Record<string, boolean>>({ bano: true, regar: false, lavar: false });
	const [roofArea, setRoofArea] = useState(80);
	const [customArea, setCustomArea] = useState('');
	const [rainChoice, setRainChoice] = useState<number | null>(null);
	const [altitude, setAltitude] = useState(0);
	const [roofType, setRoofType] = useState('concrete');

	const area = customArea ? Math.max(10, Number(customArea)) : roofArea;
	const rain = rainChoice ?? p.rain;

	const demand = useMemo(() => {
		let total = 0;
		for (const u of USES) if (uses[u.key]) total += u.m3(people);
		return Math.max(1, Math.round(total));
	}, [uses, people]);

	const easyInputs: Inputs = useMemo(
		() => ({ ...p, area, demand, rain, altitude, roofType, rc: getRoofType(roofType).rc, tank: 30 }),
		[p, area, demand, rain, altitude, roofType],
	);

	const r: Results = useMemo(() => simulate(easyInputs), [easyInputs]);
	const tankIdeal = r.optimum ?? 30;
	const capturedLiters = Math.round(r.mean * demand * 1000);
	const garrafones = Math.round(capturedLiters / 20);
	const descargas = Math.round(capturedLiters / 4.85);
	const tankLiters = Math.round(tankIdeal * 1000);

	const semaforo = r.mean > 0.6 ? { c: 'verde', t: 'Muy conveniente' } : r.mean > 0.3 ? { c: 'amarillo', t: 'Conveniente con cuidado' } : { c: 'rojo', t: 'Poco conveniente' };

	const apply = () => {
		setP((prev) => ({ ...prev, area, demand, rain, altitude, roofType, rc: getRoofType(roofType).rc, tank: tankIdeal }));
	};

	const toggleUse = (k: string) => setUses((u) => ({ ...u, [k]: !u[k] }));

	return (
		<div className="easy-mode">
			<div className="easy-steps">
				<div className="easy-step">
					<h4><Home size={18} /> 1. ¿Qué techo tienes?</h4>
					<div className="roof-cards">
						{ROOFS.map((r) => (
							<button key={r.area} className={roofArea === r.area && !customArea ? 'roof-card active' : 'roof-card'} onClick={() => { setRoofArea(r.area); setCustomArea(''); }}>
								<r.icon size={22} />
								<strong>{r.label}</strong>
								<small>{r.area} m²</small>
							</button>
						))}
					</div>
					<label className="custom-area">
						Escribir mis m²
						<input type="number" min="10" max="10000" placeholder="80" value={customArea} onChange={(e) => setCustomArea(e.target.value)} />
					</label>
					<div className="roof-material">
						<span className="easy-sublabel">¿De qué material es tu techo?</span>
						<div className="roof-chips">
							{ROOF_TYPES.filter((r) => r.key !== 'custom').map((r) => (
								<button key={r.key} className={roofType === r.key ? 'roof-chip active' : 'roof-chip'} onClick={() => setRoofType(r.key)} title={r.note}>
									<i style={{ background: r.color }} />
									{r.name}
								</button>
							))}
						</div>
						<p className="easy-note">El material cambia cuánta agua llega al tanque: la lámina metálica aprovecha más; el techo verde, mucho menos.</p>
					</div>
				</div>

				<div className="easy-step">
					<h4><Users size={18} /> 2. ¿Cuántas personas usan el agua?</h4>
					<div className="stepper">
						<button onClick={() => setPeople((n) => Math.max(1, n - 1))} aria-label="Menos personas">−</button>
						<span className="stepper-value">{people}</span>
						<button onClick={() => setPeople((n) => Math.min(500, n + 1))} aria-label="Más personas">+</button>
					</div>
				</div>

				<div className="easy-step">
					<h4><ShowerHead size={18} /> 3. ¿Para qué usarás el agua de lluvia?</h4>
					<div className="use-cards">
						{USES.map((u) => (
							<button key={u.key} className={uses[u.key] ? 'use-card active' : 'use-card'} onClick={() => toggleUse(u.key)}>
								<u.icon size={20} />
								<span>{u.label}</span>
								{uses[u.key] && <Check size={16} className="check" />}
							</button>
						))}
					</div>
				</div>

				<div className="easy-step">
					<h4><CloudRain size={18} /> 4. ¿Cuánta lluvia hay en tu zona?</h4>
					<div className="rain-cards">
						{RAINS.map((r) => (
							<button key={r.value} className={rainChoice === r.value ? 'rain-card active' : 'rain-card'} onClick={() => setRainChoice(r.value)}>
								<strong>{r.label}</strong>
								<small>{r.value} mm</small>
							</button>
						))}
						<button className={rainChoice === null ? 'rain-card active' : 'rain-card'} onClick={() => setRainChoice(null)}>
							<strong>Caso de ejemplo</strong>
							<small>{p.rain} mm</small>
						</button>
					</div>
				</div>

				<div className="easy-step">
					<h4><Mountain size={18} /> 5. ¿A qué altura estás?</h4>
					<div className="rain-cards">
						{ALTS.map((a) => (
							<button key={a.value} className={altitude === a.value ? 'rain-card active' : 'rain-card'} onClick={() => setAltitude(a.value)}>
								<strong>{a.label}</strong>
								<small>{a.value} m</small>
							</button>
						))}
					</div>
					<p className="easy-note">La altura cambia cuánto llueve: en la sierra llueve más por efecto orográfico.</p>
				</div>
			</div>

			<div className="easy-results">
				<div className={`semaforo ${semaforo.c}`}>
					<span className="semaforo-light" />
					<div>
						<strong>{semaforo.t}</strong>
						<small>Eficiencia media: {percent(r.mean)}</small>
					</div>
				</div>

				<div className="easy-equivalences">
					<p className="easy-headline">
						Con tu techo de <b>{area} m²</b> juntarías al año unos <b>{capturedLiters.toLocaleString('es-MX')} litros</b>.
					</p>
					<div className="equiv-grid">
						<article><span>Garrafones de 20 L</span><strong><AnimatedNumber value={garrafones} /></strong></article>
						<article><span>Descargas de baño</span><strong><AnimatedNumber value={descargas} /></strong></article>
						<article><span>Tanque ideal</span><strong><AnimatedNumber value={tankLiters} /> L</strong></article>
					</div>
					<p className="easy-note">
						Tu tanque ideal sería de unos <b>{tankIdeal} m³</b> ({tankLiters.toLocaleString('es-MX')} litros).
						Valores estimados a partir de tus respuestas; puedes afinarlos en el Modo experto.
					</p>
				</div>

				<div className="easy-actions">
					<button className="gold-button" onClick={apply}>Usar estos valores en el simulador</button>
					<button className="reset" onClick={() => { setPeople(4); setUses({ bano: true, regar: false, lavar: false }); setRoofArea(80); setCustomArea(''); setRainChoice(null); setAltitude(0); setRoofType('concrete'); }}>
						<RotateCcw size={16} /> Empezar de nuevo
					</button>
				</div>
			</div>
		</div>
	);
}
