import type { Dictionary } from "@/i18n/en";

/** Hero picture: the service itself, shown as one order email and the row it becomes. */
export function OrderExample({ t }: { t: Dictionary["home"]["example"] }) {
  return (
    <figure>
      <div className="panel rounded-2xl p-5 sm:p-7">
        <p className="text-sm font-medium text-muted">{t.emailLabel}</p>
        <p className="mt-2 text-lg leading-snug sm:text-xl">{t.email}</p>
        <p className="mt-3 text-sm text-muted">{t.attachment}</p>
      </div>
      <div className="mx-auto h-7 w-px bg-ink/30" aria-hidden />
      <div className="panel overflow-hidden rounded-2xl">
        <p className="px-5 pt-5 text-sm font-medium text-muted sm:px-7">{t.rowLabel}</p>
        <dl className="mt-3 grid grid-cols-2 border-t border-line sm:grid-cols-4">
          {t.row.map(([label, value], i) => (
            <div
              key={label}
              className={`border-line px-5 py-4 sm:px-4 sm:first:pl-7 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t sm:border-t-0" : ""} ${i === 2 ? "sm:border-l" : ""}`}
            >
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="mt-0.5 font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="border-t border-line bg-alu px-5 py-3.5 text-[15px] sm:px-7">{t.flag}</p>
      </div>
      <figcaption className="mt-3 text-sm text-muted">{t.note}</figcaption>
    </figure>
  );
}
