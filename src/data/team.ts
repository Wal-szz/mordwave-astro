// Equipo de MordWave. Se muestra en la sección Equipo y los nombres se usan como "founder" en los datos
// estructurados (Layout.astro), así se escriben igual en ambos lados.
import type { ImageMetadata } from 'astro';
import Walter from '../assets/equipo/Walter.jpeg';
import Carlos from '../assets/equipo/Carlos.jpeg';
import Bastian from '../assets/equipo/Bastian.jpeg';

// Fotos: guárdalas en src/assets/equipo/ (ej: Luis.jpeg) e impórtalas aquí, por ejemplo:
//   import Luis from '../assets/equipo/Luis.jpeg';
// y luego pon `photo: Luis` en la persona. Sin foto se muestra un círculo con su inicial.
// Sin `role` se muestra "Rol por definir"; `studies` y `bio` son opcionales.
export type Member = { id: string; name: string; role?: string; studies?: string; bio?: string; photo?: ImageMetadata };

export const team: Member[] = [
  {
    id: 'walter',
    photo: Walter,
    name: 'Walter Sáez',
    role: 'Jefe de proyectos',
    studies: 'Ingeniero Informático · Desarrollo web',
    bio: 'Coordina cada producto: ordena prioridades y plazos, y se asegura de que cada sistema responda a una necesidad real.',
  },
  {
    id: 'carlos',
    photo: Carlos,
    name: 'Carlos Yáñez',
    role: 'Líder técnico',
    studies: 'Ingeniero Informático · Arquitectura y Desarrollo de Software',
    bio: 'Lidera las decisiones tecnológicas de MordWave, definiendo arquitecturas, herramientas y estándares de desarrollo para crear soluciones digitales seguras, escalables y de calidad.',
  },
  {
    id: 'bastian',
    photo: Bastian,
    name: 'Bastián Núñez',
    role: 'Analista QA',
    studies: 'Ingeniero Informático · Control de calidad',
    bio: 'Verifica la calidad de cada producto: hace pruebas, detecta errores y se asegura de que cada sistema funcione bien en distintos dispositivos antes de publicarlo.',
  },
  {
    // Pendiente: apellido, rol y foto de Luis
    id: 'luis',
    name: 'Luis',
  },
];
