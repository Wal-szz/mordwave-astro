// Detalle de los 3 productos: tamaños, precios, correcciones, plazo y qué incluye.
// Basado en "Dark Matrix Pricing Table" (21st.dev/@arihantcodes) y "Feature Comparison Table" (@olewandowski1).
//  - Escritorio (contenedor ≥ 768px): tabla comparativa con las 3 opciones lado a lado.
//  - Celular: vista compacta. Selector de opción; tamaños S/M/L como pestañas (cada una muestra su precio y
//    sus secciones o páginas); correcciones y plazo en una fila; "Qué incluye" en un acordeón cerrado.
// No se pierde ningún dato: solo cambia cómo se muestra. Sin dependencias; radios y <details> nativos.
// Isla de React (client:visible). Renderizada en el servidor: sin JavaScript se ve la primera opción y el tamaño S.
import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { Product } from '../../data/pricing';
import { clp } from '../../data/pricing';
import { waLink } from '../../data/site';

const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(' ');
const SIZES = ['S', 'M', 'L'] as const;

/** Vista compacta de un producto para celular */
function CompactPlan({ p, uid }: { p: Product; uid: string }) {
  const [size, setSize] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = p.sizes[size];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (size + step + p.sizes.length) % p.sizes.length;
    setSize(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="rounded-2xl border border-line bg-surface p-4">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[18px] font-semibold tracking-tight">{p.name}</h3>
        <p className="text-muted">
          <span className="text-[13px]">desde </span>
          <span className="font-semibold tabular-nums text-fg">{clp(p.from)}</span>
        </p>
      </div>

      {/* Tamaños como pestañas */}
      <div role="tablist" aria-label={`Tamaño de ${p.name}`} className="mt-4 grid grid-cols-3 gap-1 rounded-xl border border-line-strong bg-canvas p-1">
        {p.sizes.map((x, i) => (
          <button
            key={x.size}
            ref={(n) => { tabs.current[i] = n; }}
            type="button"
            role="tab"
            id={`${uid}-${p.id}-tab-${x.size}`}
            aria-selected={size === i}
            aria-controls={`${uid}-${p.id}-panel`}
            tabIndex={size === i ? 0 : -1}
            onClick={() => setSize(i)}
            onKeyDown={onKey}
            className={cx(
              'min-h-10 rounded-lg text-[14px] font-semibold transition-colors',
              size === i ? 'bg-accent-strong text-white' : 'text-muted hover:text-fg',
            )}
          >
            Tamaño {x.size}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${uid}-${p.id}-panel`} aria-labelledby={`${uid}-${p.id}-tab-${s.size}`} className="mt-3 flex items-baseline justify-between gap-3 rounded-xl bg-surface-2 px-4 py-3">
        <span className="text-[22px] font-semibold tracking-tight tabular-nums">{clp(s.price)}</span>
        <span className="text-[14px] text-muted">{p.sizesLabel}: {s.units}</span>
      </div>

      {/* Correcciones y plazo, lado a lado */}
      <dl className="mt-3 grid grid-cols-2 gap-2 text-[14px]">
        <div className="rounded-xl border border-line px-3 py-2.5">
          <dt className="text-[12px] text-muted">Correcciones</dt>
          <dd className="mt-0.5 font-medium leading-snug">{p.rounds}</dd>
        </div>
        <div className="rounded-xl border border-line px-3 py-2.5">
          <dt className="text-[12px] text-muted">Plazo</dt>
          <dd className="mt-0.5 font-medium leading-snug">Listo en {p.time}*</dd>
        </div>
      </dl>

      {/* Qué incluye, cerrado por defecto */}
      <details className="group mt-3 rounded-xl border border-line">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-3 text-[14.5px] font-medium [&::-webkit-details-marker]:hidden">
          Ver qué incluye
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-muted transition-transform group-open:rotate-180"><path d="m6 9 6 6 6-6" /></svg>
        </summary>
        <div className="px-3 pb-3">
          {p.includesPrefix && <p className="mb-2 text-[14px] font-semibold">{p.includesPrefix}</p>}
          <ul className="checks !gap-2 [&_li]:!text-[14px]">
            {p.includes.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </details>

      {p.note && <p className="mt-3 text-[13.5px] text-muted">{p.note}</p>}

      <a className="btn btn-primary mt-4 w-full" href={waLink(p.wa)} target="_blank" rel="noopener" aria-label={`Cotizar ${p.name} por WhatsApp`}>
        Cotizar <span className="arrow" aria-hidden="true">↗</span>
      </a>
    </div>
  );
}

export default function PricingCompare({ products }: { products: Product[] }) {
  const uid = useId();
  const [shown, setShown] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  // Si alguien tocó una opción antes de que la isla se activara, se respeta esa elección.
  useEffect(() => {
    const radios = [...(root.current?.querySelectorAll<HTMLInputElement>('input[type=radio]') ?? [])];
    const i = radios.findIndex((r) => r.checked);
    if (i >= 0 && i !== shown) setShown(i);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cell = 'border-b border-l border-dashed border-line p-5 align-top';

  return (
    <div ref={root} className="@container">
      {/* ---------- Celular: vista compacta ---------- */}
      <div className="@3xl:hidden">
        <fieldset className="mb-3">
          <legend className="sr-only">Elige qué opción ver</legend>
          <div className="grid grid-cols-3 gap-1 rounded-2xl border border-line-strong bg-surface p-1">
            {products.map((p, i) => (
              <label key={p.id} className="relative block cursor-pointer">
                <input type="radio" name={`${uid}-plan`} value={i} className="peer sr-only" checked={shown === i} onChange={() => setShown(i)} />
                <span className="flex min-h-12 items-center justify-center rounded-xl px-2 text-center text-[13px] font-medium leading-tight text-muted transition-colors peer-checked:bg-accent-strong peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lavender">
                  {p.name}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        {products.map((p, i) => (
          <div key={p.id} hidden={i !== shown}>
            <CompactPlan p={p} uid={uid} />
          </div>
        ))}
      </div>

      {/* ---------- Escritorio: tabla comparativa ---------- */}
      <div className="hidden overflow-hidden rounded-2xl border border-line bg-surface @3xl:block">
        <table className="w-full table-fixed border-collapse text-left text-[14.5px]">
          <caption className="sr-only">Tamaños, precios, plazos y qué incluye cada opción. Todos los precios incluyen IVA.</caption>
          <thead>
            <tr>
              <td className="w-[25%] border-b border-line p-5" />
              {products.map((p) => (
                <th key={p.id} scope="col" className="border-b border-l border-line p-5 align-bottom font-normal">
                  <span className="block text-[17px] font-semibold tracking-tight text-fg">{p.name}</span>
                  <span className="mt-1 block text-muted">
                    <span className="text-[13px]">desde </span>
                    <span className="font-semibold tabular-nums text-fg">{clp(p.from)}</span>
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SIZES.map((size) => (
              <tr key={size}>
                <th scope="row" className="border-b border-dashed border-line p-5 align-top font-normal text-muted">
                  <span className="inline-flex items-center gap-2">
                    Tamaño
                    <b className="grid size-6 place-items-center rounded-md border border-line-strong bg-canvas text-[12px] font-semibold text-fg">{size}</b>
                  </span>
                </th>
                {products.map((p) => {
                  const s = p.sizes.find((x) => x.size === size)!;
                  return (
                    <td key={p.id} className={cell}>
                      <span className="block font-semibold tabular-nums text-fg">{clp(s.price)}</span>
                      <span className="block text-[13.5px] text-muted">{p.sizesLabel}: {s.units}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr>
              <th scope="row" className="border-b border-dashed border-line p-5 align-top font-normal text-muted">Correcciones</th>
              {products.map((p) => <td key={p.id} className={cell}>{p.rounds}</td>)}
            </tr>
            <tr>
              <th scope="row" className="border-b border-dashed border-line p-5 align-top font-normal text-muted">Plazo</th>
              {products.map((p) => <td key={p.id} className={cell}>Listo en {p.time}*</td>)}
            </tr>
            <tr>
              <th scope="row" className="border-b border-dashed border-line p-5 align-top font-normal text-muted">Qué incluye</th>
              {products.map((p) => (
                <td key={p.id} className={cell}>
                  {p.includesPrefix && <p className="mb-2 text-[14px] font-semibold">{p.includesPrefix}</p>}
                  <ul className="checks !gap-2 [&_li]:!text-[14px]">
                    {p.includes.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="border-b border-line p-5 align-top font-normal text-muted">Adicionales</th>
              {products.map((p) => (
                <td key={p.id} className="border-b border-l border-line p-5 align-top text-[14px]">
                  {p.note ?? <span className="text-muted" aria-label="No aplica">—</span>}
                </td>
              ))}
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td className="p-5" />
              {products.map((p) => (
                <td key={p.id} className="border-l border-line p-5">
                  <a className="btn btn-primary w-full" href={waLink(p.wa)} target="_blank" rel="noopener" aria-label={`Cotizar ${p.name} por WhatsApp`}>
                    Cotizar <span className="arrow" aria-hidden="true">↗</span>
                  </a>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
