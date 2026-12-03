const withPWA = require("next-pwa")({
  dest: "public",
  disable: process.env.NODE_ENV !== "production",
  register: false,
  buildExcludes: [/app-build-manifest\.json$/],
  cacheStartUrl: false,
  dynamicStartUrl: false,
  runtimeCaching: [
    {
      urlPattern: ({ request, url, sameOrigin }) =>
        sameOrigin && request.mode === "navigate" && url.pathname === "/dashboard",
      handler: "NetworkFirst",
      options: {
        cacheName: "paginas",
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
