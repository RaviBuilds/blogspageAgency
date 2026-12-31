import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumb } from "@/components/seo/breadcrumb";
import { NAP } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  path: "/terms",
  title: "Read the blogspage terms of service",
  description:
    "Review the terms governing Blogspage client engagements, covering payment schedules, intellectual property, AI output disclaimers, and liability limits.",
  keywordPhrase: "blogspage terms of service",
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-16 lg:px-8 lg:pb-32 lg:pt-24">
      <Breadcrumb trail={[{ name: "Terms of Service", path: "/terms" }]} />
      <p className="mono-index mt-10">Legal</p>
      <h1 className="display-lg mt-4 text-foreground">
        Terms of Service
      </h1>
      <p className="mt-4 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
        Last updated: June 17, 2025
      </p>

      <article className="prose-policy mt-12 max-w-[65ch] space-y-10 text-base leading-[1.62] text-ink-2 [&_p+p]:mt-4 [&_p]:mt-3 [&>section]:border-t [&>section]:border-border [&>section]:pt-8">
        <section>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
            1. Agreement to Terms
          </h2>
          <p>
            These Terms of Service (&quot;Terms&quot;) constitute a legally
            binding agreement between you (&quot;Client,&quot;
            &quot;you&quot;) and Blogspage (&quot;Agency,&quot; &quot;we,&quot;
            &quot;us&quot;), a branding, website, software, and AI automation
            agency located at Ayodhya Nagar Colony, Mehdipatnam, Hyderabad,
            Telangana 500028, India.
          </p>
          <p>
            By engaging our services, submitting a project brief, or using our
            website (blogspage.com), you agree to be bound by these Terms. If
            you do not agree, do not use our services.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
            2. Services Provided
          </h2>
          <p>Blogspage provides the following services:</p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-muted-foreground">
            <li>Brand identity and website design and development.</li>
            <li>
              Custom software and SaaS application development (design,
              engineering, deployment).
            </li>
            <li>
              AI automation and conversational agent development (LLM-powered
              chatbots, workflow automation, API integrations).
            </li>
            <li>
              Programmatic SEO architecture and content engine development.
            </li>
            <li>
              Product engineering consulting and technical strategy advisory.
            </li>
            <li>Ongoing maintenance and support retainers.</li>
          </ul>
          <p>
            The specific scope, deliverables, timeline, and fees for each
            engagement will be outlined in a separate Statement of Work (SOW)
            or Project Proposal agreed upon by both parties before work
            commences.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
            3. Project Engagement &amp; Acceptance
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-muted-foreground">
            <li>
              All projects begin upon mutual agreement on a Statement of Work
              and receipt of the initial payment milestone.
            </li>
            <li>
              We reserve the right to decline any project at our discretion.
            </li>
            <li>
              Changes to scope after project commencement will be handled
              through a formal Change Request process and may affect timelines
              and fees.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
            4. Payment Terms
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-muted-foreground">
            <li>
              Payment schedules are defined in the project SOW. Typical
              structures include milestone-based payments (e.g., 40% upfront,
              30% at mid-delivery, 30% at completion).
            </li>
            <li>
              All invoices are due within 7 days of issuance unless otherwise
              specified.
            </li>
            <li>
              Late payments may incur a 1.5% monthly interest charge on the
              outstanding balance.
            </li>
            <li>
              We reserve the right to pause or suspend work on any project
              with overdue invoices exceeding 14 days.
            </li>
            <li>
              All fees are quoted in INR or USD as specified in the SOW and
              are exclusive of applicable taxes.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
            5. Intellectual Property
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-muted-foreground">
            <li>
              Upon full payment, the Client receives ownership of all custom
              code, designs, and deliverables produced specifically for their
              project.
            </li>
            <li>
              Blogspage retains ownership of proprietary tools, frameworks,
              libraries, and reusable components developed independently or
              prior to the engagement (&quot;Agency IP&quot;). The Client
              receives a perpetual, non-exclusive license to use Agency IP as
              integrated into their deliverables.
            </li>
            <li>
              Third-party software, APIs, and open-source components remain
              subject to their respective licenses.
            </li>
            <li>
              We reserve the right to showcase the project in our portfolio
              and marketing materials unless a Non-Disclosure Agreement
              specifies otherwise.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
            6. AI Agent &amp; LLM Output Disclaimer
          </h2>
          <p>
            Certain services involve AI-generated outputs, including but not
            limited to: conversational chatbot responses, automated content,
            image processing results, and data analysis. Regarding these
            outputs:
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-muted-foreground">
            <li>
              AI outputs are generated programmatically by third-party Large
              Language Models (such as OpenAI GPT, Replicate models) and
              automated systems. We do not guarantee 100% accuracy,
              completeness, or fitness for a specific purpose of any
              AI-generated response.
            </li>
            <li>
              The Client acknowledges that AI systems may produce unexpected,
              inaccurate, or contextually inappropriate outputs. The Client is
              responsible for reviewing and validating AI-generated content
              before acting upon it.
            </li>
            <li>
              Blogspage shall not be liable for any decisions made, actions
              taken, or losses incurred based solely on AI-generated outputs.
            </li>
            <li>
              We implement reasonable safeguards (prompt engineering, content
              filters, human oversight protocols) to minimize erroneous
              outputs but cannot eliminate all risk.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
            7. Client Responsibilities
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-muted-foreground">
            <li>
              Provide timely feedback, approvals, and content/assets as
              outlined in the project timeline.
            </li>
            <li>
              Ensure that all materials provided to us do not infringe on
              third-party intellectual property rights.
            </li>
            <li>
              Maintain confidentiality of login credentials, API keys, and
              access tokens shared during the engagement.
            </li>
            <li>
              Delays caused by the Client (delayed feedback, missing assets)
              may result in timeline extensions at no fault of the Agency.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
            8. Warranties &amp; Limitation of Liability
          </h2>
          <p>
            Services are provided &quot;as is.&quot; To the maximum extent
            permitted by law:
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-muted-foreground">
            <li>
              We warrant that deliverables will substantially conform to the
              agreed specifications for 30 days post-delivery (&quot;Warranty
              Period&quot;). Bugs or defects reported within this period will
              be resolved at no additional cost.
            </li>
            <li>
              Beyond the Warranty Period, maintenance and fixes are subject to
              our standard hourly rates or a maintenance retainer.
            </li>
            <li>
              In no event shall Blogspage&apos;s total liability exceed the
              fees paid by the Client for the specific project giving rise to
              the claim.
            </li>
            <li>
              We are not liable for indirect, incidental, consequential,
              special, or punitive damages, including lost profits, lost data,
              or business interruption.
            </li>
            <li>
              We do not guarantee specific business outcomes (revenue
              increases, lead volumes, search rankings) unless explicitly
              committed in writing.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
            9. Confidentiality
          </h2>
          <p>
            Both parties agree to maintain the confidentiality of proprietary
            information shared during the engagement. This includes business
            strategies, technical architectures, user data, and financial
            details. Confidentiality obligations survive termination of the
            agreement for a period of 2 years.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
            10. Termination
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-muted-foreground">
            <li>
              Either party may terminate the engagement with 14 days&apos;
              written notice.
            </li>
            <li>
              Upon termination, the Client is responsible for payment of all
              work completed up to the termination date.
            </li>
            <li>
              Completed deliverables will be handed over upon settlement of
              outstanding invoices.
            </li>
            <li>
              We may terminate immediately if the Client breaches these Terms,
              including non-payment exceeding 30 days.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
            11. Indemnification
          </h2>
          <p>
            The Client agrees to indemnify and hold harmless Blogspage, its
            officers, and contractors from any claims, damages, or expenses
            arising from: (a) the Client&apos;s use of deliverables in
            violation of applicable laws; (b) content or materials provided by
            the Client that infringe third-party rights; (c) the Client&apos;s
            end-users&apos; interactions with deployed AI systems beyond our
            documented safeguards.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
            12. Force Majeure
          </h2>
          <p>
            Neither party shall be liable for delays or failure to perform
            obligations due to circumstances beyond reasonable control,
            including natural disasters, pandemics, government actions,
            internet outages, or third-party service failures (including
            AI/LLM provider outages).
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
            13. Governing Law &amp; Jurisdiction
          </h2>
          <p>
            These Terms are governed by and construed in accordance with the
            laws of India. Any disputes arising from these Terms shall be
            subject to the exclusive jurisdiction of the courts in Hyderabad,
            Telangana, India.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
            14. Modifications
          </h2>
          <p>
            We reserve the right to modify these Terms at any time. Changes
            take effect upon posting to this page. For active engagements,
            material changes will be communicated via email with 30
            days&apos; notice.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
            15. Contact
          </h2>
          <p>
            For questions regarding these Terms of Service, contact us at:
          </p>
          <div className="mt-3 rounded-md border border-border bg-card p-5 text-foreground">
            <p className="font-medium">{NAP.legalName}</p>
            <p>{NAP.streetAddress}</p>
            <p>
              {NAP.locality}, {NAP.region} {NAP.postalCode}
            </p>
            <p>{NAP.country}</p>
            <p className="mt-2">
              Email:{" "}
              <a
                href={NAP.emailHref}
                className="font-medium text-foreground underline decoration-primary underline-offset-4 hover:text-vermilion-hover"
              >
                {NAP.email}
              </a>
            </p>
            <p>Phone: {NAP.telephone}</p>
          </div>
        </section>
      </article>
    </div>
  );
}
