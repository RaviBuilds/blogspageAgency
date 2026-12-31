import Image from "next/image";
import Link from "next/link";

import type { PostCard } from "@/sanity/lib/queries";

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

export type PostListingProps = {
  posts: PostCard[];
};

/**
 * Renders the publication index: one hairline row per post, each a crawlable
 * anchor to its post route. Mono date and index on the left, title with
 * excerpt in the middle, optional thumbnail and vermilion arrow on the right.
 *
 * Callers are responsible for querying and slicing the right page (at most
 * 12 entries, ordered by `publishedAt` descending) before passing `posts`
 * here — this component does not fetch or slice on its own; it renders
 * whatever it is handed.
 */
export function PostListing({ posts }: PostListingProps) {
  if (posts.length === 0) {
    return (
      <div className="rounded-md border border-border bg-card px-8 py-16 text-center">
        <p className="text-sm text-muted-foreground">
          Articles coming soon. Check back shortly.
        </p>
      </div>
    );
  }

  return (
    <ul className="border-t border-border">
      {posts.map((post, index) => {
        const category = post.categories?.[0];

        return (
          <li key={post._id} className="border-b border-border">
            <Link
              href={`/blogs/${post.slug}`}
              className="group grid items-start gap-x-8 gap-y-3 py-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:grid-cols-[9rem_minmax(0,1fr)_auto] md:py-10"
            >
              <div className="flex items-baseline gap-4 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground md:flex-col md:gap-2">
                <span className="tabular text-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {post.publishedAt ? (
                  <time dateTime={post.publishedAt}>
                    {formatDate(post.publishedAt)}
                  </time>
                ) : null}
              </div>

              <div className="min-w-0">
                {category ? (
                  <span className="mono-index">{category}</span>
                ) : null}

                <h2 className="mt-2 max-w-[28ch] font-display text-3xl leading-[1.1] tracking-[-0.02em] text-foreground transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 md:text-4xl">
                  {post.title}
                </h2>

                {post.excerpt ? (
                  <p className="mt-3 line-clamp-2 max-w-[60ch] text-base leading-[1.62] text-ink-2">
                    {post.excerpt}
                  </p>
                ) : null}

                {post.authorName ? (
                  <p className="mt-4 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
                    {post.authorName}
                  </p>
                ) : null}
              </div>

              <div className="flex items-center gap-6 md:row-span-1">
                {post.imageUrl ? (
                  <div className="relative hidden aspect-[4/3] w-40 overflow-hidden rounded-[4px] bg-stone ring-1 ring-inset ring-[#111110]/10 lg:block">
                    <Image
                      src={post.imageUrl}
                      alt={post.imageAlt || post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      sizes="160px"
                    />
                  </div>
                ) : null}
                <span
                  aria-hidden
                  className="hidden text-2xl leading-none text-vermilion transition-transform duration-500 group-hover:translate-x-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 md:inline-block"
                >
                  →
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
