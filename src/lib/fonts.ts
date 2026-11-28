import { Kantumruy_Pro } from "next/font/google";
import localFont from "next/font/local";

// Self-hosted Sora, the same variable-weight file the marketplace uses (100–800).
export const sora = localFont({
  src: "../fonts/Sora-VariableFont_wght.ttf",
  variable: "--font-sora",
  weight: "100 800",
  display: "swap",
});

// Khmer text — Sora has no Khmer letters. Same choice as the marketplace.
export const kantumruy = Kantumruy_Pro({
  subsets: ["khmer", "latin"],
  variable: "--font-kantumruy",
  display: "swap",
});
