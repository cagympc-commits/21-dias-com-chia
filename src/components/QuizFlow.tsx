import { useEffect, useState } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, Check } from 'lucide-react';
import {
  ASSETS,
  BLOATING_OPTIONS,
  BOWEL_FREQUENCY_OPTIONS,
  CHIA_AWARENESS_OPTIONS,
  COMMITMENT_OPTIONS,
  GOAL_OPTIONS,
  HISTORY_OPTIONS,
  LIFESTYLE_OPTIONS,
  SABOTADOR_OPTIONS,
  SLEEP_OPTIONS,
  WATER_OPTIONS,
  type QuizChoice,
} from '../data/quizSteps';
import {
  calculateBMI,
  calculateDailyWaterLiters,
  classifyBMI,
  extractFirstName,
  formatKg,
  formatLiters,
  getProgressPercent,
  parseNumericInput,
  toggleMultiOption,
  TOTAL_STEPS,
  validateStepInput,
  type Gender,
  type QuizAnswers,
} from '../utils/quizLogic';
import { BodyMeasurePicker } from './BodyMeasurePicker';
import { ResilientImage } from './ResilientImage';

interface QuizFlowProps {
  step: number;
  answers: QuizAnswers;
  onUpdateAnswers: (patch: Partial<QuizAnswers>) => void;
  onStepChange: (nextStep: number) => void;
  onFinishQuiz: () => void;
}

export function QuizFlow({
  step,
  answers,
  onUpdateAnswers,
  onStepChange,
  onFinishQuiz,
}: QuizFlowProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setErrors({});
  }, [step]);

  const genderWord = answers.gender === 'homem' ? 'pronto' : 'pronta';
  const tiredWord = answers.gender === 'homem' ? 'cansado' : 'cansada';
  const firstName = extractFirstName(answers.name);
  const percent = getProgressPercent(step, TOTAL_STEPS);

  const handleBack = () => {
    if (step > 1) {
      onStepChange(step - 1);
    }
  };

  const handleNext = () => {
    const result = validateStepInput(step, answers);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    if (step < TOTAL_STEPS) {
      onStepChange(step + 1);
    } else {
      onFinishQuiz();
    }
  };

  const parsedWeight = parseNumericInput(answers.weightKg);
  const parsedHeight = parseNumericInput(answers.heightCm);
  const hasValidMetrics =
    Number.isFinite(parsedWeight) &&
    parsedWeight >= 35 &&
    parsedWeight <= 250 &&
    Number.isFinite(parsedHeight) &&
    parsedHeight >= 130 &&
    parsedHeight <= 230;
  const liveBmi = hasValidMetrics ? classifyBMI(calculateBMI(parsedWeight, parsedHeight)) : null;
  const liveWater =
    Number.isFinite(parsedWeight) && parsedWeight >= 35 && parsedWeight <= 250
      ? calculateDailyWaterLiters(parsedWeight, answers.lifestyle)
      : null;

  const renderChoiceList = <T extends string>(
    fieldKey: keyof QuizAnswers,
    options: QuizChoice<T>[],
    selected: T | null
  ) => (
    <div className="space-y-3" role="group">
      {options.map((option) => {
        const isSelected = selected === option.value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isSelected}
            onClick={() => {
              onUpdateAnswers({ [fieldKey]: option.value } as Partial<QuizAnswers>);
              setErrors((prev) => {
                const next = { ...prev };
                delete next[String(fieldKey)];
                return next;
              });
            }}
            className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all duration-150 cursor-pointer flex items-start justify-between gap-4 min-h-[64px] ${
              isSelected
                ? 'bg-[#EDF5F0] border-[#1B7A43] ring-1 ring-[#1B7A43]'
                : 'bg-white border-[#D6DFD2] hover:border-[#1B7A43]/60 hover:bg-[#FAFBF9]'
            }`}
          >
            <div className="min-w-0">
              <p className="text-base font-semibold text-[#11261B] leading-snug">{option.title}</p>
              <p className="text-sm text-[#495D51] mt-1 leading-relaxed">{option.description}</p>
            </div>
            <span
              className={`w-6 h-6 rounded-full border shrink-0 mt-0.5 flex items-center justify-center transition-colors ${
                isSelected
                  ? 'bg-[#1B7A43] border-[#1B7A43] text-white'
                  : 'border-[#B8C5B3] bg-white text-transparent'
              }`}
              aria-hidden="true"
            >
              <Check className="w-3.5 h-3.5" />
            </span>
          </button>
        );
      })}
    </div>
  );

  const renderMultiChoiceList = <T extends string>(
    fieldKey: 'goals' | 'sabotadores' | 'histories',
    options: QuizChoice<T>[],
    selected: T[]
  ) => (
    <div>
      <div className="flex items-center justify-between gap-4 mb-3 text-xs sm:text-sm text-[#495D51]">
        <span>Você pode marcar quantas opções quiser</span>
        <span className="font-semibold text-[#1B7A43] tabular-nums">
          {selected.length === 0
            ? 'Nenhuma selecionada'
            : selected.length === 1
            ? '1 selecionada'
            : `${selected.length} selecionadas`}
        </span>
      </div>
      <div className="space-y-3" role="group">
        {options.map((option) => {
          const isSelected = selected.includes(option.value);
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isSelected}
              onClick={() => {
                const updated = toggleMultiOption(selected, option.value);
                onUpdateAnswers({ [fieldKey]: updated } as Partial<QuizAnswers>);
                setErrors((prev) => {
                  const next = { ...prev };
                  delete next[fieldKey];
                  return next;
                });
              }}
              className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all duration-150 cursor-pointer flex items-start justify-between gap-4 min-h-[64px] ${
                isSelected
                  ? 'bg-[#EDF5F0] border-[#1B7A43] ring-1 ring-[#1B7A43]'
                  : 'bg-white border-[#D6DFD2] hover:border-[#1B7A43]/60 hover:bg-[#FAFBF9]'
              }`}
            >
              <div className="min-w-0">
                <p className="text-base font-semibold text-[#11261B] leading-snug">{option.title}</p>
                <p className="text-sm text-[#495D51] mt-1 leading-relaxed">{option.description}</p>
              </div>
              <span
                className={`w-6 h-6 rounded-md border shrink-0 mt-0.5 flex items-center justify-center transition-colors ${
                  isSelected
                    ? 'bg-[#1B7A43] border-[#1B7A43] text-white'
                    : 'border-[#B8C5B3] bg-white text-transparent'
                }`}
                aria-hidden="true"
              >
                <Check className="w-3.5 h-3.5" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderError = (key: string) => {
    const message = errors[key];
    if (!message) return null;
    return (
      <p role="alert" className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-[#B3261E]">
        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{message}</span>
      </p>
    );
  };

  let kicker = '';
  let title = '';
  let subtitle = '';
  let content: React.ReactNode = null;
  let showPrimaryContinue = true;

  switch (step) {
    case 1:
      kicker = `Etapa 1 de ${TOTAL_STEPS} · Perfil biológico`;
      title = 'Primeiro: qual é o seu gênero?';
      subtitle =
        'Homens e mulheres têm retenção, metabolismo e curva de resposta diferentes. Isso calibra toda a sua dose no Desafio 21 Dias com Chia.';
      showPrimaryContinue = true;
      content = (
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {(
              [
                {
                  value: 'mulher' as Gender,
                  label: 'Mulher',
                  desc: 'Protocolo focado em desinchaço, compulsão noturna e cintura.',
                  img: ASSETS.womanPortrait,
                },
                {
                  value: 'homem' as Gender,
                  label: 'Homem',
                  desc: 'Protocolo focado em gordura abdominal, saciedade e disposição.',
                  img: ASSETS.manPortrait,
                },
              ] as const
            ).map((card) => {
              const selected = answers.gender === card.value;
              return (
                <button
                  key={card.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    onUpdateAnswers({ gender: card.value });
                    setErrors((prev) => {
                      const next = { ...prev };
                      delete next.gender;
                      return next;
                    });
                  }}
                  className={`group relative rounded-xl overflow-hidden text-left border transition-all duration-150 cursor-pointer flex flex-col bg-white ${
                    selected
                      ? 'border-[#1B7A43] ring-2 ring-[#1B7A43]'
                      : 'border-[#D6DFD2] hover:border-[#1B7A43]/70'
                  }`}
                >
                  <div className="relative aspect-square sm:aspect-[3/4] w-full overflow-hidden bg-[#E6ECE3]">
                    <ResilientImage
                      src={card.img}
                      alt={card.label}
                      className="w-full h-full object-cover object-[50%_20%] transition-transform duration-300 group-hover:scale-[1.03]"
                      fallbackTitle={card.label}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#11261B]/85 via-[#11261B]/20 to-transparent" />
                    <div className="absolute bottom-0 inset-x-0 p-5 text-white flex items-end justify-between gap-3">
                      <div>
                        <p className="font-display text-3xl font-bold leading-none">{card.label}</p>
                        <p className="text-xs sm:text-sm text-white/90 mt-1.5 leading-snug">{card.desc}</p>
                      </div>
                      <span
                        className={`w-7 h-7 rounded-full border shrink-0 flex items-center justify-center transition-colors ${
                          selected
                            ? 'bg-[#1B7A43] border-[#1B7A43] text-white'
                            : 'bg-black/25 border-white/60 text-transparent'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          {renderError('gender')}
        </div>
      );
      break;

    case 2:
      kicker = `Etapa 2 de ${TOTAL_STEPS} · Personalização`;
      title = 'Qual é o seu nome?';
      subtitle = 'Vamos usar seu nome para personalizar o seu diagnóstico e o plano de 21 dias no final.';
      content = (
        <div className="bg-white border border-[#D6DFD2] rounded-2xl p-5 sm:p-7">
          <label htmlFor="userName" className="block text-sm font-semibold text-[#11261B] mb-2">
            Seu primeiro nome (ou nome completo)
          </label>
          <input
            id="userName"
            type="text"
            autoComplete="given-name"
            placeholder="Ex: Maria, Rafael..."
            value={answers.name}
            onChange={(e) => {
              onUpdateAnswers({ name: e.target.value });
              setErrors((prev) => ({ ...prev, name: '' }));
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleNext();
              }
            }}
            className="w-full px-4 py-3.5 text-lg font-medium text-[#11261B] bg-[#F6F8F4] border border-[#D6DFD2] rounded-xl focus:outline-none focus:border-[#1B7A43] focus:ring-2 focus:ring-[#1B7A43]/20 transition-colors"
          />
          {firstName && (
            <p className="mt-3 text-sm text-[#1B7A43] font-medium">
              Seu diagnóstico final será personalizado para {firstName}.
            </p>
          )}
          {renderError('name')}
        </div>
      );
      break;

    case 3:
      kicker = `Etapa 3 de ${TOTAL_STEPS} · Idade`;
      title = firstName ? `Quantos anos você tem, ${firstName}?` : 'Quantos anos você tem?';
      subtitle =
        'Seu metabolismo e sua resposta hormonal mudam com a idade. Ajuste a barra ou clique no número para digitar.';
      content = (
        <div className="bg-white border border-[#D6DFD2] rounded-2xl p-5 sm:p-7 space-y-4">
          <BodyMeasurePicker
            id="userAge"
            label="Sua idade"
            unit="anos"
            value={answers.age}
            min={14}
            max={90}
            step={1}
            fallbackValue={32}
            ticks={[18, 30, 42, 54, 68, 80]}
            onChange={(nextRaw) => {
              onUpdateAnswers({ age: nextRaw });
              setErrors((prev) => ({ ...prev, age: '' }));
            }}
            onEnter={handleNext}
          />
          {renderError('age')}
        </div>
      );
      break;

    case 4: {
      kicker = `Etapa 4 de ${TOTAL_STEPS} · Medidas atuais`;
      title = 'Sem mentir para a balança: qual é o seu peso e altura hoje?';
      subtitle =
        'Arraste as barras, use os botões − e + ou clique no número para digitar. Seu IMC e sua meta de água atualizam na hora.';
      const bmiPinPercent = liveBmi
        ? Math.min(Math.max(((liveBmi.value - 15) / 25) * 100, 2), 98)
        : 0;
      content = (
        <div className="bg-white border border-[#D6DFD2] rounded-2xl p-5 sm:p-7 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <BodyMeasurePicker
                id="weightKg"
                label="Peso atual"
                unit="kg"
                value={answers.weightKg}
                min={35}
                max={200}
                step={0.5}
                fallbackValue={answers.gender === 'homem' ? 88 : 72}
                ticks={[45, 70, 95, 120, 150, 180]}
                onChange={(nextRaw) => {
                  onUpdateAnswers({ weightKg: nextRaw });
                  setErrors((prev) => ({ ...prev, weightKg: '' }));
                }}
                onEnter={handleNext}
              />
              {renderError('weightKg')}
            </div>

            <div>
              <BodyMeasurePicker
                id="heightCm"
                label="Altura"
                unit="cm"
                value={answers.heightCm}
                min={130}
                max={220}
                step={1}
                fallbackValue={answers.gender === 'homem' ? 176 : 164}
                formatSecondary={(cm) => `${(cm / 100).toFixed(2).replace('.', ',')} m`}
                ticks={[140, 155, 170, 185, 200, 215]}
                onChange={(nextRaw) => {
                  onUpdateAnswers({ heightCm: nextRaw });
                  setErrors((prev) => ({ ...prev, heightCm: '' }));
                }}
                onEnter={handleNext}
              />
              {renderError('heightCm')}
            </div>
          </div>

          {liveBmi ? (
            <div className="bg-[#EDF2EA] border border-[#D6DFD2] rounded-xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#495D51]">Leitura imediata do seu IMC</p>
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 mt-0.5">
                    <span className="font-display text-4xl font-bold text-[#11261B] tabular-nums leading-none">
                      {formatKg(liveBmi.value)}
                    </span>
                    <span className="text-sm font-semibold text-[#C44012]">{liveBmi.label}</span>
                  </div>
                </div>
                {liveWater !== null && (
                  <div className="sm:text-right shrink-0">
                    <p className="text-xs text-[#495D51]">Base de água diária</p>
                    <p className="font-display text-3xl font-bold text-[#1B7A43] tabular-nums leading-none mt-0.5">
                      {formatLiters(liveWater)} L/dia
                    </p>
                  </div>
                )}
              </div>

              {/* Dynamic IMC scale bar */}
              <div>
                <div className="relative h-3 rounded-full overflow-visible flex">
                  <div className="h-full w-[14%] bg-[#6FA3C7] rounded-l-full" />
                  <div className="h-full w-[26%] bg-[#1B7A43]" />
                  <div className="h-full w-[20%] bg-[#D9822B]" />
                  <div className="h-full w-[40%] bg-[#C44012] rounded-r-full" />
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white border-[3px] border-[#11261B] shadow-md transition-all duration-150 ease-out"
                    style={{ left: `${bmiPinPercent}%` }}
                  />
                </div>
                <div className="flex justify-between text-[11px] font-medium text-[#495D51] mt-2 tabular-nums">
                  <span>Abaixo</span>
                  <span>Adequado</span>
                  <span>Sobrepeso</span>
                  <span>Obesidade</span>
                </div>
              </div>

              <p className="text-sm text-[#495D51] leading-relaxed">{liveBmi.message}</p>
            </div>
          ) : (
            <p className="text-xs text-[#495D51] pt-3 border-t border-[#EDF2EA]">
              Ajuste peso em quilos e altura em centímetros para ver seu IMC e meta de água na hora.
            </p>
          )}
        </div>
      );
      break;
    }

    case 5:
      kicker = `Etapa 5 de ${TOTAL_STEPS} · Seus objetivos`;
      title = 'O que você quer resolver de uma vez por todas nos próximos 21 dias?';
      subtitle = 'Marque todos os objetivos que fazem sentido para você agora. Seu plano vai atacar cada um deles.';
      content = (
        <div>
          {renderMultiChoiceList('goals', GOAL_OPTIONS, answers.goals)}
          {renderError('goals')}
        </div>
      );
      break;

    case 6:
      kicker = `Etapa 6 de ${TOTAL_STEPS} · Estilo de vida`;
      title = 'Como é a sua rotina de movimento hoje?';
      subtitle = 'Sem julgamento — precisamos da verdade para ajustar sua meta de água e o ritmo de queima.';
      content = (
        <div>
          {renderChoiceList('lifestyle', LIFESTYLE_OPTIONS, answers.lifestyle)}
          {renderError('lifestyle')}
        </div>
      );
      break;

    case 7:
      kicker = `Etapa 7 de ${TOTAL_STEPS} · Rotina de sono`;
      title = 'Quantas horas você dorme por dia?';
      subtitle =
        'Dormir pouco desregula os hormônios da fome e aumenta a compulsão por carboidratos no dia seguinte.';
      content = (
        <div>
          {renderChoiceList('sleepHours', SLEEP_OPTIONS, answers.sleepHours)}
          {renderError('sleepHours')}
        </div>
      );
      break;

    case 8:
      kicker = `Etapa 8 de ${TOTAL_STEPS} · Ritmo intestinal`;
      title = 'Com que frequência você vai ao banheiro fazer cocô?';
      subtitle =
        'O intestino preso acumula volume abdominal e trava o desinchaço. Isso ajuda a calibrar a dose de chia e água.';
      content = (
        <div>
          {renderChoiceList('bowelFrequency', BOWEL_FREQUENCY_OPTIONS, answers.bowelFrequency)}
          {renderError('bowelFrequency')}
        </div>
      );
      break;

    case 9:
      kicker = `Etapa 9 de ${TOTAL_STEPS} · Hidratação real`;
      title = 'Quanta água pura você realmente bebe por dia?';
      subtitle =
        liveWater !== null
          ? `Para o seu peso, seu corpo precisa de cerca de ${formatLiters(liveWater)} L por dia para a chia formar o gel que trava a fome.`
          : 'Café, suco e refrigerante não contam. Sem água suficiente, a chia não gera saciedade nem desincha.';
      content = (
        <div>
          {renderChoiceList('waterIntake', WATER_OPTIONS, answers.waterIntake)}
          {renderError('waterIntake')}
        </div>
      );
      break;

    case 10:
      kicker = `Etapa 10 de ${TOTAL_STEPS} · Seus maiores sabotadores`;
      title = 'O que mais derruba o seu emagrecimento hoje?';
      subtitle = 'Seja honesto consigo mesmo e marque tudo o que costuma te travar no dia a dia.';
      content = (
        <div>
          {renderMultiChoiceList('sabotadores', SABOTADOR_OPTIONS, answers.sabotadores)}
          {renderError('sabotadores')}
        </div>
      );
      break;

    case 11:
      kicker = `Etapa 11 de ${TOTAL_STEPS} · Histórico`;
      title = 'Quais dessas frases resumem melhor o que você já tentou?';
      subtitle = `Você está ${tiredWord} de começar e parar? Marque todas as situações com que você se identifica.`;
      content = (
        <div>
          {renderMultiChoiceList('histories', HISTORY_OPTIONS, answers.histories)}
          {renderError('histories')}
        </div>
      );
      break;

    case 12:
      kicker = `Etapa 12 de ${TOTAL_STEPS} · Inchaço e energia`;
      title = 'Com que frequência você termina o dia com a barriga estufada e sem energia?';
      subtitle = 'Retenção crônica esconde resultados e drena sua disposição logo depois do almoço.';
      content = (
        <div>
          {renderChoiceList('bloating', BLOATING_OPTIONS, answers.bloating)}
          {renderError('bloating')}
        </div>
      );
      break;

    case 13:
      kicker = `Etapa 13 de ${TOTAL_STEPS} · Conhecimento do método`;
      title = 'Você já ouviu falar sobre o Desafio 21 Dias com Chia?';
      subtitle = 'Queremos adaptar a explicação e o nível de detalhe do seu protocolo para o ponto exato onde você está.';
      content = (
        <div>
          {renderChoiceList('chiaAwareness', CHIA_AWARENESS_OPTIONS, answers.chiaAwareness)}
          {renderError('chiaAwareness')}
        </div>
      );
      break;

    case 14: {
      kicker = `Etapa ${TOTAL_STEPS} de ${TOTAL_STEPS} · Meta e compromisso final`;
      title = firstName
        ? `Último passo, ${firstName}: quanto quer eliminar e quão ${genderWord} você está?`
        : `Último passo: quanto quer eliminar e quão ${genderWord} você está?`;
      subtitle =
        hasValidMetrics
          ? `Seu peso atual é ${formatKg(parsedWeight)} kg. Ajuste a barra abaixo desse valor e sele seu compromisso pelos próximos 21 dias.`
          : 'Defina sua meta de peso e seu nível de compromisso pelos próximos 21 dias.';

      const hasCurrentWeight = Number.isFinite(parsedWeight) && parsedWeight >= 36;
      const targetMin = hasCurrentWeight ? Math.max(35, Math.floor(parsedWeight - 50)) : 40;
      const targetMax = hasCurrentWeight
        ? Math.max(targetMin + 1, Math.floor((parsedWeight - 0.5) * 2) / 2)
        : 150;
      const targetFallback = hasCurrentWeight
        ? Math.min(targetMax, Math.max(targetMin, Math.round(parsedWeight - 7)))
        : 68;
      const tickCount = 5;
      const rawTicks = Array.from({ length: tickCount }, (_, i) =>
        i === tickCount - 1
          ? Math.floor(targetMax)
          : Math.round(targetMin + ((targetMax - targetMin) * i) / (tickCount - 1))
      );
      const targetTicks = Array.from(new Set(rawTicks)).sort((a, b) => a - b);

      const parsedTarget = parseNumericInput(answers.targetWeightKg);
      const hasValidTarget =
        Number.isFinite(parsedTarget) &&
        parsedTarget >= targetMin &&
        (!hasCurrentWeight || parsedTarget < parsedWeight);
      const targetBmi =
        hasValidTarget && Number.isFinite(parsedHeight) && parsedHeight >= 130
          ? classifyBMI(calculateBMI(parsedTarget, parsedHeight))
          : null;

      content = (
        <div className="space-y-6">
          <div className="bg-white border border-[#D6DFD2] rounded-2xl p-5 sm:p-6 space-y-4">
            <BodyMeasurePicker
              id="targetWeightKg"
              label="Qual peso você quer alcançar?"
              unit="kg"
              value={answers.targetWeightKg}
              min={targetMin}
              max={targetMax}
              step={0.5}
              fallbackValue={targetFallback}
              ticks={targetTicks}
              onChange={(nextRaw) => {
                onUpdateAnswers({ targetWeightKg: nextRaw });
                setErrors((prev) => ({ ...prev, targetWeightKg: '' }));
              }}
              onEnter={handleNext}
            />

            {hasValidTarget && hasCurrentWeight && (
              <div className="bg-[#EDF2EA] border border-[#D6DFD2] rounded-xl px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <p className="text-sm font-semibold text-[#11261B] tabular-nums">
                  Meta total:{' '}
                  <span className="text-[#1B7A43]">
                    eliminar {formatKg(parsedWeight - parsedTarget)} kg
                  </span>
                </p>
                {targetBmi && (
                  <p className="text-xs sm:text-sm text-[#495D51] tabular-nums">
                    IMC alvo:{' '}
                    <strong className="text-[#11261B]">{formatKg(targetBmi.value)}</strong>{' '}
                    ({targetBmi.label.split('—')[0].trim()})
                  </p>
                )}
              </div>
            )}
            {renderError('targetWeightKg')}
          </div>

          <div>
            <p className="text-sm font-semibold text-[#11261B] mb-3">Qual é o seu nível de comprometimento?</p>
            {renderChoiceList('commitment', COMMITMENT_OPTIONS, answers.commitment)}
            {renderError('commitment')}
          </div>
        </div>
      );
      break;
    }

    default:
      break;
  }

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div key={step} className="animate-step-enter">
        <div className="flex items-center justify-between gap-4 text-xs sm:text-sm text-[#495D51] mb-3 tabular-nums">
          <span className="font-semibold text-[#1B7A43]">{kicker}</span>
          <span>{percent}% concluído</span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#11261B] leading-[1.04] mb-3">
          {title}
        </h1>
        <p className="text-sm sm:text-base text-[#495D51] leading-relaxed mb-7 max-w-2xl">{subtitle}</p>

        {content}

        <div className="mt-8 pt-6 border-t border-[#D6DFD2] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 1}
            className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#495D51] hover:text-[#11261B] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Voltar</span>
          </button>

          {showPrimaryContinue && (
            <button
              type="button"
              onClick={handleNext}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white rounded-md transition-colors cursor-pointer min-h-[48px] whitespace-nowrap ${
                step === TOTAL_STEPS
                  ? 'bg-[#C44012] hover:bg-[#A3330C]'
                  : 'bg-[#1B7A43] hover:bg-[#145F33]'
              }`}
            >
              <span>{step === TOTAL_STEPS ? 'Gerar meu diagnóstico de 21 dias' : 'Próxima etapa'}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
