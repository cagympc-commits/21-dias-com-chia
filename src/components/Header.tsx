import { RotateCcw, Sprout } from 'lucide-react';
import { TOTAL_STEPS } from '../utils/quizLogic';

interface BrandTitleProps {
  compact?: boolean;
}

export function BrandTitle({ compact = false }: BrandTitleProps) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0">
      <span
        aria-hidden="true"
        className={`inline-flex items-center justify-center rounded-md bg-[#1B7A43] text-white shrink-0 ${
          compact ? 'w-6 h-6' : 'w-7 h-7'
        }`}
      >
        <Sprout className={compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} strokeWidth={2.2} />
      </span>
      <span
        className={`font-display font-bold tracking-tight text-[#11261B] leading-none ${
          compact ? 'text-lg' : 'text-xl sm:text-2xl'
        }`}
      >
        21 Dias com Chia
      </span>
    </span>
  );
}

interface HeaderProps {
  view: 'landing' | 'quiz' | 'analyzing' | 'results';
  step: number;
  onStartQuiz: () => void;
  onReset: () => void;
  onGoHome: () => void;
}

export function Header({ view, step, onStartQuiz, onReset, onGoHome }: HeaderProps) {
  if (view === 'quiz' || view === 'analyzing') {
    const progressRatio = Math.min(Math.max(step, 1), TOTAL_STEPS) / TOTAL_STEPS;
    return (
      <header className="sticky top-0 z-30 bg-[#F6F8F4]/95 backdrop-blur-sm border-b border-[#D6DFD2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-8">
          <button
            type="button"
            onClick={onGoHome}
            className="whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BrandTitle />
          </button>

          <span className="text-xs sm:text-sm font-medium text-[#495D51] tabular-nums whitespace-nowrap shrink-0">
            {view === 'analyzing' ? 'Processando respostas' : `Etapa ${step} de ${TOTAL_STEPS}`}
          </span>

          <button
            type="button"
            onClick={onReset}
            aria-label="Recomeçar"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#495D51] hover:text-[#11261B] transition-colors whitespace-nowrap shrink-0 cursor-pointer p-1.5 sm:p-0"
          >
            <RotateCcw className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Recomeçar</span>
          </button>
        </div>
        <div
          className="h-[3px] w-full bg-[#E1E8DD] overflow-hidden"
          role="progressbar"
          aria-valuenow={view === 'analyzing' ? 100 : Math.round(progressRatio * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progresso do quiz"
        >
          <div
            className="h-full w-full bg-[#1B7A43] origin-left transition-transform duration-300 ease-out"
            style={{ transform: `scaleX(${view === 'analyzing' ? 1 : progressRatio})` }}
          />
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-30 bg-[#F6F8F4]/95 backdrop-blur-sm border-b border-[#D6DFD2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#topo"
          onClick={(e) => {
            e.preventDefault();
            onGoHome();
          }}
          className="whitespace-nowrap shrink-0"
        >
          <BrandTitle />
        </a>

        {view === 'landing' ? (
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#495D51]"
          >
            <a href="#como-funciona" className="hover:text-[#11261B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              Como funciona
            </a>
            <a href="#protocolo" className="hover:text-[#11261B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              O protocolo
            </a>
            <a href="#resultados" className="hover:text-[#11261B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              Resultados
            </a>
          </nav>
        ) : (
          <nav
            aria-label="Navegação do diagnóstico"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#495D51]"
          >
            <a href="#projecao" className="hover:text-[#11261B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              Projeção
            </a>
            <a href="#seu-ritual" className="hover:text-[#11261B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              Seu ritual
            </a>
            <a href="#depoimentos" className="hover:text-[#11261B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              Relatos
            </a>
          </nav>
        )}

        {view === 'landing' && (
          <button
            type="button"
            onClick={onStartQuiz}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#1B7A43] hover:bg-[#145F33] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            Fazer o quiz
          </button>
        )}
      </div>
    </header>
  );
}
