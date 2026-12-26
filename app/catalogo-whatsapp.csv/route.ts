import { gerarFeed } from "@/dados/feed";
export const dynamic = "force-static";
export const GET = () => new Response(gerarFeed(), { headers: { "Content-Type": "text/csv; charset=utf-8" } });
