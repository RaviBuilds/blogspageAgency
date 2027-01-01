import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumb } from "@/components/seo/breadcrumb";
import { ProcessTimeline } from "@/components/home/process-timeline";
import { FinalCTA } from "@/components/home/cta-section";
import { ConversationExperience } from "@/components/home/contact-form";
import { EditorialMedia } from "@/components/ui/editorial-media";
import { ROUTE_MEDIA } from "@/lib/studio-media";

export const metadata: Metadata = buildMetadata({
  path: "/process",
  title: "Digital agency process: understand, build and launch",
  description: "See how Blogspage turns business goals into clear strategy, crafted digital systems, careful engineering, and a measured launch with visible decisions.",
  keywordPhrase: "Digital agency process",
});

export default function ProcessPage() {
  return (
    <>
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-6 pb-14 pt-16 lg:px-8 lg:pb-20 lg:pt-24">
          <Breadcrumb trail={[{ name: "Process", path: "/process" }]} />
          <div className="mt-10 grid gap-8 border-t border-border pt-8 lg:grid-cols-12">
            <p className="mono-index lg:col-span-3">Process</p>
            <div className="lg:col-span-9">
              <h1 className="display-xl max-w-[13ch] text-foreground">Clarity before craft. Craft before <span className="serif-em">launch.</span></h1>
              <p className="body-copy mt-6 max-w-2xl text-muted-foreground">A transparent studio process that keeps business decisions, design and engineering in the same room from the first conversation to release.</p>
            </div>
          </div>
          <EditorialMedia asset={ROUTE_MEDIA.process} alt="Research and material studies in a creative studio" priority className="mt-12 aspect-[5/2] rounded-[4px] ring-1 ring-inset ring-foreground/10" />
        </div>
      </section>
      <ProcessTimeline />
      <ConversationExperience />
      <FinalCTA />
    </>
  );
}
