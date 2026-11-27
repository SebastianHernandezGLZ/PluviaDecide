/**
 * PluviaDecide UAEMéx — motor de cálculo del simulador probabilístico de
 * captación pluvial. JavaScript puro, sin dependencias externas.
 *
 * Toda la física y la economía del proyecto viven aquí:
 *  - `cost()`        → función de costo semicontinua del tanque (USD).
 *  - `simulate()`    → Monte Carlo de 500 años + balance diario + estadística.
 *  - `representativeYear()` → un solo año "típico" para animaciones y gráficas.
 *  - `monthlyData()` → agregación mensual del año representativo.
 *
 * Las gráficas, la escena animada, el modo fácil y los mapas de decisión
 * consumen estas mismas funciones, de modo que todo en la página es coherente.
 */

import { getRoofShape } from '@/data/roof-types';

/** Entradas del simulador, con los valores por defecto del caso de estudio. */
export type Inputs = {
	rain: number;      // Precipitación media anual de referencia (mm/año)
	deviation: number; // Variabilidad interanual: desviación estándar (mm)
	area: number;      // Superficie de captación (m²)
	rc: number;        // Coeficiente de escurrimiento del material (0–1)
	roofType: string;  // Tipo de techo / material (clave del catálogo ROOF_TYPES)
	roofShape: string; // Forma del techo (clave del catálogo ROOF_SHAPES)
	demand: number;    // Demanda anual de agua no potable (m³/año)
	tank: number;      // Capacidad del tanque S (m³)
	exchange: number;  // Tipo de cambio MXN/USD
	tariff: number;    // Tarifa evitada del agua (MXN/m³)
	manual: number;    // Inversión manual; 0 = calcular con C(S)
	altitude: number;  // Altitud del sitio sobre el nivel del mar (m)
};

/**
 * Factor orográfico ilustrativo: cuánto aumenta la lluvia por cada 1000 m de
 * altitud sobre el nivel del mar. La lluvia NO cae igual en todo el territorio:
 * las zonas altas (sierras, mesetas) reciben más precipitación por el ascenso
 * forzado del aire húmedo (efecto orográfico). Este coeficiente (8% por
 * 1000 m) es un supuesto simplificado y transparente, NO una medición real;
 * sirve para que la altitud influya en el resultado de forma identificable.
 */
export const ALTITUDE_FACTOR = 0.08; // +8% de lluvia por cada 1000 m de altitud

/**
 * Lluvia efectiva tras aplicar el ajuste por altitud (efecto orográfico).
 *   rain_efectiva = rain · (1 + ALTITUDE_FACTOR · altitud / 1000)
 * Con altitud = 0 m (nivel del mar) no hay ajuste, por lo que se conservan
 * intactos los valores del caso de estudio (Fonseca et al., 2023).
 */
export function effectiveRain(rain: number, altitude: number): number {
	// Si la altitud no viene definida (p. ej. llamadas sin el campo), se trata
	// como 0 m (nivel del mar) para conservar la compatibilidad con escenarios
	// que no incluyen la altitud.
	const alt = Number.isFinite(altitude) ? altitude : 0;
	return rain * (1 + (ALTITUDE_FACTOR * Math.max(0, alt)) / 1000);
}

/** Valores por defecto del caso de estudio (Fonseca et al., 2023).
 *  Altitud = 0 m (nivel del mar) para no alterar la referencia del artículo. */
export const defaults: Inputs = {
	rain: 1259,
	deviation: 218,
	area: 1989.2,
	rc: 0.88,
	roofType: 'concrete',
	roofShape: 'pitched', // Forma por defecto: rcMult = 1.00 (no altera la referencia)
	demand: 5862,
	tank: 60,
	exchange: 18,
	tariff: 25,
	manual: 0,
	altitude: 0,
};

/**
 * Función de costo semicontinua del tanque, en USD.
 *   C(S) = 12,462 + 33.3·S   si S < 81 m³
 *   C(S) = 23,157 + 27.3·S   si S ≥ 81 m³
 * Hay un salto (discontinuidad) en S = 81 m³ que el simulador marca en las
 * gráficas de elasticidad y eficiencia.
 */
export const cost = (s: number) => (s < 81 ? 12462 + 33.3 * s : 23157 + 27.3 * s);

/**
 * Motor principal: Monte Carlo de 500 años.
 *
 * Pasos:
 *  1. Generador pseudoaleatorio lineal congruencial (LCG) con semilla fija 2026,
 *     de modo que los resultados sean reproducibles.
 *  2. Por cada año: lluvia anual ~ Normal(μ, σ) truncada en ≥ 300 mm (Box-Muller).
 *  3. Reparte la lluvia anual en 365 días: cada día llueve con probabilidad 0.45
 *     y la profundidad es exponencial; luego se reescala para que la suma diaria
 *     coincida con el total anual muestreado.
 *  4. Captación diaria: q_i = rc · máx(0, d_i − 1) · A / 1000  (el "−1" es el
 *     primer desecho de 1 mm; A/1000 convierte mm·m² → m³).
 *  5. Balance diario: s_i = mín(S, máx(0, s_{i−1} + q_i − D_i));
 *     déficit Def_i = máx(0, D_i − (q_i + s_{i−1})).
 *  6. Eficiencia anual: Y = 1 − ΣDef_i / ΣD_i.
 *  7. Estadística: media, desviación, cuantiles 15/50/85 (seco/medio/húmedo),
 *     ajuste Beta por momentos, curva de optimización y elasticidad.
 */
/**
 * Coeficiente de escurrimiento efectivo: combina el material (rc) con la forma
 * del techo (rcMult). La forma por defecto (`pitched`) tiene rcMult = 1.00, así
 * que los resultados del caso de estudio se conservan intactos si no se cambia.
 *   rc_efectivo = rc_material · rcMult_forma
 */
export function effectiveRc(rc: number, roofShape: string): number {
	const mult = getRoofShape(roofShape).rcMult;
	return Math.max(0, Math.min(1, rc * mult));
}

export function simulate(p: Inputs) {
	// --- 0. Ajustes del sitio: altitud (orográfico) y forma del techo (rc) ---
	const rain = effectiveRain(p.rain, p.altitude);
	const rc = effectiveRc(p.rc, p.roofShape); // rc efectivo tras la forma del techo

	// --- 1. LCG determinista (semilla fija 2026) ---
	let seed = 2026;
	const rand = () => {
		seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
		return (seed + 0.5) / 4294967296;
	};

	// --- 2–4. Genera 500 años de captación diaria (m³/día) ---
	const years: number[][] = [];
	for (let y = 0; y < 500; y++) {
		// Lluvia anual ~ Normal(μ, σ) por Box-Muller, truncada en ≥ 300 mm.
		// μ = lluvia efectiva (ya ajustada por altitud).
		const annual = Math.max(
			300,
			rain + p.deviation * Math.sqrt(-2 * Math.log(rand())) * Math.cos(2 * Math.PI * rand()),
		);
		// Días de lluvia: probabilidad 0.45, profundidad exponencial (−ln(U)).
		const days = Array.from({ length: 365 }, () => (rand() < 0.45 ? -Math.log(rand()) : 0));
		const sum = days.reduce((a, b) => a + b, 0);
		// Reescala al total anual y aplica la fórmula de captación q_i con el rc efectivo.
		years.push(
			days.map((d) => rc * Math.max(0, (d * annual) / (sum || 1) - 1) * (p.area / 1000)),
		);
	}

	/**
	 * Evalúa la eficiencia anual Y para un tamaño de tanque S dado, recorriendo
	 * el balance diario de cada uno de los 500 años. Devuelve el arreglo de 500
	 * eficiencias (sin ordenar).
	 */
	const evaluate = (s: number) =>
		years.map((days) => {
			let stored = 0; // s_{i-1}, tanque vacío al iniciar cada año
			let deficit = 0; // ΣDef_i
			const demand = p.demand / 365; // D_i, demanda diaria constante
			for (const q of days) {
				// Def_i = máx(0, D_i − (q_i + s_{i−1}))
				deficit += Math.max(0, demand - q - stored);
				// s_i = mín(S, máx(0, s_{i−1} + q_i − D_i))
				stored = Math.min(s, Math.max(0, stored + q - demand));
			}
			// Y = 1 − ΣDef_i / ΣD_i  (ΣD_i = demanda anual)
			return Math.max(0, 1 - deficit / p.demand);
		});

	// --- 6. Estadística de las 500 eficiencias para el tanque elegido ---
	const values = evaluate(p.tank).sort((a, b) => a - b);
	const mean = values.reduce((a, b) => a + b, 0) / 500;
	const variance = values.reduce((a, b) => a + (b - mean) ** 2, 0) / 500;
	// Cuantil por interpolación lineal sobre las 500 eficiencias ordenadas.
	const quantile = (q: number) => {
		const i = q * 499;
		return values[Math.floor(i)] * (1 - (i % 1)) + values[Math.ceil(i)] * (i % 1);
	};

	// --- 7. Curva de optimización: barrido de S de 5 a 200 m³, paso 5 ---
	const curve = Array.from({ length: 40 }, (_, i) => {
		const s = (i + 1) * 5;
		return { s, y: evaluate(s).reduce((a, b) => a + b, 0) / 500, c: cost(s), e: NaN };
	});
	// Elasticidad e(S) = (ΔY/Y) / (ΔC/C) entre puntos consecutivos.
	for (let i = 1; i < curve.length; i++) {
		const a = curve[i - 1];
		const b = curve[i];
		b.e = a.y > 0 ? (b.y - a.y) / a.y / ((b.c - a.c) / a.c) : NaN;
	}
	// Óptimo por elasticidad: primer S donde e ≤ 1 (dejar de crecer conviene).
	const optimum = curve.find((v) => Number.isFinite(v.e) && v.e <= 1)?.s;

	// Elasticidad del intervalo de 5 m³ más cercano al tanque elegido.
	const nearby = curve[Math.max(1, Math.min(39, Math.round(p.tank / 5) - 1))];

	// --- Economía ---
	// Inversión: manual si el usuario la sobrescribe; si no, C(S) en MXN.
	const investment = p.manual > 0 ? p.manual : cost(p.tank) * p.exchange;
	// Ahorro anual = Ȳ · demanda · tarifa evitada.
	const saving = mean * p.demand * p.tariff;
	// Recuperación simple = inversión / ahorro (sin descuento ni mantenimiento).
	const payback = saving > 0 ? investment / saving : Infinity;

	// --- Ajuste Beta por momentos ---
	// factor = ȳ(1−ȳ)/var − 1; solo válido si var > 0.
	const factor = variance > 0 ? (mean * (1 - mean)) / variance - 1 : NaN;
	// α = ȳ · factor ; β = (1 − ȳ) · factor  (solo si factor > 0).
	const alpha = factor > 0 ? mean * factor : NaN;
	const beta = factor > 0 ? (1 - mean) * factor : NaN;

	return {
		values, // 500 eficiencias ordenadas (para el histograma)
		mean, // eficiencia media
		sd: Math.sqrt(variance), // desviación estándar
		dry: quantile(0.15), // año seco (P15)
		median: quantile(0.5), // año medio (P50)
		wet: quantile(0.85), // año húmedo (P85)
		alpha, // parámetro α de la Beta
		beta, // parámetro β de la Beta
		curve, // barrido S → {y, c, e}
		optimum, // tamaño óptimo por elasticidad (m³)
		elasticity: nearby.e, // elasticidad del tanque elegido
		investment, // inversión (MXN)
		saving, // ahorro anual (MXN)
		payback, // recuperación (años)
		effectiveRain: rain, // lluvia efectiva tras ajuste por altitud (mm/año)
	};
}

export type Results = ReturnType<typeof simulate>;

/** Formatea una fracción 0–1 como porcentaje con un decimal. */
export const percent = (n: number) => (n * 100).toFixed(1) + '%';

/** Formatea un monto en pesos mexicanos (MXN) sin decimales. */
export const money = (n: number) =>
	new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(n);

/** Punto diario del año representativo (para la escena animada y gráficas). */
export type DayPoint = {
	day: number; // día del año (1–365)
	rain: number; // lluvia diaria (mm)
	capture: number; // captación diaria q_i (m³)
	demand: number; // demanda diaria D_i (m³)
	stored: number; // nivel del tanque s_i (m³)
	deficit: number; // déficit del día (m³)
	overflow: number; // agua desbordada (m³)
};

/**
 * Año representativo: un solo año sintético usando la lluvia media (sin
 * desviación) y la misma semilla 2026. Sirve para animar la escena y dibujar
 * las gráficas diarias/mensuales con valores "típicos" coherentes con el motor.
 */
export function representativeYear(p: Inputs): DayPoint[] {
	// Lluvia efectiva tras ajuste por altitud (efecto orográfico).
	const effRain = effectiveRain(p.rain, p.altitude);
	// rc efectivo tras aplicar el multiplicador de la forma del techo.
	const rc = effectiveRc(p.rc, p.roofShape);
	let seed = 2026;
	const rand = () => {
		seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
		return (seed + 0.5) / 4294967296;
	};
	// Lluvia anual = media efectiva (sin variabilidad), truncada en ≥ 300 mm.
	const annual = Math.max(300, effRain);
	// Días de lluvia con probabilidad 0.45 y profundidad exponencial.
	const raw = Array.from({ length: 365 }, () => (rand() < 0.45 ? -Math.log(rand()) : 0));
	const sum = raw.reduce((a, b) => a + b, 0) || 1;
	// Reescala al total anual → lluvia diaria en mm.
	const rain = raw.map((d) => (d * annual) / sum);
	const demand = p.demand / 365; // demanda diaria constante
	const out: DayPoint[] = [];
	let stored = 0; // tanque vacío al iniciar el año
	for (let i = 0; i < 365; i++) {
		// q_i = rc_efectivo · máx(0, d_i − 1) · A / 1000
		const q = rc * Math.max(0, rain[i] - 1) * (p.area / 1000);
		const avail = stored + q; // agua disponible antes del consumo
		const deficit = Math.max(0, demand - avail); // lo que falta del tanque
		const after = Math.max(0, avail - demand); // sobrante tras el consumo
		const overflow = Math.max(0, after - p.tank); // excedente que se derrama
		stored = Math.min(p.tank, after); // s_i = mín(S, sobrante)
		out.push({ day: i + 1, rain: rain[i], capture: q, demand, stored, deficit, overflow });
	}
	return out;
}

/** Punto mensual agregado del año representativo (para gráficas de barras). */
export type MonthPoint = { m: string; captured: number; demanded: number; rain: number };

/**
 * Agrega el año representativo en 12 meses: captado, demandado y lluvia total.
 * Usa los días reales de cada mes (año no bisiesto: febrero = 28 días).
 */
export function monthlyData(p: Inputs): MonthPoint[] {
	const days = representativeYear(p);
	const names = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
	const dim = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]; // días por mes
	const months = names.map((n) => ({ m: n, captured: 0, demanded: 0, rain: 0 }));
	let mi = 0; // índice de mes actual
	let dc = 0; // contador de días dentro del mes
	for (const d of days) {
		months[mi].captured += d.capture;
		months[mi].demanded += d.demand;
		months[mi].rain += d.rain;
		dc++;
		if (dc >= dim[mi]) {
			dc = 0;
			mi++;
		}
	}
	return months;
}
