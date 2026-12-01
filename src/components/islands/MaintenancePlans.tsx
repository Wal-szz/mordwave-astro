// Planes de mantención con selector Mensual / Anual. Basado en "Pricing Toggle" (21st.dev/@sarmaasis):
// el indicador se desliza entre las dos opciones y cada dígito del precio gira hasta su nuevo valor.
// Adaptado a pesos chilenos ($9.990 → $99.900, con punto de miles) y con radios nativos (flechas del
// teclado y lectores de pantalla funcionan sin código extra). Respeta "reducir movimiento".
// Isla de React (client:visible). Sin JavaScript se ven los precios mensuales, igual que antes.
import { useEffect, useId, useRef, useState } from 'react';
import { clp } from '../../data/pricing';

type Plan = { name: string; monthly: number; yearly: number; recommended?: boolean; features: string[] };
type Period = 'monthly' | 'yearly';

/** Un dígito que gira hasta su valor en vez de cambiar de golpe. */
function Digit({ value }: { value: number }) {
  return (
    <span className="relative inline-block h-[1em] w-[0.6em] overflow-hidden leading-none">
      <span
        className="absolute inset-x-0 top-0 flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{ transform: `translateY(${-value * 10}%)` }}
      >
        {Array.from({ length: 10 }, (_, d) => (
          <span key={d} className="block h-[1em] text-center leading-none">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

function Price({ value }: { value: number }) {
  const text = clp(value); // "$19.990"
  const chars = text.split('');
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex items-baseline text-[36px] font-semibold leading-none tracking-tight tabular-nums">
        {chars.map((c, i) => {
          const key = chars.length - i; // se alinean desde la derecha
          return /\d/.test(c) ? <Digit key={key} value={Number(c)} /> : <span key={key}>{c}</span>;
        })}
      </span>
    </>
  );
}

export default function MaintenancePlans({ plans, title, text }: { plans: Plan[]; title: string; text: string }) {
  const uid = useId();
  const [period, setPeriod] = useState<Period>('monthly');
  const yearly = period === 'yearly';
  const root = useRef<HTMLDivElement>(null);

  // Anillo de luz del plan recomendado: gira solo en pantalla y sin "reducir movimiento"
  useEffect(() => {
    const ring = root.current?.querySelector('.glow-border');
    if (!ring || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => ring.classList.toggle('is-playing', !!e?.isIntersecting));
    io.observe(ring);
    return () => io.disconnect();
  }, []);

  // Si alguien tocó una opción antes de que la isla se activara, el radio nativo ya quedó marcado:
  // se respeta esa elección en vez de perderla.
  useEffect(() => {
    const checked = root.current?.querySelector<HTMLInputElement>('input[type=radio]:checked');
    if (checked && checked.value !== period) setPeriod(checked.value as Period);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={root}>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-6 md:mb-8">
        <div>
          <h3 className="text-[clamp(24px,3vw,32px)] font-semibold">{title}</h3>
          <p className="mt-2 max-w-[54ch] text-muted">{text}</p>
        </div>
      <fieldset>
        <legend className="sr-only">Forma de pago</legend>
        <div className="relative inline-grid grid-cols-2 rounded-full border border-line-strong bg-surface p-1 text-[14px]">
          <span
            aria-hidden="true"
            className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-accent-strong transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{ transform: yearly ? 'translateX(100%)' : 'translateX(0)' }}
          />
          {(
            [
              ['monthly', 'Mensual'],
              ['yearly', 'Anual'],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className="relative z-10 cursor-pointer">
              <input
                type="radio"
                name={`${uid}-period`}
                value={value}
                checked={period === value}
                onChange={() => setPeriod(value)}
                className="peer sr-only"
              />
              <span className="flex min-h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 font-medium text-muted transition-colors peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lavender">
                {label}
                {value === 'yearly' && (
                  <em className={'not-italic text-[12px] font-semibold ' + (yearly ? 'text-white' : 'text-ok')}>2 meses gratis</em>
                )}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      </div>

      {/* Celular: carrusel común (.snap-carousel, global.css); los puntos y el arranque en Soporte los pone
          fx.ts desde fuera de la isla. Desde 768px, grilla de 3 columnas. */}
      <div className="snap-carousel md:grid md:grid-cols-3 md:gap-4" data-track aria-label="Planes de mantención" tabIndex={0}>
        {plans.map((pl) => {
          const card = (
          <article
            key={pl.name}
            className={
              'card spot relative flex flex-col p-6 ' +
              (pl.recommended ? 'edge !border-accent/60 bg-linear-to-b from-accent/10 to-transparent to-60% shadow-[0_24px_60px_-30px_color-mix(in_oklab,var(--color-accent-strong)_70%,transparent)]' : '')
            }
          >
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-[19px] font-semibold">{pl.name}</h4>
              {pl.recommended && <span className="rec-badge">Recomendado</span>}
            </div>
            <p className="mb-5 mt-3 flex items-baseline gap-1.5">
              <Price value={yearly ? pl.yearly : pl.monthly} />
              <span className="text-muted">{yearly ? '/año' : '/mes'}</span>
            </p>
            <ul className="checks border-t border-line pt-5">
              {pl.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </article>
          );
          return pl.recommended ? (
            <div key={pl.name} className="glow-border">{card}</div>
          ) : (
            card
          );
        })}
      </div>
    </div>
  );
}
