import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/proyectos/escudo-encargo-agentic-web",
        destination: "/proyectos/escudo-agentic-web",
        permanent: true,
      },
      {
        source: "/proyectos/cartel-luz",
        destination: "/proyectos/monolyto",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
