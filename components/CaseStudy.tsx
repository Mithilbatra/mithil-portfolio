import type { ReactNode } from "react";
import Image from "next/image";
import { CASE_FILES, type CaseFile } from "@/lib/data";
import StatusChip from "./ui/StatusChip";
import IncidentReplay from "./IncidentReplay";
import RaceWidget from "./RaceWidget";
import ProjectCard from "./ProjectCard";
import { ExternalLink, GitHub } from "./ui/Icons";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-semibold tracking-tight text-ink">{title}</h2>
      <div className="mt-4 text-[16px] leading-relaxed text-dim">{children}</div>
    </section>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{label}</dt>
      <dd className="mt-1.5 text-[15px] text-ink">{children}</dd>
    </div>
  );
}

const linkBtn = "inline-flex items-center gap-2 rounded-md border px-4 py-2.5 font-mono text-[13px] transition-colors";

/** A project page: facts first, then the problem, how it works, the hard part and the limits. */
export default function CaseStudy({ item }: { item: CaseFile }) {
  const related = CASE_FILES.filter((c) => c.slug !== item.slug)
    .sort((a, b) => Number(b.kind === item.kind) - Number(a.kind === item.kind))
    .slice(0, 2);

  return (
    <>
      <article className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{item.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-dim">{item.subtitle}</p>

        <dl className="panel mt-8 grid grid-cols-2 gap-x-6 gap-y-5 px-5 py-5 sm:flex sm:justify-between sm:px-7">
          <Fact label="Timeline">{item.timeline}</Fact>
          <Fact label="Type">{item.kind}</Fact>
          {item.team ? <Fact label="Team">{item.team}</Fact> : null}
          <Fact label="Status">
            <StatusChip status={item.status} />
          </Fact>
        </dl>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Built with">
          {item.stack.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          {item.links.live ? (
            <a href={item.links.live} target="_blank" rel="noopener noreferrer" className={`${linkBtn} border-accent bg-accent text-on-accent hover:opacity-90`}>
              <ExternalLink width={15} height={15} /> Live demo
            </a>
          ) : null}
          {item.links.source ? (
            <a href={item.links.source} target="_blank" rel="noopener noreferrer" className={`${linkBtn} border-line-strong bg-surface text-ink hover:border-accent-dim hover:text-accent`}>
              <GitHub width={15} height={15} /> Source code
            </a>
          ) : null}
        </div>

        {item.evidence ? (
          <figure className="mt-10">
            <Image
              src={item.evidence.src}
              alt={`${item.title}: ${item.evidence.caption}`}
              width={item.evidence.w}
              height={item.evidence.h}
              sizes="(min-width: 800px) 768px, 100vw"
              priority
              className="h-auto w-full rounded-lg border border-line"
            />
            <figcaption className="mt-2.5 text-[13px] text-faint">{item.evidence.caption}</figcaption>
          </figure>
        ) : null}

        {item.result ? <p className="mt-10 border-l-2 border-accent pl-4 text-[17px] leading-relaxed text-ink">{item.result}</p> : null}

        <Section title="The problem">{item.problem}</Section>
        <Section title="The approach">{item.approach}</Section>
        {item.role ? <Section title="My role">{item.role}</Section> : null}

        {item.features ? (
          <Section title="What it does">
            <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {item.features.map((f) => (
                <li key={f.title}>
                  <h3 className="text-[16px] font-semibold text-ink">{f.title}</h3>
                  <p className="mt-1 text-[15px]">{f.body}</p>
                </li>
              ))}
            </ul>
          </Section>
        ) : null}

        <Section title="How it works">
          <ol className="arch-flow">
            {item.architecture.map((a, i) => (
              <li key={a} className="arch-node">
                <span className="arch-num">{i + 1}</span>
                <span className="text-[15px]">{a}</span>
              </li>
            ))}
          </ol>
        </Section>

        {item.slug === "pit-wall" ? (
          <Section title="Live from the app">
            <RaceWidget />
          </Section>
        ) : null}
        {item.slug === "resolvr" ? (
          <Section title="Try it">
            {item.note ? <p className="mb-5">{item.note}</p> : null}
            <IncidentReplay />
          </Section>
        ) : null}

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          <section className="panel px-5 py-5 sm:px-6">
            <h2 className="text-lg font-semibold text-ink">The hard part</h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-dim">{item.hardPart}</p>
          </section>
          <section className="panel px-5 py-5 sm:px-6">
            <h2 className="text-lg font-semibold text-ink">What I learned</h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-dim">{item.learned}</p>
          </section>
        </div>

        {item.evaluation ? (
          <Section title="Results">
            <p>
              {item.evaluation.metric} {item.evaluation.method} Baseline: {item.evaluation.baseline}.
            </p>
            <div className="mt-5 overflow-x-auto rounded-md border border-line">
              <table className="w-full font-mono text-[13px]">
                <thead className="bg-surface text-left text-[11px] uppercase tracking-[0.08em] text-faint">
                  <tr>
                    {["season", "races", "model", "baseline", "diff"].map((h, i) => (
                      <th key={h} className={`px-3 py-2.5 font-normal sm:px-4 ${i ? "text-right" : ""}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {item.evaluation.rows.map((r) => {
                    const d = Math.round((r.model - r.baseline) * 10) / 10;
                    return (
                      <tr key={r.season} className="text-right text-dim">
                        <td className="px-3 py-2.5 text-left text-ink sm:px-4">{r.season}</td>
                        <td className="px-3 py-2.5 sm:px-4">{r.races}</td>
                        <td className="px-3 py-2.5 text-ink sm:px-4">{r.model.toFixed(1)}%</td>
                        <td className="px-3 py-2.5 sm:px-4">{r.baseline.toFixed(1)}%</td>
                        <td className={`px-3 py-2.5 sm:px-4 ${d < 0 ? "text-warn" : "text-ok"}`}>
                          {d > 0 ? "+" : d < 0 ? "−" : "±"}
                          {Math.abs(d).toFixed(1)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-ink">{item.evaluation.verdict}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-faint">{item.evaluation.source}</p>
          </Section>
        ) : null}

        {item.limitations ? <Section title="Known limits">{item.limitations}</Section> : null}
        {item.demoNote ? <Section title="About the demo">{item.demoNote}</Section> : null}
      </article>

      <section className="mt-20 border-t border-line pt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">More projects</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {related.map((c) => (
            <ProjectCard key={c.slug} item={c} />
          ))}
        </div>
      </section>
    </>
  );
}
