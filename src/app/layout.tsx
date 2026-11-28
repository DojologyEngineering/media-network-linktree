import type { Metadata, Viewport } from "next";
import { kantumruy, sora } from "@/lib/fonts";
import "./globals.css";

const TITLE = "Dojology Media Network";
const DESCRIPTION =
  "Premium content. Governed creators. Browse the creator marketplace and follow Dojology Media Network on Facebook, Telegram and LinkedIn.";

// Runs before first paint so a returning visitor who picked dark mode or Khmer
// doesn't see a light/English flash. Light + English is the default with no
// script needed (it's what the server renders).
const NO_FLASH_SCRIPT = `try{var d=document.documentElement,t=localStorage.getItem('mn-theme'),l=localStorage.getItem('mn-lang');if(t==='dark')d.setAttribute('data-theme','dark');if(l==='km'){d.setAttribute('data-lang','km');d.lang='km';}}catch(e){}`;

export const metadata: Metadata = {
  // Absolute base for the OG image URL — set LINKTREE_URL to the deployed domain.
  metadataBase: new URL(process.env.LINKTREE_URL ?? "http://localhost:3002"),
  title: TITLE,
  description: DESCRIPTION,
  icons: { icon: "/medianetwork.jpg", apple: "/medianetwork.jpg" },
  openGraph: {
    type: "website",
    title: TITLE,
    description: "Premium content. Governed creators.",
    images: ["/medianetwork.jpg"],
    siteName: TITLE,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      data-lang="en"
      // the inline script may change data-theme / data-lang / lang before hydration
      suppressHydrationWarning
      className={`${sora.variable} ${kantumruy.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: NO_FLASH_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
