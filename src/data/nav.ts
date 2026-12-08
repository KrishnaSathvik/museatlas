export const navLinks = [
 { href: "/explore", label: "Models" },
 { href: "/comparison", label: "Compare" },
 { href: "/pricing", label: "Pricing" },
 { href: "/guides", label: "Guides" },
 { href: "/use-cases", label: "Use cases" },
 { href: "/examples", label: "Examples" },
 { href: "/updates", label: "Updates" },
 { href: "/safety", label: "Safety" },
] as const;

/** Every top-level section, for the footer and search. */
export const sectionLinks = [
 { href: "/", label: "Overview" },
 ...navLinks,
 { href: "/how-it-works", label: "How it works" },
] as const;
