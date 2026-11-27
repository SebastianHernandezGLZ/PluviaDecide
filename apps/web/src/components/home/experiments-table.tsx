/**
 * Sección "Laboratorio de experimentos" (sección 08.5).
 * Tabla comparativa de experimentos virtuales con cálculos reales: cada
 * experimento guarda un conjunto completo de entradas (incluida la altitud) y se
 * recalcula con el MISMO motor `simulate()` del simulador, de modo que las
 * cifras mostradas son coherentes con la herramienta.
 *
 * El usuario puede: guardar el escenario actual como experimento, cargar un
 * experimento en el simulador, eliminarlo y limpiar la tabla. La tabla arranca
 * con tres experimentos de ejemplo en distintos contextos del país.
 */
import { useMemo, useState } from 'react';
import { FlaskConical, Save, Upload, Trash2, Eraser } from 'lucide-react';
import { simulate, percent, money, defaults, type Inputs, type Results } from '@/lib/simulation';
import { getRoofType, getRoofShape } from '@/data/roof-types';

type Experiment = {
	id: number;
	name: string;
	inputs: Inputs;
};

let nextId = 100;

const SEED: Experiment[] = [
	{
		id: 1,
		name: 'Caso base (Fonseca)',
		inputs: { ...defaults },
	},
	{
		id: 2,
		name: 'Toluca — sierra alta',
		inputs: { ...defaults, rain: 800, altitude: 2680, tank: 60, roofType: 'metal', rc: 0.95 },
	},
	{
		id: 3,
		name: 'Veracruz — costa tropical',
		inputs: { ...defaults, rain: 1500, altitude: 20, tank: 60, roofType: 'clay', rc: 0.82 },
	},
];

function Row({ exp, onLoad, onDelete }: { exp: Experiment; onLoad: () => void; onDelete: () => void }) {
	// Recalcula los resultados del experimento con el motor real (500 años).
	const r: Results = useMemo(() => simulate(exp.inputs), [exp.inputs]);
	const i = exp.inputs;
	return (
		<tr>
			<td className="exp-name">{exp.name}</td>
			<td>{i.altitude.toLocaleString('es-MX')} m</td>
			<td>{i.rain} mm</td>
			<td>{r.effectiveRain.toFixed(0)} mm</td>
			<td>{i.area.toLocaleString('es-MX')} m²</td>
			<td>{i.demand.toLocaleString('es-MX')} m³</td>
			<td>{i.tank} m³</td>
			<td className="exp-roof">{getRoofType(i.roofType).name}<small>{getRoofShape(i.roofShape).name} · rc {(i.rc*getRoofShape(i.roofShape).rcMult).toFixed(2)}</small></td>
			<td className="exp-key">{percent(r.mean)}</td>
			<td>{percent(r.dry)} / {percent(r.median)} / {percent(r.wet)}</td>
			<td>{money(r.investment)}</td>
			<td>{money(r.saving)}</td>
			<td className="exp-key">{r.payback > 50 ? '>50 años' : `${r.payback.toFixed(1)} a`}</td>
			<td className="exp-actions">
				<button className="exp-btn load" onClick={onLoad} aria-label={`Cargar ${exp.name}`}>
					<Upload size={14} />
				</button>
				<button className="exp-btn del" onClick={onDelete} aria-label={`Eliminar ${exp.name}`}>
					<Trash2 size={14} />
				</button>
			</td>
		</tr>
	);
}

export function ExperimentsTable({
	p,
	setP,
}: {
	p: Inputs;
	setP: React.Dispatch<React.SetStateAction<Inputs>>;
}) {
	const [experiments, setExperiments] = useState<Experiment[]>(SEED);
	const [name, setName] = useState('');

	const save = () => {
		const label = name.trim() || `Experimento ${experiments.length + 1}`;
		setExperiments((prev) => [...prev, { id: nextId++, name: label, inputs: { ...p } }]);
		setName('');
	};

	const load = (exp: Experiment) => {
		setP({ ...exp.inputs });
		document.getElementById('simulador')?.scrollIntoView({ behavior: 'smooth' });
	};

	const remove = (id: number) => setExperiments((prev) => prev.filter((e) => e.id !== id));
	const clear = () => setExperiments([]);

	return (
		<section id="experimentos" className="section experiments-section">
			<div className="section-heading">
				<span className="eyebrow">08.5 / LABORATORIO DE EXPERIMENTOS</span>
				<h2>Compara experimentos virtuales con cálculos reales.</h2>
				<p>
					Guarda el escenario actual del simulador como un experimento y compáralo lado a lado con
					otros. Cada fila se recalcula con el mismo motor de 500 años del simulador, incluyendo el
					ajuste por altitud. Los supuestos se mantienen etiquetados y transparentes.
				</p>
			</div>

			<div className="exp-save-bar">
				<FlaskConical size={18} />
				<input
					type="text"
					placeholder="Nombre del experimento (opcional)"
					value={name}
					onChange={(e) => setName(e.target.value)}
					maxLength={40}
				/>
				<button className="gold-button" onClick={save}>
					<Save size={16} /> Guardar experimento actual
				</button>
				<button className="reset" onClick={clear}>
					<Eraser size={16} /> Limpiar tabla
				</button>
			</div>

			<div className="exp-table-wrap">
				<table className="exp-table">
					<thead>
						<tr>
							<th>Experimento</th>
							<th>Altitud</th>
							<th>Lluvia base</th>
							<th>Lluvia efectiva</th>
							<th>Área</th>
							<th>Demanda</th>
							<th>Tanque</th>
							<th>Techo (rc)</th>
							<th>Eficiencia</th>
							<th>Seco / medio / húmedo</th>
							<th>Inversión</th>
							<th>Ahorro/año</th>
							<th>Recuperación</th>
							<th>Acciones</th>
						</tr>
					</thead>
					<tbody>
						{experiments.length === 0 && (
							<tr>
								<td colSpan={14} className="exp-empty">
									Aún no hay experimentos. Ajusta el simulador y pulsa «Guardar experimento actual».
								</td>
							</tr>
						)}
						{experiments.map((exp) => (
							<Row key={exp.id} exp={exp} onLoad={() => load(exp)} onDelete={() => remove(exp.id)} />
						))}
					</tbody>
				</table>
			</div>
			<p className="disclaimer">
				Cálculos reales con el motor Monte Carlo de 500 años del simulador. Los experimentos se
				guardan solo en esta sesión del navegador; no se envían ni almacenan en un servidor.
			</p>
		</section>
	);
}
