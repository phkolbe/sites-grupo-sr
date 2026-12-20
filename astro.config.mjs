// Um repositório, um tema, uma pasta por marca.
// A marca vem da variável MARCA (sr-adv ou sr-gj): `npm run dev:sr-adv`, `npm run build:sr-adv`.
// No Cloudflare Pages, cada marca é um projeto com MARCA definida e saída em dist/<marca>.
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

const SITES = {
  'sr-adv': 'https://www.sarahresendeadv.com',
  'sr-gj': 'https://www.srgestaojuridica.com.br',
};

const MARCA = process.env.MARCA;
if (!SITES[MARCA]) {
  throw new Error(`MARCA inválida: "${MARCA}". Use ${Object.keys(SITES).join(' ou ')} (npm run dev:sr-adv).`);
}

const raiz = (p) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  site: SITES[MARCA],
  srcDir: raiz(`./marcas/${MARCA}/src`),
  publicDir: raiz(`./marcas/${MARCA}/public`),
  outDir: raiz(`./dist/${MARCA}`),
  cacheDir: raiz(`./node_modules/.astro/${MARCA}`),
  // Mesmos endereços do Wix, sem barra no fim: /quemsomos vira quemsomos.html,
  // que o Cloudflare Pages serve em /quemsomos.
  devToolbar: { enabled: false },
  trailingSlash: 'never',
  build: { format: 'file' },
  // Os posts da SR GJ vêm do Wix: aspas e reticências ficam como a Sarah escreveu (sem aspas curvas automáticas).
  markdown: { smartypants: MARCA !== 'sr-gj' },
  vite: {
    resolve: {
      alias: {
        '@tema': raiz('./tema'),
        '@marca': raiz(`./marcas/${MARCA}`),
      },
    },
  },
});
