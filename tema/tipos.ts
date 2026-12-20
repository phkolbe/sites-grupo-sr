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
}

export function linkWhatsapp(m: Marca): string {
  return `https://wa.me/${m.contato.whatsapp}?text=${encodeURIComponent(m.contato.mensagemWhatsapp)}`;
}
