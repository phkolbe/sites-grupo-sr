// sitemap.xml no mesmo endereço do Wix, para o Google seguir achando as páginas.
import type { APIRoute } from 'astro';
import { postsPublicados, urlDoPost } from '../lib/posts';

const PAGINAS = [
  '/',
  '/sobre-nos',
  '/o-que-nos-move',
  '/nosso-metodo',
  '/fundadora',
  '/blog',
  '/mentoria',
  '/planos',
  '/contato',
  '/política-de-privacidade',
  '/política-de-cookies',
  '/termos-e-condições',
];

export const GET: APIRoute = async ({ site }) => {
  const posts = await postsPublicados();
  const url = (p: string) => new URL(p, site).href;
  const linhas = [
    ...PAGINAS.map((p) => `<url><loc>${url(p)}</loc></url>`),
    ...posts.map((p) => `<url><loc>${url(urlDoPost(p))}</loc><lastmod>${p.data.data.toISOString()}</lastmod></url>`),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${linhas.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
