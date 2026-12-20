import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** Posts publicados, do mais novo para o mais antigo. */
export async function postsPublicados(): Promise<Post[]> {
  const todos = await getCollection('posts', (p) => !p.data.rascunho);
  return todos.sort((a, b) => b.data.data.getTime() - a.data.data.getTime());
}

/** Endereço do post: o slug do Wix, com acentos (o navegador codifica). */
export function urlDoPost(p: Post): string {
  return `/post/${p.data.slug}`;
}

const formato = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'America/Sao_Paulo',
});

/** "20 de ago. de 2025", como o Wix escreve. */
export function dataPorExtenso(d: Date): string {
  return formato.format(d);
}

/** Minutos de leitura como o Wix calcula: 275 palavras por minuto, arredondado para cima
 *  (bate com os 24 posts em que o Wix mostra o tempo). */
export function minutosDeLeitura(texto: string | undefined): number {
  const palavras = (texto ?? '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(palavras / 275));
}
