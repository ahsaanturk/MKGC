"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { educators } from "@/data/educators";

const levels = [...new Set(educators.flatMap(({ teaching }) => teaching.map(({ level }) => level)))];

export default function EducatorDirectory() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("");
  const search = query.trim().toLowerCase();
  const results = educators.filter((educator) => {
    const teaching = educator.teaching.filter((entry) => !level || entry.level === level);
    const subjects = teaching.flatMap((entry) => [entry.level, ...entry.subjects]);
    if (!level) subjects.push(...educator.subjects);

    return teaching.length > 0 && [educator.name, ...subjects].some((value) => value.toLowerCase().includes(search));
  });

  return <section className="mk-frame mk-educator-list" aria-label="Educators">
    <div className="mk-filters">
      <label>Find a tutor<span className="mk-search"><Search size={18} aria-hidden="true" />
        <input type="search" placeholder="Name or subject" value={query} onChange={(event) => setQuery(event.target.value)} />
      </span></label>
      <label>Teaching level<select value={level} onChange={(event) => setLevel(event.target.value)}>
        <option value="">All levels</option>
        {levels.map((item) => <option key={item}>{item}</option>)}
      </select></label>
      <p role="status">{results.length} {results.length === 1 ? "educator" : "educators"}</p>
    </div>
    {results.length ? <div className="mk-educator-grid">
      {results.map((educator) => <Link href={"/education/" + educator.id} className="mk-educator-card" key={educator.id}>
        <Image src={educator.image} alt="" width={100} height={100} sizes="100px" />
        <div><h2>{educator.name}</h2><p>{educator.subjects.join(" · ")}</p></div>
        <ArrowUpRight size={19} aria-hidden="true" />
      </Link>)}
    </div> : <p className="mk-empty">No educators match your filters.</p>}
  </section>;
}
