/**
 * Design tokens for Becoming & Beyond (Remi Duyile)
 * Synthesized from the tonyrobbins.com Cinematic Swiss-Editorial Design Study.
 * Keep these values aligned with the Framer Color Style Tokens in project vgKextaJJMkHkKulEOGW.
 */
export const tokens = {
  polarity: {
    dark: {
      canvas: "#000000",
      surface: "#232325",
      surfaceHover: "#303134",
      ink: "#FFFFFF",
      inkMuted: "#A3A3A3",
    },
    light: {
      canvas: "#FFFFFF",
      surface: "#F6F6F7",
      border: "#DADBDF",
      ink: "#000000",
      inkMuted: "#59595E",
    },
  },
  accents: {
    brandPurple: "#7C3AED",
    brandPurpleBright: "#8B3DFF",
    deepPurpleVignette: "#4C1D95",
    midnightPurple: "#2E1065",
  },
  typography: {
    displayFont: "Inter Display", // Swiss neo-grotesque stand-in for Suisse Intl
    bodyFont: "Inter",
    monoFont: "IBM Plex Mono",
    displayWeight: 500,
    displayTracking: "-0.05em",
    displayLeading: "0.96em",
  },
  radii: {
    heroFrame: "20px",
    card: "16px",
    innerCard: "12px",
    pill: "9999px",
  },
  layout: {
    navHeightDesktop: "80px",
    navHeightMobile: "64px",
    maxWidth: "1520px",
    halfMaxWidth: "800px",
  },
} as const;
