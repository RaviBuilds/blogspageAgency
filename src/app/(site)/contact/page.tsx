import type { Metadata } from "next";
import { MapPin, Phone, Mail } from "lucide-react";
import { ContactChatTrigger } from "./contact-chat-trigger";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumb } from "@/components/seo/breadcrumb";
import { localBusinessNode } from "@/lib/structured-data";
import { NAP } from "@/lib/site";
import { EditorialMedia } from "@/components/ui/editorial-media";
import { ROUTE_MEDIA } from "@/lib/studio-media";

// Must stay consistent with `OPENING_HOURS` ("Mo-Su 10:00-19:00") in
// `src/lib/site.ts`, which drives the `LocalBusiness` `openingHours` value
// below. Both cover all seven days, 10 AM-7 PM IST.
const OPENING_HOURS_COPY = "Mon-Sun, 10:00 AM - 7:00 PM IST";

export const metadata: Metadata = buildMetadata({
  path: "/contact",
  title: "Contact Blogspage: hire a digital agency",
  description:
    "Contact Blogspage, the branding and web development company in Hyderabad, India, to discuss your website or web application project and timeline.",
  keywordPhrase: "hire a digital agency",
});

const details = [
  {
    icon: MapPin,
    label: "Office Address",
    value: `${NAP.streetAddress}\n${NAP.locality}, ${NAP.region} ${NAP.postalCode}\n${NAP.country}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: NAP.telephone,
    href: NAP.telephoneHref,
  },
  {
    icon: Mail,
    label: "Email",
    value: NAP.email,
    href: NAP.emailHref,
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-16 lg:px-8 lg:pb-32 lg:pt-24">
      <Breadcrumb trail={[{ name: "Contact", path: "/contact" }]} />

      {/* Header */}
      <div className="mt-10 grid gap-x-10 gap-y-6 border-b border-border pb-12 lg:grid-cols-12">
        <p className="mono-index lg:col-span-12">Contact</p>
        <h1 className="display-xl max-w-[14ch] text-foreground lg:col-span-9">
          Let&apos;s build something <span className="serif-em">intelligent.</span>
        </h1>
        <p className="body-copy text-ink-2 lg:col-span-6">
          Whether you need an AI automation engine, a custom SaaS platform, or a
          strategy conversation — reach out through any channel below.
        </p>
      </div>

      <EditorialMedia
        asset={ROUTE_MEDIA.contact}
        alt="Quiet executive design office"
        priority
        className="mt-10 aspect-[5/2] rounded-[4px] ring-1 ring-inset ring-foreground/10"
      />

      {/* Business details */}
      <dl className="mt-12 grid divide-y divide-border border-b border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {details.map((item) => (
          <div key={item.label} className="py-8 sm:px-6 sm:first:pl-0 sm:last:pr-0">
            <dt className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
              <item.icon className="size-4 text-ink" aria-hidden />
              {item.label}
            </dt>
            <dd className="mt-3">
              {item.href ? (
                <a
                  href={item.href}
                  className="-mx-1 inline-flex min-h-11 items-center whitespace-pre-line px-1 text-base leading-[1.62] text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {item.value}
                </a>
              ) : (
                <p className="whitespace-pre-line text-base leading-[1.62] text-foreground">
                  {item.value}
                </p>
              )}
            </dd>
          </div>
        ))}
      </dl>

      {/* AI Chat Trigger */}
      <div className="mt-16 grid gap-6 rounded-md border border-border bg-card p-8 md:grid-cols-[1fr_auto] md:items-center md:p-10">
        <div>
          <h2 className="font-display text-3xl leading-[1.1] tracking-[-0.02em] text-foreground">
            Prefer an instant conversation?
          </h2>
          <p className="mt-3 max-w-[60ch] text-base leading-[1.62] text-ink-2">
            Talk to Sweety, our AI SDR. Get a strategy recommendation in under 2
            minutes — no forms, no waiting.
          </p>
        </div>
        <div>
          <ContactChatTrigger />
        </div>
      </div>

      {/* Availability note */}
      <p className="mt-10 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
        Business hours: {OPENING_HOURS_COPY} · Response within 24 hours
      </p>

      <JsonLd nodes={[localBusinessNode()]} />
    </div>
  );
}
