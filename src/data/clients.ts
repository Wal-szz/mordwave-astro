// Sitios hechos para clientes. Se muestran en la sección Clientes (Clients.astro).
// `built`: lo que construimos en ese sitio (se muestra como etiquetas).
import type { ImageMetadata } from 'astro';
import resguard from '../assets/clientes/resguard.png';
import gema from '../assets/clientes/gema.png';

export type Client = {
  id: string;
  name: string;
  sector: string;
  text: string;
  built: string[];
  url: string;
  host: string;
  img: ImageMetadata;
  alt: string;
};

export const clients: Client[] = [
  {
    id: 'resguard',
    name: 'Resguard',
    sector: 'Seguridad y videovigilancia',
    text: 'Empresa de cámaras de seguridad con instalación profesional para hogares, negocios y espacios productivos.',
    built: ['Catálogo con precios', 'Cotizador en línea', 'Contacto por WhatsApp'],
    url: 'https://resguard.cl',
    host: 'resguard.cl',
    img: resguard,
    alt: 'Portada de Resguard: «Protege lo que importa», soluciones de videovigilancia',
  },
  {
    id: 'gema',
    name: 'GEMA Projects',
    sector: 'Consultoría en gestión',
    text: 'Consultora que ayuda a empresas e instituciones a convertir su estrategia en proyectos claros y medibles.',
    built: ['Método GEMA interactivo', 'Biblioteca de recursos', 'Agenda de reuniones'],
    url: 'https://gemaprojects.com',
    host: 'gemaprojects.com',
    img: gema,
    alt: 'Portada de GEMA Projects: «Transformamos organizaciones mediante estrategia»',
  },
];
