/**
 * Returns an Instagram embed URL when given an Instagram reel or post URL,
 * or null for direct video file URLs.
 */
export function getInstagramEmbedUrl(url) {
  if (!url || typeof url !== "string") return null;
  const match = url.match(/instagram\.com\/(?:reel|reels|p)\/([A-Za-z0-9_-]+)/i);
  if (!match) return null;
  return `https://www.instagram.com/reel/${match[1]}/embed/`;
}
