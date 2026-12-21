// Dedicated hand-drawn covers. All other existing column covers are photographic.
const illustrationSlugs = new Set<string>([
  "exhausted-by-child-mood",
  "consult-before-diagnosis",
  "parent-anxiety-child-future",
  "school-refusal-no-perceived-difficulty",
  "turn-taking-school-support",
  "school-trouble-parent-response",
  "child-expressing-feelings",
  "parent-irritability-coping",
  "adhd-basics",
  "asd-basics",
  "child-schedule-changes-guide",
  "coping-with-schedule-changes",
  "developmental-diversity-and-family",
  "family-burnout",
  "handling-losing-games",
  "home-active-school-refusal",
  "how-to-praise",
  "mild-mood-and-consultation",
  "mothers-need-time-too",
  "nursing-school-collaboration",
  "psychiatry-feels-like-a-high-bar",
  "ryoiku-basics",
  "samidare-toko",
  "school-refusal-and-family",
  "sensory-sensitivity",
  "siblings-care",
  "tantrum-response",
  "understanding-friends-feelings",
  "when-comparing-my-child",
  "when-parents-disagree-about-child",
]);

// Keep chronological priority within each cover type, starting with the more
// numerous type so the full collection can alternate without losing any posts.
export function alternateColumnCovers<T extends { slug: string }>(posts: readonly T[]): T[] {
  const illustrations = posts.filter((post) => illustrationSlugs.has(post.slug));
  const photos = posts.filter((post) => !illustrationSlugs.has(post.slug));
  const firstIsIllustration = illustrations.length === photos.length
    ? !!posts[0] && illustrationSlugs.has(posts[0].slug)
    : illustrations.length > photos.length;
  const first = firstIsIllustration ? illustrations : photos;
  const second = firstIsIllustration ? photos : illustrations;
  const result: T[] = [];
  for (let i = 0; i < Math.max(first.length, second.length); i++) {
    if (i < first.length) result.push(first[i]);
    if (i < second.length) result.push(second[i]);
  }
  return result;
}
