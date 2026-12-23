import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CASE_FILES } from "@/lib/data";
import SeverityProvider from "@/components/severity/SeverityProvider";
import StatusBar from "@/components/StatusBar";
import CaseStudy from "@/components/CaseStudy";
import Footer from "@/components/Footer";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => CASE_FILES.find((c) => c.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => CASE_FILES.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = find((await params).slug);
  if (!c) return {};
  const title = `${c.title}: case study — Mithil Batra`;
  const description = [c.subtitle, c.result].filter(Boolean).join(". ");
  return { title, description, alternates: { canonical: `/projects/${c.slug}` }, openGraph: { title, description, type: "article" } };
}

export default async function ProjectPage({ params }: Props) {
  const c = find((await params).slug);
  if (!c) notFound();
  return (
    <SeverityProvider>
      <StatusBar />
      <main className="shell pb-24 pt-28">
        <div className="mx-auto mb-8 max-w-3xl">
          <Link href="/projects" className="-my-2 inline-block py-2 font-mono text-[13px] text-faint transition-colors hover:text-accent">
            ← all projects
          </Link>
        </div>
        <CaseStudy item={c} />
      </main>
      <Footer />
    </SeverityProvider>
  );
}
