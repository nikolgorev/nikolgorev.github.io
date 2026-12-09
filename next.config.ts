import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Статический сайт: `next build` складывает готовые файлы в папку out,
     их публикует GitHub Pages (.github/workflows/deploy.yml). Сервер не нужен. */
  output: "export",
  images: {
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
