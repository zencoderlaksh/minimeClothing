/**
 * Rewrites Cloudinary, Unsplash, and Pexels URLs to serve properly sized,
 * compressed WebP/AVIF assets instead of multi-megabyte originals on mobile.
 */
export function optimizeImageUrl(url, width = 600) {
  if (!url || typeof url !== "string") return url || "";

  // Cloudinary: inject f_auto,q_auto,w_<width>,c_limit after /upload/
  if (url.includes("res.cloudinary.com") && url.includes("/upload/")) {
    const [, afterUpload] = url.split("/upload/");
    if (afterUpload && !afterUpload.startsWith("f_auto") && !afterUpload.startsWith("q_auto")) {
      return url.replace("/upload/", `/upload/f_auto,q_auto,w_${width},c_limit/`);
    }
  }

  // Pexels: add auto=compress & width cap
  if (url.includes("images.pexels.com") && !url.includes("w=")) {
    const sep = url.includes("?") ? "&" : "?";
    return `${url}${sep}auto=compress&cs=tinysrgb&w=${width}`;
  }

  // Unsplash: replace or append width & quality
  if (url.includes("images.unsplash.com") && !url.includes("w=")) {
    const sep = url.includes("?") ? "&" : "?";
    return `${url}${sep}auto=format&fit=crop&w=${width}&q=75`;
  }

  return url;
}
