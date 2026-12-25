// Allow Farcaster clients to embed the app in an iframe. Set here rather than in
// middleware so that cached pages are served without running a function.
const farcasterFrameHeaders = [
  {
    key: 'Content-Security-Policy',
    value: "frame-ancestors 'self' https://farcaster.xyz https://*.farcaster.xyz https://*.warpcast.com https://warpcast.com https://client.warpcast.com https://miniapps.farcaster.xyz;",
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // appDir is no longer needed in Next.js 15
  },
  
  // Security headers
  async headers() {
    return [
      { source: '/', headers: farcasterFrameHeaders },
      { source: '/miniapp/:path*', headers: farcasterFrameHeaders },
      { source: '/frames/:path*', headers: farcasterFrameHeaders },
      {
        // Any other page opened in Mini App mode (?miniApp=true)
        source: '/((?!_next|api|favicon.ico).*)',
        has: [{ type: 'query', key: 'miniApp', value: 'true' }],
        headers: farcasterFrameHeaders,
      },
      {
        // Webhook endpoint - allow CORS
        source: '/api/webhook',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
          {
            key: 'Access-Control-Allow-Methods',
            value: 'GET, POST, OPTIONS',
          },
          {
            key: 'Access-Control-Allow-Headers',
            value: 'Content-Type, Authorization',
          },
        ],
      },
      {
        // API routes - basic security headers
        source: '/api/((?!webhook).*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate, private',
          },
        ],
      },
    ];
  },
}

module.exports = nextConfig