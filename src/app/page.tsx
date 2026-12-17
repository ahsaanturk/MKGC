import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import EditorialPhoto from "@/components/EditorialPhoto";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <section className="shell section home-editorial" aria-labelledby="find-a-team">
        <div className="home-editorial-head">
          <h2 id="find-a-team">Find the right team</h2>
          <Link href="/companies" className="text-link">All 12 companies <ArrowUpRight size={17} /></Link>
        </div>
        <div className="home-feature-grid">
          <Link href="/companies/education" className="home-feature home-feature-education">
            <EditorialPhoto photo={{ collection: "community", tile: 0 }} />
            <div><h3>Education</h3><p>Find tutors by subject and grade level, or explore programs and training.</p><span>Explore MK Education <ArrowUpRight size={17} /></span></div>
          </Link>
          <Link href="/services" className="home-feature home-feature-creative">
            <div><h3>Creative services</h3><p>Explore Muhammad Anas’s capabilities in design, video, audio, 3D, and digital campaigns.</p><span>View creative services <ArrowUpRight size={17} /></span></div>
          </Link>
          <Link href="/shopping-mall" className="home-feature home-feature-mall">
            <div><h3>MK Shopping Mall</h3><span>Plan a visit <ArrowUpRight size={17} /></span></div>
          </Link>
        </div>
      </section>
    </>
  );
}
