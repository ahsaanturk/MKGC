import type { Metadata } from "next";
import EditorialPhoto from "@/components/EditorialPhoto";
import InsidePage, { PageLink } from "@/components/InsidePage";
import MetricStrip from "@/components/MetricStrip";
import { companies, mkgcStartYear } from "@/data/companies";
import { upcomingProjects } from "@/data/upcoming";

export const metadata: Metadata = { title: "About MKGC" };

const values = ["Honesty", "Quality", "Hard work", "Trust", "Growth for all"];

export default function AboutPage() {
  return <InsidePage kind="about-story">
    <article className="mk-frame mk-about-layout">
      <header className="mk-about-opening">
        <p className="mk-kicker">Mazhar Khan Group of Companies</p>
        <h1>From MK Marketing to MKGC</h1>
        <p className="mk-lede">MKGC traces its roots to {mkgcStartYear}, when Chairman Mazhar Khan started MK Marketing. The group now connects people with education, business services, property support, and technology.</p>
        <PageLink href="/companies">Explore our divisions</PageLink>
      </header>
      <EditorialPhoto className="mk-about-photo" photo={{ collection: "business", tile: 0 }} />
      <section className="mk-about-chairman">
        <p className="mk-kicker">Mazhar Khan · Chairman</p>
        <h2>Creating opportunities for Pakistani talent</h2>
        <p>MKGC's work brings together skills training for young people, growth services for businesses, and practical support for students and families.</p>
        <MetricStrip metrics={[
          { label: "Divisions", value: companies.length },
          { label: "Proposed projects", value: upcomingProjects.length },
        ]} />
      </section>
      <div className="mk-about-purpose">
        <section><h2>Our vision</h2><p>Build a platform where people can find education, career support, and business services, and where Pakistani talent can reach a wider audience.</p></section>
        <section><h2>Our mission</h2><p>Provide affordable, high-quality services and help young people build practical skills and careers.</p></section>
        <section><h2>Our values</h2><ul>{values.map((value) => <li key={value}>{value}</li>)}</ul></section>
      </div>
      <div className="mk-about-next"><h2>What we're working toward</h2><PageLink href="/upcoming">View upcoming projects</PageLink></div>
    </article>
  </InsidePage>;
}
