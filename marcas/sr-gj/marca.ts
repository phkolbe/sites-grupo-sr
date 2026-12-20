// Marca SR Gestão Jurídica (www.srgestaojuridica.com.br). Esqueleto: o site é construído no SITES-5 (PPLAT-478).
import type { Marca } from '../../tema/tipos';

export const marca: Marca = {
  id: 'sr-gj',
  nome: 'SR Gestão Jurídica',
  sufixoTitulo: 'SR Gestão Jurídica',
  descricao: 'SR Gestão Jurídica: gestão jurídica e mentoria para advogados.',
  imagemSocial: '/favicon.png',
  menu: [
    { rotulo: 'Início', href: '/' },
  ],
  contato: {
    endereco: 'Alameda Rio Negro, 967, cj 231 - Alphaville - Barueri',
    email: 'sarah@srgestaojuridica.com',
    telefone: '',
    whatsapp: '5511966333150',
    mensagemWhatsapp: 'Olá! Gostaria de saber mais sobre a SR Gestão Jurídica.',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Alameda%20Rio%20Negro%2C%20967%2C%20Alphaville%2C%20Barueri%20-%20SP',
  },
  redes: [],
  rodape: '© SR Gestão Jurídica',
};
