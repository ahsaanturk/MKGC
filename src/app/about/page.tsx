import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import EditorialPhoto from "@/components/EditorialPhoto";
import InsidePage, { PageLink } from "@/components/InsidePage";
import MetricStrip from "@/components/MetricStrip";
import { mkgcStartYear } from "@/data/companies";
import { contactLocation } from "@/data/contact";
import { directory } from "@/data/directory";
import { divisionPages } from "@/data/division-pages";
import { upcomingProjects } from "@/data/upcoming";

export const metadata: Metadata = {
  title: "About MKGC",
  description: "Learn how Mazhar Khan Group of Companies grew from MK Marketing and explore its business, education, technology, shopping, and travel services.",
};

const values = ["Honesty", "Quality", "Hard work", "Trust", "Growth for all"];
const categories = [...new Set(directory.map(({ category }) => category))];

export default function AboutPage() {
  return <InsidePage kind="about-story">
    <article className="mk-frame mk-about-layout">
      <header className="mk-about-opening">
        <p className="mk-kicker">Mazhar Khan Group of Companies</p>
        <h1>From MK Marketing to MKGC</h1>
        <p className="mk-lede">Based in {contactLocation}, Mazhar Khan Group of Companies helps businesses promote and grow, supports students and job seekers, and connects families with shopping and travel services.</p>
        <PageLink href="/companies">Explore our divisions</PageLink>
      </header>
      <EditorialPhoto className="mk-about-photo" photo={{ collection: "divisions-business", tile: 0 }} />
      <section className="mk-about-chairman">
        <p className="mk-kicker">Mazhar Khan · Chairman</p>
        <h2>How we started</h2>
        <p>Chairman Mazhar Khan started MK Marketing in {mkgcStartYear}. What began with marketing and branding grew into a group that could help with more of the work its customers needed, from printing and advertising to buying or selling property and building software.</p>
        <p>The same approach guides our learning and career services. Students can find tutors and exam support, children and adults can study with the Quran Academy, and people preparing for work can find practical IT courses, CV guidance, and interview preparation.</p>
        <MetricStrip metrics={[
          { label: "Divisions", value: directory.length },
          { label: "Proposed projects", value: upcomingProjects.length },
        ]} />
      </section>
      <div className="mk-about-purpose">
        <section><h2>Our vision</h2><p>Make it easier to find business services, education, and career support in one place, and create more opportunities for Pakistani talent to reach wider markets.</p></section>
        <section><h2>Our mission</h2><p>Provide affordable, high-quality services, help young people develop skills they can use at work, and give customers a clear way to reach the right team.</p></section>
        <section><h2>Our values</h2><ul>{values.map((value) => <li key={value}>{value}</li>)}</ul></section>
      </div>
      <section className="mk-about-services" aria-labelledby="about-services-title">
        <h2 id="about-services-title">What we do</h2>
        <div className="mk-about-service-grid">
          {categories.map((category) => <section key={category}>
            <h3>{category}</h3>
            <ul>{directory.filter((division) => division.category === category).map(({ id, name }) => <li key={id}>
              <Link href={"/companies/" + id}>{name}<ArrowUpRight size={15} aria-hidden="true" /></Link>
              <p>{divisionPages[id].summary}</p>
            </li>)}</ul>
          </section>)}
        </div>
      </section>
      <section className="mk-about-next" aria-labelledby="about-next-title">
        <div>
          <h2 id="about-next-title">What we’re working toward</h2>
          <p>Proposals include an MKGC mobile app, a university, affordable housing, and international branches.</p>
        </div>
        <div className="mk-actions">
          <PageLink href="/upcoming">View upcoming projects</PageLink>
          <PageLink href="/contact" secondary>Contact MKGC</PageLink>
        </div>
      </section>
    </article>
  </InsidePage>;
}
