/** @type {import('next').NextConfig} */

const backendUrl = process.env.BACKEND_URL || 'https://boganto.com';

const nextConfig = {
  reactStrictMode: true,

  images: {
    // Disable image optimization completely to use direct /uploads/* URLs
    unoptimized: true,
    
    // Domain configuration for Image Optimization (kept for compatibility)
    domains: ['localhost', 'boganto.com', 'www.boganto.com'],
    
    // Remote patterns for external and local images (kept for compatibility)
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'boganto.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.boganto.com',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '5173',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3000',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8000',
        pathname: '/**',
      },
    ],
  },

  // Rewrite /uploads/* requests to backend
  async rewrites() {
    return [
      {
        source: '/uploads/:path*',
        destination: `${backendUrl}/uploads/:path*`,
      },
    ];
  },
  
  // Environment variables available in the browser
  env: {
    BACKEND_URL: backendUrl,
  },
  
  // Disable x-powered-by header
  poweredByHeader: false,
  
  // Trailing slash configuration - ensure consistent URLs
  trailingSlash: false,
};

module.exports = nextConfig;
