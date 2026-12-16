/**
 * TODO O CONTEÚDO DO SITE FICA AQUI.
 * Edite os textos à vontade sem mexer nos componentes.
 */

export type IconeServico = "site" | "sistema" | "automacao" | "suporte";

export type Projeto = {
  titulo: string;
  descricao: string;
  tags: string[];
  link: string; // o card inteiro é clicável e o botão "Ver site" abre este link em nova aba
  /**
   * Nome dos prints em public/projetos/ (gerados com `npm run prints`):
   * <prints>-desktop.webp, <prints>-desktop-720.webp e <prints>-celular.webp
   */
  prints: string;
  alt: string; // descreve o site mostrado no print
  selo?: string; // selo discreto no canto da imagem, ex.: "Proposta"
};

// ---------------------------------------------------------------------------
// Menu
// ---------------------------------------------------------------------------
export const menu = [
  { label: "Serviços", href: "#servicos" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

// ---------------------------------------------------------------------------
// Hero (topo da página)
// ---------------------------------------------------------------------------
export const hero = {
  rotulo: "// desenvolvimento de software",
  local: "atendimento online para todo o Brasil",
  titulo: {
    antes: "Seu negócio merece ",
    destaque: "mais clientes",
    depois: " pela internet.",
  },
  subtitulo: "Sites, sistemas e automações feitos sob medida para a sua empresa.",
  botaoPrincipal: "Chamar no WhatsApp",
  botaoSecundario: "Ver serviços",
  nota: "Orçamento sem compromisso, direto com quem desenvolve.",
};

// ---------------------------------------------------------------------------
// Problemas
// ---------------------------------------------------------------------------
export const problemas = {
  rotulo: "// diagnóstico",
  titulo: "3 sinais de que sua empresa está perdendo clientes na internet",
  itens: [
    {
      numero: "01",
      titulo: "Quem te procura no Google não te encontra.",
      texto:
        "O cliente pesquisa pelo seu serviço na sua cidade, não acha a sua empresa e fecha com quem aparece primeiro.",
    },
    {
      numero: "02",
      titulo: "Você responde as mesmas perguntas o dia todo no WhatsApp.",
      texto:
        "Preço, horário, endereço, formas de pagamento. Um site bem feito responde antes, e você conversa com quem já quer comprar.",
    },
    {
      numero: "03",
      titulo: "Seu único “site” é o Instagram.",
      texto:
        "O Instagram ajuda, mas o alcance depende do algoritmo e o perfil não aparece bem nas buscas. Um site é seu e trabalha 24 horas.",
    },
  ],
  fechamento: "Se você se reconheceu em algum desses sinais, dá para resolver.",
  link: "Veja como",
};

// ---------------------------------------------------------------------------
// Serviços
// ---------------------------------------------------------------------------
export const servicos = {
  rotulo: "// serviços",
  titulo: "O que a Kode Tech faz pela sua empresa",
  subtitulo: "Tudo feito sob medida, pensando em como o seu negócio funciona no dia a dia.",
  itens: [
    {
      numero: "01",
      icone: "site" as IconeServico,
      titulo: "Sites e landing pages",
      texto: "Páginas rápidas no celular que levam o cliente direto pro seu WhatsApp.",
    },
    {
      numero: "02",
      icone: "sistema" as IconeServico,
      titulo: "Sistemas sob medida",
      texto:
        "Orçamentos, agenda, controle de clientes e estoque do jeito que sua empresa trabalha.",
    },
    {
      numero: "03",
      icone: "automacao" as IconeServico,
      titulo: "Automações",
      texto: "Mensagens, planilhas e tarefas repetitivas funcionando sozinhas.",
    },
    {
      numero: "04",
      icone: "suporte" as IconeServico,
      titulo: "Suporte",
      texto: "Manutenção e ajustes depois da entrega.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Como funciona
// ---------------------------------------------------------------------------
export const comoFunciona = {
  rotulo: "// como funciona",
  titulo: "Do primeiro contato ao projeto no ar, em 4 passos",
  passos: [
    {
      numero: "01",
      titulo: "Conversa",
      texto: "Você conta como sua empresa funciona e o que precisa resolver.",
    },
    {
      numero: "02",
      titulo: "Proposta",
      texto: "Você recebe por escrito o que será feito, o prazo e o valor. Sem compromisso.",
    },
    {
      numero: "03",
      titulo: "Desenvolvimento",
      texto: "O projeto é construído com você acompanhando e dando sua opinião.",
    },
    {
      numero: "04",
      titulo: "Entrega e suporte",
      texto: "Tudo no ar, com orientação de uso e suporte para ajustes.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Projetos  →  prints em public/projetos/ (atualize com `npm run prints`;
//              os sites ficam listados em scripts/prints-projetos.mjs)
// ---------------------------------------------------------------------------
export const projetos: { rotulo: string; titulo: string; subtitulo: string; itens: Projeto[] } = {
  rotulo: "// projetos",
  titulo: "Projetos",
  subtitulo:
    "Sites feitos pela Kode Tech, pensados para levar o visitante direto ao WhatsApp. Toque em um projeto para ver o site no ar.",
  itens: [
    {
      titulo: "Vexfo Fibra",
      descricao:
        "Site de um provedor de internet 100% fibra óptica no Araçagy, em São Luís, com planos de 500 Mega a 1 Giga, grade de canais inclusa, consulta de cobertura por bairro e assinatura direto pelo WhatsApp.",
      tags: ["Site institucional", "Provedor de internet", "WhatsApp"],
      link: "https://vexfo.com.br/",
      prints: "vexfo",
      alt: "Tela inicial do site da Vexfo Fibra: internet 100% fibra óptica, com planos de 500 Mega a 1 Giga",
    },
    {
      titulo: "Evelle Beatriz Estética",
      descricao:
        "Site de uma clínica de estética com os procedimentos faciais e corporais e seus valores, um guia que sugere o procedimento pelo que a cliente quer cuidar, pedido de agendamento montado no site e enviado pelo WhatsApp e orientações de cuidados antes e depois.",
      tags: ["Landing page", "Estética", "Agendamento"],
      link: "https://evellebeatriz-estetica.netlify.app/",
      prints: "evelle-beatriz",
      alt: "Tela inicial do site da Evelle Beatriz Estética & Bem-estar, com botões para agendar e ver procedimentos e valores",
    },
    {
      titulo: "Priscilla Martins Estética",
      descricao:
        "Site de uma clínica focada em pele, corporal e capilar, com diagnóstico interativo de pele, tratamentos por área, vídeos do Instagram e pedido de avaliação com mensagem pronta no WhatsApp.",
      tags: ["Site", "Estética", "Experiência interativa"],
      link: "https://priscillamartinsestetica.netlify.app/",
      prints: "priscilla-martins",
      alt: "Tela inicial do site da Priscilla Martins Estética, com o diagnóstico interativo “Como está sua pele hoje?”",
      selo: "Proposta",
    },
  ],
};

// ---------------------------------------------------------------------------
// Sobre  →  foto em public/images/minha-foto.webp (640x800, retrato 4:5)
// ---------------------------------------------------------------------------
export const sobre = {
  rotulo: "// sobre",
  titulo: "Feita por quem entende de sistemas",
  paragrafos: [
    "A Kode Tech é uma empresa de desenvolvimento de software com atendimento online para todo o Brasil. Cria sites, sistemas e automações para pequenas e médias empresas que querem vender mais e trabalhar com menos retrabalho.",
    "Todo projeto é desenvolvido por Gustavo Carvalho, profissional formado em Sistemas de Informação. Você fala direto com quem escreve o código, do primeiro contato até o suporte.",
  ],
  foto: "/images/minha-foto.webp",
  fotoAlt: "Foto de Gustavo Carvalho, desenvolvedor da Kode Tech",
  fatos: [
    { chave: "atendimento", valor: "100% online, para todo o Brasil" },
    { chave: "formação", valor: "Sistemas de Informação" },
    { chave: "projetos", valor: "Sites, sistemas e automações" },
  ],
};

// ---------------------------------------------------------------------------
// Perguntas frequentes
// ---------------------------------------------------------------------------
export const faq = {
  rotulo: "// perguntas frequentes",
  titulo: "Perguntas frequentes",
  itens: [
    {
      pergunta: "Quanto custa um site?",
      resposta:
        "Depende do projeto: quantidade de páginas, funcionalidades e integrações. Me conte o que você precisa pelo WhatsApp e eu envio um orçamento sem compromisso.",
    },
    {
      pergunta: "Quanto tempo demora?",
      resposta:
        "Uma landing page fica pronta em média em 7 a 15 dias. Sistemas dependem do tamanho do projeto, e o prazo é combinado na proposta.",
    },
    {
      pergunta: "Preciso ter domínio e hospedagem?",
      resposta:
        "Não precisa ter antes de começar. Eu oriento o registro do domínio (.com.br) e cuido da publicação do site. Se houver algum custo de domínio ou hospedagem, ele aparece na proposta.",
    },
    {
      pergunta: "Vocês fazem manutenção depois?",
      resposta:
        "Sim. Todo projeto tem 30 dias de ajustes inclusos depois da entrega. Depois disso, você pode contratar um plano mensal de manutenção.",
    },
    {
      pergunta: "Vocês atendem minha cidade?",
      resposta:
        "Sim! Todo o atendimento é online, então atendemos empresas de qualquer lugar do Brasil.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Contato
// ---------------------------------------------------------------------------
export const contato = {
  rotulo: "// contato",
  titulo: "Vamos conversar sobre o seu projeto?",
  texto:
    "Preencha os campos e o WhatsApp abre com a sua mensagem pronta. É só tocar em enviar. O orçamento é sem compromisso.",
  atendimento: "100% online, todo o Brasil",
  formulario: {
    nome: { label: "Seu nome", placeholder: "Como posso te chamar?" },
    negocio: { label: "Tipo de negócio", placeholder: "Ex.: clínica, loja, restaurante" },
    necessidade: {
      label: "O que você precisa?",
      placeholder: "Ex.: um site para receber pedidos pelo WhatsApp",
    },
    botao: "Enviar pelo WhatsApp",
    obrigatorio: "Preencha este campo.",
    enviando: "Abrindo o WhatsApp com a sua mensagem…",
  },
};

// ---------------------------------------------------------------------------
// Rodapé
// ---------------------------------------------------------------------------
export const rodape = {
  descricao: "Sites, sistemas e automações sob medida.",
  atendimento: "Atendimento online para todo o Brasil",
};
