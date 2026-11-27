const FAQS = [
	{
		q: '¿El agua de lluvia es potable?',
		a: 'No directamente. En este simulador el agua de lluvia se destina a usos no potables: sanitarios, riego y lavado de patios o autos. Para consumo humano requeriría un tratamiento y desinfección específica que aquí no se modela.',
	},
	{
		q: '¿Cuánto cuesta un tanque?',
		a: 'El simulador usa una función de costo semicontinua (en USD, convertida a MXN con un tipo de cambio editable): C(S) = 12,462 + 33.3·S para S < 81 m³, y C(S) = 23,157 + 27.3·S para S ≥ 81 m³. Puedes sobrescribir el monto con una cotización real.',
	},
	{
		q: '¿Qué significa "eficiencia volumétrica"?',
		a: 'Es la fracción de la demanda anual de agua no potable que se logra cubrir con lluvia captada. Un 80% significa que cuatro de cada cinco metros cúbicos demandados salieron del tanque en lugar de la red pública.',
	},
	{
		q: '¿Por qué importa el año seco o el húmedo?',
		a: 'La lluvia varía mucho de un año a otro. El percentil 15 (año seco) y el 85 (año húmedo) muestran los escenarios extremos: un tanque que basta en un año húmedo puede quedarse corto en uno seco. Decidir solo con el promedio oculta ese riesgo.',
	},
	{
		q: '¿Esto reemplaza un estudio técnico?',
		a: 'No. Es una herramienta demostrativa para explorar escenarios. Los valores precargados son ilustrativos y provienen de un caso publicado (Fonseca et al., 2023). Un proyecto real necesita un estudio hidrológico y financiero específico del sitio.',
	},
];

export function Faq() {
	return (
		<section id="faq" className="section faq-section">
			<div className="section-heading">
				<span className="eyebrow">10 / PREGUNTAS FRECUENTES</span>
				<h2>Dudas comunes, respuestas claras.</h2>
			</div>
			<div className="faq-list">
				{FAQS.map((f) => (
					<details key={f.q}>
						<summary>{f.q}<b>+</b></summary>
						<p>{f.a}</p>
					</details>
				))}
			</div>
		</section>
	);
}
