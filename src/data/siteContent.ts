export type Stat = {
  value: string
  label: string
  /** Valores de protótipo — troque pelos números reais da entidade. */
  placeholder: true
}

export type Chapter = {
  id: string
  navLabel: string
  kicker: string
  title: string
  body: string
  image: string
  imageAlt: string
  stats?: Stat[]
}

export type GalleryItem = {
  src: string
  alt: string
  caption: string
}

export type ContactItem = {
  id: 'instagram' | 'whatsapp' | 'email' | 'local'
  label: string
  value: string
  href: string
  placeholder: true
}

export type SiteContent = {
  entityName: string
  entityShortName: string
  tagline: string
  localeNote: string
  chapters: Chapter[]
  gallery: {
    kicker: string
    title: string
    intro: string
    items: GalleryItem[]
  }
  contact: {
    kicker: string
    title: string
    body: string
    ctaLabel: string
    image: string
    imageAlt: string
    items: ContactItem[]
  }
  footer: {
    note: string
    photoCredit: string
  }
}

export const siteContent: SiteContent = {
  entityName: 'Remadoras',
  entityShortName: 'Remadoras',
  tagline: 'Mulheres na água. Ritmo, força e amanhecer.',
  localeNote: 'Protótipo — textos e fotos prontos para personalizar.',
  chapters: [
    {
      id: 'abertura',
      navLabel: 'Início',
      kicker: 'Entidade de remadoras',
      title: 'Remadoras',
      body: 'Uma página para conhecer o coletivo: o treino antes do sol, o barco em sincronia e a comunidade que se forma a cada remada.',
      image: 'images/hero-amanhecer.jpg',
      imageAlt:
        'Silhuetas de barcos de remo sobre a água clara, com o sol baixo refletindo no horizonte.',
    },
    {
      id: 'quem-somos',
      navLabel: 'Quem somos',
      kicker: 'Quem somos',
      title: 'Um coletivo que escolheu a água.',
      body: 'Somos uma entidade de remadoras: mulheres que treinam juntas, aprendem juntas e ocupam o rio, a lagoa e o mar com presença. A história ainda será escrita com o nome real do grupo — por enquanto, este espaço guarda a missão: remar com técnica, cuidado e pertencimento.',
      image: 'images/quem-somos.jpg',
      imageAlt:
        'Quatro remadoras em um barco branco, remando juntas em um rio largo sob céu azul.',
    },
    {
      id: 'na-agua',
      navLabel: 'Na água',
      kicker: 'Na água',
      title: 'O dia começa quando o cais ainda está quieto.',
      body: 'O treino ao amanhecer pede silêncio, escuta e o mesmo gesto repetido até virar ritmo. Cada pá entra na água no tempo da outra. O barco anda quando ninguém rema sozinha — e a água devolve o que o coletivo entrega.',
      image: 'images/na-agua.jpg',
      imageAlt:
        'Guarnição feminina de quatro remadoras em movimento, com a cidade e as árvores ao fundo.',
    },
    {
      id: 'comunidade',
      navLabel: 'Comunidade',
      kicker: 'Comunidade',
      title: 'Cabe a primeira remada e a última da temporada.',
      body: 'Iniciantes e atletas dividem o mesmo cais. Há espaço para quem nunca segurou um remo e para quem já conhece o peso da prova. A energia vem da irmandade: celebrar a chegada, corrigir o gesto, esperar a outra no píer.',
      image: 'images/comunidade.jpg',
      imageAlt:
        'Remadoras sorrindo e acenando umas para as outras dentro do barco, após o esforço na água.',
    },
    {
      id: 'conquistas',
      navLabel: 'Números',
      kicker: 'Conquistas e números',
      title: 'Números provisórios, até o histórico real chegar.',
      body: 'Os valores abaixo são placeholders deste protótipo. Quando a entidade confirmar o tamanho do grupo, os anos de água e o calendário, estes números entram no lugar.',
      image: 'images/conquistas.jpg',
      imageAlt:
        'Quatro remadoras sentadas no barco, olhando para a câmera, com os remos apoiados na água.',
      stats: [
        { value: '48', label: 'remadoras no coletivo', placeholder: true },
        { value: '12', label: 'anos de história', placeholder: true },
        { value: '26', label: 'pódios e travessias', placeholder: true },
        { value: '180', label: 'treinos por temporada', placeholder: true },
      ],
    },
  ],
  gallery: {
    kicker: 'Galeria de fotos',
    title: 'A água, o gesto, o encontro.',
    intro:
      'Um recorte visual do universo do remo feminino. Estas fotos de protótipo podem ser trocadas pelas imagens reais da entidade.',
    items: [
      {
        src: 'images/galeria-01.jpg',
        alt: 'Quatro remadoras no barco, com os remos abertos sobre a água.',
        caption: 'Pausa no meio do rio',
      },
      {
        src: 'images/galeria-02.jpg',
        alt: 'Guarnição feminina remando em sincronia, de frente para a câmera.',
        caption: 'O mesmo gesto, o mesmo tempo',
      },
      {
        src: 'images/galeria-03.jpg',
        alt: 'Barco de quatro remadoras cruzando a água com a cidade ao fundo.',
        caption: 'Travessia em ritmo',
      },
      {
        src: 'images/galeria-04.jpg',
        alt: 'Dois barcos de remo femininos lado a lado em um rio largo.',
        caption: 'Duas guarnições, um rio',
      },
      {
        src: 'images/galeria-05.jpg',
        alt: 'Remadoras celebrando e acenando após o esforço.',
        caption: 'A chegada também se rema juntas',
      },
      {
        src: 'images/galeria-06.jpg',
        alt: 'Barco de oito remadoras em preto e branco, visto de longe na água.',
        caption: 'Oito tempos, um só barco',
      },
      {
        src: 'images/galeria-07.jpg',
        alt: 'Silhuetas de barcos de remo ao amanhecer, com o sol na água.',
        caption: 'Antes do sol esquentar o cais',
      },
      {
        src: 'images/galeria-08.jpg',
        alt: 'Barco longo de remo com várias atletas em um canal aberto.',
        caption: 'Linha longa sobre a água',
      },
      {
        src: 'images/galeria-09.jpg',
        alt: 'Silhueta de uma canoa coletiva ao pôr do sol, refletida na água calma.',
        caption: 'Quando o dia se fecha na água',
      },
      {
        src: 'images/galeria-10.jpg',
        alt: 'Dois remadores em silhueta contra um pôr do sol laranja sobre o lago.',
        caption: 'O horizonte como companhia',
      },
    ],
  },
  contact: {
    kicker: 'Venha remar',
    title: 'O próximo treino começa com uma mensagem.',
    body: 'Os canais abaixo são placeholders. Instagram, WhatsApp, e-mail e local de treino entram aqui com os dados reais da entidade.',
    ctaLabel: 'Falar com a equipe',
    image: 'images/contato.jpg',
    imageAlt:
      'Silhueta de uma canoa coletiva ao pôr do sol, com o céu dourado refletido na água.',
    items: [
      {
        id: 'instagram',
        label: 'Instagram',
        value: '@remadoras',
        href: 'https://instagram.com/remadoras',
        placeholder: true,
      },
      {
        id: 'whatsapp',
        label: 'WhatsApp',
        value: '+55 11 90000-0000',
        href: 'https://wa.me/5511900000000',
        placeholder: true,
      },
      {
        id: 'email',
        label: 'E-mail',
        value: 'contato@remadoras.org',
        href: 'mailto:contato@remadoras.org',
        placeholder: true,
      },
      {
        id: 'local',
        label: 'Local de treino',
        value: 'Clube de Remo — endereço a confirmar',
        href: 'https://maps.google.com/?q=Clube+de+Remo',
        placeholder: true,
      },
    ],
  },
  footer: {
    note: 'Protótipo da landing page. Nome, textos, números e contatos são provisórios.',
    photoCredit:
      'Fotos de protótipo: Pexels e Unsplash. Substitua pelos registros da própria entidade.',
  },
}
