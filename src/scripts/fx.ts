// Efectos de interacción compartidos por toda la web. Todo es opcional: sin JavaScript el sitio se ve completo.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

// 0. Enlaces internos (#seccion) que siempre llegan a su sección.
// Si algo cambia de alto mientras se desplaza (una pregunta que se abre, la tipografía que termina
// de cargar), al terminar el recorrido se revisa la posición y se corrige.
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  if (!a || a.target === '_blank' || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
  const id = decodeURIComponent(a.hash.slice(1));
  const target = id ? document.getElementById(id) : null;
  if (!target) return;
  e.preventDefault();
  history.pushState(null, '', `#${id}`);
  // Respeta el scroll-margin-top de la sección (espacio para el menú fijo)
  const offset = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const go = (behavior: ScrollBehavior) => scrollTo({ top: target.getBoundingClientRect().top + scrollY - offset, behavior });
  go(reduce ? 'auto' : 'smooth');
  let done = false;
  const check = () => {
    if (done) return;
    done = true;
    if (Math.abs(target.getBoundingClientRect().top - offset) > 4) go('auto');
  };
  addEventListener('scrollend', check, { once: true });
  setTimeout(check, 1600); // por si el navegador no tiene el evento scrollend
});

// 1. Aparición al entrar en pantalla (fundido + desenfoque, ver .reveal en global.css)
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-visible');
      io.unobserve(e.target);
    }
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

if (!reduce && finePointer) {
  // 2. Luz que sigue al mouse dentro de las tarjetas (.card.spot)
  document.addEventListener(
    'pointermove',
    (e) => {
      const card = (e.target as Element).closest?.<HTMLElement>('.card.spot');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    },
    { passive: true }
  );

  // 3. Tarjetas del equipo: el reflejo de la foto se mueve según la posición del mouse
  //    (patrón "Glow Cards" de 21st). Va de -1 a 1 respecto del centro de cada tarjeta.
  const glowCards = [...document.querySelectorAll<HTMLElement>('[data-glow]')];
  if (glowCards.length) {
    let raf = 0;
    document.addEventListener(
      'pointermove',
      (e) => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          for (const card of glowCards) {
            const r = card.getBoundingClientRect();
            const x = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
            const y = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
            card.style.setProperty('--gx', Math.max(-1.5, Math.min(1.5, x)).toFixed(3));
            card.style.setProperty('--gy', Math.max(-1.5, Math.min(1.5, y)).toFixed(3));
          }
        });
      },
      { passive: true }
    );
  }
}

// 3b. Anillo de luz de lo recomendado: gira solo mientras está en pantalla
if (!reduce) {
  const ringIO = new IntersectionObserver((entries) => {
    for (const e of entries) e.target.classList.toggle('is-playing', e.isIntersecting);
  });
  document.querySelectorAll('.glow-border[data-fx]').forEach((el) => ringIO.observe(el));
}

// 3c. Carruseles de celular (.snap-carousel): el mismo comportamiento para planes, mantención y equipo.
//     [data-carousel] contiene la fila ([data-track]) y la caja de puntos ([data-dots]).
//     Un punto por tarjeta; el activo es la tarjeta más cerca del centro; tocar un punto centra su tarjeta.
//     data-start="1" hace que el carrusel parta mostrando esa tarjeta (Mantención parte en Soporte).
//     Los puntos se ocultan cuando todo cabe en pantalla (escritorio).
//     Funciona también si la fila está dentro de una isla de React: solo toca su posición de scroll
//     y la caja de puntos, que está fuera de la isla.
document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((root) => {
  const track = root.querySelector<HTMLElement>('[data-track]');
  const dotsBox = root.querySelector<HTMLElement>('[data-dots]');
  if (!track || !dotsBox) return;
  const slides = [...track.children] as HTMLElement[];
  const name = (el: HTMLElement, i: number) =>
    el.querySelector('h3, h4')?.textContent?.trim() || `Tarjeta ${i + 1}`;
  // Desplazamiento que deja la tarjeta i centrada en la fila
  const centerOf = (el: HTMLElement) => {
    const t = track.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return track.scrollLeft + (r.left - t.left) - (t.width - r.width) / 2;
  };
  const go = (el: HTMLElement, smooth = true) =>
    track.scrollTo({ left: centerOf(el), behavior: smooth && !reduce ? 'smooth' : 'auto' });

  dotsBox.setAttribute('role', 'group');
  dotsBox.setAttribute('aria-label', 'Elegir tarjeta');
  const dots = slides.map((el, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'dot';
    b.setAttribute('aria-label', `Ver ${name(el, i)} (${i + 1} de ${slides.length})`);
    b.addEventListener('click', () => go(el));
    dotsBox.appendChild(b);
    return b;
  });
  const update = () => {
    const overflow = track.scrollWidth > track.clientWidth + 2;
    dotsBox.hidden = !overflow;
    if (!overflow) return;
    const t = track.getBoundingClientRect();
    const mid = t.left + t.width / 2;
    let best = 0, dist = Infinity;
    slides.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - mid);
      if (d < dist) { dist = d; best = i; }
    });
    dots.forEach((d, i) => d.setAttribute('aria-current', String(i === best)));
  };
  // Tarjeta inicial
  const start = slides[Number(root.dataset.start ?? 0)] ?? slides[0];
  if (track.scrollWidth > track.clientWidth + 2) go(start, false);
  let raf = 0;
  track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
  // Al girar el celular o cambiar el ancho, mantiene centrada la tarjeta activa
  // (la barra de direcciones del celular también dispara "resize", pero sin cambiar el ancho)
  let lastW = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth !== lastW) {
      lastW = innerWidth;
      const active = slides[dots.findIndex((d) => d.getAttribute('aria-current') === 'true')] ?? start;
      if (track.scrollWidth > track.clientWidth + 2) go(active, false);
    }
    update();
  });
  update();
});

// 4. Precios que cuentan al aparecer ([data-count="119990"]). El HTML ya trae el valor final,
//    así que sin JavaScript o con movimiento reducido se ve el número correcto.
const clp = (n: number) => '$' + n.toLocaleString('es-CL');
const countIO = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target as HTMLElement;
      countIO.unobserve(el);
      const end = Number(el.dataset.count);
      const t0 = performance.now();
      const dur = 1100;
      const tick = (t: number) => {
        const p = Math.min((t - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = clp(p < 1 ? Math.round((end * eased) / 10) * 10 : end);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  },
  { threshold: 0.6 }
);
if (!reduce) document.querySelectorAll('[data-count]').forEach((el) => countIO.observe(el));
