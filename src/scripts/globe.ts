// Globo de líneas para Contacto. Basado en el "GlobeWireframe" de "Contact with Globe" (21st.dev/@scrollxui):
// proyección ortográfica con meridianos y contornos de países.
// Adaptado: dibuja en <canvas> con d3-geo (sin el paquete d3 completo), el mapa viene empaquetado
// (sin descargarlo de un CDN en cada visita), queda centrado en Chile con Chillán marcado y oscila suave.
// Se carga solo cuando la sección aparece en pantalla; con "reducir movimiento" queda quieto.
import { geoOrthographic, geoPath, geoGraticule10, geoDistance } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import world from 'world-atlas/countries-110m.json';

const CHILE_ID = '152';
const CHILLAN: [number, number] = [-72.1, -36.6]; // lon, lat
const BASE: [number, number, number] = [72, 26, 0]; // rotación que deja a Chile al frente

export function mountGlobe(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const topo = world as unknown as Topology<{ countries: GeometryCollection }>;
  const countries = feature(topo, topo.objects.countries) as FeatureCollection<Geometry>;
  const chile = countries.features.find((f) => String(f.id) === CHILE_ID) as Feature<Geometry> | undefined;
  const graticule = geoGraticule10();
  const sphere = { type: 'Sphere' } as const;

  // Colores tomados del tema (claro u oscuro); se vuelven a leer cuando cambia el tema
  const rgba = (hex: string, a: number) => {
    const h = hex.replace('#', '');
    const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
  };
  const readColors = () => {
    const css = getComputedStyle(document.documentElement);
    const v = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
    const fg = v('--color-fg', '#ededf3');
    const light = document.documentElement.dataset.theme === 'light' || (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: light)').matches);
    return {
      line: rgba(fg, light ? 0.38 : 0.32),
      grid: rgba(fg, light ? 0.1 : 0.08),
      rim: rgba(fg, light ? 0.45 : 0.4),
      chile: v('--color-accent', '#8b6cff'),
      dot: v('--color-lavender', '#d4ccff'),
      glow: light ? 'rgba(109, 79, 240, 0.12)' : 'rgba(139, 108, 255, 0.16)',
    };
  };
  let col = readColors();

  const projection = geoOrthographic().precision(0.3).clipAngle(90);
  const path = geoPath(projection, ctx);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let w = 0, h = 0, dpr = 1;
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const size = Math.min(w, h);
    projection.scale(size * 0.46).translate([w / 2, h / 2]);
  };

  const draw = (t: number) => {
    const sway = reduce ? 0 : Math.sin(t / 4200) * 22;
    projection.rotate([BASE[0] + sway, BASE[1], BASE[2]]);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // Resplandor detrás del globo
    const r = projection.scale();
    const g = ctx.createRadialGradient(w / 2, h / 2, r * 0.2, w / 2, h / 2, r * 1.15);
    g.addColorStop(0, col.glow);
    g.addColorStop(1, 'rgba(139, 108, 255, 0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(w / 2, h / 2, r * 1.15, 0, Math.PI * 2); ctx.fill();

    ctx.lineWidth = 1;
    ctx.strokeStyle = col.grid; ctx.beginPath(); path(graticule); ctx.stroke();
    ctx.lineWidth = 0.7;
    ctx.strokeStyle = col.line; ctx.beginPath(); path(countries); ctx.stroke();
    if (chile) {
      ctx.fillStyle = col.chile; ctx.globalAlpha = 0.85;
      ctx.beginPath(); path(chile); ctx.fill();
      ctx.globalAlpha = 1;
    }
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = col.rim; ctx.beginPath(); path(sphere); ctx.stroke();

    // Chillán, con un pulso
    const rot = projection.rotate();
    const visible = geoDistance(CHILLAN, [-rot[0], -rot[1]]) < Math.PI / 2;
    const p = projection(CHILLAN);
    if (visible && p) {
      const pulse = reduce ? 0 : (t / 1600) % 1;
      ctx.fillStyle = col.dot;
      ctx.beginPath(); ctx.arc(p[0], p[1], 3.5, 0, Math.PI * 2); ctx.fill();
      if (!reduce) {
        ctx.strokeStyle = col.dot; ctx.globalAlpha = 1 - pulse;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(p[0], p[1], 3.5 + pulse * 14, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
  };

  let raf = 0;
  let running = false;
  const loop = (t: number) => { draw(t); if (running) raf = requestAnimationFrame(loop); };
  const start = () => { if (running || reduce) return; running = true; raf = requestAnimationFrame(loop); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  resize();
  draw(0);
  const ro = new ResizeObserver(() => { resize(); draw(performance.now()); });
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => (e?.isIntersecting ? start() : stop()));
  io.observe(canvas);
  // Al cambiar de tema, toma los colores nuevos y redibuja
  const themeObs = new MutationObserver(() => { col = readColors(); draw(performance.now()); });
  themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  canvas.classList.add('ready');

  return () => { stop(); ro.disconnect(); io.disconnect(); themeObs.disconnect(); };
}
