// Equipo de MordWave. Se muestra en la sección Equipo y los nombres se usan como "founder" en los datos
// estructurados (Layout.astro), así se escriben igual en ambos lados.
import type { ImageMetadata } from 'astro';
import Walter from '../assets/equipo/Walter.jpeg';
import Carlos from '../assets/equipo/Carlos.jpeg';
import Bastian from '../assets/equipo/Bastian.jpeg';

// Fotos: guárdalas en src/assets/equipo/ (ej: walter.jpg) e impórtalas aquí, por ejemplo:
//   import walterFoto from '../assets/equipo/walter.jpg';
// y luego pon `photo: walterFoto` en la persona. Sin foto se muestra el ícono de MordWave.
export type Member = { id: string; name: string; role?: string; studies: string; bio: string; photo?: ImageMetadata };

export const team: Member[] = [
  {
    id: 'walter',
    photo: Walter,
    name: 'Walter Sáez',
    role: 'Jefe de proyecto',
    studies: 'Ingeniero Informático · Desarrollo web',
    bio: 'Es tu contacto principal: lidera las reuniones, ordena los plazos y se asegura de que la web cumpla lo que tu negocio necesita.',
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
    name: 'Bastian Nuñez',
    role: 'Analista QA · Control de calidad ',
    studies: 'Ingeniero Informático · Control de calidad',
    bio: 'Se encarga de verificar la calidad de cada proyecto, realizando pruebas, detectando errores y asegurando que cada sitio web funcione correctamente en distintos dispositivos antes de su entrega.',
  },
];
