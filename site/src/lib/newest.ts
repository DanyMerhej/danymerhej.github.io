/**
 * What an IntersectionObserver last saw. One callback can carry several
 * entries for the same element, oldest first, when the page was busy or jumped
 * straight to a section; reading the first one would leave us in the past.
 */
export const newest = (entries: IntersectionObserverEntry[]): IntersectionObserverEntry => entries[entries.length - 1];
