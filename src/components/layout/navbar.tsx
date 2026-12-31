"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE_STUDIO } from "@/lib/motion";

/* ─────────────────────────────────────────────────────────────────────────────
   MOTION: studio easing, short tweens (see DESIGN_SYSTEM.md)
   ───────────────────────────────────────────────────────────────────────────── */
const TWEEN = { duration: 0.5, ease: EASE_STUDIO } as const;

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/solutions", label: "Solutions" },
  { href: "/#process", label: "Process" },
  { href: "/blogs", label: "Blogs" },
];

function StartProjectLabel() {
  return (
    <>
      <span className="btn-roll-label" data-label="Start a Project">
        <span>Start a Project</span>
      </span>
      <ArrowRight className="btn-roll-arrow size-3.5" aria-hidden="true" />
    </>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  // Hairline under the masthead appears once the page has scrolled.
  const [scrolled, setScrolled] = useState(false);

  // Track scroll direction
  const { scrollY } = useScroll();
  const lastScrollY = useRef(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 8);
    const direction = latest > lastScrollY.current ? "down" : "up";
    // Only hide after scrolling past 100px, and only when going down
    if (direction === "down" && latest > 100) {
      setHidden(true);
      setOpen(false);
    } else {
      setHidden(false);
    }
    lastScrollY.current = latest;
  });

  const openChat = () => {
    window.dispatchEvent(new Event("open-ai-chat"));
    setOpen(false);
  };

  return (
    <motion.header
      initial={{ y: 0, opacity: 1 }}
      animate={{
        y: hidden ? "-100%" : "0%",
        opacity: hidden ? 0 : 1,
      }}
      transition={TWEEN}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b bg-background text-foreground",
        "transition-[border-color] duration-500",
        scrolled ? "border-border" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Brand */}
        <Link
          href="/"
          className="focus-ring flex min-h-11 items-center"
          aria-label="Blogspage — home"
          onClick={() => setOpen(false)}
        >
          {/* `priority` is correct here: the navbar mark is above the fold on
              every route. `quality` stays explicit but drops from 100 — at 100
              the optimizer emits near-lossless AVIF/WebP for a mark that paints
              at ~147x44 CSS px, which is spend with no visible return. 90 keeps
              the wordmark's fine strokes clean at DPR 3. */}
          <Image
            src="/blogspage-logo.png"
            alt="Blogspage"
            width={320}
            height={96}
            priority
            quality={90}
            className="h-10 w-auto rounded-sm"
          />
        </Link>

        {/* Desktop nav links */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="focus-ring link-draw inline-flex min-h-11 items-center text-sm font-medium text-ink-2 transition-colors duration-300 hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side: CTA + mobile toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={openChat}
            className="focus-ring btn-roll hidden min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-linen transition-colors duration-300 hover:bg-vermilion sm:inline-flex"
          >
            <StartProjectLabel />
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="focus-ring flex size-11 items-center justify-center rounded-sm border border-border text-ink-2 transition-colors hover:text-foreground md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={TWEEN}
            className="overflow-hidden border-t border-border bg-background md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col px-6 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="focus-ring flex min-h-12 items-center border-b border-border font-display text-3xl tracking-tight text-foreground transition-colors hover:text-vermilion"
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={openChat}
                className="focus-ring btn-roll mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-linen transition-colors hover:bg-vermilion"
              >
                <StartProjectLabel />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
