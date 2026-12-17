"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import DirectoryCompanyCard from "@/components/DirectoryCompanyCard";
import { directory } from "@/data/directory";
import { divisionPages } from "@/data/division-pages";

const categories = [...new Set(directory.map(({ category }) => category))];

export default function CompanyDirectory() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const search = query.trim().toLowerCase();
  const results = directory.filter((company) => {
    const page = divisionPages[company.id];
    const offers = page.offers.flatMap(({ title, description, items }) => [title, description, ...(items ?? [])]);
    return (!category || company.category === category) &&
      [company.name, company.category, page.summary, ...offers, ...company.services]
        .some((value) => value.toLowerCase().includes(search));
  });

  return <section className="mk-frame mk-company-list" aria-label="Company directory">
    <div className="mk-filters">
      <label>Search the directory<span className="mk-search"><Search size={18} aria-hidden="true" />
        <input type="search" placeholder="Company or service" value={query} onChange={(event) => setQuery(event.target.value)} />
      </span></label>
      <label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}>
        <option value="">All categories</option>
        {categories.map((item) => <option key={item}>{item}</option>)}
      </select></label>
      <p role="status">{results.length} {results.length === 1 ? "division" : "divisions"}</p>
    </div>
    {results.length ? <div className="mk-company-grid">
      {results.map((company) => <DirectoryCompanyCard key={company.id} company={company} />)}
    </div> : <p className="mk-empty">No divisions match your filters.</p>}
  </section>;
}
