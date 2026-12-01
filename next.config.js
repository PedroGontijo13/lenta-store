/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the root to this project (a lockfile higher up would otherwise win).
  outputFileTracingRoot: __dirname,
  async redirects() {
    return [
      // Old routes, kept alive for links and Stripe sessions created before the rename.
      { source: "/sucess", destination: "/success", permanent: true },
      { source: "/shop", destination: "/", permanent: true },
    ];
  },
};

module.exports = nextConfig;
