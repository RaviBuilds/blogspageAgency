import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    dangerouslyAllowSVG: false,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
      {
        protocol: "https",
        hostname: "videos.pexels.com",
      },
      {
        protocol: "https",
        hostname: "assets.mixkit.co",
      },
    ],
  },
  async redirects() {
    return [
      // Legacy singular /blog paths → /blogs
      {
        source: "/blog",
        destination: "/blogs",
        permanent: true,
      },
      {
        source: "/blog/:slug",
        destination: "/blogs/:slug",
        permanent: true,
      },

      /*
       * WordPress root URLs (blogspage.com/post-slug) → /blogs/post-slug
       * Excludes reserved app routes AND static asset file extensions so that
       * files in /public (.jpg, .png, .svg, etc.) and other assets are served
       * directly instead of being redirected into /blogs/:slug.
       */
      {
        source:
          "/:slug((?!blogs|studio|solutions|contact|privacy|terms|api|_next|favicon\\.ico|robots\\.txt|sitemap\\.xml|about|services|process|og|llms\\.txt|services\\.json|feed\\.xml)(?!.*\\.(?:jpg|jpeg|png|gif|svg|webp|avif|ico|bmp|js|css|json|txt|xml|woff2?|ttf|otf|map|mp4|webm|pdf)$).+)",
        destination: "/blogs/:slug",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
