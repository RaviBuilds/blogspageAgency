import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";

import { client } from "@/sanity/lib/client";
import {
  AUTHOR_POSTS_COUNT_QUERY,
  AUTHOR_POSTS_QUERY,
  AUTHOR_PROFILE_QUERY,
  AUTHOR_SLUGS_QUERY,
  type AuthorProfile,
  type PostCard,
} from "@/sanity/lib/queries";
import { portableTextToPlain } from "@/lib/blog";
import { buildAuthorDescription } from "@/lib/author-description";
import { PAGE_SIZE } from "@/lib/blog-constants";
import { buildMetadata } from "@/lib/seo";
import { personNode } from "@/lib/structured-data";
import { Breadcrumb } from "@/components/seo/breadcrumb";
import { JsonLd } from "@/components/seo/json-ld";
import { BlogHeader } from "@/components/blogs/blog-header";
import { PostListing } from "@/components/blogs/post-listing";
import { Pagination } from "@/components/blogs/pagination";

export const revalidate = 300; // Index-like route; updates more often than individual posts.

type Props = {
  params: Promise<{ slug: string }>;
};

/**
 * `null` when the slug resolves to no published `author` document holding at
 * least one published post (Requirements 7.6, 7.10, 8.8). `AUTHOR_SLUGS_QUERY`
 * already only returns authors with >=1 live post, but this route can still
 * be hit directly by a stale or unknown slug outside that set, so the count is
 * re-verified at request time here rather than trusted from static params.
 */
async function getAuthorIfPublished(
  slug: string,
): Promise<AuthorProfile | null> {
  const [author, postCount] = await Promise.all([
    client.fetch<AuthorProfile | null>(AUTHOR_PROFILE_QUERY, { slug }),
    client.fetch<number>(AUTHOR_POSTS_COUNT_QUERY, { slug }),
  ]);

  if (!author || postCount < 1) return null;
  return author;
}

async function getAuthorPosts(
  slug: string,
  start: number,
  end: number,
): Promise<PostCard[]> {
  return client.fetch<PostCard[]>(AUTHOR_POSTS_QUERY, { slug, start, end });
}

export async function generateStaticParams() {
  const slugs = await client.fetch<string[]>(AUTHOR_SLUGS_QUERY);
  return slugs.filter(Boolean).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const author = await getAuthorIfPublished(slug);

  if (!author) {
    return {
      title: "Author Not Found | Blogspage",
      robots: { index: false, follow: false },
    };
  }

  return buildMetadata({
    path: `/blogs/author/${slug}`,
    title: `${author.name ?? "Author"} — Author at Blogspage`,
    description: buildAuthorDescription(author),
  });
}

export default async function AuthorProfilePage({ params }: Props) {
  const { slug } = await params;
  const author = await getAuthorIfPublished(slug);

  if (!author) {
    notFound();
  }

  const [posts, postCount] = await Promise.all([
    getAuthorPosts(slug, 0, PAGE_SIZE),
    client.fetch<number>(AUTHOR_POSTS_COUNT_QUERY, { slug }),
  ]);
  const totalPages = Math.max(1, Math.ceil(postCount / PAGE_SIZE));

  const bioText = portableTextToPlain(author.bio);
  const person = personNode({
    name: author.name,
    slug: author.slug,
    jobTitle: author.jobTitle,
    bio: bioText || undefined,
    imageUrl: author.imageUrl,
    sameAs: author.sameAs,
  });

  return (
    <>
      <JsonLd nodes={[person]} />

      <BlogHeader
        breadcrumb={
          <Breadcrumb
            trail={[
              { name: "Blog", path: "/blogs" },
              {
                name: author.name ?? "Author",
                path: `/blogs/author/${slug}`,
              },
            ]}
          />
        }
        title={author.name ?? "Author"}
        description={
          author.jobTitle ? <p>{author.jobTitle}</p> : undefined
        }
      >
        {author.bio ? (
          <div className="prose max-w-[65ch] prose-p:text-ink-2">
            <PortableText value={author.bio} />
          </div>
        ) : null}
      </BlogHeader>

      <section className="mx-auto max-w-6xl bg-background px-6 py-12 lg:px-8 lg:py-20">
        <PostListing posts={posts} />
        <Pagination
          currentPage={1}
          totalPages={totalPages}
          basePath={`/blogs/author/${slug}`}
        />
      </section>
    </>
  );
}
