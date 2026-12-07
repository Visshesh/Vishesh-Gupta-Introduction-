import type { NextConfig } from 'next'
import path from 'node:path'

// A fully static export: the site is plain HTML, CSS and a little JavaScript in out/
const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  poweredByHeader: false,
  outputFileTracingRoot: path.join(__dirname)
}

export default nextConfig
