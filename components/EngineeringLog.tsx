import Link from "next/link";
import { CASE_FILES } from "@/lib/data";
import SectionHeader from "./ui/SectionHeader";
import ProjectCard from "./ProjectCard";
import Reveal from "./ui/Reveal";

export default function EngineeringLog() {
  return (
    <section id="log" className="scroll-mt-24 py-20 sm:py-28">
      <div className="shell">
        <SectionHeader
          index="01"
          command="ls ./projects | head -6"
          title="Projects"
          blurb="Each one is a short case study: the problem, how it works, the hard part, and what it can't do yet."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {CASE_FILES.slice(0, 6).map((c) => (
            <Reveal key={c.slug} className="h-full">
              <ProjectCard item={c} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface px-5 py-3 font-mono text-sm text-ink transition-colors hover:border-accent-dim hover:text-accent"
          >
            see all {CASE_FILES.length} projects →
          </Link>
        </div>
      </div>
    </section>
  );
}
