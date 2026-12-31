"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Mail, Phone } from "lucide-react";

import { trackEvent } from "@/lib/analytics";
import { CONVERSATION, NEED_LABELS } from "@/lib/homepage-data";
import { NICHES } from "@/lib/niches";
import { findApprovedCity } from "@/lib/cities";
import { NAP } from "@/lib/site";
import { EASE_STUDIO } from "@/lib/motion";
import { useMotionReady } from "@/components/home/progress-reveal";
import { MaskedLine, Rise, Rule } from "@/components/home/studio-motion";

/* MOVEMENT 6: Conversation (Blueprint §21). Paper surface.

   Left: the positioning copy and the always-visible human path. Right: a warm
   obsidian "Studio Concierge Panel" for Sweety. It is a hairline-framed
   editorial panel with a crisp sage status dot, no window chrome. The
   greeting line types in once on arrival, the two status lines arrive as
   system messages, then the "Start a conversation" action lights up. All
   three lines are the existing `CONVERSATION.typedLines`.

   Preserved contracts:
   - `id="contact"`: the highest-traffic inbound anchor on the site. Every
     `/solutions/*` route links here as `/#contact?niche=<id>&city=<token>`.
   - The `open-ai-chat` window-event contract (Navbar, /contact and blog CTAs
     also dispatch it; ChatWidget listens). This component additionally fires
     the `chat_open` analytics event.
   - Hash context: the entire `contact?niche=...` string in
     `/#contact?niche=gym-fitness` IS the fragment, so `location.search` is
     empty and no element matches. We parse the parameters out of
     `location.hash`, scroll to this section ourselves, and show the carried
     context as a chip.

   The arc is driven by ONE framer `useInView(sectionRef, once)` and renders
   in its final state under reduced motion. (`hotel-hyderabad-landing.tsx`
   also imports this component but is confirmed dead code.) */

type ContactContext = {
  nicheTitle?: string;
  cityLabel?: string;
  needLabel?: string;
};

function parseHashContext(): ContactContext | null {
  if (typeof window === "undefined") return null;
  const match = window.location.hash.match(/^#contact\?(.*)$/);
  if (!match) return null;

  const params = new URLSearchParams(match[1]);
  const nicheId = params.get("niche");
  const city = params.get("city");
  const need = params.get("need");

  const context: ContactContext = {};
  if (nicheId) {
    // NICHES is already in the homepage client bundle (the solution bridge
    // imports it), so resolving the title here adds no new payload and no
    // duplicated catalog.
    context.nicheTitle = NICHES.find((n) => n.id === nicheId)?.title;
  }
  if (city) {
    context.cityLabel = findApprovedCity(city)?.displayName ?? undefined;
  }
  if (need) {
    context.needLabel = NEED_LABELS[need] ?? undefined;
  }

  return context.nicheTitle || context.cityLabel || context.needLabel
    ? context
    : null;
}

/* Typing effect for the panel's command line. Gated on `active` (viewport
   arrival) rather than mount — previously the timers ran from page load, so
   the terminal had always finished typing before the visitor scrolled here.
   The full text renders invisibly as a layout sizer, so the panel height is
   final from first paint (no CLS while typing). Under `instant` (reduced
   motion) the full text renders immediately with no timers and no cursor. */
function TypedLine({
  text,
  active,
  delay = 0,
  className = "",
  instant = false,
}: {
  text: string;
  active: boolean;
  delay?: number;
  className?: string;
  instant?: boolean;
}) {
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (!active || instant) return;
    const startTimeout = setTimeout(() => setTyping(true), delay);
    return () => clearTimeout(startTimeout);
  }, [active, delay, instant]);

  useEffect(() => {
    if (!typing) return;
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, 28);
    return () => clearInterval(interval);
  }, [typing, text]);

  if (instant) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`relative inline-block ${className}`}>
      {/* Layout sizer — final text, invisible; keeps the line's box stable. */}
      <span aria-hidden className="invisible">
        {text}
      </span>
      <span className="absolute inset-0">
        {displayed}
        {typing && displayed.length < text.length && (
          <span className="animate-pulse motion-reduce:animate-none">▌</span>
        )}
      </span>
    </span>
  );
}

/* System-message reveal: the ✓ lines arrive (fade + 6px rise) rather than
   typing — believable system behaviour, and zero layout shift because the
   full text is laid out from first paint.

   SSR contract: `initial` is `false`, not `{ opacity: 0 }`. A literal `initial`
   object is unconditional, so Framer Motion serialised it into the server HTML
   and both ✓ lines — "Sweety is online" and "A real person reads every
   conversation", real trust copy — shipped invisible. Gating through
   `useMotionReady` means the prerendered HTML carries them settled and the
   hidden state arms after hydration, before paint. */
function StatusLine({
  text,
  visible,
  delay = 0,
  className = "",
}: {
  text: string;
  visible: boolean;
  delay?: number;
  className?: string;
}) {
  const armed = useMotionReady();
  /* Before arming, the settled state is the only thing that has ever painted. */
  const settled = !armed || visible;

  return (
    <motion.div
      initial={false}
      animate={settled ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
      /* Hiding is instant (pre-paint arming only); only the arrival animates. */
      transition={
        settled ? { duration: 0.35, ease: EASE_STUDIO, delay } : { duration: 0 }
      }
      className={className}
    >
      {text}
    </motion.div>
  );
}

export function ConversationExperience() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [context, setContext] = useState<ContactContext | null>(null);

  /* ONE motion trigger for the whole panel arc (greeting → online → ready).
     Under reduced motion the section is ready at mount: everything renders
     in its final state with no animation. */
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const ready = shouldReduceMotion || Boolean(inView);

  /* Sequence helper — delays (ms) and durations collapse to zero under
     reduced motion so nothing animates. */
  const seq = (delayMs: number, duration = 0.4) => ({
    delay: shouldReduceMotion ? 0 : delayMs / 1000,
    duration: shouldReduceMotion ? 0 : duration,
  });

  useEffect(() => {
    const handleHash = () => {
      if (!window.location.hash.startsWith("#contact")) return;
      setContext(parseHashContext());
      // The browser cannot resolve `#contact?…` (no such element id), so the
      // section scrolls itself. `scroll-mt-24` keeps it clear of the navbar.
      sectionRef.current?.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, [shouldReduceMotion]);

  const openChat = () => {
    trackEvent("chat_open", { source: "conversation" });
    window.dispatchEvent(new Event("open-ai-chat"));
  };

  const contextLines = [
    context?.needLabel ? `You're here for: ${context.needLabel}` : null,
    context?.nicheTitle
      ? `Coming from: ${context.nicheTitle}${context.cityLabel ? ` in ${context.cityLabel}` : ""}`
      : null,
  ].filter((line): line is string => Boolean(line));

  const headingAccent = "trying to build.";
  const hasAccent = CONVERSATION.heading.endsWith(headingAccent);
  const headingMain = hasAccent
    ? CONVERSATION.heading.slice(0, CONVERSATION.heading.length - headingAccent.length)
    : CONVERSATION.heading;

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative scroll-mt-24 bg-background"
    >
      <Rule className="bg-foreground/20" />
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-36">
        <div className="grid grid-cols-1 gap-y-14 lg:grid-cols-12 lg:gap-x-12">
          {/* Left column: positioning copy and the human path. */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              {CONVERSATION.eyebrow}
            </p>
            <h2 className="mt-6 text-[clamp(2.5rem,5.2vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              <MaskedLine>
                {headingMain}
                {hasAccent ? <em>{headingAccent}</em> : null}
              </MaskedLine>
            </h2>
            <Rise delay={0.1}>
              <p className="body-copy mt-8 max-w-md text-muted-foreground">
                {CONVERSATION.sub}
              </p>

              {contextLines.length > 0 ? (
                <div className="mt-6 flex flex-col gap-2">
                  {contextLines.map((line) => (
                    <span
                      key={line}
                      className="inline-flex w-fit items-center gap-2 rounded-[2px] border border-border-strong px-3 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-foreground"
                    >
                      <span aria-hidden className="size-1.5 bg-vermilion" />
                      {line}
                    </span>
                  ))}
                </div>
              ) : null}

              {/* Human path: always visible, never behind the chat. */}
              <div className="mt-12 border-t border-border pt-6">
                <p className="text-sm font-semibold text-foreground">
                  {CONVERSATION.humanTitle}
                </p>
                <div className="mt-3 flex flex-col gap-1 text-sm">
                  <a
                    href={NAP.telephoneHref}
                    onClick={() =>
                      trackEvent("contact_cta_click", {
                        cta_location: "conversation",
                        cta_label: "phone",
                        destination: NAP.telephoneHref,
                      })
                    }
                    className="focus-ring inline-flex min-h-11 items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Phone aria-hidden className="size-4 text-foreground" />
                    {NAP.telephone}
                  </a>
                  <a
                    href={NAP.emailHref}
                    onClick={() =>
                      trackEvent("contact_cta_click", {
                        cta_location: "conversation",
                        cta_label: "email",
                        destination: NAP.emailHref,
                      })
                    }
                    className="focus-ring inline-flex min-h-11 items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Mail aria-hidden className="size-4 text-foreground" />
                    {NAP.email}
                  </a>
                  <Link
                    href="/contact"
                    onClick={() =>
                      trackEvent("contact_cta_click", {
                        cta_location: "conversation",
                        cta_label: "contact-page",
                        destination: "/contact",
                      })
                    }
                    className="focus-ring inline-flex min-h-11 items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <ArrowRight aria-hidden className="size-4 text-foreground" />
                    Contact page — address and hours
                  </Link>
                </div>
              </div>
            </Rise>
          </div>

          {/* Right column: the Studio Concierge Panel. It wakes when the
              section arrives: greeting, Sweety online, human review, action. */}
          <Rise className="lg:col-span-6" delay={0.1}>
            <motion.div
              initial={false}
              animate={ready ? { y: 0 } : { y: 8 }}
              transition={{ ...seq(0, 0.45), ease: EASE_STUDIO }}
              className="dark relative flex min-h-[26rem] flex-col rounded-[6px] bg-background p-8 text-foreground ring-1 ring-inset ring-border lg:p-10"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  Studio Concierge
                </p>
                {/* Availability: the sage dot lights once when Sweety is online. */}
                <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  <motion.span
                    aria-hidden
                    initial={{ opacity: 0.3 }}
                    animate={{ opacity: ready ? 1 : 0.3 }}
                    transition={{ ...seq(1150, 0.5) }}
                    className="size-1.5 rounded-full bg-sage"
                  />
                  Online
                </p>
              </div>

              {/* The greeting types in on arrival; the status lines arrive as
                  system messages. Full text is laid out from first paint, so
                  nothing shifts while the sequence plays. */}
              <div className="mt-10 flex-1">
                <p className="font-display text-[clamp(2rem,3.4vw,3.25rem)] italic leading-[1.05] tracking-[-0.02em]">
                  <TypedLine
                    text={CONVERSATION.typedLines[0]}
                    active={ready}
                    instant={Boolean(shouldReduceMotion)}
                    delay={350}
                  />
                </p>

                <div className="mt-8 border-t border-border pt-6 font-mono text-sm leading-relaxed">
                  <StatusLine
                    text={CONVERSATION.typedLines[1]}
                    visible={ready}
                    delay={seq(1150).delay}
                    className="text-foreground/90"
                  />
                  <StatusLine
                    text={CONVERSATION.typedLines[2]}
                    visible={ready}
                    delay={seq(1500).delay}
                    className="mt-2 text-muted-foreground"
                  />
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0.65 }}
                animate={{ opacity: ready ? 1 : 0.65 }}
                transition={{ ...seq(1750, 0.4) }}
                className="mt-10 border-t border-border pt-6"
              >
                <button
                  type="button"
                  onClick={openChat}
                  className="focus-ring group inline-flex min-h-11 items-center gap-3 rounded-full bg-foreground px-6 py-2.5 text-sm font-semibold text-background transition-colors duration-300 hover:bg-primary hover:text-primary-foreground"
                >
                  <span>{CONVERSATION.sweetyCta}</span>
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </button>
                <p className="mb-0 mt-4 text-sm text-muted-foreground">
                  {CONVERSATION.sweetyNote}
                </p>
              </motion.div>
            </motion.div>
          </Rise>
        </div>
      </div>
    </section>
  );
}
