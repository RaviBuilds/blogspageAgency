import type { Metadata } from "next";
import { IBM_Plex_Mono, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { MotionProvider } from "@/components/providers/motion-provider";
import { GoogleAnalytics } from "@/components/providers/google-analytics";
import { buildMetadata } from "@/lib/seo";
import { LOCALE, SITE_URL } from "@/lib/site";
import "./globals.css";

const displayFont = Instrument_Serif({
  variable: "--font-display-next",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const sansFont = Plus_Jakarta_Sans({
  variable: "--font-sans-next",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const monoFont = IBM_Plex_Mono({
  variable: "--font-mono-next",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  // `metadataBase` is declared here, and only here: Next.js inherits it to
  // every child route's metadata, and `buildMetadata` itself never sets it.
  metadataBase: new URL(SITE_URL),
  ...buildMetadata({
    path: "/",
    // The assigned phrase is carried verbatim, matching the keyword map entry
    // for "/" (Requirement 12.5). `titleAbsolute` means no template suffix is
    // appended, so these 58 characters are the whole rendered title
    // (Requirement 4.4). The brand leads so a "Blogspage" search matches it.
    title: "Blogspage: Web Design and Development Company in Hyderabad",
    description:
      "Blogspage, also known as Blogspage AI, is a branding, web design, and web development company in Hyderabad building websites and web applications.",
    type: "website",
    titleAbsolute: true,
    keywordPhrase: "Web Design and Development Company in Hyderabad",
    // `keywords` carries near-zero SEO weight with modern crawlers, but the
    // original list is preserved here via `extra` rather than dropped, since
    // `BuildMetadataInput` has no dedicated field for it.
    extra: {
      keywords: [
        "web development company in Hyderabad",
        "website design",
        "branding",
        "web application development",
        "web development",
      ],
    },
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: the preloader boot script in (site)/layout.tsx
    // sets `data-preloader="skip"` on <html> during HTML parsing, before React
    // hydrates, so the hydrated DOM legitimately differs from the server HTML
    // on this one attribute. React can't know that mutation is ours, so the
    // warning is suppressed for <html>'s own attributes only (not children) —
    // the same pattern next-themes uses for its pre-hydration theme script.
    <html lang={LOCALE.html} suppressHydrationWarning>
      <body
        className={`${displayFont.variable} ${sansFont.variable} ${monoFont.variable} font-sans antialiased`}
      >
        <MotionProvider>{children}</MotionProvider>
        {/* The insights script is served only by Vercel's edge; elsewhere
            (local `next start`, other hosts) it 404s and logs a console error. */}
        {process.env.VERCEL ? <Analytics /> : null}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
