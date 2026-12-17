import type { EditorialPhoto } from "@/data/division-stories";

type MarketingService = {
  title: string;
  description: string;
  photo: EditorialPhoto;
  items: string[];
};

export const marketingServices: MarketingService[] = [
  {
    title: "Marketing strategy",
    description: "Plan how to reach your audience and promote your business across the right channels.",
    photo: { collection: "marketing-services", tile: 0 },
    items: ["Audience and competitor research", "Campaign and media planning", "Launch calendars and sales promotions"],
  },
  {
    title: "Branding and design",
    description: "Give your business a consistent identity across packaging, print, signage, and digital channels.",
    photo: { collection: "marketing-services", tile: 1 },
    items: ["Logo and visual identity", "Business stationery and packaging", "Campaign creative and artwork"],
  },
  {
    title: "Printing and production",
    description: "Prepare artwork and request a print quote based on format, material, finish, and quantity.",
    photo: { collection: "marketing-services", tile: 2 },
    items: ["Business cards, letterheads, flyers, and brochures", "Catalogues, menus, posters, and invitations", "Labels, stickers, and packaging print", "Digital and offset print inquiries"],
  },
  {
    title: "Outdoor advertising and signage",
    description: "Plan large-format advertising and signage for storefronts, events, and roadside placements.",
    photo: { collection: "marketing-services", tile: 3 },
    items: ["Billboards, hoardings, and flex banners", "Shop signs, window vinyl, and vehicle branding", "Roll-up stands, acrylic signs, and display boards"],
  },
  {
    title: "Digital and media advertising",
    description: "Develop ads for the screens and publications your customers use.",
    photo: { collection: "marketing-services", tile: 4 },
    items: ["Social media and search campaigns", "Product photography and promotional video", "Print and broadcast media inquiries"],
  },
  {
    title: "Retail and event promotions",
    description: "Bring launch campaigns and in-store promotions to life with coordinated creative and print materials.",
    photo: { collection: "marketing-services", tile: 5 },
    items: ["Store openings, exhibitions, and activations", "Point-of-sale displays and promo kits", "Branded merchandise and event collateral"],
  },
];

export const marketingPackages = [
  {
    name: "Brand Starter",
    description: "For a new business or a brand refresh.",
    items: ["Logo and visual direction", "Business stationery artwork", "Launch social graphics"],
  },
  {
    name: "Print & Signage",
    description: "For shops, offices, and events that need physical materials.",
    items: ["Print-ready artwork", "A choice of brochures, flyers, or cards", "Signage, banner, or window vinyl options"],
  },
  {
    name: "Local Advertising",
    description: "For businesses promoting an offer or reaching nearby customers.",
    items: ["Local campaign plan", "Outdoor or retail advertising artwork", "Social media ad creative"],
  },
  {
    name: "Launch Campaign",
    description: "For product launches, store openings, and larger campaigns.",
    items: ["Launch brief and rollout schedule", "Print, signage, and digital creative", "Photo, video, or media placement options"],
  },
];
