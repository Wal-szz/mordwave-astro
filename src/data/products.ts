// Productos de MordWave. Se muestran en la sección Productos (Products.astro).
// `interest` es la opción que queda marcada en el formulario de Contacto al usar el botón de la tarjeta.
import type { ImageMetadata } from 'astro';
import nubleVital from '../assets/productos/nublevital.png';

export type ProductStatus = 'live' | 'soon' | 'dev';

export type Product = {
  id: string;
  name: string;
  status: ProductStatus;
  tag: string;
  text: string;
  points?: string[];
  cta: string;
  /** Enlace externo (producto en línea). Sin url, el botón lleva a la lista de espera. */
  url?: string;
  host?: string;
  interest?: string;
  img?: ImageMetadata;
  alt?: string;
};

export const products: Product[] = [
  {
    id: 'nuble-vital',
    name: 'Ñuble Vital',
    status: 'live',
    tag: 'En línea · Gratis',
    text: 'Clima, radiación UV, calidad del aire y sismos para las 21 comunas de la Región de Ñuble, con recomendaciones simples para el día a día. Sin publicidad, sin registro y sin seguimiento.',
    cta: 'Visitar nublevital.cl',
    url: 'https://nublevital.cl',
    host: 'nublevital.cl',
    img: nubleVital,
    alt: 'Portada de Ñuble Vital con el clima de Chillán, radiación UV, humedad, viento y lluvia',
  },
  {
    id: 'resward',
    name: 'Resward',
    status: 'soon',
    tag: 'Próximamente',
    text: 'Estamos dando los últimos toques a Resward. Muy pronto podrás conocerlo aquí.',
    cta: 'Avísame cuando esté listo',
    interest: 'Resward',
  },
  {
    id: 'agenda-tienda',
    name: 'Sistema de gestión: agenda + tienda en línea',
    status: 'dev',
    tag: 'En desarrollo',
    text: 'Un sistema para que negocios y profesionales gestionen sus reservas y vendan en línea desde un solo lugar.',
    points: [
      'Agenda en línea para que tus clientes reserven solos',
      'Tienda en línea con catálogo y pedidos',
      'Todo en un mismo panel',
    ],
    cta: 'Quiero probarlo primero',
    interest: 'Sistema de agenda y tienda en línea',
  },
];
