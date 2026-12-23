import type { Metadata } from "next";
import { CASE_FILES, SMALLER_BUILDS } from "@/lib/data";
import SeverityProvider from "@/components/severity/SeverityProvider";
import StatusBar from "@/components/StatusBar";
import ProjectCard from "@/components/ProjectCard";
import Footer from "@/components/Footer";

const title = "Projects — Mithil Batra";
const description = `${CASE_FILES.length} case studies: the problem, how each project works, the hard part and what it can't do yet.`;
export const metadata: Metadata = { title, description, alternates: { canonical: "/projects" }, openGraph: { title, description } };

export default function ProjectsPage() {
  return (
    <SeverityProvider>
      <StatusBar />
      <main className="shell pb-24 pt-28 sm:pt-32">
        <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Projects</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-dim">
          Each one is a short case study: the problem, how it works, the hard part, and what it can&apos;t do yet.
        </p>

        <h2 className="mt-12 text-lg font-semibold text-ink">
          Case studies <span className="font-mono text-[13px] font-normal text-faint">({CASE_FILES.length})</span>
        </h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {CASE_FILES.map((c) => (
            <ProjectCard key={c.slug} item={c} />
          ))}
        </div>

        <h2 className="mt-16 text-lg font-semibold text-ink">Smaller builds</h2>
        <ul className="panel mt-5 divide-y divide-line">
          {SMALLER_BUILDS.map((b) => (
            <li key={b.title} className="px-5 py-4 sm:flex sm:items-baseline sm:justify-between sm:gap-8 sm:px-6">
              <div>
                <a href={b.source} target="_blank" rel="noopener noreferrer" className="link-underline text-[15px] font-medium">
                  {b.title} ↗
                </a>
                <p className="mt-1 text-[14.5px] text-dim">{b.detail}</p>
              </div>
              <span className="mt-2 block shrink-0 font-mono text-[11.5px] text-faint sm:mt-0">{b.stack}</span>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </SeverityProvider>
  );
}
