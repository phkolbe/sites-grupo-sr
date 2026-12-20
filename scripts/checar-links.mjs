// Confere os links internos do site gerado: todo href/src que aponta para o próprio site
// precisa existir em dist/<marca>. Links externos não são consultados (a CI não depende de terceiros).
// uso: node scripts/checar-links.mjs dist/sr-adv [dist/sr-gj ...]
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

function arquivos(dir) {
  return readdirSync(dir).flatMap((nome) => {
    const p = join(dir, nome);
    return statSync(p).isDirectory() ? arquivos(p) : [p];
  });
}

// Como o Cloudflare Pages resolve um caminho: /x → x.html ou x/index.html.
function existe(raiz, caminho) {
  const limpo = decodeURIComponent(caminho.split(/[?#]/)[0]).replace(/^\//, '');
  const candidatos = limpo === '' ? ['index.html'] : [limpo, `${limpo}.html`, join(limpo, 'index.html')];
  return candidatos.some((c) => existsSync(join(raiz, c)) && statSync(join(raiz, c)).isFile());
}

const pastas = process.argv.slice(2);
if (pastas.length === 0) {
  console.error('uso: node scripts/checar-links.mjs dist/<marca> [...]');
  process.exit(2);
}

let quebrados = 0;
let conferidos = 0;
for (const raiz of pastas) {
  if (!existsSync(raiz)) {
    console.error(`pasta não existe: ${raiz} (rode o build antes)`);
    process.exit(2);
  }
  for (const arq of arquivos(raiz).filter((a) => a.endsWith('.html'))) {
    const html = readFileSync(arq, 'utf8');
    const pagina = '/' + relative(raiz, arq).split(sep).join('/');
    for (const [, valor] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      if (/^(https?:|mailto:|tel:|data:|#|\/\/)/.test(valor)) continue;
      const alvo = valor.startsWith('/') ? valor : new URL(valor, `http://x${pagina}`).pathname;
      conferidos++;
      if (!existe(raiz, alvo)) {
        quebrados++;
        console.error(`QUEBRADO  ${raiz}${pagina} → ${valor}`);
      }
    }
  }
}
console.log(`${conferidos} links internos conferidos, ${quebrados} quebrados.`);
process.exit(quebrados ? 1 : 0);
