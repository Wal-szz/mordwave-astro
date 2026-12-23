// Datos de contacto y textos compartidos. Cambia aquí y se actualiza en toda la web.
export const site = {
  name: 'MordWave',
  url: 'https://www.mordwave.com',
  email: 'contacto@mordwave.com',
  whatsapp: '56983960591',
  instagram: 'mordwaves',
  location: 'Chillán, Ñuble',
};

export const waLink = (text = 'Hola MordWave, vi su página y quería escribirles.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#comunidad', label: 'Comunidad' },
  { href: '#clientes', label: 'Clientes' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#equipo', label: 'Equipo' },
  { href: '#faq', label: 'Preguntas' },
  { href: '#contacto', label: 'Contacto' },
];

// Opciones de "¿Qué te interesa?" en el formulario de Contacto. Botones con data-interest
// marcan una de ellas al llevar a la lista de espera (data-interest con el mismo texto).
export const interests = [
  'Resward',
  'Sistema de agenda y tienda en línea',
  'Tengo una idea o necesidad',
  'Solo quiero saludar',
] as const;
