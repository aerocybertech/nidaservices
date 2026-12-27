import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/zakat-calculator", destination: "/zakat", permanent: true },
      { source: "/our-partners", destination: "/appeals", permanent: true },
    ];
  },
};

export default nextConfig;
