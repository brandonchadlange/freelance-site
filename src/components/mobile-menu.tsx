"use client";

import Link from "next/link";
import { useRef } from "react";

/** Small-screen menu for the site's links. */
export function MobileMenu({ label, links, className }: { label: string; links: { href: string; label: string }[]; className: string }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const close = () => ref.current?.removeAttribute("open");
  return (
    <details
      ref={ref}
      className="sm:hidden"
      onKeyDown={(e) => e.key === "Escape" && close()}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && close()}
    >
      <summary className={`cursor-pointer list-none [&::-webkit-details-marker]:hidden ${className}`}>
        {label}
      </summary>
      <ul className="absolute inset-x-0 top-full border-y border-line bg-white px-5 pb-3">
        {links.map((l) => (
          <li key={l.href} className="border-b border-line last:border-0">
            <Link href={l.href} onClick={close} className="flex min-h-14 items-center text-xl font-semibold tracking-tight">{l.label}</Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
