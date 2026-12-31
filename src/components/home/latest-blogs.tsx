import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { client } from "@/sanity/lib/client";
import { LATEST_POSTS_QUERY, type LatestPost } from "@/sanity/lib/queries";
import { Rise, Rule } from "@/components/home/studio-motion";

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

const HEADING_TEXT = "From the journal";

async function getLatestPosts(): Promise<LatestPost[]> {
  return client.fetch<LatestPost[]>(LATEST_POSTS_QUERY);
}

/* Journal: a publication index on stone. Full-width hairline rows with
   oversized titles that shift right on hover, mono publish dates in a leading
   column, and a vermilion arrow that reveals on hover or focus. The "View all
   articles" link is aligned with the heading on the same baseline.

   The Sanity query, the `/blogs/<slug>` links and the empty-state behavior
   (render nothing without posts) are unchanged. Server component. */
export async function LatestBlogs() {
  const posts = await getLatestPosts();

  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="relative bg-stone">
      <Rule className="bg-foreground/20" />
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-36">
        <Rise>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                Journal
              </p>
              <h2 className="mt-6 text-[clamp(2.5rem,5.2vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
                {HEADING_TEXT}
              </h2>
            </div>
            <div className="flex flex-col gap-6 lg:items-end">
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground lg:text-right">
                Engineering deep-dives, local SEO playbooks, and the systems
                behind high-conversion business platforms.
              </p>
              <Link
                href="/blogs"
                className="focus-ring btn-roll inline-flex min-h-11 items-center gap-2 text-sm font-bold text-foreground"
              >
                <span className="btn-roll-label" data-label="View all articles">
                  <span>View all articles</span>
                </span>
                <ArrowUpRight aria-hidden className="btn-roll-arrow size-4" />
              </Link>
            </div>
          </div>
        </Rise>

        <ul className="mt-16 border-t border-border-strong lg:mt-24">
          {posts.map((post, index) => (
            <li key={post._id} className="border-b border-border-strong">
              <Link
                href={`/blogs/${post.slug}`}
                className="focus-ring group relative grid grid-cols-[auto_1fr_auto] items-baseline gap-x-5 gap-y-3 py-9 sm:gap-x-8 lg:grid-cols-[7rem_10rem_1fr_auto] lg:py-14"
              >
                <span
                  aria-hidden
                  className="font-mono text-xs tabular-nums tracking-[0.14em] text-muted-foreground"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                {post.publishedAt ? (
                  <time
                    dateTime={post.publishedAt}
                    className="order-last col-span-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums lg:order-none lg:col-span-1"
                  >
                    {formatDate(post.publishedAt)}
                  </time>
                ) : (
                  <span aria-hidden className="hidden lg:block" />
                )}

                <h3 className="text-balance text-[clamp(1.6rem,3.4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground transition-transform duration-500 ease-out group-hover:translate-x-3 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                  {post.title}
                </h3>

                <ArrowUpRight
                  aria-hidden
                  className="size-7 shrink-0 -translate-x-2 translate-y-2 self-center text-vermilion opacity-0 transition-[opacity,transform] duration-500 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
