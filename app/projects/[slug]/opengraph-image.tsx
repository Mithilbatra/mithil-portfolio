import { ogCard, ogSize } from "@/lib/og-card";
import { CASE_FILES } from "@/lib/data";

export const alt = "Project case study — Mithil Batra";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => CASE_FILES.map((c) => ({ slug: c.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = CASE_FILES.find((x) => x.slug === slug) ?? CASE_FILES[0];
  return ogCard({
    kicker: "CASE STUDY",
    title: c.title,
    subtitle: c.subtitle,
    tag: c.kind.toUpperCase(),
    color: "#5de9a0",
    footer: c.stack.slice(0, 4).join(" · "),
  });
}
