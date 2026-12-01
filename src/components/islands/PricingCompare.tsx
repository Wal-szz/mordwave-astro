// Tabla para comparar los 3 productos. Basada en dos componentes de 21st.dev:
//  - "Dark Matrix Pricing Table" (@arihantcodes): en pantallas angostas muestra un selector y una sola
//    columna, en vez de una tabla con scroll horizontal.
//  - "Feature Comparison Table" (@olewandowski1): columna recomendada destacada y encabezado fijo.
// Adaptada sin dependencias (sin lucide, sin shadcn) y con radios nativos para el selector, que ya
// traen navegación con flechas y anuncio en lectores de pantalla.
// Isla de React (client:visible). Renderizada en el servidor, sin JavaScript se ve la opción recomendada.
import { useEffect, useId, useRef, useState } from 'react';
import type { Product } from '../../data/pricing';
import { clp } from '../../data/pricing';
import { waLink } from '../../data/site';

const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(' ');

export default function PricingCompare({ products }: { products: Product[] }) {
  const uid = useId();
  const initial = Math.max(0, products.findIndex((p) => p.recommended));
  const [shown, setShown] = useState(initial);
  const root = useRef<HTMLDivElement>(null);

  // Si alguien tocó una opción antes de que la isla se activara, se respeta esa elección.
  useEffect(() => {
    const radios = [...(root.current?.querySelectorAll<HTMLInputElement>('input[type=radio]') ?? [])];
    const i = radios.findIndex((r) => r.checked);
    if (i >= 0 && i !== shown) setShown(i);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // En pantallas angostas solo se ve la columna elegida; desde 768px (@3xl) se ven todas.
  const col = (i: number) => (i === shown ? 'table-cell' : 'hidden @3xl:table-cell');
  const rec = (p: Product) => (p.recommended ? 'bg-accent/[.07]' : '');

  const sizeRows = ['S', 'M', 'L'];

  return (
    <div ref={root} className="@container">
      {/* Selector para celular */}
      <fieldset className="mb-4 @3xl:hidden">
        <legend className="sr-only">Elige qué opción ver en la tabla</legend>
        <div className="grid grid-cols-3 gap-1 rounded-2xl border border-line-strong bg-surface p-1">
          {products.map((p, i) => (
            <label key={p.id} className="relative block cursor-pointer">
              <input
                type="radio"
                name={`${uid}-plan`}
                className="peer sr-only"
                value={i}
                checked={shown === i}
                onChange={() => setShown(i)}
              />
              <span className="flex min-h-12 items-center justify-center rounded-xl px-2 text-center text-[13px] font-medium leading-tight text-muted transition-colors peer-checked:bg-accent-strong peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lavender">
                {p.name}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <table className="w-full table-fixed border-collapse text-left text-[14.5px]">
          <caption className="sr-only">Tamaños, precios, plazos y qué incluye cada opción. Todos los precios incluyen IVA.</caption>
          <thead>
            <tr>
              <td className="w-[36%] border-b border-line p-4 align-bottom @3xl:w-[25%] @3xl:p-5" />
              {products.map((p, i) => (
                <th
                  key={p.id}
                  scope="col"
                  className={cx(
                    col(i),
                    rec(p),
                    'border-b border-l border-line p-4 align-bottom font-normal @3xl:p-5',
                  )}
                >
                  {p.recommended && <span className="rec-badge mb-3">Recomendado</span>}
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
            {sizeRows.map((size) => (
              <tr key={size}>
                <th scope="row" className="border-b border-dashed border-line p-4 align-top font-normal text-muted @3xl:px-5">
                  <span className="inline-flex items-center gap-2">
                    Tamaño
                    <b className="grid size-6 place-items-center rounded-md border border-line-strong bg-canvas text-[12px] font-semibold text-fg">{size}</b>
                  </span>
                </th>
                {products.map((p, i) => {
                  const s = p.sizes.find((x) => x.size === size)!;
                  return (
                    <td key={p.id} className={cx(col(i), rec(p), 'border-b border-l border-dashed border-line p-4 align-top @3xl:px-5')}>
                      <span className="block font-semibold tabular-nums text-fg">{clp(s.price)}</span>
                      <span className="block text-[13.5px] text-muted">
                        {p.sizesLabel}: {s.units}
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}

            <tr>
              <th scope="row" className="border-b border-dashed border-line p-4 align-top font-normal text-muted @3xl:px-5">Correcciones</th>
              {products.map((p, i) => (
                <td key={p.id} className={cx(col(i), rec(p), 'border-b border-l border-dashed border-line p-4 align-top @3xl:px-5')}>{p.rounds}</td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="border-b border-dashed border-line p-4 align-top font-normal text-muted @3xl:px-5">Plazo</th>
              {products.map((p, i) => (
                <td key={p.id} className={cx(col(i), rec(p), 'border-b border-l border-dashed border-line p-4 align-top @3xl:px-5')}>Listo en {p.time}*</td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="border-b border-dashed border-line p-4 align-top font-normal text-muted @3xl:px-5">Qué incluye</th>
              {products.map((p, i) => (
                <td key={p.id} className={cx(col(i), rec(p), 'border-b border-l border-dashed border-line p-4 align-top @3xl:px-5')}>
                  {p.includesPrefix && <p className="mb-2 text-[14px] font-semibold">{p.includesPrefix}</p>}
                  <ul className="checks !gap-2 [&_li]:!text-[14px]">
                    {p.includes.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="border-b border-line p-4 align-top font-normal text-muted @3xl:px-5">Adicionales</th>
              {products.map((p, i) => (
                <td key={p.id} className={cx(col(i), rec(p), 'border-b border-l border-line p-4 align-top text-[14px] @3xl:px-5')}>
                  {p.note ?? <span className="text-muted" aria-label="No aplica">—</span>}
                </td>
              ))}
            </tr>
          </tbody>

          <tfoot>
            <tr>
              <td className="p-4 @3xl:p-5" />
              {products.map((p, i) => (
                <td key={p.id} className={cx(col(i), rec(p), 'border-l border-line p-4 @3xl:p-5')}>
                  <a
                    className={cx('btn w-full', p.recommended ? 'btn-primary' : 'btn-ghost')}
                    href={waLink(p.wa)}
                    target="_blank"
                    rel="noopener"
                    aria-label={`Cotizar ${p.name} por WhatsApp`}
                  >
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
