"use client";

import Image from "next/image";
import Link from "next/link";
import type { CaseFile } from "@/lib/data";
import StatusChip from "./ui/StatusChip";
import { useSeverity } from "./severity/SeverityProvider";

/** One project in a grid. The whole card links to its case study. */
export default function ProjectCard({ item }: { item: CaseFile }) {
  const { setHover } = useSeverity();
  const sev = item.severity === 1 ? "crit" : item.severity === 2 ? "warn" : "ok";
  return (
    <article
      onPointerEnter={() => setHover({ sev, label: item.title })}
      onPointerLeave={() => setHover(null)}
      className="panel group relative flex h-full flex-col overflow-hidden transition-colors focus-within:border-accent-dim hover:border-accent-dim"
    >
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-surface">
        {item.evidence ? (
          <Image
            src={item.evidence.src}
            alt=""
            fill
            sizes="(min-width: 1120px) 520px, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
          />
        ) : (
          <div className="grid-dots flex h-full items-center justify-center px-6 text-center font-mono text-sm text-faint" aria-hidden>
            ~/{item.slug}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col px-5 py-5 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{item.kind}</span>
          <StatusChip status={item.status} />
        </div>
        <h3 className="mt-3 text-xl font-semibold text-ink">
          <Link href={`/projects/${item.slug}`} className="outline-none after:absolute after:inset-0">
            {item.title}
          </Link>
        </h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-dim">{item.subtitle}</p>
        {item.result ? <p className="mt-3 text-[13.5px] leading-relaxed text-faint">{item.result}</p> : null}
        <div className="mt-auto flex items-end justify-between gap-4 pt-5">
          <span className="font-mono text-[11.5px] leading-relaxed text-faint">{item.stack.slice(0, 4).join(" · ")}</span>
          <span className="shrink-0 font-mono text-[12px] text-accent">case study →</span>
        </div>
      </div>
    </article>
  );
}
