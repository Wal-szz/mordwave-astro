// Demo de agenda en línea para el hero. Basado en "Booking Calendar" (21st.dev/@infiniterraetincelle,
// PrequelUI Animate, MIT): grilla mensual navegable con teclado (flechas por día, RePág/AvPág por mes),
// horas como grupo de radios, resumen y panel de confirmación.
// Adaptado: sin motion/react ni lucide (transiciones en CSS, íconos SVG en línea), textos en español,
// colores del sitio y un aviso de sincronización con Google Calendar al confirmar.
// Isla de React (client:visible). Renderizada en el servidor: sin JavaScript se ve con un día y hora elegidos.
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';

const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(' ');

type View = { year: number; month: number };
type DateParts = { year: number; month: number; day: number };

const pad = (v: number) => v.toString().padStart(2, '0');
const dateKey = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
const parseKey = (key: string): DateParts => {
  const [y, m, d] = key.split('-').map(Number);
  return { year: y, month: m - 1, day: d };
};
const daysInMonth = (y: number, m: number) => new Date(y, m + 1, 0).getDate();
const addDays = (date: DateParts, delta: number): DateParts => {
  const n = new Date(date.year, date.month, date.day + delta);
  return { year: n.getFullYear(), month: n.getMonth(), day: n.getDate() };
};

const Icon = {
  check: (cls = 'size-4') => (
    <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
  ),
  left: <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>,
  right: <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>,
  clock: <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>,
  cal: <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>,
};

export type BookingDemoProps = {
  title: string;
  service: string;
  duration: number;
  /** Fecha y hora elegidas al cargar (yyyy-mm-dd y hh:mm). */
  defaultDate: string;
  defaultTime: string;
  /** Días anteriores a esta fecha quedan deshabilitados. */
  minDate: string;
  slots: string[];
  booked?: Record<string, string[]>;
  /** Días de la semana con atención (0 = domingo). */
  weekdays?: number[];
};

export default function BookingDemo({
  title,
  service,
  duration,
  defaultDate,
  defaultTime,
  minDate,
  slots,
  booked = {},
  weekdays = [1, 2, 3, 4, 5],
}: BookingDemoProps) {
  const uid = useId();
  const start = parseKey(defaultDate);
  const [view, setView] = useState<View>({ year: start.year, month: start.month });
  const [selectedDate, setSelectedDate] = useState<string | null>(defaultDate);
  const [selectedTime, setSelectedTime] = useState<string | null>(defaultTime);
  const [focusedKey, setFocusedKey] = useState(defaultDate);
  const [confirmed, setConfirmed] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const dayRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const slotRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const pendingFocus = useRef(false);
  const confirmRef = useRef<HTMLDivElement>(null);

  const monthFmt = useMemo(() => new Intl.DateTimeFormat('es-CL', { month: 'long', year: 'numeric' }), []);
  const longFmt = useMemo(() => new Intl.DateTimeFormat('es-CL', { weekday: 'long', day: 'numeric', month: 'long' }), []);
  const weekdayLabels = ['lu', 'ma', 'mi', 'ju', 'vi', 'sá', 'do'];

  const isFull = (d: DateParts) => slots.every((s) => (booked[dateKey(d.year, d.month, d.day)] ?? []).includes(s));
  const closed = (d: DateParts) => dateKey(d.year, d.month, d.day) < minDate || !weekdays.includes(new Date(d.year, d.month, d.day).getDay());
  const unavailable = (d: DateParts) => closed(d) || isFull(d);
  const fmt = (key: string) => {
    const p = parseKey(key);
    const s = longFmt.format(new Date(p.year, p.month, p.day));
    return s.charAt(0).toUpperCase() + s.slice(1);
  };

  useEffect(() => {
    if (!pendingFocus.current) return;
    dayRefs.current[focusedKey]?.focus({ preventScroll: true });
    pendingFocus.current = false;
  }, [focusedKey, view]);

  useEffect(() => {
    if (confirmed) confirmRef.current?.focus({ preventScroll: true });
  }, [confirmed]);

  const firstEnabled = (v: View): DateParts => {
    for (let d = 1; d <= daysInMonth(v.year, v.month); d++) {
      const p = { ...v, day: d };
      if (!unavailable(p)) return p;
    }
    return { ...v, day: 1 };
  };

  const focusDate = (d: DateParts) => {
    if (d.year !== view.year || d.month !== view.month) setView({ year: d.year, month: d.month });
    setFocusedKey(dateKey(d.year, d.month, d.day));
    pendingFocus.current = true;
  };

  const changeMonth = (delta: number, day?: number) => {
    const t = new Date(view.year, view.month + delta, 1);
    const nv = { year: t.getFullYear(), month: t.getMonth() };
    setView(nv);
    let next = day ? { ...nv, day: Math.min(day, daysInMonth(nv.year, nv.month)) } : firstEnabled(nv);
    if (unavailable(next)) next = firstEnabled(nv);
    pendingFocus.current = day !== undefined;
    setFocusedKey(dateKey(next.year, next.month, next.day));
  };

  const selectDate = (d: DateParts) => {
    const key = dateKey(d.year, d.month, d.day);
    setSelectedDate(key);
    setSelectedTime(null);
    setFocusedKey(key);
    setAnnouncement(`Elegiste ${fmt(key)}.`);
  };

  const onDayKey = (e: KeyboardEvent<HTMLButtonElement>, d: DateParts) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (step) {
      e.preventDefault();
      let c = d;
      for (let i = 1; i <= 62; i++) {
        c = addDays(d, step * i);
        if (!unavailable(c)) break;
      }
      if (!unavailable(c)) focusDate(c);
    } else if (e.key === 'PageUp' || e.key === 'PageDown') {
      e.preventDefault();
      changeMonth(e.key === 'PageUp' ? -1 : 1, d.day);
    } else if (e.key === 'Home') {
      e.preventDefault();
      focusDate(firstEnabled(view));
    }
  };

  const taken = selectedDate ? booked[selectedDate] ?? [] : [];
  const enabledSlots = slots.filter((s) => !taken.includes(s));

  const onSlotKey = (e: KeyboardEvent<HTMLButtonElement>, slot: string) => {
    const i = enabledSlots.indexOf(slot);
    let n: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % enabledSlots.length;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + enabledSlots.length) % enabledSlots.length;
    if (n === null) return;
    e.preventDefault();
    const next = enabledSlots[n];
    setSelectedTime(next);
    requestAnimationFrame(() => slotRefs.current[next]?.focus());
  };

  const confirm = () => {
    if (!selectedDate || !selectedTime) return;
    setConfirmed(true);
    setAnnouncement(`Reserva confirmada para el ${fmt(selectedDate)} a las ${selectedTime}.`);
  };

  // Celdas del mes, con la semana partiendo el lunes
  const lead = (new Date(view.year, view.month, 1).getDay() + 6) % 7;
  const cells: (DateParts | null)[] = Array(lead).fill(null);
  for (let d = 1; d <= daysInMonth(view.year, view.month); d++) cells.push({ ...view, day: d });
  while (cells.length % 7) cells.push(null);
  const rawMonth = monthFmt.format(new Date(view.year, view.month, 1)); // "enero de 2027"
  const monthLabel = rawMonth.charAt(0).toUpperCase() + rawMonth.slice(1);

  return (
    <div className="booking flex w-full flex-col gap-4 text-left text-fg" data-state={confirmed ? 'confirmed' : 'selecting'}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[15px] font-semibold tracking-tight">{title}</p>
        <div className="flex items-center gap-2 text-[12px] font-medium">
          <span className="inline-flex items-center gap-1 rounded-full border border-line-strong px-2.5 py-1 text-muted">{Icon.clock}{duration} min</span>
          <span className="rounded-full bg-accent/15 px-2.5 py-1 text-lavender">{service}</span>
        </div>
      </div>

      {confirmed && selectedDate && selectedTime ? (
        <div ref={confirmRef} tabIndex={-1} className="booking-pop flex flex-col items-center gap-4 rounded-xl border border-line bg-canvas/60 px-4 py-7 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender">
          <span className="flex size-12 items-center justify-center rounded-full bg-ok/15 text-ok">{Icon.check('size-6')}</span>
          <div>
            <p className="text-[17px] font-semibold">Reserva confirmada</p>
            <p className="mt-1 text-[13.5px] text-muted">Así la recibe tu cliente en tu web.</p>
          </div>
          <dl className="grid w-full max-w-xs gap-1.5 rounded-lg border border-line bg-surface p-3 text-[13.5px]">
            <div className="flex justify-between gap-3"><dt className="text-muted">Servicio</dt><dd className="font-medium">{service}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-muted">Día</dt><dd className="font-medium">{fmt(selectedDate)}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-muted">Hora</dt><dd className="font-medium tabular-nums">{selectedTime}</dd></div>
          </dl>
          <p className="inline-flex items-center gap-2 text-[13px] text-lavender">{Icon.cal} Agregada a Google Calendar</p>
          <button
            type="button"
            onClick={() => { setConfirmed(false); setSelectedTime(null); setAnnouncement('Listo para otra reserva.'); }}
            className="min-h-11 rounded-lg border border-line-strong px-4 text-[14px] font-medium hover:bg-tint/5"
          >
            Probar otra hora
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <button type="button" onClick={() => changeMonth(-1)} aria-label="Mes anterior" className="grid size-9 place-items-center rounded-lg border border-line-strong text-muted hover:text-fg">{Icon.left}</button>
              <p className="text-[14px] font-semibold" aria-live="polite">{monthLabel}</p>
              <button type="button" onClick={() => changeMonth(1)} aria-label="Mes siguiente" className="grid size-9 place-items-center rounded-lg border border-line-strong text-muted hover:text-fg">{Icon.right}</button>
            </div>
            <div role="grid" aria-label={monthLabel} className="flex flex-col gap-1">
              <div role="row" className="grid grid-cols-7 gap-1">
                {weekdayLabels.map((l) => (
                  <div key={l} role="columnheader" className="py-1 text-center text-[11px] font-medium uppercase text-muted">{l}</div>
                ))}
              </div>
              <div role="rowgroup" key={`${view.year}-${view.month}`} className="booking-month flex flex-col gap-1">
                {Array.from({ length: cells.length / 7 }, (_, w) => (
                  <div role="row" key={w} className="grid grid-cols-7 gap-1">
                    {cells.slice(w * 7, w * 7 + 7).map((d, i) => {
                      if (!d) return <span key={`b${w}${i}`} role="gridcell" aria-hidden="true" />;
                      const key = dateKey(d.year, d.month, d.day);
                      const isClosed = closed(d);
                      const full = !isClosed && isFull(d);
                      const sel = selectedDate === key;
                      return (
                        <button
                          key={key}
                          ref={(n) => { dayRefs.current[key] = n; }}
                          type="button"
                          role="gridcell"
                          disabled={isClosed || full}
                          tabIndex={focusedKey === key ? 0 : -1}
                          aria-selected={sel}
                          aria-label={`${fmt(key)}${full ? ', sin horas libres' : ''}`}
                          onFocus={() => setFocusedKey(key)}
                          onClick={() => selectDate(d)}
                          onKeyDown={(e) => onDayKey(e, d)}
                          className={cx(
                            'relative flex h-9 items-center justify-center rounded-lg text-[13.5px] tabular-nums transition-colors',
                            (isClosed || full) && 'cursor-not-allowed text-muted/45',
                            !isClosed && !full && !sel && 'hover:bg-tint/6',
                            sel && 'bg-accent-strong font-semibold text-white',
                          )}
                        >
                          {d.day}
                          {!isClosed && !sel && (
                            <span aria-hidden="true" className={cx('absolute bottom-1 size-1 rounded-full', full ? 'bg-muted/40' : 'bg-accent')} />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-line pt-4 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
            <div>
              <p className="text-[14px] font-semibold">Horas disponibles</p>
              <p className="text-[12.5px] text-muted">{selectedDate ? fmt(selectedDate) : 'Elige un día en el calendario.'}</p>
            </div>
            {selectedDate && (
              <div role="radiogroup" aria-label={`Horas del ${fmt(selectedDate)}`} key={selectedDate} className="booking-slots grid grid-cols-2 gap-2">
                {slots.map((s) => {
                  const isTaken = taken.includes(s);
                  const active = selectedTime === s;
                  const focusable = active || (!selectedTime && s === enabledSlots[0]);
                  return (
                    <button
                      key={s}
                      ref={(n) => { slotRefs.current[s] = n; }}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      aria-label={isTaken ? `${s}, ocupada` : s}
                      disabled={isTaken}
                      tabIndex={focusable ? 0 : -1}
                      onClick={() => setSelectedTime(s)}
                      onKeyDown={(e) => onSlotKey(e, s)}
                      className={cx(
                        'min-h-10 rounded-lg border text-[13.5px] font-medium tabular-nums transition-colors',
                        isTaken && 'cursor-not-allowed border-dashed border-line text-muted/50 line-through',
                        !isTaken && !active && 'border-line-strong hover:bg-tint/6',
                        active && 'border-accent bg-accent-strong text-white',
                      )}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            )}
            <p className="mt-auto pt-1 text-[11.5px] text-muted">Horario de Chile continental.</p>
          </div>
        </div>
      )}

      {!confirmed && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <p className="min-w-0 text-[13.5px]">
            <span className="block text-[12px] text-muted">Tu reserva</span>
            <span className="font-medium">{selectedDate ? fmt(selectedDate) : 'Sin fecha aún'}{selectedTime ? ` · ${selectedTime}` : ''}</span>
          </p>
          <button
            type="button"
            onClick={confirm}
            disabled={!selectedDate || !selectedTime}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent-strong px-4 text-[14px] font-semibold text-white hover:brightness-110 disabled:opacity-40"
          >
            Confirmar reserva {Icon.check()}
          </button>
        </div>
      )}

      <p className="sr-only" aria-live="polite" id={`${uid}-live`}>{announcement}</p>
    </div>
  );
}
