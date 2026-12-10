/* =====================================================================
   GABRIEL TOUR — CONFIGURAÇÃO E CONTEÚDO EDITÁVEL
   ---------------------------------------------------------------------
   Tudo o que muda com frequência (WhatsApp, passeios, preços, FAQ,
   depoimentos e fotos da galeria) fica AQUI. Não precisa mexer no HTML.

   Regra do projeto: nada de inventar preço, horário ou regra.
   Campo com valor null  → a página mostra "Consulte no WhatsApp".
   Passeio com ativo:false → não aparece na página.
   ===================================================================== */

window.SITE = {
  // WhatsApp do Gabriel: DDI (55) + DDD (71) + número, só dígitos.
  // Todos os botões da página usam este número.
  whatsapp: '557197176718',

  instagram: 'gabriel.touroficial',

  // Aparece no fim de cada mensagem para o Gabriel saber de onde veio o contato.
  // Anúncios: use a URL com ?origem=anuncio  → a mensagem vai com "(anúncio)".
  origemPadrao: 'site',

  mensagemGeral:
    'Olá, Gabriel! Vim pelo site e quero reservar um passeio em Morro de São Paulo. Pode me passar as opções e valores?',

  // {passeio} é trocado pelo nome do card clicado (ex.: Quadriciclo pelas praias).
  // Os asteriscos deixam o nome em negrito no WhatsApp.
  mensagemPasseio:
    'Olá, Gabriel! Gostaria de saber mais sobre o passeio *{passeio}*. Poderia me informar a disponibilidade, valores e condições de reserva?',

  mensagemGrupo:
    'Olá, Gabriel! Quero montar um passeio para o meu grupo. Somos __ pessoas. Pode me ajudar?',

  mensagemDuvida: 'Olá, Gabriel! Ainda tenho uma dúvida sobre os passeios:'
};

/* ---------------------------------------------------------------------
   PASSEIOS
   - id: usado na âncora (#volta-a-ilha) — bom para apontar anúncios.
   - foto: arquivo dentro de /img. Se ainda não existir, aparece uma
     arte de espera com o nome do passeio.
   - duracao / inclui / preco: null até o Gabriel confirmar.
   --------------------------------------------------------------------- */
window.PASSEIOS = [
  {
    id: 'volta-a-ilha',
    ativo: true,
    selo: 'Mais pedido',
    nome: 'Volta à Ilha',
    tipo: 'Lancha',
    icone: 'ship',
    foto: 'img/volta-a-ilha.jpg',
    tema: 'mar',
    descricao:
      'O passeio que resume Morro de São Paulo em um dia. Você navega de lancha pelo arquipélago, mergulha em piscinas naturais de água transparente e conhece praias que não dá para alcançar a pé.',
    destaques: ['Piscinas naturais', 'Praias de difícil acesso', 'Clima de festa a bordo'],
    duracao: null, // [CONFIRMAR]
    inclui: null, // [CONFIRMAR]
    preco: null // [CONFIRMAR] ex.: 'R$ 000 por pessoa'
  },
  {
    id: 'boipeba',
    ativo: true,
    selo: null,
    nome: 'Boipeba e Moreré',
    tipo: 'Ilha vizinha',
    icone: 'palmtree',
    foto: 'img/boipeba.jpg',
    tema: 'turquesa',
    descricao:
      'Águas mornas, areia branca e as piscinas naturais de Moreré. Para quem quer sentir a Bahia mais rústica e preservada.',
    destaques: ['Piscinas de Moreré', 'Areia branca', 'Vila tranquila'],
    duracao: null, // [CONFIRMAR] passeio separado ou parte da Volta à Ilha?
    inclui: null,
    preco: null
  },
  {
    id: 'quadriciclo',
    ativo: true,
    selo: 'Aventura',
    nome: 'Quadriciclo pelas praias',
    tipo: 'Off-road',
    icone: 'mountain',
    foto: 'img/quadriciclo.jpg',
    tema: 'areia',
    descricao:
      'Você pilota pelas trilhas e areias da ilha até praias como a Quinta Praia, com paradas para banho e muita adrenalina no caminho.',
    destaques: ['Trilhas e areia', 'Quinta Praia', 'Paradas para banho'],
    duracao: null, // [CONFIRMAR] idade mínima e se precisa de CNH (vídeo mostra aviso p/ menores de 16)
    inclui: null,
    preco: null
  },
  {
    id: 'bike-eletrica',
    ativo: true,
    selo: 'Novidade',
    nome: 'Bike elétrica',
    tipo: 'No seu ritmo',
    icone: 'bike',
    foto: 'img/bike-eletrica.jpg',
    tema: 'verde',
    descricao:
      'Explore a ilha com mais liberdade, mais conforto e sem esforço. Ideal para conhecer vários cantos sem cansar.',
    destaques: ['Pedalada assistida', 'Vários cantos da ilha', 'Sem cansaço'],
    duracao: null, // [CONFIRMAR] oferta atual
    inclui: null,
    preco: null
  },
  {
    id: 'por-do-sol',
    ativo: false, // [CONFIRMAR] mudar para true se o Gabriel vende este passeio
    selo: 'Romântico',
    nome: 'Pôr do sol',
    tipo: 'Fim de tarde',
    icone: 'sunset',
    foto: 'img/por-do-sol.jpg',
    tema: 'sol',
    descricao:
      'O céu de Morro de São Paulo pegando fogo no fim da tarde, visto de um lugar privilegiado. O fechamento perfeito do seu dia.',
    destaques: ['Fim de tarde', 'Fotos incríveis', 'Ideal para casais'],
    duracao: null,
    inclui: null,
    preco: null
  }
];

/* ---------------------------------------------------------------------
   DEPOIMENTOS — somente comentários reais e públicos do Instagram.
   [CONFIRMAR] pedir autorização para exibir nome/@.
   --------------------------------------------------------------------- */
window.DEPOIMENTOS = [
  { texto: 'Melhor passeio de todos!! Foi incrível 😍', autor: 'sandrinha_leticia', contexto: 'Volta à Ilha · mai/2026', link: 'https://www.instagram.com/gabriel.touroficial/reel/DYZiKtdx_Ea/' },
  { texto: '😍😍 passeio com o melhor da ilha', autor: 'sande_bia', contexto: 'Volta à Ilha · abr/2026', link: 'https://www.instagram.com/gabriel.touroficial/reel/DXW_GTDkZcT/' },
  { texto: 'Simplesmente o melhor 😍😍', autor: 'sidneia_bezerra', contexto: 'Volta à Ilha · abr/2026', link: 'https://www.instagram.com/gabriel.touroficial/reel/DXW_GTDkZcT/' },
  { texto: 'O melhooooooooor 🔥❤️', autor: 'sheylaisabella', contexto: 'Volta à Ilha · abr/2026', link: 'https://www.instagram.com/gabriel.touroficial/reel/DXW_GTDkZcT/' },
  { texto: 'Mais praticidade para deslumbrar esse paraíso 😻', autor: 'alonga_reis7', contexto: 'Bike elétrica · abr/2026', link: 'https://www.instagram.com/gabriel.touroficial/reel/DW6jn2-kSXM/' },
  { texto: 'Saudades desse lugar maravilhoso 😍', autor: 'dalva.ogoncalves', contexto: 'Volta à Ilha · abr/2026', link: 'https://www.instagram.com/gabriel.touroficial/reel/DXW_GTDkZcT/' }
];

/* ---------------------------------------------------------------------
   GALERIA — vídeos curtos na vertical, estilo Reels.
   - video: arquivo em /video (vertical 9:16, mudo, em loop)
   - foto:  capa em /img (um quadro do vídeo; aparece enquanto carrega)
   Sem a capa, aparece uma arte colorida no lugar.
   --------------------------------------------------------------------- */
window.GALERIA = [
  { video: 'video/galeria-1.mp4', foto: 'img/galeria-1.jpg', alt: 'Pessoas caminhando na água rasa e transparente das piscinas naturais', legenda: 'Piscinas naturais', tema: 'turquesa' },
  { video: 'video/galeria-2.mp4', foto: 'img/galeria-2.jpg', alt: 'Turistas na proa da lancha parada nas piscinas naturais', legenda: 'Grupo na lancha', tema: 'mar' },
  { video: 'video/galeria-3.mp4', foto: 'img/galeria-3.jpg', alt: 'Vista de drone do pôr do sol sobre a vila e a falésia de Morro de São Paulo', legenda: 'Pôr do sol', tema: 'sol' },
  { video: 'video/galeria-4.mp4', foto: 'img/galeria-4.jpg', alt: 'Quadriciclos atravessando uma estrada alagada entre a vegetação', legenda: 'Quadriciclo', tema: 'areia' },
  { video: 'video/galeria-5.mp4', foto: 'img/galeria-5.jpg', alt: 'Lancha navegando no mar azul com o grupo a bordo', legenda: 'Portal de Morro', tema: 'verde' },
  { video: 'video/galeria-6.mp4', foto: 'img/galeria-6.jpg', alt: 'Gabriel dançando na lancha com clientes a bordo', legenda: 'Com o Gabriel', tema: 'mar' }
];

/* ---------------------------------------------------------------------
   FAQ — respostas sem promessa. Quando o Gabriel confirmar as regras,
   troque o texto (ex.: política de cancelamento real).
   --------------------------------------------------------------------- */
window.FAQ = [
  { p: 'Como faço para reservar?', r: 'Escolha o passeio e toque em "Reservar". O WhatsApp abre com a mensagem pronta e você fala direto com o Gabriel para consultar data, valores e confirmar sua vaga.' },
  { p: 'Quanto custa cada passeio?', r: 'Os valores variam conforme o passeio, a data e o tamanho do grupo. O Gabriel envia o valor atualizado pelo WhatsApp em poucos minutos de conversa.' }, // [CONFIRMAR] publicar preços quando houver
  { p: 'Como funciona o pagamento?', r: 'A forma de pagamento e a confirmação da reserva são combinadas direto com o Gabriel no WhatsApp, antes do passeio.' }, // [CONFIRMAR] sinal, Pix, cartão
  { p: 'E se o tempo estiver ruim ou eu precisar cancelar?', r: 'Pergunte as condições de remarcação e cancelamento na hora de reservar. Tudo fica combinado por escrito no WhatsApp.' }, // [CONFIRMAR] política real
  { p: 'Que horas o passeio sai e quanto tempo dura?', r: 'Os horários podem variar com a maré e o roteiro. O horário exato e o ponto de encontro são enviados na confirmação da reserva.' }, // [CONFIRMAR]
  { p: 'Crianças podem ir?', r: 'Depende do passeio. Informe a idade das crianças na conversa para o Gabriel indicar a melhor opção. No quadriciclo há restrição de idade.' }, // [CONFIRMAR] idades mínimas
  { p: 'O que devo levar?', r: 'Protetor solar, roupa de banho, toalha, água, óculos de sol, chapéu e dinheiro ou cartão para alimentação e extras.' }, // [CONFIRMAR] almoço incluso?
  { p: 'Dá para fazer um passeio só para o meu grupo?', r: 'Fale com o Gabriel informando quantas pessoas são e a data desejada para verificar as opções disponíveis.' } // [CONFIRMAR] privativo
];
