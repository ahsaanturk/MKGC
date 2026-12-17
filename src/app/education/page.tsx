import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import EducatorDirectory from "@/components/EducatorDirectory";
import InsidePage from "@/components/InsidePage";
import MetricStrip from "@/components/MetricStrip";
import { educators } from "@/data/educators";

export const metadata: Metadata = { title: "Educator directory" };

export default function EducationPage() {
  const levels = new Set(educators.flatMap(({ teaching }) => teaching.map(({ level }) => level)));
  return <InsidePage kind="learning">
    <header className="mk-learning-intro">
      <div className="mk-frame mk-caption-split">
        <div>
          <Link href="/companies/education" className="mk-back"><ArrowLeft size={16} /> MK Education</Link>
          <h1>Find an educator</h1>
          <p className="mk-lede">Browse teaching profiles by subject and level, from school tutoring to undergraduate support and sports coaching.</p>
        </div>
        <MetricStrip metrics={[{ label: "Educators", value: educators.length }, { label: "Teaching level categories", value: levels.size }]} />
      </div>
    </header>
    <EducatorDirectory />
  </InsidePage>;
}
