import Image from "next/image";
import type { ReactNode } from "react";
import { happyMachine } from "@/lib/art";
import { H2, Panel } from "./ui";

/** Closing call to action on the inner pages. */
export function AuditPanel({ title, body, children }: { title: string; body?: string; children: ReactNode }) {
  return (
    <Panel tone="orange" className="grid items-end md:grid-cols-[1fr_minmax(0,420px)] md:gap-6">
      <div className="self-center pt-13 md:py-16">
        <H2 className="max-w-[640px]">{title}</H2>
        {body && <p className="mt-5 max-w-xl text-lg leading-normal">{body}</p>}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>
      </div>
      <Image src={happyMachine} alt="" sizes="(min-width: 768px) 420px, 300px" className="mx-auto w-[300px] max-w-full md:w-full" />
    </Panel>
  );
}
