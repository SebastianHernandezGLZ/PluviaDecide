/**
 * PluviaDecide UAEMéx — helpers puros para la sección "Mapas de decisión".
 *
 * Reusan el MISMO motor de balance diario + Monte Carlo que el simulador
 * principal (ver `src/lib/simulation.ts`), pero parametrizados para que cada
 * celda de un mapa pueda evaluarse con una muestra más ligera (40 años) y así
 * mantener las cuadrículas interactivas rápidas.
 *
 * Contenido:
 *  - `generateRainYears()`  → años sintéticos de lluvia diaria (mm).
 *  - `efficiencyFor()`      → eficiencia (media/seco/medio/húmedo) para un (rc, A, D, S).
 *  - `monthlyMatrix()`      → eficiencia mensual por año (para el "mapa de años").
 *  - `heatColor()`          → escala de color rojo→amarillo→verde (o daltónicos).
 *  - `contourSegments()`    → isolíneas por marching squares (frontera e = 1).
 *  - `linspace()`          → vector de n valores equiespaciados.
 */

/**
 * Genera `years` años sintéticos de lluvia diaria (mm), con el mismo método que
 * `simulate()`: lluvia anual ~ Normal(μ, σ) truncada en ≥ 300 mm (Box-Muller),
 * repartida en 365 días con probabilidad diaria 0.45 y profundidad exponencial,
 * reescalada al total anual.
 */
export function generateRainYears(rain: number, deviation: number, years: number): number[][] {
	let seed = 2026;
	const rand = () => {
		seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
		return (seed + 0.5) / 4294967296;
	};
	const out: number[][] = [];
	for (let y = 0; y < years; y++) {
		// Lluvia anual ~ Normal(μ, σ), truncada en ≥ 300 mm.
		const annual = Math.max(
			300,
			rain + deviation * Math.sqrt(-2 * Math.log(rand())) * Math.cos(2 * Math.PI * rand()),
		);
		// Días de lluvia: probabilidad 0.45, profundidad exponencial.
		const days = Array.from({ length: 365 }, () => (rand() < 0.45 ? -Math.log(rand()) : 0));
		const sum = days.reduce((a, b) => a + b, 0) || 1;
		// Reescala al total anual → lluvia diaria en mm.
		out.push(days.map((d) => (d * annual) / sum));
	}
	return out;
}

export type EffResult = { mean: number; dry: number; median: number; wet: number };

/**
 * Eficiencia para una combinación (rc, A, D, S) sobre los años dados.
 * Mismo balance que `simulate()`:
 *   q_i = rc · máx(0, d_i − 1) · A / 1000
 *   s_i = mín(S, máx(0, s_{i−1} + q_i − D_i))
 *   Y   = 1 − ΣDef / ΣD
 * Devuelve media y cuantiles 15/50/85 (seco/medio/húmedo).
 */
export function efficiencyFor(
	rainYears: number[][],
	rc: number,
	area: number,
	demand: number,
	tank: number,
): EffResult {
	const n = rainYears.length;
	const values = new Array<number>(n);
	const dailyDemand = demand / 365; // D_i constante
	for (let y = 0; y < n; y++) {
		const days = rainYears[y];
		let stored = 0; // s_{i-1}, tanque vacío al iniciar el año
		let deficit = 0; // ΣDef_i
		for (let i = 0; i < 365; i++) {
			// q_i = rc · máx(0, d_i − 1) · A / 1000
			const q = rc * Math.max(0, days[i] - 1) * (area / 1000);
			const avail = q + stored;
			if (avail < dailyDemand) deficit += dailyDemand - avail; // Def_i
			stored = Math.min(tank, Math.max(0, avail - dailyDemand)); // s_i
		}
		// Y = 1 − ΣDef / ΣD  (ΣD = demanda anual)
		values[y] = Math.max(0, 1 - deficit / demand);
	}
	values.sort((a, b) => a - b);
	const mean = values.reduce((a, b) => a + b, 0) / n;
	// Cuantil por interpolación lineal.
	const q = (frac: number) => {
		const i = frac * (n - 1);
		const lo = Math.floor(i);
		const hi = Math.ceil(i);
		return values[lo] + (values[hi] - values[lo]) * (i - lo);
	};
	return { mean, dry: q(0.15), median: q(0.5), wet: q(0.85) };
}

const DIM = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]; // días por mes

/**
 * Matriz [año][mes] de eficiencia mensual (0–1). Mismo balance diario, pero el
 * déficit y la demanda se acumulan por mes. Sirve para el "mapa de años".
 */
export function monthlyMatrix(
	rainYears: number[][],
	rc: number,
	area: number,
	demand: number,
	tank: number,
): number[][] {
	const dailyDemand = demand / 365;
	return rainYears.map((days) => {
		let stored = 0;
		let mi = 0; // mes actual
		let dc = 0; // días transcurridos en el mes
		const months = new Array(12).fill(0).map(() => ({ def: 0, dem: 0 }));
		for (let i = 0; i < 365; i++) {
			const q = rc * Math.max(0, days[i] - 1) * (area / 1000);
			const avail = q + stored;
			const def = Math.max(0, dailyDemand - avail); // déficit del día
			months[mi].def += def;
			months[mi].dem += dailyDemand;
			stored = Math.min(tank, Math.max(0, avail - dailyDemand));
			dc++;
			if (dc >= DIM[mi]) {
				dc = 0;
				mi++;
			}
		}
		// Eficiencia mensual = 1 − déficit/demanda del mes.
		return months.map((m) => (m.dem > 0 ? Math.max(0, 1 - m.def / m.dem) : 0));
	});
}

/**
 * Color de la escala de calor para un valor t ∈ [0,1].
 *  - Paleta normal: rojo (malo) → amarillo → verde oliva (bueno).
 *  - Paleta daltónicos: azul → blanco → dorado.
 */
export function heatColor(t: number, colorblind: boolean): string {
	const c = Math.max(0, Math.min(1, t));
	if (colorblind) {
		// Azul (59,83,155) → blanco → dorado (255,175,55).
		if (c < 0.5) {
			const k = c * 2;
			return `rgb(${Math.round(59 + (255 - 59) * k)},${Math.round(83 + (255 - 83) * k)},${Math.round(
				155 + (255 - 155) * k,
			)})`;
		}
		const k = (c - 0.5) * 2;
		return `rgb(255,${Math.round(255 - (255 - 175) * k)},${Math.round(255 - (255 - 55) * k)})`;
	}
	// Rojo (176,60,50) → amarillo (212,175,55) → agua/teal (13,148,136).
	if (c < 0.5) {
		const k = c * 2;
		return `rgb(${Math.round(176 + (212 - 176) * k)},${Math.round(60 + (175 - 60) * k)},${Math.round(
			50 + (136 - 50) * k,
		)})`;
	}
	const k = (c - 0.5) * 2;
	return `rgb(${Math.round(212 - (212 - 13) * k)},${Math.round(175 - (175 - 148) * k)},${Math.round(
		136 - (136 - 136) * k,
	)})`;
}

/** Interpolación lineal a → b en t ∈ [0,1]. */
export function lerp(a: number, b: number, t: number): number {
	return a + (b - a) * t;
}

/**
 * Segmentos de isolínea (marching squares) para una grilla de valores en un
 * nivel dado. Devuelve pares [x0,y0,x1,y1] en coordenadas de índice de grilla.
 * Se usa para trazar la frontera óptima donde e = 1.
 */
export function contourSegments(grid: number[][], level: number): number[][] {
	const rows = grid.length;
	const cols = grid[0].length;
	const segs: number[][] = [];
	for (let yi = 0; yi < rows - 1; yi++) {
		for (let xi = 0; xi < cols - 1; xi++) {
			const bl = grid[yi][xi]; // abajo-izquierda
			const br = grid[yi][xi + 1]; // abajo-derecha
			const tl = grid[yi + 1][xi]; // arriba-izquierda
			const tr = grid[yi + 1][xi + 1]; // arriba-derecha
			const pts: number[][] = [];
			// Marca los cruces del nivel en cada arista de la celda.
			const cross = (a: number, b: number, fx: number, fy: number, tx: number, ty: number) => {
				if ((a - level) * (b - level) < 0) {
					const t = (level - a) / (b - a);
					pts.push([fx + (tx - fx) * t, fy + (ty - fy) * t]);
				}
			};
			cross(bl, br, xi, yi, xi + 1, yi);
			cross(br, tr, xi + 1, yi, xi + 1, yi + 1);
			cross(tl, tr, xi, yi + 1, xi + 1, yi + 1);
			cross(bl, tl, xi, yi, xi, yi + 1);
			if (pts.length >= 2) segs.push([pts[0][0], pts[0][1], pts[1][0], pts[1][1]]);
			if (pts.length === 4) segs.push([pts[2][0], pts[2][1], pts[3][0], pts[3][1]]);
		}
	}
	return segs;
}

/** Vector de n valores equiespaciados entre min y max (ambos inclusive). */
export function linspace(min: number, max: number, n: number): number[] {
	return Array.from({ length: n }, (_, i) => (n === 1 ? min : min + ((max - min) * i) / (n - 1)));
}
