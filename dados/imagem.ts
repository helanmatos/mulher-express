import { BASE } from "./negocio.ts";

/** No GitHub Pages não há servidor de imagens: entrega o WebP já preparado, sempre na mesma URL. */
export default function imagem({ src }: { src: string }) {
  return BASE + src;
}
