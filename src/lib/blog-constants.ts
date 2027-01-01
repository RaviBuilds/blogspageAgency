/**
 * Shared pagination size for every blog archive route (index, category and
 * author). Matches PostListing's "at most 12 entries per page" contract,
 * which Requirement 7.6 requires for the author archive specifically.
 * Requirement 8.1's "at minimum the 20 most recent" floor is satisfied across
 * the paginated route family: readers reach the 13th through 20th most recent
 * post by following the crawlable page-2 link `Pagination` renders.
 *
 * Lives outside `src/app` because Next.js 15 rejects non-route exports from
 * `page.tsx` modules during type checking.
 */
export const PAGE_SIZE = 12;
