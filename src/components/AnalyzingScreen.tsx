import { useEffect, useState } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { extractFirstName, type QuizAnswers } from '../utils/quizLogic';

interface AnalyzingScreenProps {
  answers: QuizAnswers;
  onComplete: () => void;
}

const TOTAL_DURATION_MS = 7000;

export function AnalyzingScreen({ answers, onComplete }: AnalyzingScreenProps) {
  const [progress, setProgress] = useState(0);
  const firstName = extractFirstName(answers.name);
  const ageSuffix = answers.age.trim() ? ` (${answers.age.trim()} anos)` : '';

  const steps = [
    `Calculando seu IMC atual (${answers.weightKg || '--'} kg / ${answers.heightCm || '--'} cm)`,
    `Avaliando seu sono e ritmo intestinal${ageSuffix}`,
    'Medindo seu déficit diário de água e retenção',
    'Ajustando a dose exata de chia hidratada para o seu objetivo',
    firstName
      ? `Finalizando o guia personalizado de ${firstName} para os 21 dias`
      : 'Finalizando seu guia personalizado para os 21 dias',
  ];

  useEffect(() => {
    const startTime = performance.now();
    let frameId = 0;
    let completeTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / TOTAL_DURATION_MS, 1);
      setProgress(Math.round(ratio * 100));

      if (ratio < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        completeTimer = window.setTimeout(() => {
          onComplete();
        }, 350);
      }
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const activeStage = Math.min(
    steps.length - 1,
    Math.floor((progress / 100) * steps.length)
  );
  const isFinished = progress >= 100;

  return (
    <main className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl bg-white border border-[#D6DFD2] rounded-xl p-6 sm:p-10 animate-step-enter">
        <div className="flex items-center justify-between gap-4 mb-2">
          <p className="text-xs font-medium text-[#1B7A43]">
            Análise personalizada{firstName ? ` · ${firstName}` : ''} ·{' '}
            {answers.gender === 'homem' ? 'Perfil masculino' : 'Perfil feminino'}
          </p>
          <span className="text-xs font-bold text-[#11261B] tabular-nums">{progress}%</span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#11261B] mb-3">
          {firstName
            ? `Criando o guia personalizado de ${firstName}...`
            : 'Criando seu guia personalizado de 21 dias...'}
        </h1>
        <p className="text-sm sm:text-base text-[#495D51] mb-6">
          Aguarde alguns segundos. Estamos cruzando suas respostas para montar sua rotina exata de água, horários e
          doses de chia.
        </p>

        <div
          className="h-2.5 w-full bg-[#E1E8DD] rounded-full overflow-hidden mb-7"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progresso da criação do guia personalizado"
        >
          <div
            className="h-full bg-[#1B7A43] rounded-full transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <ul className="space-y-4 mb-8" aria-live="polite">
          {steps.map((label, idx) => {
            const done = isFinished || idx < activeStage;
            const current = !isFinished && idx === activeStage;
            return (
              <li
                key={label}
                className={`flex items-center gap-3 text-sm sm:text-base transition-all duration-300 ${
                  done || current ? 'text-[#11261B] opacity-100 font-medium' : 'text-[#738479] opacity-50'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                    done
                      ? 'bg-[#1B7A43] border-[#1B7A43] text-white'
                      : current
                      ? 'bg-[#EDF5F0] border-[#1B7A43] text-[#1B7A43]'
                      : 'bg-white border-[#D6DFD2] text-transparent'
                  }`}
                >
                  {done ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : current ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </span>
                <span>{label}</span>
              </li>
            );
          })}
        </ul>

        <div className="w-full py-3.5 px-6 text-sm font-semibold text-[#495D51] bg-[#EDF2EA] border border-[#D6DFD2] rounded-md flex items-center justify-center gap-2 min-h-[48px]">
          {isFinished ? (
            <>
              <Check className="w-4 h-4 text-[#1B7A43] shrink-0" aria-hidden="true" />
              <span className="text-[#11261B]">Guia pronto! Abrindo seu diagnóstico...</span>
            </>
          ) : (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-[#1B7A43] shrink-0" aria-hidden="true" />
              <span>Montando seu guia personalizado...</span>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
