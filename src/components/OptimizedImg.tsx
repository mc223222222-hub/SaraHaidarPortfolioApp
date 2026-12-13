// Same plain <img> element and CSS as before, but the browser downloads a right-sized
// WebP/AVIF from Next's image optimizer instead of the multi-megabyte original.
// Visitors on slow or distant connections (Algeria, Lebanon, India, Gulf) no longer pull ~19 MB on the homepage.
// Widths are all in Next's default deviceSizes/imageSizes lists, so no extra config is needed.
const WIDTHS = [384, 640, 828, 1080, 1200, 1920];

function optimizedUrl(src: string, width: number) {
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;
}

type Props = {
  src: string;
  alt: string;
  // The width the image is laid out at, e.g. "40vw". Picks the smallest sufficient file.
  sizes: string;
  // True only for the first image a visitor sees (hero).
  priority?: boolean;
};

export default function OptimizedImg({ src, alt, sizes, priority = false }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={optimizedUrl(src, 1080)}
      srcSet={WIDTHS.map((w) => `${optimizedUrl(src, w)} ${w}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      decoding="async"
      {...(priority ? { fetchPriority: "high" as const } : {})}
    />
  );
}
