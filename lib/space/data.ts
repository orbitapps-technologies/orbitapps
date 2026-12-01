import { PRODUCTS, type Product, type WorldTheme } from "@/lib/products";
import { CAPABILITIES, SITE } from "@/lib/site";

export type { WorldTheme };

/** One stop of the apps tour: a planet in the OrbitApps universe. */
export interface SpaceApp {
  id: string;
  name: string;
  category: string;
  summary: string;
  accent: string;
  accent2?: string;
  deep: string;
  theme: WorldTheme;
  logo?: string;
  screens: string[];
  cta: { label: string; href: string };
  stat?: Product["stat"];
  status: Product["status"];
  tags: string[];
  description: string;
  features: string[];
  /** Google Play listing; "" until it is added in lib/products.ts. */
  playStore: string;
}

const THEME_CYCLE: WorldTheme[] = ["network", "sacred", "financial", "celestial", "audio"];

function toSpaceApp(p: Product, i: number): SpaceApp {
  const cta = p.website ?? p.links[0] ?? { label: "Get in touch", href: "#contact" };
  return {
    id: p.id,
    name: p.name,
    category: p.tags.length ? p.tags.join(" • ") : p.category,
    summary: p.summary,
    accent: p.identity.accent,
    accent2: p.identity.glow,
    deep: p.identity.deep,
    theme: p.theme ?? THEME_CYCLE[i % THEME_CYCLE.length],
    logo: p.logo,
    screens: (p.screenshots ?? []).slice(0, 3),
    cta,
    stat: p.stat,
    status: p.status,
    tags: p.tags,
    description: p.description,
    features: p.features.map((f) => f.title),
    playStore: p.playStore,
  };
}

export const APPS: SpaceApp[] = PRODUCTS.map(toSpaceApp);

export interface PlanetVisual {
  id: string;
  accent: string;
  accent2?: string;
  deep: string;
  theme: WorldTheme;
}

/** Remaining planets in the 3D universe (visual-only, no app data or scroll stop). */
export const AMBIENT_PLANETS: PlanetVisual[] = [
  { id: "ambient-1", accent: "#10B981", accent2: "#6EE7B7", deep: "#064E3B", theme: "financial" },
  { id: "ambient-2", accent: "#8B5CF6", accent2: "#C4B5FD", deep: "#2E1065", theme: "celestial" },
  { id: "ambient-3", accent: "#06B6D4", accent2: "#67E8F9", deep: "#164E63", theme: "network" },
  { id: "ambient-4", accent: "#F43F5E", accent2: "#FDA4AF", deep: "#881337", theme: "audio" },
  { id: "ambient-5", accent: "#F59E0B", accent2: "#FCD34D", deep: "#78350F", theme: "financial" },
  { id: "ambient-6", accent: "#D946EF", accent2: "#F0ABFC", deep: "#701A75", theme: "audio" },
  { id: "ambient-7", accent: "#6366F1", accent2: "#A5B4FC", deep: "#1E1B4B", theme: "network" },
  { id: "ambient-8", accent: "#84CC16", accent2: "#BEF264", deep: "#365314", theme: "celestial" },
];

export const TOTAL_PLANETS = APPS.length + AMBIENT_PLANETS.length;

/** Navigation. `camera` sections each get their own stretch of the 3D flight. */
export const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "products", label: "Products" },
  { id: "build", label: "Build" },
  { id: "about", label: "About" },
  { id: "careers", label: "Careers" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

const MODULE_LABELS: Record<string, string> = { mobile: "Build", location: "Track", crash: "Protect", upi: "Pay" };

/** "What we build" — each capability has its own orbit around the core. */
export const MODULES = CAPABILITIES.map((c, i) => ({
  id: c.icon,
  code: `MOD-${String(i + 1).padStart(2, "0")}`,
  label: MODULE_LABELS[c.icon] ?? c.title.split(" ")[0],
  title: c.title,
  description: c.body,
  tags: [c.proof],
}));

export const CONTACT = {
  email: SITE.email,
  location: "Bengaluru, India",
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address.mapsQuery)}`,
  office: SITE.address.lines.join(", "),
  projectMailto: `mailto:${SITE.email}?subject=${encodeURIComponent("New project — OrbitApps")}`,
};

export function initials(name: string) {
  const parts = name.split(/[\s-]+|(?<=[a-z])(?=[A-Z0-9])/).filter(Boolean);
  return (parts.length > 1 ? parts.map((w) => w[0]) : [name[0], name[1] ?? ""]).slice(0, 2).join("").toUpperCase();
}
