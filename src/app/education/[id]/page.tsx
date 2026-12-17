import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import InsidePage, { inquiryLink, PageLink } from "@/components/InsidePage";
import MetricStrip from "@/components/MetricStrip";
import { educators } from "@/data/educators";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return educators.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: educators.find((educator) => educator.id === id)?.name ?? "Educator profile" };
}

export default async function EducatorPage({ params }: Props) {
  const { id } = await params;
  const educator = educators.find((entry) => entry.id === id);
  if (!educator) notFound();

  return <InsidePage kind="tutor">
    <article className="mk-frame mk-tutor-layout">
      <aside className="mk-tutor-bio">
        <Link href="/education" className="mk-back"><ArrowLeft size={16} /> All educators</Link>
        <Image src={educator.image} alt={educator.name} priority width={240} height={240} sizes="(max-width: 600px) 168px, 240px" />
        <h1>{educator.name}</h1>
        <p>{educator.subjects.join(" · ")}</p>
        <PageLink href={inquiryLink("education", "Tutoring inquiry for " + educator.name)}>Ask about tutoring</PageLink>
      </aside>
      <section className="mk-tutor-lessons">
        <h2>Subjects and levels</h2>
        <MetricStrip metrics={[{ label: "Teaching level categories", value: educator.teaching.length }]} />
        <dl>
          {educator.teaching.map(({ level, subjects }) => <div key={level}>
            <dt>{level}</dt>
            <dd>{subjects.join(", ")}</dd>
          </div>)}
        </dl>
      </section>
    </article>
  </InsidePage>;
}
