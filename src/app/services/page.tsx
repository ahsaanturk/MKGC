import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, AudioLines, Box, Clapperboard, Laptop, Megaphone, Palette, Sparkles } from "lucide-react";
import InsidePage, { inquiryLink, PageLink } from "@/components/InsidePage";
import MetricStrip from "@/components/MetricStrip";
import { creativeServices, creativeTools } from "@/data/creative-services";

export const metadata: Metadata = { title: "Creative services" };

const icons = [Palette, Clapperboard, AudioLines, Box, Megaphone, Sparkles, Laptop];
const brief = inquiryLink("digital-media", "Creative services project brief");

export default function ServicesPage() {
  return <InsidePage kind="studio">
    <header className="mk-frame mk-studio-cover">
      <div>
        <p className="mk-kicker">Muhammad Anas</p>
        <h1>Creative services</h1>
        <p className="mk-lede">Design, video, sound, and 3D production for brands and digital products.</p>
        <PageLink href={brief}>Send a project brief</PageLink>
      </div>
      <Image src="/images/creative-studio.webp" alt="" fill priority sizes="(max-width: 760px) 100vw, 65vw" />
    </header>
    <div className="mk-frame mk-studio-body">
      <MetricStrip metrics={[
        { label: "Creative disciplines", value: creativeServices.length },
        { label: "Listed capabilities", value: creativeServices.reduce((count, group) => count + group.skills.length, 0) },
      ]} />
      <div className="mk-studio-index">
        <nav aria-label="Creative disciplines">
          {creativeServices.map(({ id, title }) => <a key={id} href={"#" + id}>{title} <ArrowDown size={14} aria-hidden="true" /></a>)}
        </nav>
        <section aria-label="Creative capabilities" className="mk-studio-capabilities">
          {creativeServices.map(({ id, title, skills }, index) => {
            const Icon = icons[index] ?? Sparkles;
            return <article id={id} key={id}>
              <Icon size={23} aria-hidden="true" />
              <h2>{title}</h2>
              <ul>{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </article>;
          })}
        </section>
      </div>
      <div className="mk-studio-project">
        <Image src="/images/web-development-campaign.webp" width={700} height={869} sizes="(max-width: 760px) 100vw, 420px" alt="MKGC web development social media campaign artwork" />
        <div>
          <h2>Web development campaign artwork</h2>
          <p>A promotional design from MKGC's social media assets.</p>
          <PageLink href={inquiryLink("digital-media", "Campaign artwork inquiry")} secondary>Ask about campaign design</PageLink>
        </div>
      </div>
      <section className="mk-studio-tools">
        <h2>Software and tools</h2>
        <ul>{creativeTools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
      </section>
    </div>
  </InsidePage>;
}
