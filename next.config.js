/** @type {import('next').NextConfig} */

// links.accendoworld.com shows the links page in public/links
const linksHost = [{ type: "host", value: "links.accendoworld.com" }];

const nextConfig = {
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: linksHost, destination: "/links/index.html" },
        { source: "/img/:path*", has: linksHost, destination: "/links/img/:path*" },
      ],
    };
  },
};

module.exports = nextConfig;
