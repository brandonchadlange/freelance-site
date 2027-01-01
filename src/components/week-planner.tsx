"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/en";

type Planner = Dictionary["home"]["panel"];
type TaskKey = keyof Planner["tasks"];
type OwnKey = keyof Planner["own"];

/** One working week, 9 to 5 with a lunch hour: [day, start row, hours, what]. */
const BUSYWORK: [number, number, number, TaskKey][] = [
  [0, 0, 1, "orders"], [2, 0, 1, "orders"], [4, 0, 1, "orders"],
  [0, 4, 1, "questions"], [1, 0, 1, "questions"], [2, 4, 1, "questions"], [3, 2, 1, "questions"], [4, 1, 1, "questions"],
  [1, 6, 2, "invoices"], [3, 4, 1, "invoices"],
  [4, 4, 2, "report"],
];
const OWN_WORK: [number, number, number, OwnKey][] = [
  [0, 1, 2, "clients"], [0, 5, 3, "planning"],
  [1, 1, 2, "suppliers"], [1, 4, 2, "clients"],
  [2, 1, 2, "clients"], [2, 5, 3, "clients"],
  [3, 0, 2, "clients"], [3, 5, 3, "team"],
  [4, 2, 1, "clients"], [4, 6, 2, "planning"],
];
const KEYS: TaskKey[] = ["orders", "questions", "invoices", "report"];
const hoursOf = (key: TaskKey) => BUSYWORK.reduce((sum, [, , len, k]) => (k === key ? sum + len : sum), 0);

const place = (day: number, start: number, len: number) => ({
  gridColumn: day + 1,
  gridRow: `${start + 1} / span ${len}`,
});

/** Hero picture: hand over a task and watch its hours in the week turn yellow. */
export function WeekPlanner({ t }: { t: Planner }) {
  const [handed, setHanded] = useState<TaskKey[]>(["orders", "invoices"]);
  const total = handed.reduce((sum, key) => sum + hoursOf(key), 0);

  return (
    <figure className="grid overflow-hidden rounded-2xl bg-white lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]">
      <div className="flex flex-col p-5 sm:p-8">
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{t.title}</h2>
        <ul className="mt-4">
          {KEYS.map((key) => {
            const on = handed.includes(key);
            return (
              <li key={key} className="border-b border-line last:border-0">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setHanded(on ? handed.filter((k) => k !== key) : [...handed, key])}
                  className="group flex min-h-14 w-full cursor-pointer items-center gap-3 py-2 text-left"
                >
                  <span className="flex-1 font-medium leading-snug">{t.tasks[key].label}</span>
                  <span className="text-sm text-muted tabular-nums">{hoursOf(key)} {t.hourUnit}</span>
                  <span
                    aria-hidden
                    className={`relative h-7 w-12 flex-none rounded-full transition-colors ${on ? "bg-signal" : "bg-busy"}`}
                  >
                    <span className={`absolute top-1 left-1 h-5 w-5 rounded-full bg-ink transition-transform ${on ? "translate-x-5" : ""}`} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-auto flex items-end gap-3 pt-5" aria-live="polite">
          <span className="text-7xl font-extrabold leading-[0.8] tracking-[-0.05em] tabular-nums sm:text-8xl">{total}</span>
          <span className="max-w-[9em] text-balance font-semibold leading-tight">{t.readout}</span>
        </p>
      </div>

      <div className="bg-alu p-4 sm:p-6" aria-hidden>
        <div className="grid grid-cols-5 gap-1 sm:gap-1.5">
          {t.days.map((d) => (
            <span key={d} className="pb-1 text-sm font-semibold sm:pl-1">{d}</span>
          ))}
        </div>
        <div className="grid auto-rows-[24px] grid-cols-5 gap-1 sm:auto-rows-[42px] sm:gap-1.5">
          {OWN_WORK.map(([day, start, len, key]) => (
            <Block key={`${day}-${start}`} style={place(day, start, len)} className="bg-alu-dark text-muted">
              {t.own[key]}
            </Block>
          ))}
          {BUSYWORK.map(([day, start, len, key]) => {
            const on = handed.includes(key);
            return (
              <Block
                key={`${day}-${start}`}
                style={place(day, start, len)}
                className={`font-semibold text-ink ${on ? "bg-signal" : "bg-busy"}`}
              >
                {on ? t.free : t.tasks[key].short}
              </Block>
            );
          })}
        </div>
        <p className="mt-3 text-[13px] text-muted">{t.footnote}</p>
      </div>
    </figure>
  );
}

function Block({ className, style, children }: { className: string; style: React.CSSProperties; children: React.ReactNode }) {
  return (
    <span style={style} className={`overflow-hidden rounded-md text-[13px] leading-tight transition-colors duration-300 sm:px-2.5 sm:py-2 ${className}`}>
      <span className="hidden truncate sm:block">{children}</span>
    </span>
  );
}
