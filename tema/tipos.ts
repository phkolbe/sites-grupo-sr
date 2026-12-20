// O que cada marca entrega ao tema (marcas/<marca>/marca.ts).

export type Rede = 'whatsapp' | 'instagram' | 'facebook' | 'linkedin';

export interface ItemMenu {
  rotulo: string;
  href: string;
  /** Subpáginas, abertas num submenu. */
  filhos?: ItemMenu[];
  /** Link para fora do site (abre em outra aba). */
  externo?: boolean;
}

/** Campos do formulário de contato (o e-mail é sempre pedido). */
export type CampoContato = 'nome' | 'sobrenome' | 'telefone' | 'assunto' | 'mensagem';

/** Formulário do site, que grava na Pampufa da empresa (SITES-12). */
export interface FormularioDaMarca {
  /** Chave pública do site na Pampufa (não é segredo: só diz de qual empresa é o envio). */
  chave: string;
  campos: CampoContato[];
  /** O que a pessoa autoriza ao marcar a caixa (LGPD); vai junto do envio. */
  consentimentoContato: string;
  consentimentoInscricao?: string;
  /** Página da política de privacidade, citada ao lado do consentimento. */
  politica?: string;
  sucessoContato: string;
  sucessoInscricao?: string;
}

export interface Marca {
  id: 'sr-adv' | 'sr-gj';
  /** Nome completo, usado no título das páginas e no logo. */
  nome: string;
  /** Sufixo do <title> (ex.: "Sarah Resende Advocacia"). */
  sufixoTitulo: string;
  descricao: string;
  /** Logo do cabeçalho; sem ele, o cabeçalho mostra o nome. */
  logo?: ImageMetadata;
  /** Imagem do compartilhamento (og:image), caminho dentro de public/. */
  imagemSocial: string;
  menu: ItemMenu[];
  contato: {
    endereco: string;
    email: string;
    /** Telefone como aparece escrito no site. */
    telefone: string;
    /** Número do WhatsApp só com dígitos, com DDI (5511...). */
    whatsapp: string;
    mensagemWhatsapp: string;
    /** Link para o mapa (abre fora do site; sem mapa embutido, sem cookies de terceiros). */
    mapa: string;
  };
  redes: { rede: Rede; href: string; rotulo: string }[];
  rodape: string;
  /** Cor da barra do navegador no celular (meta theme-color). */
  corTema?: string;
  /** Mostra os ícones das redes no canto do cabeçalho. */
  redesNoCabecalho?: boolean;
  /** Links do rodapé (ex.: as políticas); com eles, o rodapé fica em duas colunas. */
  linksRodape?: ItemMenu[];
  /** "texto": botão com a frase (padrão); "redondo": só o ícone, verde. */
  botaoWhatsapp?: 'texto' | 'redondo';
  formulario?: FormularioDaMarca;
}

/** Endereço da rota pública da Pampufa e chave do widget do Turnstile (variáveis do build, no
 * projeto do Cloudflare Pages). Sem as duas, o site não mostra o formulário: fica o WhatsApp e o e-mail. */
export function configFormulario(m: Marca): { url: string; sitekey: string } | null {
  const base = (import.meta.env.PUBLIC_FORMULARIO_URL ?? '').replace(/\/+$/, '');
  const sitekey = import.meta.env.PUBLIC_TURNSTILE_SITEKEY ?? '';
  if (!m.formulario || !base || !sitekey) return null;
  return { url: `${base}/api/v1/publico/sites/${m.formulario.chave}/envio`, sitekey };
}

export function linkWhatsapp(m: Marca): string {
  return `https://wa.me/${m.contato.whatsapp}?text=${encodeURIComponent(m.contato.mensagemWhatsapp)}`;
}
