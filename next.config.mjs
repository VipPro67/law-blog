/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  serverExternalPackages: ['unpdf', 'word-extractor', 'mammoth', 'sanitize-html'],
};

export default nextConfig;
