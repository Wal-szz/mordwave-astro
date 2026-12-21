// Sitios hechos para clientes. Se muestran en la sección Clientes (Clients.astro).
import type { ImageMetadata } from 'astro';
import resguard from '../assets/clientes/resguard.png';
import gema from '../assets/clientes/gema.png';

export type Client = { id: string; name: string; kind: string; text: string; url: string; host: string; img: ImageMetadata; alt: string };

export const clients: Client[] = [
  {
    id: 'resguard',
    name: 'Resguard Security Services',
    kind: 'Seguridad · Catálogo y cotizador',
    text: 'Empresa de cámaras de seguridad y videovigilancia para hogares, negocios y espacios productivos. Su sitio reúne el catálogo de cámaras y kits con precios, un cotizador en línea y contacto directo por WhatsApp.',
    url: 'https://resguard.cl',
    host: 'resguard.cl',
    img: resguard,
    alt: 'Portada de Resguard: «Protege lo que importa», soluciones de videovigilancia',
  },
  {
    id: 'gema',
    name: 'GEMA Projects',
    kind: 'Consultoría · Sitio corporativo',
    text: 'Consultora en gestión de proyectos y planificación estratégica para empresas e instituciones. Su sitio presenta el Método GEMA (Gobernar, Ejecutar, Medir, Actuar), sus servicios, casos y recursos, y permite agendar una reunión o pedir un diagnóstico gratuito.',
    url: 'https://gema-projects.pages.dev',
    host: 'gema-projects.pages.dev',
    img: gema,
    alt: 'Portada de GEMA Projects: «Transformamos organizaciones mediante estrategia»',
  },
];
