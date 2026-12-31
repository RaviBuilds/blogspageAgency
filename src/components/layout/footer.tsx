"use client";

import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, Twitter, type LucideIcon } from "lucide-react";
import { SOCIAL_PROFILES } from "@/lib/site";
import { serviceRoutes, STATIC_ROUTES } from "@/lib/routes";

/* ─────────────────────────────────────────────────────────────────────────────
   DATA
   ───────────────────────────────────────────────────────────────────────────── */
/* The dedicated Web Design and Web Development service routes, read from the
   same route registry the other footer service links come from, so their
   hrefs stay `/services/web-design` / `/services/web-development` and can
   never drift from the routes those pages emit as their own canonicals. */
const webDesignRoute = STATIC_ROUTES.find(
  (route) => route.path === "/services/web-design",
);
const webDevelopmentRoute = STATIC_ROUTES.find(
  (route) => route.path === "/services/web-development",
);

if (!webDesignRoute) {
  throw new Error(
    'Footer expects a "/services/web-design" descriptor in STATIC_ROUTES; none was found.',
  );
}

if (!webDevelopmentRoute) {
  throw new Error(
    'Footer expects a "/services/web-development" descriptor in STATIC_ROUTES; none was found.',
  );
}

const footerLinks = {
  Services: [
    { label: webDesignRoute.label, href: webDesignRoute.path },
    { label: webDevelopmentRoute.label, href: webDevelopmentRoute.path },
    ...serviceRoutes().map((route) => ({
      label: route.label,
      href: route.path,
    })),
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Process", href: "/#process" },
    { label: "Solutions", href: "/solutions" },
    { label: "Blog", href: "/blogs" },
    { label: "Contact", href: "/contact" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

/* Icons are not data, so the lookup stays local; SOCIAL_PROFILES (from
   src/lib/site.ts) supplies the label/href pairs that must stay
   character-identical to the Organization `sameAs` array. */
const SOCIAL_ICONS: Record<string, LucideIcon> = {
  "X (Twitter)": Twitter,
  GitHub: Github,
  LinkedIn: Linkedin,
};

/* ─────────────────────────────────────────────────────────────────────────────
   FOOTER LINK
   Underline draws in from the left on hover and focus (CSS, `.link-draw`).
   ───────────────────────────────────────────────────────────────────────────── */
function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="focus-ring link-draw inline-flex min-h-8 items-center text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"
    >
      {label}
    </Link>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   FOOTER
   ───────────────────────────────────────────────────────────────────────────── */
export function Footer() {
  return (
    <footer className="dark film-grain overflow-hidden border-t border-border bg-background text-foreground">
      <div className="relative z-[2] mx-auto max-w-7xl px-6 pt-20 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="focus-ring inline-flex items-center"
              aria-label="Blogspage — home"
            >
              {/* Footer mark is always below the fold, so it stays lazy (no
                  `priority`) and drops from quality 100 for the same reason as
                  the navbar. */}
              <Image
                src="/blogspage-logo.png"
                alt="Blogspage"
                width={400}
                height={120}
                quality={90}
                className="h-10 w-auto"
              />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Premium AI automation &amp; product engineering. We build
              intelligent systems that sell, qualify, and scale — so ambitious
              founders can grow without the headcount.
            </p>

            {/* Social */}
            <div className="mt-8 flex gap-3">
              {SOCIAL_PROFILES.map(({ label, href }) => {
                const Icon = SOCIAL_ICONS[label];
                return (
                  <Link
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring flex size-11 items-center justify-center rounded-sm border border-border text-muted-foreground transition-colors duration-300 hover:border-border-strong hover:text-foreground"
                  >
                    <Icon className="size-4" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links], i) => (
            <div key={category}>
              <h3 className="mono-index">
                <span className="mr-2 text-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {category}
              </h3>
              <ul className="mt-5 space-y-1">
                {links.map((link) => (
                  <li key={link.label}>
                    <FooterLink href={link.href} label={link.label} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-20 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Blogspage. All rights reserved.
          </p>
          <p className="mono-index normal-case tracking-wide">
            Engineering globally · Based in Hyderabad, India
          </p>
          <p className="text-xs text-muted-foreground">
            Designed &amp; engineered with obsessive attention to detail.
          </p>
        </div>
      </div>

      {/* Monumental wordmark: SVG text stretched edge to edge via textLength. */}
      <svg
        viewBox="0 0 1000 190"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        className="relative z-[2] mt-10 block h-auto w-full select-none"
      >
        <text
          x="0"
          y="168"
          textLength="1000"
          lengthAdjust="spacingAndGlyphs"
          fill="currentColor"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 220,
            letterSpacing: "-0.03em",
          }}
        >
          BLOGSPAGE AI
        </text>
      </svg>
    </footer>
  );
}
