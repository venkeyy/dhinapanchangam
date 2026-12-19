import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Swiss Ephemeris is a native Node addon: keep it out of the bundle so its
  // prebuilt binary (prebuilds/linux-x64) ships with the server function.
  serverExternalPackages: ["sweph"],
  // sweph loads its binary through node-gyp-build at runtime, which the file
  // tracer can't follow, so ship it explicitly with every server route.
  outputFileTracingIncludes: {
    "/**": ["./node_modules/sweph/prebuilds/linux-x64/*.node", "./node_modules/sweph/build/Release/*.node"],
  },
  // /blog and /blog/{slug} are served by the English pages at /en/blog/... (the address stays /blog).
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/blog", destination: "/en/blog" },
        { source: "/blog/:slug", destination: "/en/blog/:slug" },
      ],
    };
  },
  async redirects() {
    return [
      { source: "/", destination: "/en", permanent: false },
      // Blog lives at /blog/{slug}; the short-lived /en/guide addresses move there.
      { source: "/en/guide", destination: "/blog", permanent: true },
      { source: "/en/guide/:slug", destination: "/blog/:slug", permanent: true },
      // Chennai is the default city: its month calendar has no city in the address
      { source: "/:lang/tamil-calendar/:year/:month/chennai", destination: "/:lang/tamil-calendar/:year/:month", permanent: true },
      {
        source: "/:lang/:vratham(amavasai|pournami|ekadasi|pradosham|sankatahara-chaturthi|sashti|kiruthigai)/:year/chennai",
        destination: "/:lang/:vratham/:year",
        permanent: true,
      },
      {
        source: "/:lang/:festival(pongal|thai-poosam|masi-magam|maha-shivaratri|panguni-uthiram|tamil-new-year|chithra-pournami|vaikasi-visakam|aadi-pooram|aadi-perukku|krishna-jayanthi|vinayagar-chathurthi|navaratri|deepavali|kanda-sashti|karthigai-deepam|vaikunta-ekadasi|arudra-darisanam|hanuman-jayanthi)/:year/chennai",
        destination: "/:lang/:festival/:year",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
