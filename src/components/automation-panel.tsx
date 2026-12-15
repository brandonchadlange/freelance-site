import type { Dictionary } from "@/i18n/en";

/** Hero illustration: an instrument-style panel showing automations running. */
export function AutomationPanel({ t }: { t: Dictionary["home"]["panel"] }) {
  const saved = 6.5;
  return (
    <figure className="relative">
      <div className="panel rounded-[28px] p-5 sm:p-7">
        <div className="flex items-center justify-between text-sm text-muted">
          <span className="flex items-center gap-2">
            <span className="blink h-2 w-2 rounded-full bg-ok" />
            {t.label}
          </span>
          <span className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-alu-dark" />
            <span className="h-2.5 w-2.5 rounded-full bg-alu-dark" />
            <span className="h-2.5 w-2.5 rounded-full bg-signal" />
          </span>
        </div>

        <div className="mt-5 flex items-end gap-3">
          <span className="text-6xl font-medium leading-none tracking-tight tabular-nums sm:text-7xl">{saved}</span>
          <span className="pb-2 text-muted">{t.readout}</span>
        </div>

        {/* Instrument scale */}
        <div className="relative mt-6">
          <div className="ticks h-3 text-ink/25" />
          <div className="mt-1 h-1.5 rounded-full bg-alu-dark">
            <div className="h-full rounded-full bg-ink" style={{ width: `${saved * 10}%` }} />
          </div>
          <div
            className="absolute -top-2 h-8 w-0.5 bg-signal"
            style={{ left: `${saved * 10}%` }}
            aria-hidden
          />
          <div className="mt-1.5 flex justify-between text-xs text-muted">
            <span>{t.scaleStart}</span>
            <span>{t.scaleEnd}</span>
          </div>
        </div>

        <ul className="mt-6 space-y-2.5">
          {t.flows.map((f) => (
            <li key={f.trigger} className="panel-dark rounded-2xl p-3.5 text-white">
              <div className="flex items-center gap-2 text-[13px] sm:text-sm">
                <span className="truncate rounded-lg bg-white/10 px-2.5 py-1.5">{f.trigger}</span>
                <span className="relative h-px flex-1 overflow-hidden bg-white/20" aria-hidden>
                  <span className="travel absolute inset-y-0 left-0 w-1/4 bg-signal" />
                </span>
                <span className="truncate rounded-lg bg-signal px-2.5 py-1.5 font-medium">{f.action}</span>
                <span className="relative hidden h-px w-6 bg-white/20 sm:block" aria-hidden />
                <span className="hidden truncate rounded-lg bg-white/10 px-2.5 py-1.5 sm:block">{f.result} ✓</span>
              </div>
              <p className="mt-2 text-xs text-white/50">{f.count}</p>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-3 text-center text-xs text-muted">{t.footnote}</figcaption>
    </figure>
  );
}
