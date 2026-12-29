export type Gender = 'mulher' | 'homem';

export type GoalOption = 'secar_barriga' | 'perder_5_10' | 'desinchar' | 'energia_saude';

export type LifestyleOption = 'sedentario' | 'leve' | 'moderado' | 'ativo';

export type SleepOption = 'menos_5h' | '5_a_6h' | '7_a_8h' | 'mais_8h';

export type BowelFrequencyOption = 'mais_1_dia' | 'todo_dia' | 'dia_sim_dia_nao' | '2_3_dias';

export type WaterOption = 'menos_1l' | '1_a_1_5l' | '2_a_2_5l' | 'mais_3l';

export type SabotadorOption =
  | 'ansiedade_noite'
  | 'fome_descontrolada'
  | 'inchaco_intestino'
  | 'metabolismo_lento'
  | 'falta_tempo';

export type HistoryOption =
  | 'efeito_sanfona'
  | 'academia_sem_resultado'
  | 'nao_mantem_rotina'
  | 'primeira_vez';

export type BloatingOption = 'todo_dia' | 'quase_sempre' | 'algumas_vezes' | 'raramente';

export type ChiaAwarenessOption =
  | 'sim_quero_fazer'
  | 'ouvi_falar_nunca_tentei'
  | 'nao_conheco'
  | 'uso_sem_protocolo';

export type CommitmentOption = 'total_hoje' | 'motivado_direcao' | 'quero_testar';

export interface QuizAnswers {
  gender: Gender | null;
  name: string;
  age: string;
  weightKg: string;
  heightCm: string;
  goals: GoalOption[];
  lifestyle: LifestyleOption | null;
  sleepHours: SleepOption | null;
  bowelFrequency: BowelFrequencyOption | null;
  waterIntake: WaterOption | null;
  sabotadores: SabotadorOption[];
  histories: HistoryOption[];
  bloating: BloatingOption | null;
  chiaAwareness: ChiaAwarenessOption | null;
  targetWeightKg: string;
  commitment: CommitmentOption | null;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export interface BMIClassification {
  value: number;
  label: string;
  urgency: 'baixa' | 'moderada' | 'alta';
  message: string;
}

export interface ProjectionPoint {
  day: number;
  withChia: number;
  withoutProtocol: number;
}

export interface BlockerDetail {
  key: SabotadorOption;
  title: string;
  copy: string;
}

export interface DiagnosisResult {
  gender: Gender;
  firstName: string | null;
  age: number | null;
  sleepHours: SleepOption | null;
  bowelFrequency: BowelFrequencyOption | null;
  sleepInsight: string | null;
  bowelInsight: string | null;
  bmi: BMIClassification;
  currentWeight: number;
  targetWeight: number;
  totalToLose: number;
  estimated21DayMin: number;
  estimated21DayMax: number;
  dailyWaterTargetLiters: number;
  currentWaterEstimateLiters: number;
  waterDeficitLiters: number;
  hydrationAlert: string;
  headline: string;
  subheadline: string;
  selectedGoalsLabels: string[];
  primaryBlockerTitle: string;
  primaryBlockerCopy: string;
  blockers: BlockerDetail[];
  chiaAwarenessCopy: string;
  dailyChiaProtocol: {
    morning: string;
    preLunch: string;
    evening: string;
  };
  projection: ProjectionPoint[];
}

export interface LeadSubmission {
  name: string;
  email: string;
  whatsapp: string;
  submittedAt: string;
}

export interface PersistedQuizState {
  view: 'landing' | 'quiz' | 'results';
  step: number;
  answers: QuizAnswers;
  lead: LeadSubmission | null;
}

export const TOTAL_STEPS = 14;
export const STORAGE_KEY = 'chia_21_dias_quiz_state_v1';

export const INITIAL_ANSWERS: QuizAnswers = {
  gender: null,
  name: '',
  age: '',
  weightKg: '',
  heightCm: '',
  goals: [],
  lifestyle: null,
  sleepHours: null,
  bowelFrequency: null,
  waterIntake: null,
  sabotadores: [],
  histories: [],
  bloating: null,
  chiaAwareness: null,
  targetWeightKg: '',
  commitment: null,
};

export function extractFirstName(raw: string): string | null {
  const cleaned = raw.trim().replace(/\s+/g, ' ');
  if (!cleaned) return null;
  const first = cleaned.split(' ')[0];
  if (first.length < 2) return null;
  return first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();
}

export function parseNumericInput(raw: string): number {
  const normalized = raw.trim().replace(',', '.');
  if (!normalized) return NaN;
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : NaN;
}

export function formatKg(value: number): string {
  return value.toFixed(1).replace('.', ',');
}

export function formatLiters(value: number): string {
  return value.toFixed(1).replace('.', ',');
}

export function calculateBMI(weightKg: number, heightCm: number): number {
  if (!Number.isFinite(weightKg) || !Number.isFinite(heightCm) || heightCm <= 0 || weightKg <= 0) {
    return 0;
  }
  const heightMeters = heightCm / 100;
  return Number((weightKg / (heightMeters * heightMeters)).toFixed(1));
}

export function classifyBMI(bmi: number): BMIClassification {
  if (bmi < 18.5) {
    return {
      value: bmi,
      label: 'Abaixo do peso',
      urgency: 'baixa',
      message: 'Seu foco deve ser nutrição densa, saciedade inteligente e fortalecimento muscular.',
    };
  }
  if (bmi < 25) {
    return {
      value: bmi,
      label: 'Peso adequado com espaço para definição',
      urgency: 'moderada',
      message: 'Você não precisa de dieta maluca: precisa desinchar, secar a gordura resistente e definir.',
    };
  }
  if (bmi < 30) {
    return {
      value: bmi,
      label: 'Sobrepeso — sinal de alerta metabólico',
      urgency: 'alta',
      message: 'Seu corpo já está acumulando excesso de gordura abdominal. Esperar mais um mês só piora a retenção.',
    };
  }
  return {
    value: bmi,
    label: 'Obesidade — ação imediata necessária',
    urgency: 'alta',
    message: 'Chega de adiar. Cada semana sem controle de fome e inflamação pesa direto na sua saúde e autoestima.',
  };
}

export function calculateDailyWaterLiters(weightKg: number, lifestyle: LifestyleOption | null): number {
  const base = Math.max(weightKg, 45) * 0.035;
  const activityBonus =
    lifestyle === 'ativo' ? 0.6 : lifestyle === 'moderado' ? 0.4 : lifestyle === 'leve' ? 0.2 : 0;
  return Number((base + activityBonus).toFixed(1));
}

export function estimateCurrentWater(waterIntake: WaterOption | null): number {
  switch (waterIntake) {
    case 'menos_1l':
      return 0.8;
    case '1_a_1_5l':
      return 1.3;
    case '2_a_2_5l':
      return 2.2;
    case 'mais_3l':
      return 3.1;
    default:
      return 1.3;
  }
}

export function getProgressPercent(step: number, totalSteps: number = TOTAL_STEPS): number {
  if (totalSteps <= 0) return 0;
  const clamped = Math.min(Math.max(step, 1), totalSteps);
  return Math.round((clamped / totalSteps) * 100);
}

export function toggleMultiOption<T extends string>(current: T[], value: T): T[] {
  if (current.includes(value)) {
    return current.filter((item) => item !== value);
  }
  return [...current, value];
}

export function validateStepInput(step: number, answers: QuizAnswers): ValidationResult {
  const errors: Record<string, string> = {};

  switch (step) {
    case 1:
      if (!answers.gender) {
        errors.gender = 'Escolha se você é mulher ou homem para calibrar o diagnóstico.';
      }
      break;
    case 2: {
      const trimmedName = answers.name.trim();
      if (trimmedName.length < 2) {
        errors.name = 'Digite seu nome para personalizar o seu diagnóstico.';
      }
      break;
    }
    case 3: {
      const age = parseNumericInput(answers.age);
      if (!Number.isFinite(age) || age < 14 || age > 100) {
        errors.age = 'Informe uma idade válida entre 14 e 100 anos.';
      }
      break;
    }
    case 4: {
      const weight = parseNumericInput(answers.weightKg);
      const height = parseNumericInput(answers.heightCm);
      if (!Number.isFinite(weight) || weight < 35 || weight > 250) {
        errors.weightKg = 'Informe um peso atual válido entre 35 kg e 250 kg.';
      }
      if (!Number.isFinite(height) || height < 130 || height > 230) {
        errors.heightCm = 'Informe uma altura válida entre 130 cm e 230 cm.';
      }
      break;
    }
    case 5:
      if (answers.goals.length === 0) {
        errors.goals = 'Selecione pelo menos um objetivo para continuar.';
      }
      break;
    case 6:
      if (!answers.lifestyle) {
        errors.lifestyle = 'Selecione seu nível de atividade atual.';
      }
      break;
    case 7:
      if (!answers.sleepHours) {
        errors.sleepHours = 'Informe quantas horas você costuma dormir por dia.';
      }
      break;
    case 8:
      if (!answers.bowelFrequency) {
        errors.bowelFrequency = 'Informe com que frequência você vai ao banheiro.';
      }
      break;
    case 9:
      if (!answers.waterIntake) {
        errors.waterIntake = 'Informe quanta água você realmente bebe por dia.';
      }
      break;
    case 10:
      if (answers.sabotadores.length === 0) {
        errors.sabotadores = 'Escolha pelo menos um sabotador do seu emagrecimento.';
      }
      break;
    case 11:
      if (answers.histories.length === 0) {
        errors.histories = 'Selecione pelo menos uma opção sobre suas tentativas anteriores.';
      }
      break;
    case 12:
      if (!answers.bloating) {
        errors.bloating = 'Informe com que frequência você sente inchaço ou cansaço.';
      }
      break;
    case 13:
      if (!answers.chiaAwareness) {
        errors.chiaAwareness = 'Diga se você já conhece o Desafio 21 Dias com Chia.';
      }
      break;
    case 14: {
      const currentWeight = parseNumericInput(answers.weightKg);
      const targetWeight = parseNumericInput(answers.targetWeightKg);
      if (!Number.isFinite(targetWeight) || targetWeight < 35 || targetWeight > 240) {
        errors.targetWeightKg = 'Informe sua meta de peso entre 35 kg e 240 kg.';
      } else if (Number.isFinite(currentWeight) && targetWeight >= currentWeight) {
        errors.targetWeightKg = 'A meta de peso precisa ser menor que o seu peso atual para o plano de emagrecimento.';
      } else if (Number.isFinite(currentWeight) && currentWeight - targetWeight > 50) {
        errors.targetWeightKg = 'Para uma meta realista, reduza até 50 kg por ciclo.';
      }
      if (!answers.commitment) {
        errors.commitment = 'Defina seu nível de comprometimento pelos próximos 21 dias.';
      }
      break;
    }
    default:
      break;
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateLeadForm(name: string, email: string, whatsapp: string): ValidationResult {
  const errors: Record<string, string> = {};
  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const digits = whatsapp.replace(/\D/g, '');

  if (trimmedName.length < 2) {
    errors.name = 'Digite seu nome para personalizar o plano.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    errors.email = 'Informe um e-mail válido para receber o protocolo.';
  }
  if (digits.length < 10 || digits.length > 13) {
    errors.whatsapp = 'Informe um WhatsApp válido com DDD (10 ou 11 dígitos).';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

const GOAL_LABELS: Record<GoalOption, string> = {
  secar_barriga: 'Secar a barriga',
  perder_5_10: 'Eliminar de 5 a 10 kg',
  desinchar: 'Desinchar e destravar o intestino',
  energia_saude: 'Recuperar energia e disposição',
};

const SABOTADOR_MAP: Record<SabotadorOption, { title: string; copy: string }> = {
  ansiedade_noite: {
    title: 'Ataque noturno por ansiedade',
    copy: 'Você segura o dia inteiro e perde tudo depois das 19h. O gel de chia hidratada no fim da tarde trava o esvaziamento gástrico e mata a vontade de beliscar doce ou pão.',
  },
  fome_descontrolada: {
    title: 'Fome fora de controle',
    copy: 'Não é falta de força de vontade — é prato sem fibra solúvel. Cada colher de chia expande até 10x em água, ocupando espaço real no estômago e desligando a compulsão.',
  },
  inchaco_intestino: {
    title: 'Inchaço crônico e intestino travado',
    copy: 'Barriga estufada não é só gordura: é acúmulo e inflamação intestinal. Chia + hidratação correta varre a retenção nos primeiros 7 dias e muda o caimento da roupa.',
  },
  metabolismo_lento: {
    title: 'Metabolismo travado e queda de energia',
    copy: 'Picos de açúcar seguidos de sono derrubam sua queima calórica. A combinação de fibras, ômega-3 vegetal e proteína da chia estabiliza sua energia o dia todo.',
  },
  falta_tempo: {
    title: 'Rotina corrida sem tempo para cozinhar',
    copy: 'Dieta complexa morre na quarta-feira. O ritual da chia leva 90 segundos para preparar e cabe na sua garrafa — zero desculpa para falhar.',
  },
};

function buildSleepInsight(sleep: SleepOption | null): string | null {
  switch (sleep) {
    case 'menos_5h':
      return 'Dormindo menos de 5h por dia, seu cortisol sobe e a fome noturna dispara. A chia hidratada no fim da tarde ajuda a segurar o apetite mesmo em noites curtas.';
    case '5_a_6h':
      return 'Com 5 a 6h de sono, seu corpo tende a buscar açúcar rápido no dia seguinte. Estabilizar a saciedade desde a manhã evita esse ciclo.';
    case '7_a_8h':
      return 'Seu tempo de sono está na faixa ideal para recuperação hormonal e queima de gordura durante os 21 dias.';
    case 'mais_8h':
      return 'Você tem uma ótima base de descanso — ajustar fibra e água agora acelera ainda mais a resposta do metabolismo.';
    default:
      return null;
  }
}

function buildBowelInsight(bowel: BowelFrequencyOption | null): string | null {
  switch (bowel) {
    case '2_3_dias':
      return 'Ir ao banheiro a cada 3 dias ou menos aumenta o estufamento e pesa direto na balança. Chia bem hidratada + meta certa de água ajudam a destravar o intestino nos primeiros dias.';
    case 'dia_sim_dia_nao':
      return 'Ritmo intestinal irregular retém líquido e volume abdominal. A fibra solúvel da chia hidratada regula a frequência sem agredir.';
    case 'todo_dia':
      return 'Ir ao banheiro 1 vez por dia é um ótimo sinal — com chia e água na dose certa, você potencializa ainda mais o desinchaço.';
    case 'mais_1_dia':
      return 'Seu trânsito intestinal já é ativo. A hidratação calibrada mantém o equilíbrio e evita desconforto durante o protocolo.';
    default:
      return null;
  }
}

function buildAwarenessCopy(awareness: ChiaAwarenessOption | null, gender: Gender): string {
  const readyWord = gender === 'mulher' ? 'pronta' : 'pronto';
  switch (awareness) {
    case 'sim_quero_fazer':
      return `Você já viu que funciona na prática. Agora é parar de só olhar os outros secando e aplicar o método exato pelos próximos 21 dias.`;
    case 'ouvi_falar_nunca_tentei':
      return `Você já ouviu falar e ainda ficou na dúvida? Enquanto você adia, outras pessoas com a sua mesma rotina já tiraram o inchaço da frente em 3 semanas.`;
    case 'uso_sem_protocolo':
      return `Jogar chia no iogurte sem horário, dose e água certa não gera queima — só desperdício. Você precisa da sequência calibrada para o seu peso.`;
    case 'nao_conheco':
    default:
      return `Ótimo que você chegou ${readyWord} para conhecer do jeito certo: sem modinha, sem pó milagroso caro, usando densidade de fibra e hidratação estratégica.`;
  }
}

export function buildDiagnosis(answers: QuizAnswers): DiagnosisResult {
  const gender: Gender = answers.gender ?? 'mulher';
  const firstName = extractFirstName(answers.name);
  const parsedAge = parseNumericInput(answers.age);
  const age = Number.isFinite(parsedAge) && parsedAge >= 14 && parsedAge <= 100 ? Math.round(parsedAge) : null;
  const currentWeight = parseNumericInput(answers.weightKg);
  const heightCm = parseNumericInput(answers.heightCm);
  const rawTarget = parseNumericInput(answers.targetWeightKg);

  const safeWeight = Number.isFinite(currentWeight) && currentWeight > 0 ? currentWeight : gender === 'homem' ? 88 : 74;
  const safeHeight = Number.isFinite(heightCm) && heightCm > 0 ? heightCm : gender === 'homem' ? 176 : 164;
  const safeTarget =
    Number.isFinite(rawTarget) && rawTarget > 0 && rawTarget < safeWeight
      ? rawTarget
      : Math.max(45, Number((safeWeight - 6).toFixed(1)));

  const bmiValue = calculateBMI(safeWeight, safeHeight);
  const bmi = classifyBMI(bmiValue);
  const totalToLose = Number((safeWeight - safeTarget).toFixed(1));

  // Realistic, aggressive yet honest 21-day estimate (typically 3% to 6% of body weight in water+fat reduction, capped reasonably)
  const rawMin = Math.max(2.0, Math.min(totalToLose, Number((safeWeight * 0.032).toFixed(1))));
  const rawMax = Math.max(rawMin + 0.8, Math.min(Math.max(totalToLose, rawMin + 1.0), Number((safeWeight * 0.058).toFixed(1))));
  const estimated21DayMin = Number(Math.min(rawMin, 5.2).toFixed(1));
  const estimated21DayMax = Number(Math.min(rawMax, 7.4).toFixed(1));

  const dailyWaterTargetLiters = calculateDailyWaterLiters(safeWeight, answers.lifestyle);
  const currentWaterEstimateLiters = estimateCurrentWater(answers.waterIntake);
  const waterDeficitLiters = Number(Math.max(0, dailyWaterTargetLiters - currentWaterEstimateLiters).toFixed(1));

  const hydrationAlert =
    waterDeficitLiters >= 1.0
      ? `Alerta crítico: você bebe cerca de ${formatLiters(waterDeficitLiters)} L a menos do que precisa. Sem água suficiente, a chia não forma o gel que trava a fome e desincha.`
      : waterDeficitLiters > 0.2
      ? `Você está quase lá, mas faltam ${formatLiters(waterDeficitLiters)} L por dia para ativar 100% do efeito de saciedade e destravar o intestino.`
      : `Hidratação no ponto. Isso acelera drasticamente o efeito da chia nos primeiros 7 dias.`;

  const blockerKeys: SabotadorOption[] =
    answers.sabotadores.length > 0 ? answers.sabotadores : ['fome_descontrolada'];
  const blockers: BlockerDetail[] = blockerKeys.map((key) => ({
    key,
    title: SABOTADOR_MAP[key].title,
    copy: SABOTADOR_MAP[key].copy,
  }));
  const primaryBlocker = blockers[0];

  const selectedGoalsLabels = (answers.goals.length > 0 ? answers.goals : (['secar_barriga'] as GoalOption[])).map(
    (g) => GOAL_LABELS[g]
  );

  const hasNightAnxiety = blockerKeys.includes('ansiedade_noite');
  const leadPrefix = firstName ? `${firstName}, seu` : 'Seu';

  const headline =
    gender === 'homem'
      ? `${leadPrefix} diagnóstico está pronto: você pode eliminar de ${formatKg(estimated21DayMin)} a ${formatKg(estimated21DayMax)} kg em 21 dias.`
      : `${leadPrefix} diagnóstico está pronto: você pode secar de ${formatKg(estimated21DayMin)} a ${formatKg(estimated21DayMax)} kg em 21 dias.`;

  const agePart = age ? `, ${age} anos` : '';
  const subheadline =
    gender === 'homem'
      ? `Chega de fingir que a barriga vai sumir sozinha. Com ${formatKg(safeWeight)} kg${agePart} e IMC ${formatKg(bmi.value)}, seu corpo precisa de protocolo, saciedade real e disciplina de 21 dias.`
      : `Chega de tentar dieta que te deixa com fome e irritada. Com ${formatKg(safeWeight)} kg${agePart} e IMC ${formatKg(bmi.value)}, seu corpo responde rápido quando você corta a inflamação e controla o apetite.`;

  const morningDose = safeWeight >= 85 || gender === 'homem' ? '1 colher de sopa cheia (12g)' : '1 colher de sopa rasa (10g)';
  const preLunchDose = safeWeight >= 85 || gender === 'homem' ? '1 colher de sopa (12g)' : '1 colher de sobremesa (8g)';
  const eveningDose = hasNightAnxiety ? '1 colher de sobremesa (8g)' : '1 colher de chá (5g)';

  const checkpoints = [0, 3, 7, 11, 14, 18, 21];
  const targetDrop21 = Number(((estimated21DayMin + estimated21DayMax) / 2).toFixed(1));
  const projection: ProjectionPoint[] = checkpoints.map((day) => {
    const progress = day / 21;
    // Faster initial de-bloating drop in days 1-7, steady curve thereafter
    const chiaCurve = Math.pow(progress, 0.78);
    const withChia = Number(Math.max(safeTarget, safeWeight - targetDrop21 * chiaCurve).toFixed(1));
    // Without protocol: minimal fluctuation / plateau
    const drift = day === 0 ? 0 : day <= 7 ? -0.3 : day <= 14 ? 0.2 : 0.4;
    const withoutProtocol = Number((safeWeight + drift).toFixed(1));
    return { day, withChia, withoutProtocol };
  });

  return {
    gender,
    firstName,
    age,
    sleepHours: answers.sleepHours,
    bowelFrequency: answers.bowelFrequency,
    sleepInsight: buildSleepInsight(answers.sleepHours),
    bowelInsight: buildBowelInsight(answers.bowelFrequency),
    bmi,
    currentWeight: safeWeight,
    targetWeight: safeTarget,
    totalToLose,
    estimated21DayMin,
    estimated21DayMax,
    dailyWaterTargetLiters,
    currentWaterEstimateLiters,
    waterDeficitLiters,
    hydrationAlert,
    headline,
    subheadline,
    selectedGoalsLabels,
    primaryBlockerTitle: primaryBlocker.title,
    primaryBlockerCopy: primaryBlocker.copy,
    blockers,
    chiaAwarenessCopy: buildAwarenessCopy(answers.chiaAwareness, gender),
    dailyChiaProtocol: {
      morning: `${morningDose} em 300 ml de água com meio limão, hidratada por 15 minutos antes do café.`,
      preLunch: `${preLunchDose} hidratada 20 minutos antes do almoço para reduzir o volume do prato sem sofrer.`,
      evening: hasNightAnxiety
        ? `${eveningDose} com água gelada e hortelã às 18h30 para bloquear a vontade de atacar a geladeira à noite.`
        : `${eveningDose} no lanche da tarde ou jantar leve para manter o intestino funcionando como relógio.`,
    },
    projection,
  };
}

export function normalizePersistedAnswers(raw: Record<string, unknown>): QuizAnswers {
  const legacyGoal = raw.goal;
  const legacySabotador = raw.sabotador;
  const legacyHistory = raw.history;

  const goals = Array.isArray(raw.goals)
    ? (raw.goals as GoalOption[])
    : typeof legacyGoal === 'string' && legacyGoal
    ? [legacyGoal as GoalOption]
    : [];

  const sabotadores = Array.isArray(raw.sabotadores)
    ? (raw.sabotadores as SabotadorOption[])
    : typeof legacySabotador === 'string' && legacySabotador
    ? [legacySabotador as SabotadorOption]
    : [];

  const histories = Array.isArray(raw.histories)
    ? (raw.histories as HistoryOption[])
    : typeof legacyHistory === 'string' && legacyHistory
    ? [legacyHistory as HistoryOption]
    : [];

  return {
    ...INITIAL_ANSWERS,
    ...(raw as Partial<QuizAnswers>),
    name: typeof raw.name === 'string' ? raw.name : '',
    age: typeof raw.age === 'string' ? raw.age : '',
    sleepHours: (raw.sleepHours as SleepOption | null | undefined) ?? null,
    bowelFrequency: (raw.bowelFrequency as BowelFrequencyOption | null | undefined) ?? null,
    goals,
    sabotadores,
    histories,
  };
}

export function loadSavedState(): PersistedQuizState | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedQuizState & { answers?: Record<string, unknown> };
    if (!parsed || typeof parsed !== 'object' || !parsed.answers) return null;
    return {
      ...parsed,
      answers: normalizePersistedAnswers(parsed.answers as unknown as Record<string, unknown>),
    };
  } catch {
    return null;
  }
}

export function saveQuizState(state: PersistedQuizState): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private mode failures
  }
}

export function clearQuizState(): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage failures
  }
}
