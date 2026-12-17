import { Compass } from "lucide-react";
import InsidePage, { PageLink } from "@/components/InsidePage";

export default function NotFound() {
  return <InsidePage kind="lost">
    <section className="mk-frame mk-lost-panel">
      <Compass size={48} strokeWidth={1.3} aria-hidden="true" />
      <p className="mk-kicker">404</p>
      <h1>Page not found</h1>
      <p className="mk-lede">Try the company directory to find the page or service you need.</p>
      <div className="mk-actions">
        <PageLink href="/companies">Browse companies</PageLink>
        <PageLink href="/contact" secondary>Contact MKGC</PageLink>
        <PageLink href="/" secondary>Return home</PageLink>
      </div>
    </section>
  </InsidePage>;
}
