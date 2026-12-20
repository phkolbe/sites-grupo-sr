// Marca SR Gestão Jurídica (www.srgestaojuridica.com.br). Construída no SITES-5 (PPLAT-478).
import type { Marca } from '../../tema/tipos';

export const marca: Marca = {
  id: 'sr-gj',
  nome: 'SR Gestão Jurídica',
  sufixoTitulo: 'SR Gestão Jurídica',
  descricao:
    'Gestão jurídica estratégica, controladoria jurídica, Legal Operations e mentoria para advogados e escritórios. Resultados reais para o seu escritório.',
  imagemSocial: '/og-sr-gestao-juridica.jpg',
  menu: [
    { rotulo: 'Início', href: '/' },
    {
      rotulo: 'Sobre nós',
      href: '/sobre-nos',
      filhos: [
        { rotulo: 'O que nos move', href: '/o-que-nos-move' },
        { rotulo: 'O Método SR Gestão Jurídica', href: '/nosso-metodo' },
        { rotulo: 'Quem está à frente da SRGJ', href: '/fundadora' },
      ],
    },
    { rotulo: 'Blog', href: '/blog' },
    { rotulo: 'Mentoria', href: '/mentoria' },
    {
      rotulo: 'E-book',
      href: 'https://srgestaojuridica.hotmart.host/gestao-juridica-moderna-b39b6bba-e2cc-43b7-b8d0-eb132d3d5d8b',
      externo: true,
    },
    { rotulo: 'Contato', href: '/contato' },
  ],
  contato: {
    endereco: 'Alameda Rio Negro, 967, cj 231 - Alphaville - Barueri',
    email: 'sarah@srgestaojuridica.com',
    telefone: '(11) 96633-3150',
    whatsapp: '5511966333150',
    mensagemWhatsapp: 'Olá! Gostaria de saber mais sobre a SR Gestão Jurídica.',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Alameda%20Rio%20Negro%2C%20967%2C%20Alphaville%2C%20Barueri%20-%20SP',
  },
  redes: [
    { rede: 'facebook', href: 'https://www.facebook.com/profile.php?id=61568957813143', rotulo: 'Facebook' },
    { rede: 'instagram', href: 'https://www.instagram.com/sr.gestaojuridica/', rotulo: 'Instagram' },
    { rede: 'linkedin', href: 'https://www.linkedin.com/in/sarah-resende16/', rotulo: 'LinkedIn' },
  ],
  rodape: '©2025 por SR Gestão Jurídica',
  corTema: '#242e3f',
  redesNoCabecalho: true,
  linksRodape: [
    { rotulo: 'Política de Privacidade', href: '/política-de-privacidade' },
    { rotulo: 'Termos e Condições', href: '/termos-e-condições' },
    { rotulo: 'Política de Cookies', href: '/política-de-cookies' },
  ],
  botaoWhatsapp: 'redondo',
  // SITES-12: grava na Pampufa da SR GJ (produto sr-gj). Campos e mensagem de sucesso como no Wix.
  formulario: {
    chave: 'srgj-7e40f7588f3f1b8c',
    campos: ['nome', 'sobrenome', 'assunto', 'mensagem'],
    consentimentoContato: 'Autorizo a SR Gestão Jurídica a usar estes dados para responder ao meu contato.',
    consentimentoInscricao:
      'Autorizo a SR Gestão Jurídica a me enviar novidades por e-mail. Posso cancelar quando quiser.',
    politica: '/política-de-privacidade',
    sucessoContato: 'Email enviado com sucesso.',
    sucessoInscricao: 'Email enviado com sucesso.',
  },
};

/** Link do WhatsApp com uma mensagem pronta (ex.: o plano de mentoria escolhido). */
export function whatsappCom(mensagem: string): string {
  return `https://wa.me/${marca.contato.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
