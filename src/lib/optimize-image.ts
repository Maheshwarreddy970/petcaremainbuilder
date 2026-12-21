const WIDTH_BUCKETS = [200, 400, 600, 1200] as const;

function snapWidth(width: number): number {
  if (!Number.isFinite(width) || width <= 0) return 600;
  for (const bucket of WIDTH_BUCKETS) {
    if (width <= bucket) return bucket;
  }
  return 1200;
}

export function optimizeCloudinaryImage(
  url: string | undefined | null,
  width: number = 600,
  quality: "eco" | "good" = "eco"
): string {
  if (!url || typeof url !== "string") return "";

  const trimmed = url.trim();
  if (
    !trimmed ||
    !trimmed.includes("res.cloudinary.com") ||
    trimmed.startsWith("data:") ||
    /\.svg(\?|$)/i.test(trimmed)
  ) {
    return trimmed;
  }

  const uploadMarker = "/upload/";
  const uploadIndex = trimmed.indexOf(uploadMarker);
  if (uploadIndex === -1) return trimmed;

  const prefix = trimmed.slice(0, uploadIndex + uploadMarker.length);
  const rest = trimmed.slice(uploadIndex + uploadMarker.length);

  // Fixed bucket width = fewer Transformation credits
  // q_auto:eco = 25-40% smaller files = much lower Bandwidth credits
  const safeWidth = snapWidth(width);
  const optimalTransforms = `c_limit,w_${safeWidth},f_auto,q_auto:${quality}`;

  // Case 1: Versioned URL (e.g., .../upload/f_auto,q_auto/v1785604722/img.jpg)
  const versionMatch = rest.match(/(?:^|\/)(v\d+\/.*)$/);
  if (versionMatch) {
    return `${prefix}${optimalTransforms}/${versionMatch[1]}`;
  }

  // Case 2: Unversioned URL (e.g., .../upload/f_auto,q_auto/gos_q5rxld.avif)
  const segments = rest.split("/");
  const isTransformSegment = (seg: string) =>
    /^(?:[a-z]{1,2}_[^/,]+)(?:,[a-z]{1,2}_[^/,]+)*$/i.test(seg);

  while (segments.length > 1 && isTransformSegment(segments[0])) {
    segments.shift();
  }

  return `${prefix}${optimalTransforms}/${segments.join("/")}`;
}