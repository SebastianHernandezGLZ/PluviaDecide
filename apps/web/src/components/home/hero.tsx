import { ArrowDown } from 'lucide-react';
import { AnimatedNumber } from '@/components/animated-number';

// Imagen limpia (sin texto «Deedé tuia» ni marcas) que ocupa toda la primera sección.
const HERO_IMAGE = 'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/640659a3-04c1-4590-9411-43a0703a499c.png';
const HERO_SRCSET = 'https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/640659a3-04c1-4590-9411-43a0703a499c.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/640659a3-04c1-4590-9411-43a0703a499c.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/640659a3-04c1-4590-9411-43a0703a499c.png?width=1024 1024w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/640659a3-04c1-4590-9411-43a0703a499c.png?width=1600 1600w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/640659a3-04c1-4590-9411-43a0703a499c.png 1920w';

export function Hero() {
 return <>
  <section className="hero editorial-hero editorial-hero-fullbleed" id="inicio">
   <img className="editorial-hero-image" src={HERO_IMAGE} srcSet={HERO_SRCSET} sizes="100vw" alt="Sistema de captación de lluvia junto a una casa, visto a través de ventanas" fetchPriority="high" />
   <div className="editorial-hero-shade" aria-hidden="true" />
   <div className="editorial-hero-content">
    <p className="editorial-kicker">Ciencia abierta · Agua para el futuro</p>
    <h1>Decide con evidencia<br />cuánta agua de lluvia<br />puedes captar.</h1>
    <p className="editorial-intro">Explora la viabilidad de la captación pluvial y descubre cómo cada gota puede transformar nuestras decisiones.</p>
    <a className="editorial-button" href="#simulador">Explorar el simulador <ArrowDown size={15} /></a>
   </div>
   <div className="editorial-bottom">
    <span className="editorial-index">01 / PLUVIADECIDE UAEMéx</span>
    <div className="editorial-stats" aria-label="Datos del caso de estudio">
     <div><strong><AnimatedNumber value={1259} /> <small>mm</small></strong><span>Lluvia media anual</span></div>
     <div><strong><AnimatedNumber value={96} /><small>%</small></strong><span>Demanda en sanitarios</span></div>
     <div><strong><AnimatedNumber value={53} /><small>%</small></strong><span>Menos tamaño con optimización</span></div>
    </div>
    <a href="#reto" className="editorial-scroll">Descubre más <ArrowDown size={14} /></a>
   </div>
  </section>
  <section id="reto" className="section challenge">
   <div><span className="eyebrow">02 / EL PROBLEMA</span><h2>La lluvia no ocurre<br />en promedios.</h2><p>Decidir con promedios de lluvia y balances simples puede llevar a tanques sobredimensionados o insuficientes. La variabilidad importa, tanto como el costo.</p></div>
   <blockquote><span>LA PREGUNTA RETO</span>¿Cómo podríamos integrar datos climáticos, de demanda, almacenamiento y costos en una herramienta probabilística accesible, de manera que los responsables de infraestructura universitaria y municipal tomen mejores decisiones?</blockquote>
  </section>
 </>;
}
