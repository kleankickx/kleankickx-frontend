// Ask Cloudinary for a resized, modern-format copy of an image (WebP/AVIF, sized to `width`)
// instead of the original upload. Service photos are ~400 KB originals; this serves ~15 KB.
// Non-Cloudinary URLs, and URLs that already carry transformations, come back unchanged.
const CLOUDINARY_UPLOAD = /^(https?:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.+)$/;
const HAS_TRANSFORM = /^[a-z]{1,3}_[^/]*\//;

export const cdnImage = (url, width = 800) => {
  if (typeof url !== 'string') return url;
  const m = url.match(CLOUDINARY_UPLOAD);
  if (!m || HAS_TRANSFORM.test(m[2])) return url;
  return `${m[1]}f_auto,q_auto,c_limit,w_${width}/${m[2]}`;
};
