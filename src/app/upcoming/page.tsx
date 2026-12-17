import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import InsidePage, { PageLink } from "@/components/InsidePage";
import MetricStrip from "@/components/MetricStrip";
import { upcomingProjects } from "@/data/upcoming";

export const metadata: Metadata = { title: "Upcoming projects" };

export default function UpcomingPage() {
  return <InsidePage kind="roadmap">
    <div className="mk-frame mk-roadmap-layout">
      <header>
        <Link href="/about" className="mk-back"><ArrowLeft size={16} /> About MKGC</Link>
        <h1>Upcoming projects</h1>
        <p className="mk-lede">MKGC's plans for education, housing, digital services, and international expansion.</p>
        <MetricStrip metrics={[{ label: "Proposed projects", value: upcomingProjects.length }]} />
        <PageLink href="/contact?subject=Upcoming+projects+inquiry" secondary>Ask about a project</PageLink>
      </header>
      <ol>
        {upcomingProjects.map(({ name, area, summary }) => <li key={name}>
          <div className="mk-roadmap-meta"><span>{area}</span><span>Proposed</span></div>
          <h2>{name}</h2><p>{summary}</p>
        </li>)}
      </ol>
    </div>
  </InsidePage>;
}
