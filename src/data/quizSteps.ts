import type {
  BloatingOption,
  BowelFrequencyOption,
  ChiaAwarenessOption,
  CommitmentOption,
  GoalOption,
  HistoryOption,
  LifestyleOption,
  SabotadorOption,
  SleepOption,
  WaterOption,
} from '../utils/quizLogic';

export const ASSETS = {
  heroRitual: '/src/assets/images/hero_chia_ritual_1798476173955.jpg',
  womanPortrait: '/src/assets/images/gender_woman_portrait_1798476174769.jpg',
  manPortrait: '/src/assets/images/gender_man_portrait_1798476174715.jpg',
  protocolMeal: '/src/assets/images/protocol_chia_meal_1798476175872.jpg',
  proofFernanda: '/src/assets/images/proof_woman_fernanda_1798477028445.jpg',
  proofBruno: '/src/assets/images/proof_man_bruno_1798477028430.jpg',
  proofJuliana: '/src/assets/images/proof_woman_juliana_1798477029895.jpg',
  proofMarcos: '/src/assets/images/proof_man_marcos_1798477029134.jpg',
  proofPatricia: '/src/assets/images/proof_woman_patricia_1798477367092.jpg',
  proofDiego: '/src/assets/images/proof_man_diego_1798477366190.jpg',
  proofRenata: '/src/assets/images/proof_woman_renata_1798477366888.jpg',
  proofLucas: '/src/assets/images/proof_man_lucas_1798477367766.jpg',
} as const;

export interface QuizChoice<T extends string> {
  value: T;
  title: string;
  description: string;
}

export const GOAL_OPTIONS: QuizChoice<GoalOption>[] = [
  {
    value: 'secar_barriga',
    title: 'Secar a barriga e perder medidas já',
    description: 'Quero ver o abdômen desinchar e a roupa folgar rápido.',
  },
  {
    value: 'perder_5_10',
    title: 'Eliminar de 5 a 10 kg sem passar fome',
    description: 'Quero sair da zona de risco com controle de apetite real.',
  },
  {
    value: 'desinchar',
    title: 'Desinchar o corpo e destravar o intestino',
    description: 'Acordo bem e termino o dia estufado e pesado.',
  },
  {
    value: 'energia_saude',
    title: 'Emagrecer e recuperar minha disposição',
    description: 'Chega de sono após o almoço e falta de ânimo.',
  },
];

export const LIFESTYLE_OPTIONS: QuizChoice<LifestyleOption>[] = [
  {
    value: 'sedentario',
    title: 'Sedentário',
    description: 'Passo a maior parte do dia sentado e quase não treino.',
  },
  {
    value: 'leve',
    title: 'Levemente ativo',
    description: 'Caminho às vezes ou faço exercícios 1 a 2 vezes por semana.',
  },
  {
    value: 'moderado',
    title: 'Moderadamente ativo',
    description: 'Treino de 3 a 4 vezes na semana, mas o peso não cai como deveria.',
  },
  {
    value: 'ativo',
    title: 'Muito ativo',
    description: 'Treino 5 vezes ou mais, porém a gordura localizada não cede.',
  },
];

export const SLEEP_OPTIONS: QuizChoice<SleepOption>[] = [
  {
    value: 'menos_5h',
    title: 'Menos de 5 horas por dia',
    description: 'Acordo cansado e sinto mais vontade de comer doce durante o dia.',
  },
  {
    value: '5_a_6h',
    title: 'Entre 5 e 6 horas por dia',
    description: 'Durmo menos do que deveria por causa da rotina corrida.',
  },
  {
    value: '7_a_8h',
    title: 'Entre 7 e 8 horas por dia',
    description: 'Consigo manter um sono equilibrado na maior parte dos dias.',
  },
  {
    value: 'mais_8h',
    title: 'Mais de 8 horas por dia',
    description: 'Durmo bastante, mesmo quando acordo sem tanta disposição.',
  },
];

export const BOWEL_FREQUENCY_OPTIONS: QuizChoice<BowelFrequencyOption>[] = [
  {
    value: 'mais_1_dia',
    title: 'Mais de 1 vez por dia',
    description: 'Meu intestino funciona com bastante frequência.',
  },
  {
    value: 'todo_dia',
    title: '1 vez por dia',
    description: 'Costumo ir ao banheiro todos os dias em um horário regular.',
  },
  {
    value: 'dia_sim_dia_nao',
    title: 'Dia sim, dia não',
    description: 'Vou ao banheiro a cada 2 dias e às vezes sinto inchaço.',
  },
  {
    value: '2_3_dias',
    title: 'A cada 3 dias ou menos',
    description: 'Meu intestino vive preso e sinto a barriga pesada e estufada.',
  },
];

export const WATER_OPTIONS: QuizChoice<WaterOption>[] = [
  {
    value: 'menos_1l',
    title: 'Menos de 1 litro por dia',
    description: 'Esqueço de beber água e quase só tomo café ou refrigerante.',
  },
  {
    value: '1_a_1_5l',
    title: 'Entre 1 e 1,5 litro por dia',
    description: 'Bebo quando sinto sede, mas sei que é pouco.',
  },
  {
    value: '2_a_2_5l',
    title: 'Entre 2 e 2,5 litros por dia',
    description: 'Tenho o hábito de andar com garrafinha.',
  },
  {
    value: 'mais_3l',
    title: 'Mais de 3 litros por dia',
    description: 'Hidratação forte já faz parte da minha rotina.',
  },
];

export const SABOTADOR_OPTIONS: QuizChoice<SabotadorOption>[] = [
  {
    value: 'ansiedade_noite',
    title: 'Ansiedade e ataque à geladeira à noite',
    description: 'Segura o dia inteiro e perde o controle depois das 19h.',
  },
  {
    value: 'fome_descontrolada',
    title: 'Fome absurda poucas horas após comer',
    description: 'Nunca parece satisfeito e acaba repetindo o prato.',
  },
  {
    value: 'inchaco_intestino',
    title: 'Inchaço abdominal e intestino preso',
    description: 'Sensação constante de barriga dura e retenção de líquido.',
  },
  {
    value: 'metabolismo_lento',
    title: 'Metabolismo lento e preguiça pós-refeição',
    description: 'Come pouco e mesmo assim o ponteiro da balança não mexe.',
  },
  {
    value: 'falta_tempo',
    title: 'Falta de tempo para dieta complicada',
    description: 'Rotina corrida empurra para lanche rápido e delivery.',
  },
];

export const HISTORY_OPTIONS: QuizChoice<HistoryOption>[] = [
  {
    value: 'efeito_sanfona',
    title: 'Já fiz dietas restritivas e recuperei tudo',
    description: 'Perdi peso passando fome e ganhei de volta com juros.',
  },
  {
    value: 'academia_sem_resultado',
    title: 'Treino, mas a gordura da barriga não sai',
    description: 'Falta o ajuste nutricional que realmente destrava a queima.',
  },
  {
    value: 'nao_mantem_rotina',
    title: 'Começo motivado e abandono na segunda semana',
    description: 'Preciso de um plano curto, simples e de 21 dias.',
  },
  {
    value: 'primeira_vez',
    title: 'É a primeira vez que vou levar a sério',
    description: 'Quero começar certo sem perder tempo com tentativa e erro.',
  },
];

export const BLOATING_OPTIONS: QuizChoice<BloatingOption>[] = [
  {
    value: 'todo_dia',
    title: 'Todo santo dia',
    description: 'Barriga estufada, calça apertada e sensação pesada direto.',
  },
  {
    value: 'quase_sempre',
    title: 'De 4 a 5 vezes na semana',
    description: 'Basta sair um pouco da linha que o inchaço já volta.',
  },
  {
    value: 'algumas_vezes',
    title: 'Algumas vezes por semana',
    description: 'Principalmente após massas, doces ou jantar tarde.',
  },
  {
    value: 'raramente',
    title: 'Raramente',
    description: 'Meu incômodo maior é o peso e a gordura acumulada mesmo.',
  },
];

export const CHIA_AWARENESS_OPTIONS: QuizChoice<ChiaAwarenessOption>[] = [
  {
    value: 'sim_quero_fazer',
    title: 'Sim, já vi resultados e quero começar',
    description: 'Só preciso do passo a passo ajustado ao meu peso.',
  },
  {
    value: 'ouvi_falar_nunca_tentei',
    title: 'Já ouvi falar, mas nunca coloquei em prática',
    description: 'Tenho curiosidade se realmente seca em 21 dias.',
  },
  {
    value: 'uso_sem_protocolo',
    title: 'Já uso chia, mas sem ver diferença na balança',
    description: 'Uso do meu jeito, sem horário nem hidratação calculada.',
  },
  {
    value: 'nao_conheco',
    title: 'Não conheço, quero entender como funciona',
    description: 'É a primeira vez que vejo o Desafio 21 Dias com Chia.',
  },
];

export const COMMITMENT_OPTIONS: QuizChoice<CommitmentOption>[] = [
  {
    value: 'total_hoje',
    title: '100% focado — começo hoje sem desculpa',
    description: 'Estou cansado de adiar e vou cumprir os 21 dias inteiros.',
  },
  {
    value: 'motivado_direcao',
    title: 'Muito motivado — preciso de direção clara',
    description: 'Se for prático e direto ao ponto, eu sigo à risca.',
  },
  {
    value: 'quero_testar',
    title: 'Pronto para testar o protocolo passo a passo',
    description: 'Quero provar na minha balança que funciona de verdade.',
  },
];

export interface TestimonialItem {
  name: string;
  gender: 'mulher' | 'homem';
  city: string;
  profile: string;
  result: string;
  quote: string;
  avatar: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Camila Ferreira',
    gender: 'mulher',
    city: 'Campinas, SP',
    profile: 'Mulher, 34 anos · analista financeira',
    result: '-5,8 kg e -7 cm de cintura em 21 dias',
    quote:
      'Eu vivia inchada e atacando doce às 21h. Quando passei a hidratar a chia no horário certo e bater minha meta de água, a compulsão simplesmente apagou na primeira semana.',
    avatar: ASSETS.womanPortrait,
  },
  {
    name: 'Rafael Mendes',
    gender: 'homem',
    city: 'Curitiba, PR',
    profile: 'Homem, 37 anos · engenheiro civil',
    result: '-6,4 kg e dois furos a menos no cinto em 21 dias',
    quote:
      'Sempre achei que chia era modinha. Segui o protocolo de 21 dias sem inventar dieta cara: comia menos no almoço por pura saciedade e parei de sentir aquele sono pesado à tarde.',
    avatar: ASSETS.manPortrait,
  },
  {
    name: 'Fernanda Ribeiro',
    gender: 'mulher',
    city: 'Belo Horizonte, MG',
    profile: 'Mulher, 42 anos · professora',
    result: '-4,9 kg e intestino regulado em 21 dias',
    quote:
      'Depois dos 40 achei que minha barriga não ia mais desinchar. Eu bebia menos de um litro de água por dia. Corrigi a hidratação com o gel de chia de manhã e voltei a fechar minha calça jeans.',
    avatar: ASSETS.proofFernanda,
  },
  {
    name: 'Bruno Oliveira',
    gender: 'homem',
    city: 'Recife, PE',
    profile: 'Homem, 31 anos · designer gráfico',
    result: '-5,2 kg e -6 cm de abdômen em 21 dias',
    quote:
      'Trabalhando sentado o dia todo, eu beliscava pão e biscoito toda tarde. A dose pré-almoço e às 18h30 matou a ansiedade sem eu precisar passar fome nem virar escravo de marmita.',
    avatar: ASSETS.proofBruno,
  },
  {
    name: 'Juliana Costa',
    gender: 'mulher',
    city: 'Florianópolis, SC',
    profile: 'Mulher, 28 anos · nutricionista em formação',
    result: '-3,8 kg de retenção e definição abdominal em 21 dias',
    quote:
      'Eu já colocava chia seca no iogurte e não via diferença nenhuma. Hidratar por 15 minutos antes das refeições mudou completamente a saciedade e acabou com o estufamento no fim do dia.',
    avatar: ASSETS.proofJuliana,
  },
  {
    name: 'Marcos Tavares',
    gender: 'homem',
    city: 'Porto Alegre, RS',
    profile: 'Homem, 45 anos · empresário',
    result: '-7,1 kg e muito mais disposição em 21 dias',
    quote:
      'Tinha zero tempo para receita complicada. Preparo a chia em menos de dois minutos antes de sair e levo a garrafa de água junto. Foi o único ciclo curto que consegui cumprir do dia 1 ao 21.',
    avatar: ASSETS.proofMarcos,
  },
  {
    name: 'Patrícia Almeida',
    gender: 'mulher',
    city: 'Goiânia, GO',
    profile: 'Mulher, 38 anos · advogada',
    result: '-5,5 kg e -6 cm de quadril em 21 dias',
    quote:
      'Minha rotina de audiências destruía qualquer dieta. Deixava a chia hidratada pronta na garrafa térmica antes do almoço e simplesmente parei de comer por impulso à tarde.',
    avatar: ASSETS.proofPatricia,
  },
  {
    name: 'Diego Santana',
    gender: 'homem',
    city: 'Salvador, BA',
    profile: 'Homem, 29 anos · analista de sistemas',
    result: '-4,8 kg e abdômen muito menos inchado em 21 dias',
    quote:
      'Eu vivia no delivery tarde da noite. Quando ajustei a quantidade certa de água para o meu peso e tomei o gel às 18h30, a fome da madrugada desapareceu em poucos dias.',
    avatar: ASSETS.proofDiego,
  },
  {
    name: 'Renata Carvalho',
    gender: 'mulher',
    city: 'Ribeirão Preto, SP',
    profile: 'Mulher, 47 anos · arquiteta',
    result: '-4,6 kg e energia o dia todo em 21 dias',
    quote:
      'Já tinha gastado dinheiro com chá caro e cápsula que não resolvia nada. Comida simples, água no ponto certo e chia hidratada entregaram mais resultado em 3 semanas do que um ano inteiro tentando sozinha.',
    avatar: ASSETS.proofRenata,
  },
  {
    name: 'Lucas Pereira',
    gender: 'homem',
    city: 'Brasília, DF',
    profile: 'Homem, 41 anos · servidor público',
    result: '-6,2 kg e menos fadiga pós-almoço em 21 dias',
    quote:
      'O que me ganhou foi não passar fome. Meu prato diminuiu naturalmente porque a saciedade vem rápido, e o sono pesado depois do almoço sumiu logo na primeira semana.',
    avatar: ASSETS.proofLucas,
  },
];

export const PHASE_BREAKDOWN = [
  {
    period: 'Dias 01 a 07',
    title: 'Desinchaço e freio de mão na fome',
    description:
      'Eliminação rápida de retenção líquida, regulação do intestino e primeira queda perceptível de volume abdominal. Você para de brigar contra a fome fora de hora.',
  },
  {
    period: 'Dias 08 a 14',
    title: 'Queima contínua e energia estável',
    description:
      'Com a insulina mais estável e o prato naturalmente menor, o corpo começa a mobilizar gordura acumulada sem aquela irritação de dieta restritiva.',
  },
  {
    period: 'Dias 15 a 21',
    title: 'Consolidação e definição no espelho',
    description:
      'O hábito vira automático. Roupas mais soltas, menos fadiga pós-almoço e um ritual simples de 90 segundos que você mantém mesmo após o desafio.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'O Desafio 21 Dias com Chia funciona para homens e mulheres?',
    answer:
      'Sim. O protocolo ajusta a dose de chia hidratada, a meta diária de água e os horários de saciedade conforme o seu peso atual, gênero e nível de atividade — sem precisar de suplemento caro.',
  },
  {
    question: 'Comer chia seca funciona do mesmo jeito?',
    answer:
      'Não — e esse é o maior erro de quem diz que não funcionou. A chia precisa de hidratação correta antes do consumo para formar o gel de fibra solúvel que expande no estômago e protege seu intestino.',
  },
  {
    question: 'Preciso cortar tudo o que gosto ou passar fome?',
    answer:
      'Zero dieta maluca. O objetivo do protocolo é reduzir sua fome mecânica e os picos de açúcar antes das principais refeições, fazendo você comer a porção certa naturalmente.',
  },
  {
    question: 'E se eu não tiver tempo para cozinhar ou treinar?',
    answer:
      'O preparo diário leva menos de 2 minutos. Treino acelera o resultado, mas o ajuste de fibra, água e horários já gera mudança real na balança e no inchaço mesmo para quem começa sedentário.',
  },
];
