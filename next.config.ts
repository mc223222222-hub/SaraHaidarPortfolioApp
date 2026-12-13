import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
    // Smaller image files for visitors on slow or distant connections (see components/OptimizedImg).
    images: { formats: ["image/avif", "image/webp"] },
    // Forces apex -> www so Google sees one host.
    async redirects() {
        return [
            {
                source: "/:path*",
                has: [{ type: "host", value: "shaidaravocats.com" }],
                destination: "https://www.shaidaravocats.com/:path*",
                permanent: true,
            },
            { source: "/", missing: [{ type: "header", key: "accept-language" }], destination: "/en", permanent: true },
        ];
    },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
