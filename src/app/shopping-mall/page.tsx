import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, Cpu, Gem, ShoppingBag, Sparkles } from "lucide-react";
import InsidePage, { inquiryLink, PageLink } from "@/components/InsidePage";
import MetricStrip from "@/components/MetricStrip";
import { shoppingCategories } from "@/data/mall-catalog";

export const metadata: Metadata = { title: "MK Shopping Mall" };

const icons = { daily: ShoppingBag, fashion: Gem, beauty: Sparkles, technology: Cpu };

export default function ShoppingMallPage() {
  return <InsidePage kind="market">
    <header className="mk-market-cover">
      <Image src="/images/mall-atrium.webp" alt="" fill priority sizes="100vw" />
      <div className="mk-frame">
        <h1>MK Shopping Mall</h1>
        <p className="mk-lede">Browse product categories and contact the team for availability and delivery options.</p>
        <a className="mk-action" href="#features">Browse categories <ArrowDown size={16} /></a>
      </div>
    </header>
    <section className="mk-frame mk-market-catalog" id="features">
      <div className="mk-caption-split">
        <h2>Shop by category</h2>
        <MetricStrip metrics={[{ label: "Product categories", value: shoppingCategories.length }]} />
      </div>
      <div className="mk-market-grid">
        {shoppingCategories.map(({ id, name, description }) => {
          const Icon = icons[id as keyof typeof icons];
          return <article key={id}>
            <Icon size={30} aria-hidden="true" />
            <h3>{name}</h3><p>{description}</p>
            <PageLink href={inquiryLink("shopping-mall", name + " availability")} secondary>Check availability</PageLink>
          </article>;
        })}
      </div>
      <div className="mk-market-delivery">
        <div><h2>Delivery inquiries</h2><p>Share the items you need and your delivery area.</p></div>
        <PageLink href={inquiryLink("shopping-mall", "Delivery inquiry")}>Ask about delivery</PageLink>
      </div>
    </section>
  </InsidePage>;
}
