import { companies } from "@/data/companies";

export const companyCategories = [
  { name: "Business & property", ids: ["marketing", "real-estate", "trading"] },
  { name: "Learning & careers", ids: ["education", "quran-academy", "it-centre", "career-hub"] },
  { name: "Technology & media", ids: ["software", "digital-marketing", "digital-media"] },
  { name: "Shopping & travel", ids: ["shopping-mall", "tour-travel"] },
];

export const directory = companies.map((company) => ({
  ...company,
  category: companyCategories.find(({ ids }) => ids.includes(company.id))?.name ?? "Other",
}));
