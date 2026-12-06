import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";

// Identidade visual José Paraginski — Médico (mesmas cores do site)
export const C = {
  navy: "#0B2947",
  cream: "#F6F3EE",
  soft: "#C9D3DE",
  accent: "#7FC8D6",
  card: "rgba(246,243,238,.07)",
};

export const serif = loadPlayfair("normal", { weights: ["700"] }).fontFamily;
export const sans = loadMontserrat("normal", { weights: ["400", "500", "600", "700"] }).fontFamily;

export const CRM = "CRM-RS 64165";
export const SITE = "paraginski.com.br";
