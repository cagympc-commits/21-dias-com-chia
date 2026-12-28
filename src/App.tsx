import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnalyzingScreen } from './components/AnalyzingScreen';
import { BrandTitle, Header } from './components/Header';
import { LandingHero } from './components/LandingHero';
import { QuizFlow } from './components/QuizFlow';
import { ResultsView } from './components/ResultsView';
import {
  buildDiagnosis,
  clearQuizState,
  INITIAL_ANSWERS,
  loadSavedState,
  saveQuizState,
  TOTAL_STEPS,
  type Gender,
  type LeadSubmission,
  type QuizAnswers,
} from './utils/quizLogic';

type ViewMode = 'landing' | 'quiz' | 'analyzing' | 'results';

function resolveInitialState(): {
  view: ViewMode;
  step: number;
  answers: QuizAnswers;
  lead: LeadSubmission | null;
} {
  const params = new URLSearchParams(window.location.search);
  const autostart = params.get('autostart') === '1';
  const saved = loadSavedState();

  if (saved) {
    return {
      view: autostart ? 'quiz' : saved.view,
      step: Math.min(Math.max(saved.step || 1, 1), TOTAL_STEPS),
      answers: { ...INITIAL_ANSWERS, ...saved.answers },
      lead: saved.lead ?? null,
    };
  }

  return {
    view: autostart ? 'quiz' : 'landing',
    step: 1,
    answers: { ...INITIAL_ANSWERS },
    lead: null,
  };
}

export default function App() {
  const initial = useMemo(() => resolveInitialState(), []);
  const [view, setView] = useState<ViewMode>(initial.view);
  const [step, setStep] = useState<number>(initial.step);
  const [answers, setAnswers] = useState<QuizAnswers>(initial.answers);
  const [lead, setLead] = useState<LeadSubmission | null>(initial.lead);

  useEffect(() => {
    if (view === 'analyzing') return;
    saveQuizState({
      view,
      step,
      answers,
      lead,
    });
  }, [view, step, answers, lead]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [view, step]);

  const handleStartQuiz = useCallback((presetGender?: Gender) => {
    if (presetGender) {
      setAnswers((prev) => ({ ...prev, gender: presetGender }));
      setStep(2);
    } else {
      setStep(1);
    }
    setView('quiz');
  }, []);

  const handleUpdateAnswers = useCallback((patch: Partial<QuizAnswers>) => {
    setAnswers((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleReset = useCallback(() => {
    clearQuizState();
    setAnswers({ ...INITIAL_ANSWERS });
    setLead(null);
    setStep(1);
    setView('quiz');
  }, []);

  const handleGoHome = useCallback(() => {
    setView('landing');
  }, []);

  const handleFinishQuiz = useCallback(() => {
    setView('analyzing');
  }, []);

  const handleAnalysisComplete = useCallback(() => {
    setView('results');
  }, []);

  const handleLeadSubmit = useCallback((submitted: LeadSubmission) => {
    setLead(submitted);
  }, []);

  const diagnosis = useMemo(() => buildDiagnosis(answers), [answers]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F4] text-[#11261B]">
      <Header
        view={view}
        step={step}
        onStartQuiz={() => handleStartQuiz()}
        onReset={handleReset}
        onGoHome={handleGoHome}
      />

      <div className="flex-1">
        {view === 'landing' && <LandingHero onStartQuiz={handleStartQuiz} />}

        {view === 'quiz' && (
          <QuizFlow
            step={step}
            answers={answers}
            onUpdateAnswers={handleUpdateAnswers}
            onStepChange={setStep}
            onFinishQuiz={handleFinishQuiz}
          />
        )}

        {view === 'analyzing' && <AnalyzingScreen answers={answers} onComplete={handleAnalysisComplete} />}

        {view === 'results' && (
          <ResultsView
            diagnosis={diagnosis}
            lead={lead}
            onSubmitLead={handleLeadSubmit}
            onReset={handleReset}
          />
        )}
      </div>

      <footer className="border-t border-[#D6DFD2] bg-[#EDF2EA] py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#495D51]">
          <BrandTitle compact />
          <p>© 2026 21 Dias com Chia. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
