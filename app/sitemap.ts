import type { MetadataRoute } from "next";
import { SERVICOS } from "@/dados/catalogo";
import { SITE_URL } from "@/dados/negocio";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/servicos", "/sobre", "/instituto", "/franquia", "/trabalhe-conosco", "/duvidas", "/links", "/privacidade", ...SERVICOS.map((s) => `/servicos/${s.id}`)].map((c) => ({ url: SITE_URL + c }));
}
