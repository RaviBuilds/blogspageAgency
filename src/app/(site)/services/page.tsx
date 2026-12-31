import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { serviceRoutes, STATIC_ROUTES } from "@/lib/routes";
import { Breadcrumb } from "@/components/seo/breadcrumb";
import { EditorialMedia } from "@/components/ui/editorial-media";
import { CAPABILITY_MEDIA, ROUTE_MEDIA } from "@/lib/studio-media";

export const metadata: Metadata = buildMetadata({
  path: "/services",
  title: "Digital agency services: brand, software and AI",
  description: "Explore Blogspage services across brand and web design, custom software, SaaS, programmatic SEO, sales agents and AI automation.",
  keywordPhrase: "Digital agency services",
});

const dedicated = STATIC_ROUTES.filter((route) => route.path === "/services/web-design" || route.path === "/services/web-development");
const routes = [...dedicated, ...serviceRoutes()];
const assets = Object.values(CAPABILITY_MEDIA);

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-6 pb-14 pt-16 lg:px-8 lg:pb-20 lg:pt-24">
          <Breadcrumb trail={[{ name: "Services", path: "/services" }]} />
          <div className="mt-10 grid gap-8 border-t border-border pt-8 lg:grid-cols-12">
            <p className="mono-index lg:col-span-3">Services</p>
            <div className="lg:col-span-9">
              <h1 className="display-xl max-w-[14ch] text-foreground">What your business needs <span className="serif-em">next.</span></h1>
              <p className="body-copy mt-6 max-w-2xl text-muted-foreground">Start with a clear brand and digital presence. Add custom software when operations need it. Introduce automation where repetition begins to slow growth.</p>
            </div>
          </div>
          <EditorialMedia asset={ROUTE_MEDIA.services} alt="Creative studio for brand and digital craft" priority className="mt-12 aspect-[5/2] rounded-[4px] ring-1 ring-inset ring-foreground/10" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {routes.map((route, index) => (
            <Link key={route.path} href={route.path} className="group flex min-h-[26rem] flex-col border-t border-border pt-5">
              <EditorialMedia asset={assets[index % assets.length]} alt={`${route.label} editorial atmosphere`} className="aspect-[4/3] rounded-[3px] ring-1 ring-inset ring-foreground/10" mediaClassName="transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transform-none" />
              <div className="flex flex-1 items-start justify-between gap-5 pt-6">
                <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground">{route.label}</h2>
                <ArrowUpRight aria-hidden className="mt-1 size-5 shrink-0 text-vermilion transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">A focused engagement shaped around the business outcome, with strategy, design and engineering working as one studio.</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
