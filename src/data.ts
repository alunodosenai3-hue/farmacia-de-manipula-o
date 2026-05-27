import { Benefit, Testimonial, SuccessCase, FAQItem } from "./types";

export const BRAND_NAME = "BioFórmula Manipulação";
export const APP_COLOR_PRIMARY = "#10b981";
export const APP_COLOR_SECONDARY = "#06040d";

export const BENEFITS_DATA: Benefit[] = [
  {
    id: "b1",
    title: "Matérias-primas puras certificadas",
    description: "Cada substância recebida passa por testes analíticos completos e possui laudos de pureza química e controle de lote rastreável.",
    iconName: "FileCheck"
  },
  {
    id: "b2",
    title: "Pesagem computadorizada inteligente",
    description: "Pesagem informatizada de ativos com precisão micrométrica em ambiente estéril, eliminando qualquer risco de variação de miligramagem.",
    iconName: "MonitorX"
  },
  {
    id: "b3",
    title: "Assistência farmacêutica integral",
    description: "Doutores farmacêuticos dedicados em tempo integral à conferência de receitas, ajustes de equivalência e suporte direto no WhatsApp.",
    iconName: "ShieldAlert"
  },
  {
    id: "b4",
    title: "Laboratórios de última geração",
    description: "Cabines de fluxo laminar, controle de umidade eletrônica e esterilização que excedem as normas da ANVISA e internacionais.",
    iconName: "Award"
  },
  {
    id: "b5",
    title: "Segurança molecular total",
    description: "Todas as fórmulas são encapsuladas com tecnologia antiumidade e proteção contra oxidação de fotossensíveis.",
    iconName: "Fingerprint"
  },
  {
    id: "b6",
    title: "Foco integral na sua longevidade",
    description: "Compostos micronizados e adjuvantes limpos (sem lactose, corantes sintéticos ou alergênicos) sob demanda do prescritor.",
    iconName: "Activity"
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "t1",
    name: "Dr. Ricardo Souza",
    role: "Médico de Longevidade & Geriatria",
    rating: 5,
    avatarUrl: "https://picsum.photos/seed/biof-doctor-ricardo/150/150",
    text: "Como geriatra focado em longevidade ativa, a precisão molecular e a isenção de impurezas na BioFórmula são vitais para o sucesso terapêutico dos meus pacientes. Prescrevo e recomendo sem hesitação.",
    verified: true
  },
  {
    id: "t2",
    name: "Camila Antunes",
    role: "Mãe de 2 filhos, defensora do bem-estar",
    rating: 5,
    avatarUrl: "https://picsum.photos/seed/biof-mom-camila/150/150",
    text: "Utilizo a BioFórmula para manipular as vitaminas das crianças e os fitoterápicos do meu marido. A entrega em 4 horas salva minha rotina. O atendimento via WhatsApp explica tudo com muito carinho.",
    verified: true
  },
  {
    id: "t3",
    name: "Marcelo Mendes",
    role: "Atleta de Alta Performance & Empresário",
    rating: 5,
    avatarUrl: "https://picsum.photos/seed/biof-athlete-marcelo/150/150",
    text: "Espetacular! A primeira compra com 15% OFF ajudou muito, mas o que me fidelizou foi a qualidade dos fitoativos de performance. O rendimento nos treinos melhorou nitidamente com as fórmulas deles.",
    verified: true
  },
  {
    id: "t4",
    name: "Dra. Patrícia Helena",
    role: "Nutróloga & Endocrinologista",
    rating: 5,
    avatarUrl: "https://picsum.photos/seed/biof-doctor-patricia/150/150",
    text: "O rigor que a BioFórmula tem com as pesagens computadorizadas me dá absoluta tranquilidade. Sei que o paciente receberá exatamente as frações exatas de fitoterápicos e antioxidantes que digitei.",
    verified: true
  },
  {
    id: "t5",
    name: "Juliana Vianna",
    role: "Aposentada & Paciente Crônica",
    rating: 5,
    avatarUrl: "https://picsum.photos/seed/biof-elderly-juliana/150/150",
    text: "A entrega em domicílio e grátis ajuda demais quem tem dificuldade de locomoção. O medicamento de uso contínuo chega super bem embalado, com bula bem legível e todas as instruções de conservação.",
    verified: true
  },
  {
    id: "t6",
    name: "Fernando Borges",
    role: "Engenheiro Químico & Cliente",
    rating: 5,
    avatarUrl: "https://picsum.photos/seed/biof-engineer-fernando/150/150",
    text: "Por trabalhar na área química, reparo muito nos laudos e procedência. A BioFórmula nos entrega um material gráfico perfeito sobre os lotes utilizados. Alto padrão tecnológico de verdade no nosso país.",
    verified: true
  }
];

export const SUCCESS_CASES_DATA: SuccessCase[] = [
  {
    id: "s1",
    title: "Laboratório Clínico de Pesagem Controlada",
    category: "Instalações de Alta Tecnologia",
    imageUrl: "https://picsum.photos/seed/bioformula-lab-precision/600/400",
    callToAction: "Ver Estruturas"
  },
  {
    id: "s2",
    title: "Envasamento de Cápsulas Hidrossolúveis",
    category: "Controle de Umidade Zero",
    imageUrl: "https://picsum.photos/seed/bioformula-capsules-sterile/600/400",
    callToAction: "Ver Portfólio"
  },
  {
    id: "s3",
    title: "Pesquisa Química & Equivalência Salina",
    category: "Padrão Molecular Científico",
    imageUrl: "https://picsum.photos/seed/bioformula-chemistry-glass/600/400",
    callToAction: "Ver Garantia de Pureza"
  },
  {
    id: "s4",
    title: "Nutrição Celular & Saúde Intestinal Integrativa",
    category: "Fórmulas Sem Alergênicos",
    imageUrl: "https://picsum.photos/seed/bioformula-nutrition-green/600/400",
    callToAction: "Agendar Fórmula"
  },
  {
    id: "s5",
    title: "Armazenamento Hermético com Filtro UV",
    category: "Preservação de Fitoativos",
    imageUrl: "https://picsum.photos/seed/bioformula-storage-medical/600/400",
    callToAction: "Consultar Embalagens"
  },
  {
    id: "s6",
    title: "Insumos Importados com Certificação de Lote",
    category: "Fitoterapia Internacional LGC",
    imageUrl: "https://picsum.photos/seed/bioformula-botanical-extract/600/400",
    callToAction: "Conhecer Origens"
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: "faq1",
    question: "Como enviar minha receita para fazer um orçamento rápido?",
    answer: "É extremamente simples e rápido! Basta clicar em qualquer botão de ação desta página para nos enviar uma foto bem nítida da prescrição médica diretamente para o nosso WhatsApp. Nosso sistema escaneia a receita e nossa equipe farmacêutica envia uma cotação completa em poucos minutos."
  },
  {
    id: "faq2",
    question: "Como funciona o desconto especial de 15% OFF na primeira manipulação?",
    answer: "Para dar as boas-vindas do jeito certo, a sua primeira receita médica manipulada conosco ganha 15% OFF de desconto real sobre o valor final. Esse desconto especial é válido para qualquer modalidade de fórmula, sejam cápsulas, gomas, cremes dermatológicos ou florais, e é ativado automaticamente pelo atendente no WhatsApp."
  },
  {
    id: "faq3",
    question: "Como funciona o prazo de entrega expressa em domicílio em até 4h?",
    answer: "Contamos com uma frota logística própria de motoboys dedicados. Assim que a sua fórmula passa pela conferência final do farmacêutico supervisor e é liberada, ela é embalada sob proteção térmica e despachada para o seu endereço de entrega. Para a região de atendimento padrão, ela chega à sua casa em até 4 horas!"
  },
  {
    id: "faq4",
    question: "O que garante a precisão de pesagem computadorizada de ativos de vocês?",
    answer: "Nosso laboratório conta com um sistema de pesagem assistida por computador e código de barras que bloqueia matematicamente qualquer desvio. Se houver variação de miligramas ou se o lote não coincidir, o sistema trava e impossibilita o envasamento. Você tem garantia absoluta de receber a dosagem exata solicitada pelo seu médico."
  },
  {
    id: "faq5",
    question: "De onde vêm os ativos e matérias-primas manipuladas pela BioFórmula?",
    answer: "Trabalhamos exclusivamente com distribuidores qualificados e auditados. Cada entrada de matéria-prima é identificada individualmente de forma química e molecular, acompanhada de um laudo analítico e testada em nosso laboratório próprio antes de ser disponibilizada para uso."
  },
  {
    id: "faq6",
    question: "Quais são as principais formas de pagamento aceitas pela farmácia?",
    answer: "Oferecemos flexibilidade total: PIX para liberação de fabricação instantânea, cartões de crédito em até 6x sem juros (Visa, Mastercard, Elo, Amex) através de links seguros de pagamento online, cartões de débito, e faturamento para convênios credenciados parceiros."
  },
  {
    id: "faq7",
    question: "Meus dados médicos, receitas e fórmulas personalizadas estão seguros?",
    answer: "Sim, segurança e sigilo são valores inegociáveis para nós. Operamos em conformidade total com a Lei Geral de Proteção de Dados (LGPD). Seus dados cadastrais, prontuários específicos e receitas enviadas são criptografados e de acesso restrito apenas aos farmacêuticos e operadores do seu processo de manipulação."
  },
  {
    id: "faq8",
    question: "Os medicamentos manipulados possuem a mesma eficácia que os de marca famosos?",
    answer: "Muitas vezes possuem eficácia até superior, pois contam com liberação programada e ativos em estado puro, totalmente personalizados para o seu peso corporal e carências bioquímicas exatas. Além disso, removemos alérgenos comuns dos medicamentos genéricos tradicionais, como corantes, glúten e lactose."
  },
  {
    id: "faq9",
    question: "Vocês manipulam hormônios, probióticos vivos e fórmulas controladas?",
    answer: "Sim. Nossos laboratórios são setorizados. Possuímos cabines estéreis exclusivas com pressão de ar negativa para a manipulação de hormônios e substâncias especiais, além de refrigeradores farmacológicos de temperatura monitorada eletronicamente de 2°C a 8°C para garantir a máxima integridade e viabilidade de probióticos e injetáveis."
  },
  {
    id: "faq10",
    question: "Se eu tiver dúvidas sobre a minha fórmula no pós-venda, com quem converso?",
    answer: "Nossa assistência farmacêutica não termina na entrega rápido de 4h. Se tiver qualquer dúvida sobre como tomar, interações com alimentos ou efeitos, nossa linha de WhatsApp conta com canais de apoio direto com os farmacêuticos em horário comercial, sem robôs ou esperas, fornecendo total cuidado para sua família."
  }
];
