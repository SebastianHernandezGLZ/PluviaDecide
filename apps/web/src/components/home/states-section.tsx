/**
 * Sección "Estados de México: la altitud y la lluvia" (sección 06.5).
 * Muestra cómo la altitud sobre el nivel del mar cambia la lluvia efectiva por
 * efecto orográfico, con fotografías de distintos paisajes del país. Cada tarjeta
 * permite cargar su escenario (lluvia + altitud) en el simulador.
 *
 * No recalcula la física: usa `effectiveRain()` del motor para mostrar la lluvia
 * efectiva de cada estado de forma transparente. Los valores de lluvia y altitud
 * son referenciales e ilustrativos, no mediciones oficiales.
 */
import { Mountain, MapPin, ArrowDownToLine } from 'lucide-react';
import { effectiveRain, type Inputs } from '@/lib/simulation';
import { TiltCard } from '@/components/tilt-card';
import { Reveal } from '@/components/reveal';

type StateInfo = {
	name: string;
	region: string;
	altitude: number; // altitud sobre el nivel del mar (m)
	rain: number; // precipitación media anual de referencia (mm)
	img: string;
	srcset: string;
	alt: string;
	note: string;
};

const STATES: StateInfo[] = [
	{
		name: 'Veracruz',
		region: 'Costa tropical',
		altitude: 20,
		rain: 1500,
		img: 'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/91263875-a650-4380-9631-1cd5b80ec54a.png',
		srcset:
			'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/91263875-a650-4380-9631-1cd5b80ec54a.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/91263875-a650-4380-9631-1cd5b80ec54a.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/91263875-a650-4380-9631-1cd5b80ec54a.png 1024w',
		alt: 'Paisaje tropical costero de Veracruz con vegetación verde y un tinaco de captación pluvial junto a una palmera bajo lluvia intensa.',
		note: 'Baja altitud y lluvia abundante: la captación es muy favorable casi todo el año.',
	},
	{
		name: 'Estado de México',
		region: 'Valle alto (Toluca)',
		altitude: 2680,
		rain: 800,
		img: 'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/003faf90-bcff-4969-b685-64beb966c99b.png',
		srcset:
			'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/003faf90-bcff-4969-b685-64beb966c99b.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/003faf90-bcff-4969-b685-64beb966c99b.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/003faf90-bcff-4969-b685-64beb966c99b.png 1024w',
		alt: 'Valle alto cerca de Toluca con pinos, el Nevado de Toluca al fondo y un edificio universitario con tanque verde de captación pluvial.',
		note: 'Gran altitud: el efecto orográfico aumenta la lluvia respecto a la costa, pese a menos precipitación base.',
	},
	{
		name: 'Sonora',
		region: 'Desierto',
		altitude: 500,
		rain: 350,
		img: 'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/aa3442c7-d71c-42af-8a33-0c239c750c3d.png',
		srcset:
			'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/aa3442c7-d71c-42af-8a33-0c239c750c3d.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/aa3442c7-d71c-42af-8a33-0c239c750c3d.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/aa3442c7-d71c-42af-8a33-0c239c750c3d.png 1024w',
		alt: 'Paisaje desértico de Sonora con cactáceas, tierra seca y un tinaco de almacenamiento junto a una casa de adobe bajo sol intenso.',
		note: 'Poca lluvia y baja altitud: la captación apenas cubre una fracción de la demanda.',
	},
	{
		name: 'Chiapas',
		region: 'Sierra y bosque de niebla',
		altitude: 2200,
		rain: 2000,
		img: 'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/2bb1b1fa-0390-419d-b91d-d5a94f77fc3b.png',
		srcset:
			'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/2bb1b1fa-0390-419d-b91d-d5a94f77fc3b.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/2bb1b1fa-0390-419d-b91d-d5a94f77fc3b.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/2bb1b1fa-0390-419d-b91d-d5a94f77fc3b.png 1024w',
		alt: 'Bosque de niebla montañoso en Chiapas con niebla sobre montañas verdes y un edificio comunitario con sistema de captación pluvial.',
		note: 'Lluvia muy alta y sierra: la altitud multiplica aún más una precipitación ya abundante.',
	},
	{
		name: 'Baja California Sur',
		region: 'Costa árida',
		altitude: 200,
		rain: 150,
		img: 'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/2e7bec50-a74d-4280-b3a3-b3abc01fff4f.png',
		srcset:
			'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/2e7bec50-a74d-4280-b3a3-b3abc01fff4f.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/2e7bec50-a74d-4280-b3a3-b3abc01fff4f.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/2e7bec50-a74d-4280-b3a3-b3abc01fff4f.png 1024w',
		alt: 'Paisaje costero árido de Baja California Sur con vegetación seca, cactáceas y una casa con tinaco cerca del mar.',
		note: 'La región más seca del país: la captación pluvial requiere tanques grandes y demanda modesta.',
	},
];

export function StatesSection({
	p,
	setP,
}: {
	p: Inputs;
	setP: React.Dispatch<React.SetStateAction<Inputs>>;
}) {
	const load = (s: StateInfo) => {
		// Carga la lluvia y altitud del estado, conservando el resto del escenario.
		setP((prev) => ({ ...prev, rain: s.rain, altitude: s.altitude }));
		document.getElementById('simulador')?.scrollIntoView({ behavior: 'smooth' });
	};

	return (
		<section id="estados" className="section states-section">
			<div className="section-heading">
				<span className="eyebrow">06.5 / ALTITUD Y LLUVIA EN MÉXICO</span>
				<h2>No llueve igual en todo el país.</h2>
				<p>
					La <b>altitud sobre el nivel del mar</b> es un factor clave: al elevarse el aire húmedo
					sobre las montañas se enfría y condensa, aumentando la lluvia (efecto orográfico). Por
					eso la costa y la sierra reciben precipitaciones muy distintas. El simulador ajusta la
					lluvia efectiva con un factor orográfico ilustrativo de <b>+8% por cada 1000 m</b>.
				</p>
			</div>

			<div className="states-grid">
				{STATES.map((s, i) => {
					const eff = effectiveRain(s.rain, s.altitude);
					const delta = eff - s.rain;
					return (
						<Reveal key={s.name} className="state-reveal" delay={i * 70}>
							<TiltCard max={8} scale={1.02} className="state-tilt">
								<article className="state-card">
									<img
										src={s.img}
										srcSet={s.srcset}
										sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
										alt={s.alt}
										loading="lazy"
										className="state-photo"
									/>
									<div className="state-body">
										<header>
											<h3>{s.name}</h3>
											<span className="state-region">{s.region}</span>
										</header>
										<div className="state-facts">
											<span><Mountain size={14} /> {s.altitude.toLocaleString('es-MX')} m</span>
											<span><MapPin size={14} /> {s.rain} mm base</span>
										</div>
										<p className="state-eff">
											Lluvia efectiva: <b>{eff.toFixed(0)} mm</b>
											{delta > 0.5 && <small> (+{delta.toFixed(0)} por altitud)</small>}
										</p>
										<p className="state-note">{s.note}</p>
										<button className="state-load" onClick={() => load(s)}>
											<ArrowDownToLine size={15} /> Cargar en el simulador
										</button>
									</div>
								</article>
							</TiltCard>
						</Reveal>
					);
				})}
			</div>
			<p className="disclaimer">
				Valores de lluvia y altitud ilustrativos y referenciales, no mediciones oficiales. El factor
				orográfico (+8% por 1000 m) es un supuesto simplificado para que la altitud influya de forma
				transparente en el resultado.
			</p>
		</section>
	);
}
