import { EXPERIENCE, OPEN_SOURCE } from "@/lib/data";
import SectionHeader from "./ui/SectionHeader";
import Reveal from "./ui/Reveal";

export default function Deployments() {
  return (
    <section id="deployments" className="scroll-mt-24 py-20 sm:py-28">
      <div className="shell">
        <SectionHeader
          index="03"
          command="git log --deployments"
          title="Deployment History"
          blurb="Where the code met production and other people's expectations."
        />

        <div className="space-y-4">
          {EXPERIENCE.map((d, i) => {
            return (
              <Reveal key={d.org + i}>
                <article className="panel px-5 py-6 sm:px-8 sm:py-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-xl font-semibold text-ink sm:text-2xl">{d.org}</h3>
                        <span
                          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em]"
                          style={{
                            color: "var(--ok)",
                            background: "color-mix(in srgb, var(--ok) 12%, transparent)",
                            border: "1px solid color-mix(in srgb, var(--ok) 20%, transparent)",
                          }}
                        >
                          <span aria-hidden>🟢</span> deployed
                        </span>
                      </div>
                      <p className="mt-1.5 text-[15px] text-accent">{d.role}</p>
                    </div>
                    <span className="font-mono text-sm text-faint">{d.period}</span>
                  </div>

                  <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-dim">{d.summary}</p>

                  {/* The internship as a CI/CD run — stages pass in sequence on scroll-in */}
                  <ol className="mt-5 flex flex-wrap items-center gap-y-2 font-mono text-[12px]" aria-label="Deployment pipeline">
                    {[...d.stages, "production"].map((s, j) => (
                      <li key={s} className="flex items-center">
                        {j > 0 ? <span className="pipe-link" style={{ ["--d" as string]: `${0.2 + j * 0.45}s` }} aria-hidden /> : null}
                        <span className="pipe-step" style={{ ["--d" as string]: `${0.2 + j * 0.45}s` }}>
                          <span className="pipe-check" aria-hidden>
                            {j === d.stages.length ? "▲" : "✓"}
                          </span>
                          {s}
                        </span>
                      </li>
                    ))}
                  </ol>

                  <ul className="mt-4 space-y-2.5">
                    {d.work.map((w, j) => (
                      <li key={j} className="flex gap-3 text-[15px] leading-relaxed text-dim">
                        <span className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-accent-dim" aria-hidden />
                        {w}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {d.tags.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}

          <Reveal>
            <article className="panel px-5 py-6 sm:px-8 sm:py-8">
              <h3 className="text-xl font-semibold text-ink sm:text-2xl">Open source</h3>
              <p className="mt-1.5 text-[15px] text-dim">{OPEN_SOURCE.length} pull requests merged into other people&apos;s projects.</p>
              <ul className="mt-5 divide-y divide-line">
                {OPEN_SOURCE.map((p) => (
                  <li key={p.url} className="py-3.5 last:pb-0 sm:flex sm:items-baseline sm:justify-between sm:gap-8">
                    <div>
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="link-underline break-words font-mono text-[13px]">
                        {p.repo} #{p.number} ↗
                      </a>
                      <p className="mt-1 text-[15px] leading-relaxed text-dim">{p.detail}</p>
                    </div>
                    <span className="mt-1 block shrink-0 font-mono text-[12px] text-faint sm:mt-0">{p.merged}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
