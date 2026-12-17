type DivisionPage = {
  headline: string;
  summary: string;
  section: string;
  inquiry: string;
  offers: { title: string; description: string; href?: string }[];
};

export const divisionPages: Record<string, DivisionPage> = {
  "marketing": {
    headline: "Campaign strategy and branding",
    summary: "Plan the message, audience, and channels for your next launch.",
    section: "Campaign planning", inquiry: "Start a campaign brief",
    offers: [
      { title: "Set the goal", description: "Define the audience, market, and outcome you want." },
      { title: "Build the brand", description: "Develop your positioning, messaging, and visual identity." },
      { title: "Plan the rollout", description: "Choose the channels, deliverables, and launch schedule." },
    ],
  },
  "real-estate": {
    headline: "Find the right property",
    summary: "Get help buying, selling, or evaluating residential and commercial property.",
    section: "Property services", inquiry: "Share your property requirements",
    offers: [
      { title: "Buy property", description: "Discuss plots, houses, and your preferred location and budget." },
      { title: "Sell property", description: "Share your property details and timeline, and ask about the steps and paperwork involved." },
      { title: "Commercial property", description: "Discuss requirements for a shop, office, or commercial investment." },
    ],
  },
  "education": {
    headline: "Support for every stage of learning",
    summary: "Get help with admissions, exam preparation, study resources, and tutoring from school through university.",
    section: "Learning pathways", inquiry: "Ask MK Education",
    offers: [
      { title: "Admissions", description: "Get guidance on applications and next steps." },
      { title: "Exam preparation", description: "Discuss the exam, syllabus, and preparation timeline." },
      { title: "Study resources", description: "Ask about notes and practice materials for your class." },
      { title: "Tutoring", description: "Compare educators by subject and grade.", href: "/education" },
    ],
  },
  "software": {
    headline: "Websites, apps, and business software",
    summary: "Scope a website, mobile app, e-commerce store, or business system with MK Software.",
    section: "Software solutions", inquiry: "Discuss a software project",
    offers: [
      { title: "Web & e-commerce", description: "Plan a new website or online storefront." },
      { title: "Mobile apps", description: "Scope a mobile product and the features your users need." },
      { title: "Business systems", description: "Discuss operations software, integrations, and reporting." },
    ],
  },
  "trading": {
    headline: "Learn trading step by step",
    summary: "Explore trading concepts, common account types, and mentorship options.",
    section: "Learning roadmap", inquiry: "Ask about training",
    offers: [
      { title: "Foundations", description: "Understand market basics, terminology, and risk." },
      { title: "Accounts and platforms", description: "Compare account types and learn how trading platforms work." },
      { title: "Live training and mentorship", description: "Ask about live training, guided practice, and mentor feedback." },
    ],
  },
  "digital-marketing": {
    headline: "Find the right channels for growth",
    summary: "Build a campaign around your audience, budget, and measurable goals.",
    section: "Digital channels", inquiry: "Write a campaign brief",
    offers: [
      { title: "Search", description: "Improve discoverability through SEO and Google Ads." },
      { title: "Social and paid media", description: "Plan social media campaigns and paid placements on platforms such as Facebook." },
      { title: "Content and measurement", description: "Build content and track performance against your goals." },
    ],
  },
  "quran-academy": {
    headline: "Quran classes for children and adults",
    summary: "Explore online and in-person Quran classes for children and adults, with programs for beginners and experienced learners.",
    section: "Quran programs", inquiry: "Ask about enrolment",
    offers: [
      { title: "Nazra", description: "Build confidence in reading and reciting the Quran." },
      { title: "Hifz", description: "Discuss a memorization plan and revision routine." },
      { title: "Tajweed", description: "Practise pronunciation and rules of recitation." },
      { title: "Translation & Tafsir", description: "Explore Quran translation and interpretation." },
    ],
  },
  "it-centre": {
    headline: "Develop practical technology skills",
    summary: "Explore training in computing, programming, digital production, and freelancing.",
    section: "Course catalogue", inquiry: "Ask about available classes",
    offers: [
      { title: "Computer fundamentals", description: "Build confidence with productivity tools and everyday computing." },
      { title: "Programming", description: "Explore languages and practical development exercises." },
      { title: "Design and editing", description: "Practise graphic design and video production." },
      { title: "Freelancing", description: "Learn how to prepare a portfolio and work with clients." },
    ],
  },
  "shopping-mall": {
    headline: "Shop with MKGC",
    summary: "Explore product categories and ask about availability, ordering, and delivery.",
    section: "Shopping and delivery", inquiry: "Send a shopping inquiry",
    offers: [
      { title: "Browse the catalogue", description: "Explore daily essentials, fashion, beauty, and technology.", href: "/shopping-mall" },
      { title: "Check availability", description: "Tell the shopping team what you need and where you are." },
    ],
  },
  "career-hub": {
    headline: "Plan your next career move",
    summary: "Get support for career decisions, applications, and interviews.",
    section: "Career support", inquiry: "Book a career inquiry",
    offers: [
      { title: "Choose a direction", description: "Discuss career paths and the skills they require." },
      { title: "Prepare your CV", description: "Organize your experience and tailor your CV for an application." },
      { title: "Practise interviews", description: "Prepare examples and rehearse common interview questions." },
      { title: "Books and video courses", description: "Ask which career guides and video courses are currently available." },
    ],
  },
  "tour-travel": {
    headline: "Plan a trip with MK Tours & Travels",
    summary: "Discuss itineraries, transport, hotels, and pilgrimage arrangements.",
    section: "Destinations and travel services", inquiry: "Request a travel quote",
    offers: [
      { title: "Kashmir", description: "Ask about destination options, transport, and multi-day itineraries." },
      { title: "Northern Areas", description: "Plan a trip around the dates, places, and stops that suit your group." },
      { title: "Custom Pakistan tours", description: "Discuss group transport, hotels, and a custom itinerary." },
      { title: "Umrah", description: "Ask about tickets and travel arrangements.", href: "/contact?division=tour-travel&subject=Umrah+travel+inquiry" },
    ],
  },
  "digital-media": {
    headline: "Production and promotion",
    summary: "Plan advertising and media production around the intended audience and distribution format.",
    section: "Media formats", inquiry: "Discuss a media placement",
    offers: [
      { title: "TV and digital advertising", description: "Ask about suitable formats and available placements." },
      { title: "Brand and social video", description: "Develop promotional films, short videos, and campaign assets." },
      { title: "Creative production", description: "Explore cinematics, 3D, post-production, and sound.", href: "/services" },
    ],
  },
};
