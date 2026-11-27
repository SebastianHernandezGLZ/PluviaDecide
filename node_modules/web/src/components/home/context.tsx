import { Droplets, Leaf, Coins, ShieldCheck } from 'lucide-react';
import { TiltCard } from '@/components/tilt-card';
import { Reveal } from '@/components/reveal';

/**
 * Sección "¿Por qué captar lluvia?" — banda visual de contexto con fotografía.
 * Se coloca entre el reto y el simulador para dar peso visual al propósito del
 * proyecto antes de la herramienta interactiva. No realiza cálculos.
 */
const ROOFTOP_IMG =
	'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/7b6b15fb-deb3-4a7a-aad9-1a9ca22d9cc8.png';
const ROOFTOP_SRCSET =
	'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/7b6b15fb-deb3-4a7a-aad9-1a9ca22d9cc8.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/7b6b15fb-deb3-4a7a-aad9-1a9ca22d9cc8.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/7b6b15fb-deb3-4a7a-aad9-1a9ca22d9cc8.png?width=1024 1024w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/7b6b15fb-deb3-4a7a-aad9-1a9ca22d9cc8.png 1344w';
const ISO_IMG =
	'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/d551a48e-111f-4bce-aa17-52250ac9c5dd.png';
const ISO_SRCSET =
	'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/d551a48e-111f-4bce-aa17-52250ac9c5dd.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/d551a48e-111f-4bce-aa17-52250ac9c5dd.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/d551a48e-111f-4bce-aa17-52250ac9c5dd.png 1216w';

const BENEFITS = [
	{
		icon: Droplets,
		title: 'Seguridad hídrica',
		text: 'Cada metro cúbico de lluvia captado es un metro cúbico que no se extrae del acuífero ni de la red pública.',
	},
	{
		icon: Coins,
		title: 'Ahorro económico',
		text: 'El agua de lluvia cubre usos no potables —sanitarios, riego, lavado— y reduce la factura de servicios.',
	},
	{
		icon: Leaf,
		title: 'Sustentabilidad',
		text: 'Aprovecha un recurso que cae de forma gratuita sobre techos y patios, reduciendo la huella hídrica.',
	},
	{
		icon: ShieldCheck,
		title: 'Resiliencia climática',
		text: 'Un tanque bien dimensionado amortigua los años secos y los eventos de lluvia intensa.',
	},
];

export function Context() {
	return (
		<section id="por-que" className="section context-section">
			<Reveal className="context-media-reveal">
				<TiltCard max={7} scale={1.02} className="context-tilt">
					<div className="context-media">
						<img
							src={ROOFTOP_IMG}
							srcSet={ROOFTOP_SRCSET}
							sizes="(min-width: 1024px) 50vw, 100vw"
							alt="Sistema de captación pluvial en la azotea de un edificio universitario: canaletas y bajantes que conducen el agua de lluvia hacia un tanque de almacenamiento verde."
							loading="lazy"
							className="context-photo"
						/>
						<div className="context-badge">
							<span>Estado de México</span>
							<strong>Captación pluvial real</strong>
						</div>
					</div>
				</TiltCard>
				<img
					src={ISO_IMG}
					srcSet={ISO_SRCSET}
					sizes="(min-width: 1024px) 22vw, 40vw"
					alt="Ilustración 3D isométrica de una casa con sistema de captación pluvial: techo verde, canaletas y tanque translúcido."
					loading="lazy"
					className="context-iso"
				/>
			</Reveal>
			<div className="context-copy">
				<span className="eyebrow">02.5 / ¿POR QUÉ CAPTAR LLUVIA?</span>
				<h2>Cada gota cuenta. Cada decisión, también.</h2>
				<p>
					La captación de lluvia es una estrategia sencilla y comprobada: el agua que cae sobre
					techos y azoteas se conduce por canaletas hacia un tanque, y de ahí se destina a usos
					no potables. Decidir bien el tamaño del tanque —ni demasiado grande ni demasiado
					chico— es justo lo que este simulador ayuda a explorar.
				</p>
				<div className="benefits-grid">
					{BENEFITS.map((b) => (
						<article key={b.title}>
							<b.icon size={22} />
							<strong>{b.title}</strong>
							<p>{b.text}</p>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
