/**
 * Escena animada "¿Cómo se junta el agua?" (sección 02.5).
 * Ilustra el año representativo del motor (representativeYear) con SVG animado:
 * techo escalado por la superficie de captación, lluvia según el día, flujo por la
 * canaleta/bajante, nivel del tanque = s_i/S real, desbordamiento y consumo.
 * No recalcula la física; solo la dibuja a partir de los DayPoint del motor.
 */
import { useState, useEffect, useRef, useMemo } from 'react';
import { Play, Pause, FastForward, CloudRain, Mountain, Home, Shapes } from 'lucide-react';
import {
	representativeYear,
	simulate,
	percent,
	money,
	type Inputs,
	type DayPoint,
} from '@/lib/simulation';
import { getRoofType, ROOF_TYPES, getRoofShape, ROOF_SHAPES } from '@/data/roof-types';

const MONTHS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
const DIM = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31, 30];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpColor = (c1: number[], c2: number[], t: number) =>
	`rgb(${Math.round(lerp(c1[0], c2[0], t))},${Math.round(lerp(c1[1], c2[1], t))},${Math.round(lerp(c1[2], c2[2], t))})`;

const CLOUD_LIGHT = [238, 242, 245];
const CLOUD_DARK = [104, 116, 132];

function monthIndex(day: number) {
	let c = 0;
	for (let i = 0; i < 12; i++) {
		c += DIM[i];
		if (day < c) return i;
	}
	return 11;
}

/**
 * Dibuja el techo según la FORMA elegida (plano, dos aguas, una vertiente,
 * cuatro aguas). El color viene del MATERIAL (roof.color). Cada forma tiene su
 * propia geometría y un sombreado para dar volumen. No afecta a la física: el
 * rc efectivo ya se calculó en el motor; aquí solo se ilustra.
 */
function RoofGraphic({
	shape,
	color,
	roofLeft,
	roofRight,
	cx,
	roofPeakY,
	roofW,
}: {
	shape: string;
	color: string;
	roofLeft: number;
	roofRight: number;
	cx: number;
	roofPeakY: number;
	roofW: number;
}) {
	// Sombra más oscura del mismo tono para dar volumen (techo en perspectiva).
	const shade = '#00000026';
	const ridgeW = roofW * 0.2;

	if (shape === 'flat') {
		// Losa plana con pretil (parapeto) alrededor.
		return (
			<g>
				<rect x={roofLeft - 6} y={206} width={roofW + 12} height={16} rx={2} fill={color} stroke="#0E5A8A" strokeWidth={2} />
				<rect x={roofLeft - 6} y={206} width={roofW + 12} height={5} fill={shade} />
				{/* Charco sutil sobre techo plano */}
				<ellipse cx={cx} cy={214} rx={roofW * 0.28} ry={2.5} fill="#5b86b3" opacity={0.35} />
			</g>
		);
	}

	if (shape === 'single') {
		// Una sola vertiente: sube hacia la izquierda, baja hacia la derecha.
		const topY = roofPeakY + 14;
		return (
			<g>
				<polygon
					points={`${roofLeft},220 ${roofLeft},${topY} ${roofRight},${topY + 26} ${roofRight},220`}
					fill={color}
					stroke="#0E5A8A"
					strokeWidth={2}
				/>
				{/* Líneas de láminas/canalones */}
				{[-0.3, 0, 0.3].map((t, i) => (
					<line key={i} x1={roofLeft + roofW * (0.15 + t * 0.7)} y1={topY + 26 * (0.15 + t * 0.7)} x2={roofLeft + roofW * (0.15 + t * 0.7)} y2={220} stroke={shade} strokeWidth={1.4} />
				))}
				<polygon points={`${roofLeft},220 ${roofLeft},${topY} ${roofLeft + 14},${220}`} fill={shade} />
			</g>
		);
	}

	if (shape === 'pyramid') {
		// Techo a cuatro aguas: trapecio con caballete (ridge) corto arriba.
		const ridgeY = roofPeakY + 8;
		return (
			<g>
				<polygon
					points={`${roofLeft},220 ${cx - ridgeW},${ridgeY} ${cx + ridgeW},${ridgeY} ${roofRight},220`}
					fill={color}
					stroke="#0E5A8A"
					strokeWidth={2}
				/>
				{/* Caballete */}
				<rect x={cx - ridgeW} y={ridgeY - 3} width={ridgeW * 2} height={5} rx={2} fill={shade} />
				{/* Líneas de las vertientes */}
				<line x1={cx} y1={ridgeY} x2={cx} y2={220} stroke={shade} strokeWidth={1.2} />
				<line x1={roofLeft} y1={220} x2={cx - ridgeW} y2={ridgeY} stroke={shade} strokeWidth={1.2} />
				<line x1={roofRight} y1={220} x2={cx + ridgeW} y2={ridgeY} stroke={shade} strokeWidth={1.2} />
			</g>
		);
	}

	// Por defecto: dos aguas (gable) — triángulo con canalones y sombreado.
	return (
		<g>
			<polygon
				points={`${roofLeft},220 ${cx},${roofPeakY} ${roofRight},220`}
				fill={color}
				stroke="#0E5A8A"
				strokeWidth={2}
			/>
			{/* Vertiente sombreada (lado derecho) */}
			<polygon points={`${cx},${roofPeakY} ${roofRight},220 ${cx},220`} fill={shade} />
			{/* Líneas de tejas/láminas */}
			{[0.25, 0.5, 0.75].map((t, i) => (
				<line key={i} x1={roofLeft + roofW * t * 0.5} y1={220 - (220 - roofPeakY) * t} x2={roofRight - roofW * t * 0.5} y2={220 - (220 - roofPeakY) * t} stroke="#00000018" strokeWidth={1} />
			))}
		</g>
	);
}

function WaterScene({ p }: { p: Inputs }) {
	const year = useMemo(() => representativeYear(p), [p]);
	const [day, setDay] = useState(0);
	const [playing, setPlaying] = useState(false);
	const [speed, setSpeed] = useState(1);
	const dayRef = useRef(0);

	useEffect(() => {
		dayRef.current = 0;
		setDay(0);
	}, [p]);

	useEffect(() => {
		if (!playing) return;
		const id = setInterval(() => {
			dayRef.current = Math.min(364, dayRef.current + 1);
			setDay(dayRef.current);
			if (dayRef.current >= 364) setPlaying(false);
		}, 140 / speed);
		return () => clearInterval(id);
	}, [playing, speed]);

	const d: DayPoint = year[day];
	const mi = monthIndex(day);
	const dayOfMonth = day - DIM.slice(0, mi).reduce((a, b) => a + b, 0) + 1;

	// Tipo de techo elegido: su color y coeficiente de escurrimiento (rc).
	const roof = getRoofType(p.roofType);
	// Geometría ESCALADA: la pared de la casa crece con la superficie de
	// captación y el techo (con alero) sobresale proporcionalmente. Así los
	// techos chico/grande se ven a escala con la casa, no flotando encima.
	const houseW = Math.max(120, Math.min(260, 120 + (Math.log10(Math.max(10, p.area)) - 1) * 60));
	const roofW = houseW + 26; // alero: el techo sobresale de la pared
	const roofH = 30 + houseW * 0.16;
	const cx = 250;
	const wallTop = 220;
	const wallH = 128;
	const wallLeft = cx - houseW / 2;
	const wallRight = cx + houseW / 2;
	const roofLeft = cx - roofW / 2;
	const roofRight = cx + roofW / 2;
	const roofPeakY = wallTop - roofH;
	// Ventanas simétricas dentro de la pared (escalan con el ancho de la casa).
	const winW = Math.min(40, houseW * 0.24);
	const winH = 32;
	const winY = wallTop + 20;
	const leftWinX = wallLeft + houseW * 0.13;
	const rightWinX = wallRight - houseW * 0.13 - winW;
	const doorW = 38;
	const doorX = cx - doorW / 2;
	const doorY = wallTop + 44;
	const doorH = wallH - 52;

	// Tank geometry
	const tankX = 470;
	const tankY = 174;
	const tankW = 150;
	const tankH = 162;
	const innerH = tankH - 8;
	const level = p.tank > 0 ? Math.max(0, Math.min(1, d.stored / p.tank)) : 0;
	const waterTopY = tankY + tankH - 4 - level * innerH;

	// Rain
	const dropCount = d.rain > 0 ? Math.min(50, Math.max(3, Math.round(d.rain * 4))) : 0;
	const dropDur = Math.max(0.35, 1.1 - d.rain * 0.04);
	const cloudT = Math.min(1, d.rain / 14);
	const cloudFill = lerpColor(CLOUD_LIGHT, CLOUD_DARK, cloudT);

	// Gotas de lluvia deterministas: un generador pseudoaleatorio con semilla fija
	// produce los mismos valores en el servidor y en el cliente, evitando el
	// mismatch de hidratación que causaba Math.random().
	const drops = useMemo(() => {
		let seed = 1337;
		const rand = () => {
			// Generador lineal congruencial (determinista, sin dependencias)
			seed = (seed * 1103515245 + 12345) & 0x7fffffff;
			return seed / 0x7fffffff;
		};
		return Array.from({ length: 50 }, () => ({
			x: 70 + rand() * 560,
			delay: rand(),
			len: 7 + rand() * 6,
		}));
	}, []);

	const overflowing = d.overflow > 0.01;
	const networkUsed = d.deficit > 0.01 && d.stored < 0.01;

	const wavePath = useMemo(() => {
		let path = `M${tankX - 40} ${waterTopY}`;
		for (let i = 0; i <= tankW + 80; i += 4) {
			path += ` L${tankX - 40 + i} ${waterTopY + 4 * Math.sin(i * 0.28)}`;
		}
		path += ` L${tankX + tankW + 40} ${tankY + tankH} L${tankX - 40} ${tankY + tankH} Z`;
		return path;
	}, [tankX, tankW, waterTopY, tankY, tankH]);

	const play = () => {
		if (dayRef.current >= 364) {
			dayRef.current = 0;
			setDay(0);
		}
		setPlaying((v) => !v);
	};

	return (
		<div className="water-scene">
			<div className="scene-stage">
				<svg viewBox="0 0 780 420" role="img" aria-label={`Animación del día ${day + 1}: lluvia ${d.rain.toFixed(1)} mm, tanque ${d.stored.toFixed(1)} de ${p.tank} m³`}>
					<defs>
						<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
							<stop stopColor={lerpColor([214, 226, 240], [150, 162, 182], cloudT)} />
							<stop offset="1" stopColor={lerpColor([240, 244, 234], [205, 212, 200], cloudT)} />
						</linearGradient>
						<linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
							<stop stopColor="#5b86b3" stopOpacity="0.85" />
							<stop offset="1" stopColor="#0E5A8A" stopOpacity="0.55" />
						</linearGradient>
						<linearGradient id="wallGrad" x1="0" y1="0" x2="1" y2="0">
							<stop stopColor="#fbf9f2" />
							<stop offset="1" stopColor="#ece7d8" />
						</linearGradient>
						<radialGradient id="sun" cx="50%" cy="50%" r="50%">
							<stop stopColor="#fff3cc" stopOpacity="0.95" />
							<stop offset="1" stopColor="#fff3cc" stopOpacity="0" />
						</radialGradient>
						<clipPath id="tankClip">
							<rect x={tankX + 4} y={tankY + 4} width={tankW - 8} height={tankH - 8} rx="4" />
						</clipPath>
					</defs>

					<rect x="0" y="0" width="780" height="420" fill="url(#sky)" />

					{/* Sol suave (se oculta cuando el cielo se nubla) */}
					<g opacity={0.35 + (1 - cloudT) * 0.5}>
						<circle cx="640" cy="66" r="48" fill="url(#sun)" />
						<circle cx="640" cy="66" r="17" fill="#ffe9a8" />
					</g>

					{/* Cloud */}
					<g opacity={0.4 + cloudT * 0.5}>
						<ellipse cx="150" cy="58" rx="70" ry="26" fill={cloudFill} />
						<ellipse cx="200" cy="50" rx="55" ry="22" fill={cloudFill} />
						<ellipse cx="110" cy="66" rx="42" ry="18" fill={cloudFill} />
					</g>

					{/* Rain drops */}
					{drops.slice(0, dropCount).map((drop, i) => (
						<line
							key={i}
							x1={drop.x}
							y1={36}
							x2={drop.x - 2}
							y2={36 + drop.len}
							className="raindrop"
							stroke="#6fa3d8"
							strokeWidth="1.6"
							strokeLinecap="round"
							style={{ animationDuration: `${dropDur}s`, animationDelay: `-${drop.delay * dropDur}s` }}
						/>
					))}

					{/* Suelo con césped y camino */}
					<rect x="0" y="342" width="780" height="78" fill="#cdd9bd" />
					<path d="M0 342 H780" stroke="#9fb089" strokeWidth="2" />
					{[40, 120, 300, 360, 520, 620, 700].map((x, i) => (
						<path key={i} d={`M${x} 346 q3 -6 6 0 q3 -6 6 0`} stroke="#7d9466" strokeWidth="2" fill="none" />
					))}
					{/* Arbusto decorativo junto a la casa (sigue al ancho de la pared) */}
					<circle cx={wallLeft - 16} cy="335" r="14" fill="#6f8a55" />
					<circle cx={wallLeft - 4} cy="332" r="11" fill="#7d9a5e" />

					{/* Pared de la casa (ancho escala con la captación) con sombreado lateral */}
					<rect x={wallLeft} y={wallTop} width={houseW} height={wallH} fill="url(#wallGrad)" stroke="#0E5A8A" strokeWidth="2" />
					<rect x={wallRight - 22} y={wallTop} width="22" height={wallH} fill="#0000000d" />
				{/* Zócalo / cimiento de la casa */}
				<rect x={wallLeft - 3} y="328" width={houseW + 6} height="16" fill="#6B8290" />
				<rect x={wallLeft - 3} y="328" width={houseW + 6} height="3.5" fill="#00000022" />
					{/* Ventanas simétricas con marcos y travesaños */}
					<g stroke="#0E5A8A" strokeWidth="1.5">
						<rect x={leftWinX} y={winY} width={winW} height={winH} fill="#B9D3E0" />
						<line x1={leftWinX + winW / 2} y1={winY} x2={leftWinX + winW / 2} y2={winY + winH} />
						<line x1={leftWinX} y1={winY + winH / 2} x2={leftWinX + winW} y2={winY + winH / 2} />
						<rect x={rightWinX} y={winY} width={winW} height={winH} fill="#B9D3E0" />
						<line x1={rightWinX + winW / 2} y1={winY} x2={rightWinX + winW / 2} y2={winY + winH} />
						<line x1={rightWinX} y1={winY + winH / 2} x2={rightWinX + winW} y2={winY + winH / 2} />
					</g>
					{/* Marcos y alféizares de las ventanas */}
					<rect x={leftWinX - 3} y={winY - 3} width={winW + 6} height="4" fill="#0E5A8A" />
					<rect x={leftWinX - 3} y={winY + winH - 1} width={winW + 6} height="5" rx="1.5" fill="#6B8290" />
					<rect x={rightWinX - 3} y={winY - 3} width={winW + 6} height="4" fill="#0E5A8A" />
					<rect x={rightWinX - 3} y={winY + winH - 1} width={winW + 6} height="5" rx="1.5" fill="#6B8290" />
					{/* Puerta con manija y escalón */}
					<rect x={doorX} y={doorY} width={doorW} height={doorH} fill="#cdb98a" stroke="#0E5A8A" strokeWidth="1.5" />
					<circle cx={doorX + doorW - 8} cy={doorY + doorH / 2} r="2" fill="#0E5A8A" />
					<rect x={doorX - 4} y="342" width={doorW + 8} height="5" fill="#6B8290" />

					{/* Techo: la FORMA depende de roofShape; el COLOR del material (roof.color) */}
					<RoofGraphic
						shape={p.roofShape}
						color={roof.color}
						roofLeft={roofLeft}
						roofRight={roofRight}
						cx={cx}
						roofPeakY={roofPeakY}
						roofW={roofW}
					/>
					{/* Canaleta (gutter) a lo largo del borde inferior del techo */}
					<rect x={roofLeft} y="216" width={roofW} height="7" fill="#6B8290" rx="2" />
					<rect x={roofLeft} y="216" width={roofW} height="2.5" fill="#00000022" />
					{/* Bajante (downspout) hacia el tanque */}
					<rect x={roofRight + 4} y="220" width="9" height="92" fill="#5B7185" />
					<rect x={roofRight + 4} y="220" width="3" height="92" fill="#00000022" />
					<rect x={roofRight + 4} y="308" width={tankX - roofRight - 4} height="9" fill="#5B7185" />
					{/* Flujo en la bajante cuando llueve */}
					{d.rain > 0 && (
						<line
							x1={roofRight + 8.5}
							y1="222"
							x2={roofRight + 8.5}
							y2="312"
							stroke="#5b86b3"
							strokeWidth="4"
							strokeLinecap="round"
							strokeDasharray="6 10"
							className="pipeflow"
						/>
					)}

					{/* Plataforma base del tanque (apoyada en el suelo) */}
					<rect x={tankX - 10} y="336" width={tankW + 20} height="10" rx="3" fill="#6B8290" />
					<rect x={tankX - 10} y="336" width={tankW + 20} height="3" fill="#00000026" />
					{/* Tank */}
					<rect x={tankX} y={tankY} width={tankW} height={tankH} rx="8" fill="rgba(255,255,255,0.35)" stroke="#0E5A8A" strokeWidth="3" />
					<rect x={tankX + 6} y={tankY + 6} width="6" height={tankH - 12} rx="3" fill="#ffffff" opacity="0.25" />
					<g clipPath="url(#tankClip)">
						<path d={wavePath} fill="url(#waterGrad)" className="wavemotion" />
					</g>
					{/* Tank capacity marks */}
					<line x1={tankX + tankW - 6} y1={tankY + 8} x2={tankX + tankW - 6} y2={tankY + tankH - 8} stroke="#0E5A8A" strokeOpacity="0.3" strokeWidth="1" />
					<text x={tankX + tankW / 2} y={tankY + tankH / 2 - 6} textAnchor="middle" fill="#0E5A8A" fontSize="15" fontWeight="700" fontFamily="Montserrat">
						{d.stored.toFixed(1)} m³
					</text>
					<text x={tankX + tankW / 2} y={tankY + tankH / 2 + 12} textAnchor="middle" fill="#54707E" fontSize="11">
						de {p.tank} m³
					</text>

					{/* Overflow: aviso pequeño y discreto DENTRO del dibujo, junto al tanque */}
					{overflowing && (
						<>
							<path d={`M${tankX + tankW} ${tankY + 6} q14 8 18 22 q-10 -4 -16 -2`} fill="#5b86b3" opacity="0.8" className="spill" />
							<g transform={`translate(${tankX + tankW - 4}, ${tankY - 22})`}>
								<rect x="-58" y="0" width="60" height="16" rx="8" fill="#b03c32" />
								<text x="-28" y="11" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700">
									Se desperdicia
								</text>
							</g>
						</>
					)}

					{/* Tubería de consumo del tanque al punto de uso (por el suelo) */}
					<rect x={tankX + tankW - 6} y="316" width="92" height="9" rx="2" fill="#5B7185" />
					<rect x={tankX + tankW - 6} y="316" width="92" height="2.5" fill="#00000022" />
					<g transform={`translate(${tankX + tankW + 82},296)`}>
						<rect x="-4" y="42" width="48" height="6" rx="1.5" fill="#6B8290" />
						<rect x="-4" y="42" width="48" height="2" fill="#00000022" />
						<rect x="0" y="4" width="40" height="40" rx="5" fill={networkUsed ? '#f3d6d2' : '#E3EEF2'} stroke="#0E5A8A" strokeWidth="1.5" />
						<rect x="0" y="4" width="40" height="11" rx="5" fill={networkUsed ? '#e8b8b2' : '#D6E6EE'} />
						<ellipse cx="20" cy="15" rx="14" ry="5" fill={networkUsed ? '#b03c32' : '#9fc4d6'} stroke="#0E5A8A" strokeWidth="1.2" />
						<rect x="17" y="-6" width="6" height="11" rx="2" fill="#5B7185" />
						<path d="M20 -2 q-6 -2 -9 -9" fill="none" stroke={networkUsed ? '#b03c32' : '#5b86b3'} strokeWidth="2" className={d.rain > 0 || level > 0.02 ? 'pipeflow-stroke' : ''} />
					</g>
					{/* Aviso discreto de uso de red: etiqueta pequena junto a la casa */}
					{networkUsed && (
						<g>
							<rect x={tankX + tankW + 84} y="276" width="68" height="16" rx="8" fill="#b03c32" />
							<text x={tankX + tankW + 118} y="287" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700">
								Red pública
							</text>
						</g>
					)}
				</svg>

		</div>

			<div className="scene-controls">
				<button className="scene-btn primary" onClick={play} aria-label={playing ? 'Pausar' : 'Reproducir año'}>
					{playing ? <Pause size={20} /> : <Play size={20} />}
					{playing ? 'Pausar' : 'Reproducir año'}
				</button>
				<button className="scene-btn" onClick={() => setSpeed((s) => (s === 1 ? 5 : s === 5 ? 20 : 1))} aria-label="Cambiar velocidad">
					<FastForward size={18} /> Velocidad x{speed}
				</button>
				<div className="scene-day">
					<span className="scene-date">
						<CloudRain size={15} /> Día {day + 1} · {MONTHS[mi]} {dayOfMonth}
					</span>
					<input
						type="range"
						min="0"
						max="364"
						value={day}
						onChange={(e) => {
							const n = Number(e.target.value);
							dayRef.current = n;
							setDay(n);
						}}
						aria-label="Día del año"
					/>
				</div>
			</div>

			<div className="month-bar" aria-hidden="true">
				{MONTHS.map((m, i) => (
					<span key={m} className={i === mi ? 'month-cell active' : 'month-cell'}>
						{m}
					</span>
				))}
			</div>

			<div className="scene-legend">
				<span><i className="dot rain" /> Lluvia diaria {d.rain.toFixed(1)} mm</span>
				<span><i className="dot capture" /> Captado {d.capture.toFixed(1)} m³</span>
				<span><i className="dot demand" /> Demanda {d.demand.toFixed(1)} m³</span>
				<span><i className="dot stored" /> Tanque {percent(level)}</span>
			</div>
		</div>
	);
}

function ClimateCompare({ base, current }: { base: Inputs; current: Inputs }) {
	const rb = useMemo(() => simulate(base), [base]);
	const rc = useMemo(() => simulate(current), [current]);
	const baseOverflow = useMemo(() => representativeYear(base).reduce((a, d) => a + d.overflow, 0), [base]);
	const curOverflow = useMemo(() => representativeYear(current).reduce((a, d) => a + d.overflow, 0), [current]);
	const baseCaptured = rb.mean * base.demand;
	const curCaptured = rc.mean * current.demand;

	const rows = [
		{ label: 'Eficiencia media', a: rb.mean, b: rc.mean, fmt: percent },
		{ label: 'Agua captada al año', a: baseCaptured, b: curCaptured, fmt: (n: number) => `${n.toFixed(0)} m³` },
		{ label: 'Agua desbordada', a: baseOverflow, b: curOverflow, fmt: (n: number) => `${n.toFixed(0)} m³` },
		{ label: 'Ahorro anual', a: rb.saving, b: rc.saving, fmt: money },
	];

	return (
		<div className="climate-compare">
			<h3>Antes vs. Ahora</h3>
			<div className="compare-grid">
				<div className="compare-head">
					<span>Métrica</span>
					<span>Antes</span>
					<span>Ahora</span>
				</div>
				{rows.map((r) => {
					const up = r.b >= r.a;
					return (
						<div key={r.label} className="compare-row">
							<span>{r.label}</span>
							<span>{r.fmt(r.a)}</span>
							<span className={up ? 'positive' : 'negative'}>
								{r.fmt(r.b)} {up ? '▲' : '▼'}
							</span>
						</div>
					);
				})}
			</div>
		</div>
	);
}

export function SceneSection({ p, setP }: { p: Inputs; setP: React.Dispatch<React.SetStateAction<Inputs>> }) {
	const [climate, setClimate] = useState(0);
	const adjRain = Math.max(300, Math.round(p.rain * (1 + climate / 100)));
	const sceneInputs = useMemo(() => ({ ...p, rain: adjRain }), [p, adjRain]);
	const roof = getRoofType(p.roofType);
	const shape = getRoofShape(p.roofShape);
	const effRc = roof.rc * shape.rcMult;

	return (
		<section id="escena" className="section scene-section">
			<div className="section-heading">
				<span className="eyebrow">02.5 / ¿CÓMO SE JUNTA EL AGUA?</span>
				<h2>Mira cómo la lluvia llena tu tanque.</h2>
				<p>Una animación del año representativo de la simulación: el techo, la canaleta, el tanque y el consumo se mueven con los mismos datos del simulador.</p>
			</div>

			<div className="scene-context-bar">
				<div className="scene-roof-picker">
					<label>
						<span><Home size={14} /> Tipo de techo</span>
						<small>{roof.name} · rc = {effRc.toFixed(2)} {shape.rcMult !== 1 ? `(forma ×${shape.rcMult.toFixed(2)})` : ''}</small>
					</label>
					<div className="roof-chips">
						{ROOF_TYPES.map((r) => (
							<button
								key={r.key}
								className={p.roofType === r.key ? 'roof-chip active' : 'roof-chip'}
								onClick={() => setP((prev) => ({ ...prev, roofType: r.key, rc: r.rc }))}
								title={r.note}
							>
								<i style={{ background: r.color }} />
								{r.name}
							</button>
						))}
					</div>
					<div className="roof-material">
						<span className="easy-sublabel"><Shapes size={13} /> Forma del techo</span>
						<div className="roof-chips">
							{ROOF_SHAPES.map((s) => (
								<button
									key={s.key}
									className={p.roofShape === s.key ? 'roof-chip active' : 'roof-chip'}
									onClick={() => setP((prev) => ({ ...prev, roofShape: s.key }))}
									title={s.note}
								>
									{s.name}
								</button>
							))}
						</div>
						<p className="scene-alt-note">La forma cambia cómo se dibuja el techo y, en menor medida, el escurrimiento: un techo plano pierde un poco de agua por estancamiento.</p>
					</div>
				</div>
				<div className="scene-alt-picker">
					<label htmlFor="scene-alt">
						<span><Mountain size={14} /> Altitud sobre el nivel del mar</span>
						<small>{p.altitude.toLocaleString('es-MX')} m · lluvia efectiva {Math.round(p.rain * (1 + 0.08 * Math.max(0, p.altitude) / 1000))} mm</small>
					</label>
					<input
						id="scene-alt"
						type="range"
						min="0"
						max="5000"
						step="10"
						value={p.altitude}
						onChange={(e) => setP((prev) => ({ ...prev, altitude: Number(e.target.value) }))}
						aria-label="Altitud sobre el nivel del mar"
					/>
					<p className="scene-alt-note">A mayor altitud, más lluvia por efecto orográfico (+8% por cada 1000 m).</p>
				</div>
			</div>

			<div className="climate-bar">
				<label htmlFor="climate">
					<span>¿Y si llueve más o menos?</span>
					<small>{climate > 0 ? `+${climate}% de lluvia` : climate < 0 ? `${climate}% de lluvia` : 'Lluvia actual'}</small>
				</label>
				<input
					id="climate"
					type="range"
					min="-30"
					max="50"
					step="5"
					value={climate}
					onChange={(e) => setClimate(Number(e.target.value))}
					aria-label="Variación de lluvia por cambio climático"
				/>
				<button className="climate-preset" onClick={() => setClimate(35)}>
					Escenario cambio climático (+35%)
				</button>
				<button className="climate-reset" onClick={() => setClimate(0)}>
					Restablecer
				</button>
			</div>

			<WaterScene p={sceneInputs} />

			<ClimateCompare base={p} current={sceneInputs} />
		</section>
	);
}
