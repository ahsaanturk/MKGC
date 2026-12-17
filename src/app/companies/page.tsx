import type { Metadata } from "next";
import CompanyDirectory from "@/components/CompanyDirectory";
import InsidePage from "@/components/InsidePage";
import MetricStrip from "@/components/MetricStrip";
import { directory } from "@/data/directory";

export const metadata: Metadata = { title: "Our companies" };

export default function CompaniesPage() {
  return <InsidePage kind="portfolio">
    <header className="mk-frame mk-band mk-caption-split">
      <div>
        <p className="mk-kicker">MKGC directory</p>
        <h1>Find the right division</h1>
        <p className="mk-lede">Explore the companies and teams that make up MKGC.</p>
      </div>
      <MetricStrip metrics={[
        { label: "Divisions", value: directory.length },
        { label: "Categories", value: new Set(directory.map(({ category }) => category)).size },
      ]} />
    </header>
    <CompanyDirectory />
  </InsidePage>;
}
