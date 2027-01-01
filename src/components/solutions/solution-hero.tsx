import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeUp } from "@/components/solutions/fade-up";
import type { Niche } from "@/lib/niches";

type SolutionHeroProps = {
  niche: Niche;
  city: string;
  cityLabel: string;
};

export function SolutionHero({ niche, city, cityLabel }: SolutionHeroProps) {
  const Icon = niche.icon;

  return (
    <section className="relative isolate overflow-hidden border-b border-border">
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-16 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="grid gap-x-10 gap-y-8 border-t border-border pt-8 lg:grid-cols-12">
          <FadeUp className="lg:col-span-3">
            <span aria-hidden className="block font-mono text-6xl leading-none tracking-tight text-foreground tabular lg:text-7xl">
              02
            </span>
            <p className="mono-index mt-3 inline-flex items-center gap-2">
              <Icon className="size-3.5 text-foreground" />
              {niche.title} solution · {cityLabel}
            </p>
          </FadeUp>

          <div className="lg:col-span-9">
          <FadeUp delay={0.06}>
            <h1 className="display-xl text-foreground">
              {niche.hero.headline}
              <span className="serif-em mt-3 block text-[0.5em] leading-tight text-muted-foreground">
                Serving {cityLabel} businesses.
              </span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.12}>
            <p className="body-copy mt-6 text-muted-foreground">
              {niche.hero.subhead} Built for businesses in {cityLabel}.
            </p>
          </FadeUp>

          <FadeUp delay={0.18}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button
                size="lg"
                className="h-11 rounded-full bg-primary px-6 text-primary-foreground transition-colors hover:bg-primary/90"
                asChild
              >
                <Link href={`/#contact?niche=${niche.id}&city=${city}`}>
                  Start a project in {cityLabel}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 rounded-full px-6"
                asChild
              >
                <Link href="/solutions">View all solutions</Link>
              </Button>
            </div>
          </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
