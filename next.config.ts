import type { NextConfig } from "next";

// Deployed builds default to the Render server; .env.local overrides this for local dev.
const HTTP_SERVER = (
  process.env.NEXT_PUBLIC_HTTP_SERVER?.trim() ||
  "https://webdev-server-ff9h.onrender.com"
).replace(/\/+$/, "");

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_HTTP_SERVER: HTTP_SERVER,
  },
};

export default nextConfig;
