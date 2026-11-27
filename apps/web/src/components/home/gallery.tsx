/**
 * Sección "Galería" — muestra fotografías reales de captación pluvial para
 * hacer la página más visual y atractiva. No realiza cálculos; solo presenta
 * imágenes con leyendas que refuerzan el propósito del proyecto.
 * Cada tarjeta tiene efecto tilt 3D y entrada al hacer scroll.
 */
import { TiltCard } from '@/components/tilt-card';
import { Reveal } from '@/components/reveal';
type Shot = {
	src: string;
	srcset: string;
	alt: string;
	caption: string;
	tag: string;
};

const SHOTS: Shot[] = [
	{
		src: 'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/ccce0c04-25fc-4713-8440-a317afd82d94.png',
		srcset:
			'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/ccce0c04-25fc-4713-8440-a317afd82d94.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/ccce0c04-25fc-4713-8440-a317afd82d94.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/ccce0c04-25fc-4713-8440-a317afd82d94.png?width=1024 1024w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/ccce0c04-25fc-4713-8440-a317afd82d94.png 1280w',
		alt: 'Gota de lluvia a punto de caer de una hoja verde con reflejos dorados.',
		caption: 'Cada gota es un recurso. La lluvia que cae sobre tu techo puede convertirse en agua útil.',
		tag: 'El recurso',
	},
	{
		src: 'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/aa7c31dd-c8c5-4a2a-aef2-3ec234794a69.png',
		srcset:
			'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/aa7c31dd-c8c5-4a2a-aef2-3ec234794a69.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/aa7c31dd-c8c5-4a2a-aef2-3ec234794a69.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/aa7c31dd-c8c5-4a2a-aef2-3ec234794a69.png?width=1024 1024w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/aa7c31dd-c8c5-4a2a-aef2-3ec234794a69.png 1280w',
		alt: 'Tanques de almacenamiento de agua verde y blanco instalados junto a un edificio escolar, conectados por bajantes.',
		caption: 'El almacenamiento: tanques que guardan la lluvia para los días sin precipitación.',
		tag: 'El almacenamiento',
	},
	{
		src: 'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/8758795a-a7d0-410d-8f82-5c95ad4afd0b.png',
		srcset:
			'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/8758795a-a7d0-410d-8f82-5c95ad4afd0b.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/8758795a-a7d0-410d-8f82-5c95ad4afd0b.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/8758795a-a7d0-410d-8f82-5c95ad4afd0b.png?width=1024 1024w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/8758795a-a7d0-410d-8f82-5c95ad4afd0b.png 1280w',
		alt: 'Huerto y jardineras regados con agua de lluvia mediante irrigación por goteo en un espacio comunitario.',
		caption: 'El uso: riego de jardines y huertos, sanitarios y lavado, todo con agua no potable.',
		tag: 'El uso',
	},
];

export function Gallery() {
	return (
		<section id="galeria" className="section gallery-section">
			<div className="section-heading">
				<span className="eyebrow">11 / GALERÍA</span>
				<h2>De la lluvia al uso: el ciclo completo.</h2>
				<p>
					El recorrido del agua de lluvia, desde que cae hasta que se aprovecha. Imágenes
					ilustrativas de sistemas reales de captación pluvial.
				</p>
			</div>
			<div className="gallery-grid">
				{SHOTS.map((s, i) => (
					<Reveal key={s.tag} className="gallery-reveal" delay={i * 90}>
						<TiltCard max={9} scale={1.02} className="gallery-tilt">
							<figure className="gallery-card">
								<img
									src={s.src}
									srcSet={s.srcset}
									sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
									alt={s.alt}
									loading="lazy"
									className="gallery-photo"
								/>
								<figcaption>
									<span>{s.tag}</span>
									<p>{s.caption}</p>
								</figcaption>
							</figure>
						</TiltCard>
					</Reveal>
				))}
			</div>
		</section>
	);
}
