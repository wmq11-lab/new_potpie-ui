/** @type {import('next').NextConfig} */
const nextConfig = {
  // Dev: allow UI opened via any LAN IP (hostname matched at runtime for API calls).
  allowedDevOrigins: [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    ...(process.env.NEXT_PUBLIC_APP_URL ? [process.env.NEXT_PUBLIC_APP_URL] : []),
  ],
  async rewrites() {
    if (process.env.NEXT_PUBLIC_ENV !== "local") {
      return [];
    }
    const backend =
      process.env.API_PROXY_TARGET ||
      process.env.NEXT_PUBLIC_BASE_URL ||
      "http://127.0.0.1:8001";
    return [
      {
        source: "/api/v1/:path*",
        destination: `${backend}/api/v1/:path*`,
      },
    ];
  },
  images: {
    domains: ["avatars.githubusercontent.com"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  reactStrictMode: true,
};

export default nextConfig;
