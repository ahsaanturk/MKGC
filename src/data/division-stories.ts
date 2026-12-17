export type EditorialPhoto = {
  collection: "business" | "community" | "divisions-business" | "divisions-community" | "marketing-services";
  tile: number;
};

type DivisionStory = {
  photo: EditorialPhoto;
  layout: "split" | "wide" | "banner" | "offset";
  accent: string;
  backdrop: string;
  heading: string;
  introduction: string;
  inquiries: string[];
};

export const divisionStories: Record<string, DivisionStory> = {
  marketing: {
    photo: { collection: "divisions-business", tile: 0 }, layout: "split", accent: "#f2a58e", backdrop: "#291511",
    heading: "Plan a campaign from the brief onward",
    introduction: "Start with the audience, the message, and where it needs to appear. The division covers brand strategy, advertising, and media planning.",
    inquiries: ["A launch campaign for a new product or location", "A brand identity that works across print and digital", "A media plan for a specific market or audience"],
  },
  "real-estate": {
    photo: { collection: "divisions-business", tile: 1 }, layout: "wide", accent: "#e8c791", backdrop: "#241c14",
    heading: "Explore a property project",
    introduction: "Share the site, intended use, and stage of development so the property team can identify the right service.",
    inquiries: ["Commercial or residential development", "Management of an existing property", "Investment or land acquisition advisory"],
  },
  education: {
    photo: { collection: "divisions-community", tile: 0 }, layout: "offset", accent: "#b7d9b4", backdrop: "#17251d",
    heading: "Find the right learning support",
    introduction: "Use the educator directory to compare subjects and grade levels. Contact MK Education for institutional programs or training inquiries.",
    inquiries: ["Tutoring by subject and grade level", "STEM and vocational education", "Executive and leadership development"],
  },
  software: {
    photo: { collection: "divisions-business", tile: 2 }, layout: "banner", accent: "#9cd6ff", backdrop: "#111c2c",
    heading: "Scope the software your team needs",
    introduction: "Bring a workflow you want to improve, a product idea, or an existing system you need to connect. The division covers development, implementation, and support.",
    inquiries: ["A website, online store, or mobile application", "Operations software such as POS, ERP, or CRM", "An integration, dashboard, or business automation project"],
  },
  trading: {
    photo: { collection: "divisions-business", tile: 3 }, layout: "split", accent: "#f3be83", backdrop: "#27180e",
    heading: "Coordinate a supply or trade inquiry",
    introduction: "Include the commodity, origin, destination, and expected volume when approaching the trading team.",
    inquiries: ["Import or export of a commodity", "Wholesale and distribution requirements", "Customs, freight, or fleet support"],
  },
  "digital-marketing": {
    photo: { collection: "divisions-business", tile: 4 }, layout: "offset", accent: "#e4b6fa", backdrop: "#25152b",
    heading: "Set a clear target for digital growth",
    introduction: "Describe the audience you want to reach and what you want them to do. Your current website, social channels, or campaign data can help scope the work.",
    inquiries: ["Search and social visibility", "Paid campaigns and lead generation", "Content, analytics, and conversion tracking"],
  },
  "quran-academy": {
    photo: { collection: "divisions-community", tile: 1 }, layout: "banner", accent: "#9fd5ba", backdrop: "#13251f",
    heading: "Choose a course that fits your level",
    introduction: "Tell the academy about the learner’s experience and goals, from beginning recitation to memorization and Tajweed.",
    inquiries: ["Noorani Qaida and beginner recitation", "Tajweed and Tarteel", "Hifz, Tafseer, or Islamic studies"],
  },
  "it-centre": {
    photo: { collection: "divisions-business", tile: 5 }, layout: "wide", accent: "#9de2dd", backdrop: "#102529",
    heading: "Plan your technology infrastructure",
    introduction: "Describe the systems you run, the sites they support, and the capacity or maintenance needs behind your inquiry.",
    inquiries: ["Hosting and colocation", "Networking and hardware", "Security monitoring and infrastructure maintenance"],
  },
  "shopping-mall": {
    photo: { collection: "divisions-community", tile: 2 }, layout: "offset", accent: "#ffd798", backdrop: "#2b1d11",
    heading: "Visit the mall or inquire about leasing",
    introduction: "Find shopping, dining, and entertainment information on the mall page. For retail space, share your store concept and approximate requirements.",
    inquiries: ["Shopping and dining information", "Cinema and family entertainment", "Retail space leasing"],
  },
  "career-hub": {
    photo: { collection: "divisions-community", tile: 3 }, layout: "split", accent: "#f4b9cf", backdrop: "#281720",
    heading: "Hire for a role or prepare for one",
    introduction: "Employers can share role requirements and hiring timelines. Candidates can ask about resume support, interview coaching, or skills development.",
    inquiries: ["Executive search and specialist hiring", "Recruitment for multiple roles", "Resume, interview, and workforce training support"],
  },
  "tour-travel": {
    photo: { collection: "divisions-community", tile: 4 }, layout: "wide", accent: "#b5ddf3", backdrop: "#15232d",
    heading: "Tell us where you want to go",
    introduction: "Include your destination, dates, number of travelers, and any flexibility so the team can narrow the options.",
    inquiries: ["Domestic and international travel", "Corporate trips and accommodation", "Hajj and Umrah travel inquiries"],
  },
  "digital-media": {
    photo: { collection: "divisions-community", tile: 5 }, layout: "banner", accent: "#ffab98", backdrop: "#291314",
    heading: "Put together a production brief",
    introduction: "Share what you need to produce, where it will run, and your delivery date. The creative services page lists Muhammad Anas’s production and post-production skills.",
    inquiries: ["Commercials, documentaries, and social video", "Studio or podcast production", "Visual effects, editing, and sound design"],
  },
};
