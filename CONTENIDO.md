# Inventario de contenido — mordwave.com

Copia exacta del contenido del sitio en `main` (commit `d9d2574`), tomada el 1 de diciembre de 2026 antes del rediseño.
El rediseño **no puede quitar ni cambiar** nada de lo que está aquí. Las ideas para mejorar textos están al final, en
"Sugerencias", y no se aplican sin aprobación.

Fuentes: `src/data/site.ts`, `src/data/pricing.ts`, `src/components/*.astro`, `src/layouts/Layout.astro`, `src/pages/404.astro`.

---

## 0. Datos globales

| Dato | Valor |
|---|---|
| Nombre | MordWave |
| URL | https://www.mordwave.com |
| Correo | contacto@mordwave.com *(antes mordewave@gmail.com; ver "Cambios aprobados")* |
| WhatsApp (número) | 56983960591 (se muestra como **+56 9 8396 0591**) |
| Instagram | @mordwaves → https://instagram.com/mordwaves |
| Ubicación | Chillán, Ñuble — atendemos todo Chile |
| Mensaje por defecto de WhatsApp | "Hola, vi MordWave y me gustaría cotizar un proyecto web." |

Formato de los enlaces de WhatsApp: `https://wa.me/56983960591?text=<mensaje codificado>`.

### Menú de navegación (header y footer)
1. Inicio → `#inicio`
2. Servicios y precios → `#servicios`
3. Proyectos → `#proyectos`
4. Cómo trabajamos → `#proceso`
5. Equipo → `#equipo`
6. Preguntas → `#faq`
7. Contacto → `#contacto`

Botón del header: **Cotizar ↗** (WhatsApp, mensaje por defecto).
Enlace para saltar al contenido (accesibilidad): "Saltar al contenido".

### SEO y vista previa al compartir
- Título: `Diseño de páginas web y landing pages en Chile | MordWave`
- Descripción: `Diseñamos páginas web, landing pages y reservas online para pymes y emprendedores de todo Chile, desde Chillán. Precios claros y sin permanencia.`
- Imagen OG: `/og-1200x630.png` (1200×630), alt: "MordWave: páginas web y landing pages en Chile"
- Datos estructurados: `ProfessionalService` (Chillán, Ñuble, CL; correo, teléfono, Instagram, rango de precios, fundadores y catálogo de servicios con precios), `WebSite` y `FAQPage` en la home.
- `theme-color` #0b0a16, sitemap, canonical, favicon.

---

## 1. Hero (`#inicio`)

- ~~Etiqueta del panel: **Desarrollo web · Digital**~~ — *quitada a pedido (1 dic 2026, ver "Cambios aprobados")*
- ~~Tarjeta de ejemplo 1: **Reserva confirmada** — Mar 12 · 15:00~~ — *quitada a pedido*
- ~~Tarjeta de ejemplo 2: **Google Calendar** — Sincronizado~~ — *quitada a pedido*
- Antetítulo: **Estudio web · Chillán, Chile**
- Titular: **Del primer boceto a tu web funcionando.** (la parte "web funcionando." va destacada)
- Descripción: "Creamos landing pages, sitios web y reservas online conectadas a Google Calendar, para emprendimientos y pymes que quieren verse profesionales y recibir clientes desde el primer día."
- Botones:
  - **Cotizar mi proyecto ↗** → WhatsApp (mensaje por defecto)
  - **Ver proyecto demo** → `#proyectos`
- 3 datos clave:
  1. **Desde $119.990** — IVA incluido
  2. **3 ingenieros** — Informáticos, trato directo
  3. **< 24 horas** — Para responderte

---

## 2. Servicios y precios (`#servicios`)

- Antetítulo: **Servicios y precios**
- Título: **Elige tu web. Precios claros.**
- Bajada: "Tres opciones según lo que necesitas. Todos los precios incluyen IVA."

### 2.1 Landing Esencial — desde $119.990
- Resumen: "Una página para presentar tu negocio y recibir contactos."
- Destacados: Una sola página con todo lo importante · WhatsApp, formulario y redes · Preparada para aparecer en Google
- Tamaños (Secciones):

| Tamaño | Secciones | Precio |
|---|---|---|
| S | Hasta 5 | $119.990 |
| M | Hasta 7 | $169.990 |
| L | Hasta 9 | $219.990 |

- Incluye:
  - Diseño adaptado a tu marca, que se ve bien en celular y computador
  - Botón de WhatsApp, formulario de contacto y enlaces a tus redes
  - Preparada para aparecer en Google (títulos, descripciones y alta en Google)
  - Publicación en tu dominio (tunegocio.cl) y aviso de privacidad
  - Primer mes del plan Soporte incluido
- **1 ronda de correcciones · Listo en 5 a 7 días hábiles\***
- Botón **Cotizar ↗** → WhatsApp: "Hola MordWave, quiero cotizar una Landing Esencial."

### 2.2 Landing + Agenda — desde $169.990
- Resumen: "Tu landing con agenda en línea para que tus clientes reserven solos."
- Destacados: Todo lo de la Landing Esencial · Tus clientes reservan desde tu web · Conectada a tu Google Calendar u otra agenda
- Tamaños (Secciones):

| Tamaño | Secciones | Precio |
|---|---|---|
| S | Hasta 5 | $169.990 |
| M | Hasta 7 | $219.990 |
| L | Hasta 9 | $269.990 |

- "Todo lo de la Landing Esencial, más:"
  - Agenda en línea dentro de tu web, para reservar sin salir de ella
  - Usamos tu agenda actual (Google Calendar u otra) o te ayudamos a crear una
  - Configuramos tus servicios, su duración y tus horarios
  - Probamos una reserva completa antes de publicar
- **2 rondas de correcciones · Listo en 7 a 10 días hábiles\***
- Nota: "Profesional o calendario adicional: $24.990 cada uno."
- Botón **Cotizar ↗** → WhatsApp: "Hola MordWave, quiero cotizar una Landing + Agenda."

### 2.3 Sitio web — desde $299.990
- Resumen: "Varias páginas para empresas y servicios profesionales."
- Destacados: 4, 6 u 8 páginas · Diseño personalizado para tu marca · Cada página preparada para Google
- Tamaños (Páginas):

| Tamaño | Páginas | Precio |
|---|---|---|
| S | 4 | $299.990 |
| M | 6 | $399.990 |
| L | 8 | $499.990 |

- Incluye:
  - Diseño personalizado para tu marca, adaptado a celular y computador
  - Páginas independientes, cada una con hasta 5 secciones
  - Botón de WhatsApp, formulario de contacto y redes
  - Cada página preparada para aparecer en Google
  - Publicación en tu dominio (tunegocio.cl) y aviso de privacidad
  - Primer mes del plan Soporte incluido
- **2 rondas de correcciones · Listo en 10 a 15 días hábiles\***
- Nota: "Página adicional: $49.990."
- Botón **Cotizar ↗** → WhatsApp: "Hola MordWave, quiero cotizar un sitio web."

Nota al pie: "\* Desde que recibimos todo el contenido. Una sección es un bloque de la página, como portada, servicios, galería o contacto."

Cada tarjeta trae una maqueta animada (landing que hace scroll, calendario con reserva, sitio con pestañas Inicio / Servicios / Nosotros / Contacto y URL `tunegocio.cl/…`). Botón para expandir: "Ver tamaños y qué incluye".

### 2.4 Complementos y extras (desplegable "Complementos y extras")

**Para el sitio web**

| Complemento | Precio |
|---|---|
| Agenda en línea (para el sitio web) | $49.990 |
| Blog o noticias que puedes actualizar tú | $99.990 |
| Catálogo de productos sin carrito (hasta 30) | $79.990 |
| Segundo idioma | 40% del desarrollo |
| Traspaso de contenido desde tu sitio anterior | desde $49.990 |

**Para cualquier producto**

| Extra | Precio |
|---|---|
| Redacción de textos (landing completa) | $39.990 |
| Redacción de textos (por página del sitio web) | $19.990 |
| Ficha de Google Business Profile (aparecer en Google Maps) | $24.990 |
| Configuración de correo corporativo (la licencia la contratas tú) | $24.990 |
| Ronda de correcciones adicional | $19.990 |
| Entrega express (la mitad del plazo) | +30% |

### 2.5 Planes para mantener tu web (`#planes`)
- Título: **Planes para mantener tu web**
- Texto: "Tu primer mes de Soporte viene incluido con cualquier web. Después eliges si sigues, sin permanencia mínima."
- Selector: **Mensual** / **Anual** (con etiqueta "2 meses gratis")

| Plan | Mensual | Anual | Incluye |
|---|---|---|---|
| **Base** | $9.990/mes | $99.900/año | Tu web en línea con candado de seguridad (hosting y SSL) · Revisamos que esté siempre funcionando · Copias de seguridad y actualizaciones · Ayuda con tu dominio · Cambios cuando los necesites, a $9.990 cada uno |
| **Soporte** — *Recomendado* | $19.990/mes | $199.900/año | Todo lo del plan Base · 2 cambios al mes incluidos · Respuesta en hasta 3 días hábiles |
| **Plus** | $34.990/mes | $349.900/año | Todo lo del plan Soporte · Hasta 5 cambios o 2 horas de trabajo al mes · Respuesta en 1 a 2 días hábiles · Informe de visitas cada 3 meses y una mejora para Google |

- Texto bajo los planes: "¿Sin plan mensual? Te entregamos tu web y una guía para publicarla en tu cuenta (traspaso $29.990). Cada proyecto se formaliza con una cotización y un contrato."

### 2.6 Llamado final
- **¿No sabes cuál elegir?**
- "Agenda una reunión sin costo y te enviamos una cotización con el tamaño y los extras que necesitas."
- Botón **Agendar reunión ↗** → WhatsApp: "Hola MordWave, quiero agendar una reunión para cotizar mi web."

---

## 3. Proyectos (`#proyectos`)

- Antetítulo: **Proyectos**
- Título: **Mira lo que podemos construir para ti.**
- Bajada: "Un demo funcionando, para que veas cómo se siente una de nuestras webs antes de empezar."
- Proyecto demo:
  - Captura: `src/assets/demo-tattoo.jpg`, alt "Vista del demo: landing de un estudio de body modification", dentro de una ventana de navegador con la URL `landing-tatto-calendar.vercel.app` y el aviso "Abrir demo ↗"
  - Etiqueta flotante: **En vivo**
  - Tipo: **Demo · Landing + reservas**
  - Nombre: **Estudio de body modification**
  - Texto: "Landing oscura y elegante para un estudio de piercings y modificación corporal. Muestra materiales, galería y preguntas frecuentes, y permite reservar una cita desde la misma página."
  - Botón **Ver demo en vivo ↗** → https://landing-tatto-calendar.vercel.app

---

## 4. Cómo trabajamos (`#proceso`)

- Antetítulo: **Cómo trabajamos**
- Título: **De la idea a tu web publicada.**
- Bajada: "Todo queda por escrito desde el inicio: qué se entrega, cuánto cuesta y cuándo pagas cada parte."

1. **Reunión y cotización** — "Conversamos lo que necesitas y te enviamos una cotización con el tamaño y los extras. El proyecto se formaliza con un contrato."
2. **Contenido** — "Con el 50% inicial comenzamos. Completas un formulario breve y nos envías logo, textos, fotos y datos. Si no tienes textos, podemos redactarlos."
3. **Diseño y revisión** — "Te mostramos el sitio en una dirección de prueba y nos envías tus observaciones. Cada ronda de correcciones es el conjunto de comentarios que envías de una vez."
4. **Publicación** — "Al aprobar el sitio pagas el 50% restante. Conectamos tu dominio, publicamos y comienza tu mes de soporte incluido."

---

## 5. Equipo (`#equipo`)

- Antetítulo: **Equipo de trabajo**
- Título: **Tres ingenieros detrás de tu web.**
- Bajada: "MordWave es un estudio de diseño y desarrollo web nacido en Ñuble. Hablas directo con quienes construyen tu web."

| Foto | Nombre | Cargo | Estudios | Descripción |
|---|---|---|---|---|
| `equipo/Walter.jpeg` | **Walter Sáez** | Jefe de proyecto | Ingeniero Informático · Desarrollo web | Es tu contacto principal: lidera las reuniones, ordena los plazos y se asegura de que la web cumpla lo que tu negocio necesita. |
| `equipo/Carlos.jpeg` | **Carlos Yáñez** | Líder técnico | Ingeniero Informático · Arquitectura y Desarrollo de Software | Lidera las decisiones tecnológicas de MordWave, definiendo arquitecturas, herramientas y estándares de desarrollo para crear soluciones digitales seguras, escalables y de calidad. |
| `equipo/Bastian.jpeg` | **Bastian Nuñez** | Analista QA · Control de calidad | Ingeniero Informático · Control de calidad | Se encarga de verificar la calidad de cada proyecto, realizando pruebas, detectando errores y asegurando que cada sitio web funcione correctamente en distintos dispositivos antes de su entrega. |

Texto alternativo de las fotos: "Foto de {nombre}".

---

## 6. Preguntas frecuentes (`#faq`)

- Antetítulo: **Preguntas frecuentes**
- Título: **Antes de comenzar.**
- Bajada: "Si tienes otra duda, escríbenos y te respondemos en menos de 24 horas."
- La primera pregunta parte abierta.

1. **¿Quién compra el dominio?** — "Tú. Se registra a tu nombre y lo pagas directo al registrador; un .cl cuesta cerca de $10.000 al año. Te ayudamos a elegirlo, hacemos toda la configuración técnica y te avisamos antes de que venza."
2. **¿El sitio es mío?** — "Sí. Tu marca, textos e imágenes siempre son tuyos, y al pagar el desarrollo completo puedes usar el diseño y el código de tu sitio sin plazo. Si dejas de trabajar con nosotros, te entregamos tu sitio y los accesos que te correspondan."
3. **¿Qué cuenta como un cambio en los planes?** — "Actualizar un texto, una imagen, un precio, un horario, un enlace o un dato de contacto que ya existe. Una sección, página o función nueva se cotiza aparte, siempre con presupuesto antes."
4. **¿Qué necesito tener para empezar?** — "Tu logo, fotos, textos, precios y datos de contacto. Si no tienes textos, podemos redactarlos. La creación de logo e identidad de marca no está incluida."
5. **¿Trabajan con clientes de todo Chile?** — "Sí. Estamos en Chillán, Ñuble, y hacemos las reuniones por videollamada con negocios de todo el país."

---

## 7. Contacto (`#contacto`)

- Antetítulo: **Contacto**
- Título: **Hablemos de tu proyecto.**
- Bajada: "Cuéntanos qué necesita tu negocio y agendamos la reunión de inicio."
- Estado: "Respondemos en menos de 24 horas"
- Canales:
  - **WhatsApp** — +56 9 8396 0591 → WhatsApp (mensaje por defecto), pestaña nueva
  - **Email** — contacto@mordwave.com → `mailto:`
  - **Instagram** — @mordwaves → https://instagram.com/mordwaves, pestaña nueva
- Ubicación: "Chillán, Ñuble — atendemos todo Chile"

### Formulario (no usa servidor: arma el mensaje y abre WhatsApp)
| Campo | Tipo | Obligatorio | Placeholder |
|---|---|---|---|
| Nombre (`nombre`) | texto, autocomplete `name` | Sí | Tu nombre |
| Negocio (opcional) (`negocio`) | texto | No | Ej: Estudio Luna |
| ¿Qué necesitas? (`servicio`) | opción única: Landing page · Sitio web · Reservas online · No estoy seguro | Sí | — |
| Cuéntanos brevemente (opcional) (`mensaje`) | texto largo, 4 filas | No | ¿A qué se dedica tu negocio y qué te gustaría lograr? |

- Botón: **Enviar por WhatsApp** (verde WhatsApp)
- Nota bajo el botón: "Se abrirá WhatsApp con tu mensaje listo para enviar. Revisa nuestra política de privacidad." ("política de privacidad" enlaza a `/privacidad`)
- Después de enviar: "¡Listo! Revisa la pestaña de WhatsApp y presiona enviar. Te respondemos en menos de 24 horas."
- Mensaje que se arma (una línea por dato, se omiten los vacíos):
  ```
  Hola MordWave, soy {nombre o "…"}.
  Negocio: {negocio}
  Me interesa: {servicio}

  {mensaje}
  ```
- Se abre `https://wa.me/56983960591?text=…` en una pestaña nueva.

---

## 8. Footer

- Logo + **MordWave**
- "Landing pages y webs con reservas para negocios que quieren crecer en digital."
- Íconos: WhatsApp, Instagram, Email
- **Navegación**: los 7 enlaces del menú
- **Contacto**: +56 9 8396 0591 (WhatsApp) · contacto@mordwave.com · @mordwaves · Chillán, Ñuble — atendemos todo Chile
- "© {año actual} MordWave. Todos los derechos reservados."
- "Hecho en Chillán, Chile"
- Enlaces "Política de privacidad" → `/privacidad` y "Cookies" (vuelve a mostrar el aviso de cookies)
- "Volver arriba ↑" → `#inicio`

### Botón flotante de WhatsApp
- **Cotizar** (verde, abajo a la derecha), aria-label "Cotizar por WhatsApp", mensaje por defecto.
- Se esconde cuando están en pantalla el hero, Contacto o el footer.

---

## 9. Página 404

- Título de la pestaña: "Página no encontrada | MordWave" (noindex)
- **404** — **Esta página se fue de órbita.**
- "El enlace que seguiste no existe o cambió de lugar. Vuelve al inicio y sigue explorando."
- Botón **Volver al inicio ↗** → `/`

---

## Cambios aprobados por el cliente

Cambios de contenido pedidos explícitamente durante el rediseño (rama `rediseno-21st`):

1. **1 dic 2026 — Hero:** se quitó la ventana de ejemplo con la agenda y sus tarjetas flotantes. Con ella salen
   del sitio "Desarrollo web · Digital", "Reserva confirmada — Mar 12 · 15:00" y "Google Calendar — Sincronizado".
   El resto del hero (antetítulo, titular, descripción, botones y los 3 datos clave) se mantiene igual.
2. **1 dic 2026 — "Recomendado":** solo el plan de mantención **Soporte** lleva la etiqueta, igual que en `main`.
   Landing Esencial no la lleva (la había agregado el rediseño y se quitó).
3. **1 dic 2026 — Botón flotante de WhatsApp:** texto oscuro sobre verde (contraste 7,3:1) y, en celular, solo el ícono.
   El texto "Cotizar" se mantiene como nombre accesible y el enlace no cambia.
4. **7 dic 2026 — Correo:** `mordewave@gmail.com` se reemplaza por `contacto@mordwave.com` en todo el sitio
   (enlaces, textos visibles, footer y datos para Google).
5. **7 dic 2026 — Privacidad y cookies:** nueva página `/privacidad`; aviso de cookies de Google Analytics en todas
   las páginas; enlaces "Política de privacidad" y "Cookies" en el footer; la nota del formulario agrega
   "Revisa nuestra política de privacidad."
6. **7 dic 2026 — Nombre:** "Walter Saez" pasa a escribirse **"Walter Sáez"** (con tilde) en Equipo y en la
   política de privacidad.

## Sugerencias de texto (NO aplicadas)

Ideas para revisar. Ninguna se aplicó; el sitio mantiene los textos de arriba.

1. **Cargo de Bastian**: en el código dice `'Analista QA · Control de calidad '`, con un espacio al final. No se nota en pantalla, pero se puede limpiar.
2. **Plazos de respuesta**: el hero y la FAQ prometen "< 24 horas" para responder, y el plan Soporte dice "Respuesta en hasta 3 días hábiles". Son cosas distintas (primer contacto y cambios del plan), pero un cliente podría confundirlas. Podría decir, por ejemplo, "Cambios listos en hasta 3 días hábiles".
3. **"Desarrollo web · Digital"** (etiqueta del panel del hero): "Digital" no agrega mucho. Una alternativa: "Desarrollo web · Reservas online".
4. **"Ver proyecto demo"**: el botón lleva a la sección Proyectos y no abre el demo directamente. "Ver demo" o "Ver proyecto" sería igual de claro.
5. **URL del demo**: `landing-tatto-calendar.vercel.app` tiene "tatto" en vez de "tattoo". Es la URL real del proyecto, así que no se puede cambiar solo en el sitio; si se renombra el proyecto en Vercel, conviene actualizarla.
