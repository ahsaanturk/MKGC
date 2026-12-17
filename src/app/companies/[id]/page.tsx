import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import EditorialPhoto from "@/components/EditorialPhoto";
import DigitalMarketingServices from "@/components/DigitalMarketingServices";
import SoftwareTechnologyServices from "@/components/SoftwareTechnologyServices";
import InsidePage, { inquiryLink, PageLink } from "@/components/InsidePage";
import MetricStrip from "@/components/MetricStrip";
import { companies } from "@/data/companies";
import { divisionStories } from "@/data/division-stories";
import { divisionPages } from "@/data/division-pages";
import { educators } from "@/data/educators";
import { shoppingCategories } from "@/data/mall-catalog";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return companies.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const company = companies.find((item) => item.id === id);
  return { title: company?.name ?? "Company", description: divisionPages[id]?.summary };
}

const destinations: Record<string, { href: string; label: string }> = {
  education: { href: "/education", label: "Find an educator" },
  "shopping-mall": { href: "/shopping-mall", label: "Browse the catalogue" },
  "digital-media": { href: "/services", label: "Explore creative services" },
};

export default async function CompanyPage({ params }: Props) {
  const { id } = await params;
  const company = companies.find((item) => item.id === id);
  if (!company) notFound();

  const page = divisionPages[id];
  const story = divisionStories[id];
  const destination = destinations[id];
  const contact = inquiryLink(id, "Inquiry regarding " + company.name);
  const palette = { "--mk-accent": story.accent, "--mk-tint": story.backdrop } as CSSProperties;
  const metrics = [{ label: page.section, value: page.offers.length }];
  if (id === "education") metrics.push({ label: "Listed educators", value: educators.length });
  if (id === "shopping-mall") metrics.push({ label: "Product categories", value: shoppingCategories.length });
  if (id === "software" || id === "digital-marketing") metrics.push({ label: "Listed services", value: company.services.length });

  return <InsidePage kind={"division mk-division-" + id + " mk-division-" + story.layout} style={palette}>
    <header className="mk-division-hero">
      <div className="mk-frame">
        <div className="mk-division-intro">
          <Link className="mk-back" href="/companies"><ArrowLeft size={16} /> All companies</Link>
          <p className="mk-kicker">MK {company.name}</p>
          <h1>{page.headline}</h1>
          <p className="mk-lede">{page.summary}</p>
          <div className="mk-actions">
            {destination && <PageLink href={destination.href}>{destination.label}</PageLink>}
            <PageLink href={contact} secondary={Boolean(destination)}>{page.inquiry}</PageLink>
          </div>
        </div>
        <EditorialPhoto className="mk-division-photo" photo={story.photo} />
      </div>
    </header>
    <section className="mk-frame mk-division-offers">
      <div className="mk-offer-title"><h2>{page.section}</h2><MetricStrip metrics={metrics} /></div>
      <ul className="mk-offer-grid">
        {page.offers.map(({ title, description, href }) => <li key={title}>
          <h3>{title}</h3>
          <p>{description}</p>
          {href && <PageLink href={href} secondary>Explore {title.toLowerCase()}</PageLink>}
        </li>)}
      </ul>
      {id === "software" && <SoftwareTechnologyServices />}
      {id === "digital-marketing" && <DigitalMarketingServices />}
    </section>
  </InsidePage>;
}
