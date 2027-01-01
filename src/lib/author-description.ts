import type { AuthorProfile } from "@/sanity/lib/queries";
import { portableTextToPlain } from "@/lib/blog";
import { DESCRIPTION_MIN, clampDescription } from "@/lib/seo";

/**
 * A meta description inside the 120-160 character window (Requirement 4.5).
 *
 * Preference order mirrors `resolveDescription` in `src/lib/blog.ts`: use the
 * author's own bio text when it is already long enough, otherwise fall back
 * to a generic sentence naming the author, then extend that generic sentence
 * with further generic text until `clampDescription` has enough length to
 * land inside the window. Never truncates to a placeholder — a persistently
 * short bio still produces a description at least `DESCRIPTION_MIN` long
 * because the fallback sentences are fixed, non-empty text.
 *
 * Shared by `/blogs/author/[slug]` and its paginated `page/[page]` route.
 */
export function buildAuthorDescription(author: AuthorProfile): string {
  const name = author.name ?? "This author";
  const bioText = portableTextToPlain(author.bio);

  if (bioText.length >= DESCRIPTION_MIN) {
    return clampDescription(bioText);
  }

  const base = `${name}${author.jobTitle ? `, ${author.jobTitle},` : ""} writes on the Blogspage journal covering AI automation, engineering, and product delivery.`;
  if (base.length >= DESCRIPTION_MIN) {
    return clampDescription(base);
  }

  const extended = `${base} Explore their published articles on the Blogspage journal for practical, production-grade engineering and AI automation insights.`;
  return clampDescription(extended);
}
