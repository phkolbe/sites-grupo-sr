// Marca Sarah Resende Advocacia (www.sarahresendeadv.com).
import type { Marca } from '../../tema/tipos';
import logo from './src/imagens/logo-sarah-resende.png';

export const marca: Marca = {
  id: 'sr-adv',
  nome: 'Sarah Resende Advocacia',
  sufixoTitulo: 'Sarah Resende Advocacia',
  descricao:
    'Escritório de advocacia em Barueri com atendimento humano. Fale com a Sarah Resende Advocacia agora mesmo.',
  logo,
  imagemSocial: '/og-sarah-resende.jpg',
  menu: [
    { rotulo: 'Home', href: '/' },
    { rotulo: 'Sobre', href: '/quemsomos' },
    { rotulo: 'Áreas de atuação', href: '/areas-de-atuacao' },
    { rotulo: 'Notícias & artigos', href: '/noticias-artigos' },
    { rotulo: 'Contato', href: '/contato' },
  ],
  contato: {
    endereco: 'Alameda Rio Negro, 967, cj 231 - Alphaville - Barueri',
    email: 'sarahresende@adv.oabsp.org.br',
    // A CONFIRMAR COM A SARAH (SITES-4): o site do Wix escreve (11) 94515-1463,
    // mas o botão de WhatsApp e o "Fale comigo" levam ao (11) 96633-3150.
    telefone: '(11) 94515-1463',
    whatsapp: '5511966333150',
    mensagemWhatsapp: 'Olá! Tenho um problema e gostaria da ajuda de um advogado para resolver!',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Alameda%20Rio%20Negro%2C%20967%2C%20Alphaville%2C%20Barueri%20-%20SP',
  },
  redes: [
    { rede: 'whatsapp', href: 'https://wa.me/5511966333150', rotulo: 'WhatsApp' },
    { rede: 'instagram', href: 'https://www.instagram.com/drasarah.advogada/', rotulo: 'Instagram' },
    { rede: 'facebook', href: 'https://www.facebook.com/profile.php?id=61568254427843', rotulo: 'Facebook' },
    { rede: 'linkedin', href: 'https://www.linkedin.com/company/sarah-resende-advocacia/', rotulo: 'LinkedIn' },
  ],
  rodape: '©2024 por SR',
  // SITES-12: grava na Pampufa da SR Adv (produto sr-adv).
  formulario: {
    chave: 'sradv-9c1463d709279b08',
    campos: ['nome', 'telefone', 'mensagem'],
    consentimentoContato: 'Autorizo a Sarah Resende Advocacia a usar estes dados para responder ao meu contato.',
    sucessoContato: 'Mensagem enviada. Respondemos em breve.',
  },
};
