"use client";

import Link from "next/link";
import { useRef } from "react";

/** Small-screen menu for the links that don't fit beside the audit button. */
export function MobileMenu({ label, links }: { label: string; links: { href: string; label: string }[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const close = () => ref.current?.removeAttribute("open");
  return (
    <details
      ref={ref}
      className="sm:hidden"
      onKeyDown={(e) => e.key === "Escape" && close()}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && close()}
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-xl px-2.5 [&::-webkit-details-marker]:hidden">
        {label}
      </summary>
      <ul className="absolute inset-x-0 top-full border-t border-line bg-white px-4 pb-4">
        {links.map((l) => (
          <li key={l.href} className="border-b border-line last:border-0">
            <Link href={l.href} onClick={close} className="flex min-h-14 items-center text-xl font-semibold">{l.label}</Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
