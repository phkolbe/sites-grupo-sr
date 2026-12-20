# sites-grupo-sr

Os sites da **Sarah Resende Advocacia** (`www.sarahresendeadv.com`) e da **SR Gestão Jurídica**
(`www.srgestaojuridica.com.br`), fora do Wix. Site estático em [Astro](https://astro.build), publicado no
Cloudflare Pages, com custo zero.

## Como está organizado

Um tema e uma pasta por marca:

```
tema/                    layout, cabeçalho, rodapé, contatos e estilos comuns
marcas/sr-adv/           Sarah Resende Advocacia
  marca.ts               nome, menu, contatos e redes
  marca.css              cores e fontes
  src/pages/             as páginas, com os mesmos endereços do Wix
  src/dados/             textos em JSON (áreas de atuação, equipe)
  src/conteudo/posts/    os posts do blog, um arquivo .md por post (o nome é o endereço /post/<nome>)
  src/imagens/           fotos (o build otimiza)
  public/                favicon, robots.txt, _redirects e _headers do Cloudflare Pages
marcas/sr-gj/            SR Gestão Jurídica (SITES-5: páginas, 43 posts do blog, _redirects)
scripts/                 marca.mjs (roda o Astro para uma marca) e checar-links.mjs
```

## Rodar

Precisa de Node 22 ou mais novo.

```
npm ci
npm run dev:sr-adv        # http://localhost:4321
npm run build:sr-adv      # gera dist/sr-adv
npm run check             # build das duas marcas + links internos
```

## Publicação (Cloudflare Pages)

Um projeto do Pages por marca, ligado a este repositório, com o build feito pela Cloudflare (sem GitHub Actions):

| Projeto | Comando de build | Pasta de saída | Variável |
|---|---|---|---|
| sr-adv | `npm run build:sr-adv` | `dist/sr-adv` | `NODE_VERSION=22` |
| sr-gj | `npm run build:sr-gj` | `dist/sr-gj` | `NODE_VERSION=22` |

A CI do GitHub só confere o build e os links; como o repositório é público, ela não gasta minutos pagos.

### Formulário de contato (SITES-12)

O formulário (contato nas páginas de contato e na Home da SR Adv, inscrição no topo da Home da SR GJ) grava na
Pampufa da empresa: a pessoa vira Interessado e abre uma providência. Ele só aparece com as duas variáveis abaixo
no projeto do Pages; sem elas, o site fica com o WhatsApp e o e-mail. Se a Pampufa não responder, a pessoa vê o
WhatsApp e o e-mail já com o que escreveu.

| Variável | Valor |
|---|---|
| `PUBLIC_FORMULARIO_URL` | `https://contato.pampufa.com.br` |
| `PUBLIC_TURNSTILE_SITEKEY` | a *site key* do widget do Turnstile (pública; o segredo fica só na Pampufa) |

A chave de cada site na Pampufa está em `marcas/<marca>/marca.ts` (`formulario.chave`; não é segredo). Endereço novo
do site (o `*.pages.dev`, um domínio) precisa entrar nas origens aceitas: `pampufa site origens --produto <sr-adv|sr-gj>
--incluir https://...`. Para testar localmente, a Cloudflare tem uma *site key* de teste que sempre passa
(`1x00000000000000000000AA`), e a Pampufa de desenvolvimento aceita `http://127.0.0.1:<porta>`.

## Direitos

O conteúdo (textos, fotos, logos e marcas) pertence à Sarah Resende Advocacia e à SR Gestão Jurídica, com todos os
direitos reservados. O repositório é público para o build ser gratuito, não para reuso. Créditos das imagens de
terceiros em [CREDITOS.md](CREDITOS.md).
