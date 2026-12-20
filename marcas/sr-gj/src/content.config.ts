import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Os 43 posts do blog, trazidos do Wix. O campo `slug` guarda o endereço exato do Wix (com acentos),
// e o post continua em /post/<slug>; o nome do arquivo é só a versão sem acentos.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './marcas/sr-gj/src/conteudo/posts' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      slug: z.string(),
      resumo: z.string(),
      data: z.coerce.date(),
      autor: z.string(),
      capa: image().optional(),
      hashtags: z.array(z.string()).default([]),
      rascunho: z.boolean().default(false),
    }),
});

export const collections = { posts };
