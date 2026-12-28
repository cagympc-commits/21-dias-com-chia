import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import type { QuizAnswers } from '../utils/quizLogic';

interface AnalyzingScreenProps {
  answers: QuizAnswers;
  onComplete: () => void;
}

export function AnalyzingScreen({ answers, onComplete }: AnalyzingScreenProps) {
  const [stage, setStage] = useState(0);

  const steps = [
    `Calculando seu IMC atual (${answers.weightKg || '--'} kg / ${answers.heightCm || '--'} cm)`,
    'Medindo déficit diário de hidratação e retenção',
    'Ajustando dose de chia hidratada para o seu objetivo',
    'Montando projeção agressiva dos próximos 21 dias',
  ];

  useEffect(() => {
    const t1 = window.setTimeout(() => setStage(1), 400);
    const t2 = window.setTimeout(() => setStage(2), 850);
    const t3 = window.setTimeout(() => setStage(3), 1300);
    const t4 = window.setTimeout(() => onComplete(), 1850);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <main className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl bg-white border border-[#D6DFD2] rounded-xl p-6 sm:p-10 animate-step-enter">
        <p className="text-xs font-medium text-[#1B7A43] mb-2">
          Análise personalizada · {answers.gender === 'homem' ? 'Perfil masculino' : 'Perfil feminino'}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#11261B] mb-3">
          Cruzando seus dados para montar seu plano de 21 dias
        </h1>
        <p className="text-sm sm:text-base text-[#495D51] mb-8">
          Aguarde um instante. Estamos identificando o principal freio do seu emagrecimento e calculando sua meta diária
          de água e chia.
        </p>

        <ul className="space-y-4 mb-8" aria-live="polite">
          {steps.map((label, idx) => {
            const done = idx <= stage;
            return (
              <li
                key={label}
                className={`flex items-center gap-3 text-sm sm:text-base transition-opacity duration-200 ${
                  done ? 'text-[#11261B] opacity-100 font-medium' : 'text-[#738479] opacity-55'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                    done
                      ? 'bg-[#1B7A43] border-[#1B7A43] text-white'
                      : 'bg-white border-[#D6DFD2] text-transparent'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span>{label}</span>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={onComplete}
          className="w-full py-3.5 px-6 text-sm font-semibold text-white bg-[#C44012] hover:bg-[#A3330C] rounded-md transition-colors cursor-pointer min-h-[48px]"
        >
          Ver meu diagnóstico agora
        </button>
      </div>
    </main>
  );
}
