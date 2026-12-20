import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Os posts do blog "Notícias & artigos". O nome do arquivo é o endereço: /post/<nome>.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './marcas/sr-adv/src/conteudo/posts' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      resumo: z.string(),
      data: z.coerce.date(),
      autor: z.string(),
      capa: image().optional(),
      hashtags: z.array(z.string()).default([]),
      rascunho: z.boolean().default(false),
    }),
});

export const collections = { posts };
