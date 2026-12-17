import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import InsidePage from "@/components/InsidePage";
import { contactLocation, defaultContactNumber, defaultContactPhoneHref } from "@/data/contact";

export const metadata: Metadata = { title: "Contact" };

type Props = { searchParams: Promise<{ subject?: string | string[]; division?: string | string[] }> };

export default async function ContactPage({ searchParams }: Props) {
  const { subject, division } = await searchParams;
  const initialSubject = typeof subject === "string" ? subject : "";
  const initialDivision = typeof division === "string" ? division : "";

  return <InsidePage kind="connect">
    <div className="mk-frame mk-contact-layout">
      <header className="mk-contact-intro">
        <p className="mk-kicker">Contact MKGC</p>
        <h1>How can we help?</h1>
        <p className="mk-lede">Tell us what you need and which team you'd like to reach.</p>
        <address>
          <a href="mailto:info@mkgc.com.pk"><Mail size={18} /> info@mkgc.com.pk</a>
          <a href={defaultContactPhoneHref}><Phone size={18} aria-hidden="true" /> {defaultContactNumber}</a>
          <p className="flex items-center gap-2"><MapPin size={18} className="shrink-0" aria-hidden="true" /> {contactLocation}</p>
          <Link href="/companies">Find the right division <ArrowUpRight size={18} /></Link>
        </address>
        <p className="mt-5 text-sm">Your trust, our responsibility.</p>
      </header>
      <section className="mk-contact-form-panel" aria-labelledby="mk-inquiry-heading">
        <h2 id="mk-inquiry-heading">Write an inquiry</h2>
        <p>The form prepares a draft in your device's email app.</p>
        <ContactForm key={JSON.stringify([initialSubject, initialDivision])} subject={initialSubject} division={initialDivision} />
      </section>
    </div>
  </InsidePage>;
}
