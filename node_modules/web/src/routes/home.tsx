import { useState, useEffect } from 'react';
import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { Hero } from '@/components/home/hero';
import { Context } from '@/components/home/context';
import { Simulator } from '@/components/home/simulator';
import { Science } from '@/components/home/science';
import { Gallery } from '@/components/home/gallery';
import { Faq } from '@/components/home/faq';
import { MiniGame } from '@/components/home/mini-game';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:'PluviaDecide UAEMéx: simulador probabilístico de captación pluvial',description:'Explora la viabilidad técnico-económica de la captación de lluvia con 500 años simulados. Prototipo abierto de captación pluvial.',image:'/social.svg',jsonLd:[{'@type':'WebSite',name:'PluviaDecide UAEMéx'},{'@type':'Organization',name:'PluviaDecide UAEMéx',description:'Prototipo de la Facultad de Ingeniería, UAEMéx. Responsable científico: Dr. David Joaquín Delgado Hernández.'}]});}
function FloatingButton(){const [show,setShow]=useState(false);useEffect(()=>{const f=()=>setShow(window.scrollY>700);f();window.addEventListener('scroll',f,{passive:true});return()=>window.removeEventListener('scroll',f);},[]);return show?<a className="floating-cta" href="#simulador">Ir al simulador ↑</a>:null;}
export default function HomePage(){return <main><Hero/><Context/><Simulator/><Science/><Gallery/><MiniGame/><Faq/><FloatingButton/></main>;}
