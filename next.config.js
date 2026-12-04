const withPWA = require("next-pwa")({
  dest: "public",
  disable: process.env.NODE_ENV !== "production",
  register: false,
  buildExcludes: [/app-build-manifest\.json$/],
  cacheStartUrl: false,
  dynamicStartUrl: false,
  runtimeCaching: [
    {
      urlPattern: ({ url }) => url.pathname.startsWith("/api/"),
      handler: "NetworkOnly",
      options: {
        fetchOptions: { cache: "no-store" },
      },
    },
    {
      urlPattern: ({ request }) =>
        ["image", "font", "style", "script"].includes(request.destination),
      handler: "CacheFirst",
      options: {
        cacheName: "recursos-estaticos",
      },
    },
    {
      urlPattern: ({ request, sameOrigin }) => sameOrigin && request.mode === "navigate",
      handler: "NetworkFirst",
      options: {
        cacheName: "paginas",
        networkTimeoutSeconds: 3,
        plugins: [
          {
            cacheWillUpdate: async ({ response }) =>
              response.ok && !response.redirected ? response : null,
          },
        ],
      },
    },
  ],
});

/** @type {import('next').NextConfig} */
const nextConfig = {};

module.exports = withPWA(nextConfig);
