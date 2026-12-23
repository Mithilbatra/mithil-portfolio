import type { Metadata } from "next";
import { PROFILE } from "@/lib/data";
import StatusBar from "@/components/StatusBar";
import Hero from "@/components/Hero";
import EngineeringLog from "@/components/EngineeringLog";
import Runbook from "@/components/Runbook";
import Deployments from "@/components/Deployments";
import StatusPage from "@/components/StatusPage";
import Systems from "@/components/Systems";
import Telemetry from "@/components/Telemetry";
import Activity from "@/components/Activity";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SeverityProvider from "@/components/severity/SeverityProvider";

export const revalidate = 21600; // re-render every 6h so the activity heatmap stays fresh

export const metadata: Metadata = { alternates: { canonical: "/" } };

const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  url: PROFILE.site,
  jobTitle: PROFILE.role,
  affiliation: { "@type": "CollegeOrUniversity", name: "National Institute of Technology, Delhi" },
  sameAs: [PROFILE.github, PROFILE.linkedin, PROFILE.leetcode, PROFILE.codeforces],
};

export default function Home() {
  return (
    <SeverityProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }} />
      <StatusBar />
      <main>
        <Hero />
        <EngineeringLog />
        <Runbook />
        <Deployments />
        <StatusPage />
        <Systems />
        <Telemetry />
        <Activity />
        <Contact />
      </main>
      <Footer />
    </SeverityProvider>
  );
}
