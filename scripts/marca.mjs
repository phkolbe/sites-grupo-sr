// Roda o Astro para uma marca: node scripts/marca.mjs <sr-adv|sr-gj> <dev|build|preview> [args]
// Existe para definir MARCA do mesmo jeito no Windows, no Linux e no Cloudflare Pages.
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const MARCAS = ['sr-adv', 'sr-gj'];
const [marca, comando, ...resto] = process.argv.slice(2);

if (!MARCAS.includes(marca) || !comando) {
  console.error(`uso: node scripts/marca.mjs <${MARCAS.join('|')}> <dev|build|preview> [args]`);
  process.exit(2);
}

const raiz = fileURLToPath(new URL('..', import.meta.url));
const astro = fileURLToPath(new URL('../node_modules/astro/bin/astro.mjs', import.meta.url));
const filho = spawn(process.execPath, [astro, comando, ...resto], {
  cwd: raiz,
  stdio: 'inherit',
  env: { ...process.env, MARCA: marca },
});
filho.on('exit', (codigo) => process.exit(codigo ?? 1));
