/** @type {import('next').NextConfig} */

import path from "path";

const nextConfig = {
  /* config options here */
  turbopack: {
    root: path.join(__dirname),
  },
  reactCompiler: true,
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb'
    }
  },
  images: {
    remotePatterns: [{
      protocol: 'https',
      hostname: 'optima.trio-verse.com',
      port: '',
      pathname: '/**',
    }, ],
  },

};

export default nextConfig;