/**
 * Catálogo de tipos de techo para el simulador PluviaDecide UAEMéx.
 *
 * Cada tipo de techo tiene un coeficiente de escurrimiento (rc) distinto: la
 * fracción de la lluvia que realmente escurre hacia el sistema de captación.
 * En la vida real, una lámina metálica lisa entrega casi toda el agua, mientras
 * que un techo verde (jardín) absorbe gran parte y apenas aporta escurrimiento.
 *
 * Los valores de rc son referenciales e ilustrativos, basados en la literatura
 * de captación pluvial (p. ej. Fonseca et al., 2023; Geraldi y Ghisi, 2019):
 *   - Azotea de concreto: rc ≈ 0.90 (superficie lisa e impermeable).
 *   - Lámina metálica:    rc ≈ 0.95 (la más lisa y rápida de escurrir).
 *   - Teja de barro:      rc ≈ 0.82 (porosidad y juntas que retienen agua).
 *   - Plaza empedrada:    rc ≈ 0.85 (juntas que absorben algo de agua).
 *   - Asfalto / pavimento: rc ≈ 0.80 (porosidad y textura rugosa).
 *   - Techo verde (jardín): rc ≈ 0.40 (el sustrato absorbe y evapora agua).
 *
 * El usuario también puede ajustar rc a mano en el Modo experto; en ese caso el
 * tipo de techo pasa a "Personalizado".
 */
export type RoofType = {
	/** Clave interna del tipo de techo. */
	key: string;
	/** Nombre legible en español. */
	name: string;
	/** Coeficiente de escurrimiento (0–1). */
	rc: number;
	/** Color de relleno para la ilustración SVG del techo. */
	color: string;
	/** Descripción corta de cómo influye en la captación. */
	note: string;
};

export const ROOF_TYPES: RoofType[] = [
	{
		key: 'concrete',
		name: 'Azotea de concreto',
		rc: 0.9,
		color: '#8a8a7a',
		note: 'Superficie lisa e impermeable: entrega casi toda el agua que cae.',
	},
	{
		key: 'metal',
		name: 'Lámina metálica',
		rc: 0.95,
		color: '#9aa4ad',
		note: 'La más lisa y rápida de escurrir: aprovecha hasta el 95% de la lluvia.',
	},
	{
		key: 'clay',
		name: 'Teja de barro',
		rc: 0.82,
		color: '#b56a3a',
		note: 'La porosidad y las juntas retienen parte del agua; capta algo menos.',
	},
	{
		key: 'cobblestone',
		name: 'Plaza empedrada',
		rc: 0.85,
		color: '#7a6b5a',
		note: 'Las juntas absorben algo de agua; escurrimiento intermedio.',
	},
	{
		key: 'asphalt',
		name: 'Asfalto / pavimento',
		rc: 0.8,
		color: '#4a4a4a',
		note: 'Textura rugosa y porosidad: capta un poco menos que el concreto.',
	},
	{
		key: 'green',
		name: 'Techo verde (jardín)',
		rc: 0.4,
		color: '#5a8a3a',
		note: 'El sustrato absorbe y evapora gran parte del agua: capta muy poco.',
	},
	{
		key: 'custom',
		name: 'Personalizado',
		rc: 0.88,
		color: '#4a5e2e',
		note: 'Ajusta el coeficiente de escurrimiento a mano en el Modo experto.',
	},
];

/** Busca un tipo de techo por su clave; devuelve el concreto por defecto. */
export function getRoofType(key: string): RoofType {
	return ROOF_TYPES.find((r) => r.key === key) ?? ROOF_TYPES[0];
}

/**
 * Catálogo de FORMAS de techo (independiente del material).
 *
 * La forma del techo cambia sobre todo cómo se dibuja en la escena animada,
 * pero también influye (de forma modesta e ilustrativa) en el escurrimiento:
 * un techo inclinado entrega el agua más rápido hacia la canaleta y pierde
 * menos por evaporación/estancamiento que un techo plano, donde el agua puede
 * formar charcos. El multiplicador `rcMult` se aplica sobre el coeficiente de
 * escurrimiento del material elegido:
 *
 *   rc_efectivo = rc_material · rcMult_forma
 *
 * El valor por defecto (`pitched`) tiene rcMult = 1.00, de modo que los
 * resultados del caso de estudio (Fonseca et al., 2023) se conservan intactos
 * cuando no se cambia la forma. Estos multiplicadores son supuestos
 * transparentes e ilustrativos, NO mediciones de campo.
 */
export type RoofShape = {
	/** Clave interna de la forma. */
	key: string;
	/** Nombre legible en español. */
	name: string;
	/** Multiplicador sobre el rc del material (1.00 = sin cambio). */
	rcMult: number;
	/** Descripción corta de cómo influye en la captación. */
	note: string;
};

export const ROOF_SHAPES: RoofShape[] = [
	{
		key: 'pitched',
		name: 'Inclinado (dos aguas)',
		rcMult: 1.0,
		note: 'Techo a dos vertientes: el agua escurre rápido hacia las canaletas. Caso de referencia.',
	},
	{
		key: 'flat',
		name: 'Plano',
		rcMult: 0.96,
		note: 'Techo plano: el agua puede estancarse y evaporarse un poco; capta algo menos.',
	},
	{
		key: 'single',
		name: 'Una vertiente',
		rcMult: 0.99,
		note: 'Techo de una sola pendiente: escurre hacia un solo lado; casi tan eficiente como el de dos aguas.',
	},
	{
		key: 'pyramid',
		name: 'Cuatro aguas',
		rcMult: 1.01,
		note: 'Techo piramidal (cuatro vertientes): desagua muy rápido en todas direcciones; capta ligeramente más.',
	},
];

/** Forma de techo por defecto (multiplicador 1.00: no altera la referencia). */
export const DEFAULT_ROOF_SHAPE = 'pitched';

/** Busca una forma de techo por su clave; devuelve la inclinada por defecto. */
export function getRoofShape(key: string): RoofShape {
	return ROOF_SHAPES.find((s) => s.key === key) ?? ROOF_SHAPES[0];
}
