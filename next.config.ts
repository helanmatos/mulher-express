import type { NextConfig } from "next";

// GitHub Pages: site estático dentro de /mulher-express. Sem PAGES=1, vale a configuração do domínio próprio.
const pages = process.env.PAGES === "1";

const config: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: import.meta.dirname },
  ...(pages
    ? { output: "export", basePath: process.env.NEXT_PUBLIC_BASE, images: { loader: "custom", loaderFile: "./dados/imagem.ts" } }
    : { images: { formats: ["image/avif", "image/webp"] }, redirects, headers }),
};

async function redirects() {
    return [
      { source: "/menu", destination: "/servicos", permanent: true },
      // Endereços do site antigo (Wix).
      { source: "/about", destination: "/sobre", permanent: true },
      { source: "/gallery", destination: "/sobre", permanent: true },
      { source: "/gallery-1", destination: "/servicos", permanent: true },
      { source: "/gallery-1-1", destination: "/instituto", permanent: true },
      { source: "/blank", destination: "/trabalhe-conosco", permanent: true },
      { source: "/blank-1", destination: "/franquia", permanent: true },
      { source: "/faq", destination: "/duvidas", permanent: true },
      { source: "/privacy-policy", destination: "/privacidade", permanent: true },
      { source: "/terms-and-conditions", destination: "/privacidade", permanent: true },
      { source: "/accessibility-statement", destination: "/duvidas", permanent: true },
      { source: "/category/all-products", destination: "/servicos", permanent: true },
    ];
}
async function headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
}
export default config;
