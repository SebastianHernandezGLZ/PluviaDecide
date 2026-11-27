import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export function SiteHeader() {
 const [open, setOpen] = useState(false);
 const close = () => setOpen(false);
 return <header className="site-header">
  <a className="brand" href="#inicio" onClick={close}><span>PLUVIA<span className="brand-gold">DECIDE</span><small>UAEMéx · CIENCIA ABIERTA</small></span></a>
  <button className="menu-toggle" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
  <nav className={open ? 'nav open' : 'nav'} aria-label="Navegación principal">
   <a href="#reto" onClick={close}>El reto</a><a href="#escena" onClick={close}>La escena</a><a href="#calculo" onClick={close}>Metodología</a><a href="#mapas" onClick={close}>Mapas</a><a href="#experimentos" onClick={close}>Experimentos</a>
   <details className="nav-more"><summary>Explorar <span>⌄</span></summary><div><a href="#casos" onClick={close}>Casos demo</a><a href="#estados" onClick={close}>Estados</a><a href="#juego" onClick={close}>Minijuego</a><a href="#ciencia" onClick={close}>Ciencia abierta</a><a href="#galeria" onClick={close}>Galería</a><a href="#faq" onClick={close}>Preguntas frecuentes</a></div></details>
   <a className="nav-cta" href="#simulador" onClick={close}>Simular <ArrowUpRight size={15} /></a>
  </nav>
 </header>;
}
