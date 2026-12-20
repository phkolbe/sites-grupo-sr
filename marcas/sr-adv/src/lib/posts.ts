import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** Posts publicados, do mais novo para o mais antigo. */
export async function postsPublicados(): Promise<Post[]> {
  const todos = await getCollection('posts', (p) => !p.data.rascunho);
  return todos.sort((a, b) => b.data.data.getTime() - a.data.data.getTime());
}

const formato = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'America/Sao_Paulo' });

export function dataPorExtenso(d: Date): string {
  return formato.format(d);
}

/** Minutos de leitura, a 200 palavras por minuto (o Wix mostrava "2 min de leitura"). */
export function minutosDeLeitura(texto: string | undefined): number {
  const palavras = (texto ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(palavras / 200));
}
