// Same plain <img> element and CSS as before, but the browser downloads a right-sized
// WebP/AVIF from Next's image optimizer instead of the multi-megabyte original.
// Visitors on slow or distant connections (Algeria, Lebanon, India, Gulf) no longer pull ~19 MB on the homepage.
// Widths are all in Next's default deviceSizes/imageSizes lists, so no extra config is needed.
const WIDTHS = [384, 640, 828, 1080, 1200, 1920];

// Original pixel size of each image. The smaller file we serve must not change how the browser lays the
// image out, because several boxes (About and Contact portraits) are sized from the image's own dimensions.
// width/height attributes give the browser those original dimensions, so the layout stays identical.
const ORIGINAL_SIZE: Record<string, [number, number]> = {
  "/images/Eiffel_tower_paris_france.jpg": [3905, 2603],
  "/images/liberte.png": [1536, 1024],
  "/images/egalite.png": [1536, 1024],
  "/images/fraternite.png": [1536, 1024],
  "/images/portrait_5b_transparentBg.png": [2926, 4558],
  "/images/portrait_2b_transparentBg.png": [3500, 5249],
  "/images/lady_justice.png": [1024, 1536],
  "/images/palais_de_justice.jpg": [3730, 2490],
};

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
  const original = ORIGINAL_SIZE[src];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={optimizedUrl(src, 1080)}
      srcSet={WIDTHS.map((w) => `${optimizedUrl(src, w)} ${w}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      decoding="async"
      {...(original ? { width: original[0], height: original[1] } : {})}
      {...(priority ? { fetchPriority: "high" as const } : {})}
    />
  );
}
