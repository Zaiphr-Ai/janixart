export const siteConfig = {
  name: "Janix Art",
  url: "https://janixart.pages.dev",
  description: "Custom pet portraits in pencil — capturing the personality and spirit of your beloved companion with meticulous detail.",

  // Style direction — guides the overall feel
  // Options: "minimal", "bold-brutalist", "soft-organic", "dark-luxe",
  //          "retro-playful", "corporate-clean", "neon-cyber",
  //          "warm-editorial", "glassmorphic", "vibrant-gradient",
  //          "monochrome-swiss", "neumorphic", "high-contrast-acid",
  //          "ethereal-glass", "cinematic-scroll", "p3-wide-gamut",
  //          "terminal-hacker"
  style: "warm-editorial" as const,

  // Fonts — swap these per demo (Google Fonts names)
  fonts: {
    heading: "Cormorant Garamond",
    body: "Lato",
    mono: "Source Code Pro",
  },

  // Colors — OKLCH values, used in @theme via CSS custom properties
  colors: {
    primary: "oklch(0.25 0.02 30)",
    secondary: "oklch(0.40 0.03 35)",
    accent: "oklch(0.48 0.08 25)",
    background: "oklch(0.98 0.005 60)",
    foreground: "oklch(0.12 0.008 30)",
    muted: "oklch(0.95 0.008 60)",
    border: "oklch(0.88 0.012 55)",
  },
};

// Google Fonts URL builder
export function getFontsUrl(): string {
  const { heading, body, mono } = siteConfig.fonts;
  const families = [
    `${heading.replace(/ /g, "+")}:wght@400;500;600;700`,
    `${body.replace(/ /g, "+")}:wght@300;400;500;600`,
    mono ? `${mono.replace(/ /g, "+")}:wght@400;500` : "",
  ]
    .filter(Boolean)
    .map((f) => `family=${f}`)
    .join("&");

  return `https://fonts.googleapis.com/css2?${families}&display=swap`;
}
