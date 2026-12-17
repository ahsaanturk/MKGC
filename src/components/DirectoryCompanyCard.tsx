import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import EditorialPhoto from "@/components/EditorialPhoto";
import type { Company } from "@/data/companies";
import { divisionStories } from "@/data/division-stories";
import { divisionPages } from "@/data/division-pages";

export default function DirectoryCompanyCard({ company }: { company: Company & { category: string } }) {
  return <Link className="mk-directory-card" href={"/companies/" + company.id}>
    <EditorialPhoto photo={divisionStories[company.id].photo} />
    <div className="mk-directory-copy">
      <span className="mk-kicker">{company.category}</span>
      <h2>{company.name}</h2>
      <p>{divisionPages[company.id].summary}</p>
      <ArrowUpRight size={20} aria-hidden="true" />
    </div>
  </Link>;
}
