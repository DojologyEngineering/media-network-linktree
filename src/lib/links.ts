// Every link on the page lives here, so updating a URL never means touching markup.

export const MARKETPLACE = {
  href: "https://marketplace-medianetwork.dojology.com/marketplace",
};

export type SocialId = "facebook" | "telegram" | "linkedin";

export const SOCIALS: { id: SocialId; label: string; href: string }[] = [
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/share/19WK2k1hp7/?mibextid=wwXIfr" },
  { id: "telegram", label: "Telegram", href: "https://t.me/dojology_media_network" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/dojology-media-network/" },
];
