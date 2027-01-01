import { ArrowRight, CalendarCheck, Check, ShieldCheck, Stethoscope, Users } from 'lucide-react';
import {
  formatKg,
  formatLiters,
  type DiagnosisResult,
  type LeadSubmission,
} from '../utils/quizLogic';
import { ProjectionChart } from './ProjectionChart';

interface ResultsViewProps {
  diagnosis: DiagnosisResult;
  lead: LeadSubmission | null;
  onSubmitLead: (lead: LeadSubmission) => void;
  onReset: () => void;
}

const CHECKOUT_URL = 'https://ggcheckout.app/checkout/v2/IY5kTS35vRReDFOtAFEhLq';

export function ResultsView({ diagnosis }: ResultsViewProps) {

  return (
    <main className="animate-step-enter">
      {/* Direct Personalized Diagnosis Hero */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 pb-10 lg:pt-14">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-medium text-[#1B7A43] mb-3">
            Diagnóstico concluído
            {diagnosis.firstName ? ` · ${diagnosis.firstName}` : ''} ·{' '}
            {diagnosis.gender === 'homem' ? 'Homem' : 'Mulher'}
            {diagnosis.age ? ` · ${diagnosis.age} anos` : ''} · {formatKg(diagnosis.currentWeight)} kg →{' '}
            {formatKg(diagnosis.targetWeight)} kg
          </p>
          <h1
            className="font-display font-bold tracking-tight text-[#11261B] leading-[1.02] mb-4"
            style={{ fontSize: 'clamp(2.4rem, 4.4vw, 3.9rem)' }}
          >
            {diagnosis.headline}
          </h1>
          <p className="text-base sm:text-lg text-[#495D51] leading-relaxed mb-7">{diagnosis.subheadline}</p>

          <div>
            <a
              href="#liberar-protocolo"
              onClick={(e) => {
                const target = document.getElementById('liberar-protocolo');
                if (target) {
                  e.preventDefault();
                  target.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
              }}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-semibold text-white bg-[#C44012] hover:bg-[#A3330C] rounded-md transition-colors cursor-pointer min-h-[52px]"
            >
              <span>Liberar Desafio 21 Dias com Chia</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 4-column Personal Metrics Strip */}
        <div className="mt-10 pt-7 border-t border-[#D6DFD2] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="text-xs font-medium text-[#495D51]">Seu IMC atual</p>
            <p className="font-display text-3xl sm:text-4xl font-bold text-[#11261B] tabular-nums mt-1">
              {formatKg(diagnosis.bmi.value)}
            </p>
            <p className="text-xs text-[#C44012] font-semibold mt-1">{diagnosis.bmi.label}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#495D51]">Meta total</p>
            <p className="font-display text-3xl sm:text-4xl font-bold text-[#11261B] tabular-nums mt-1">
              -{formatKg(diagnosis.totalToLose)} kg
            </p>
            <p className="text-xs text-[#495D51] mt-1">Alvo: {formatKg(diagnosis.targetWeight)} kg</p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#495D51]">Água ideal por dia</p>
            <p className="font-display text-3xl sm:text-4xl font-bold text-[#1B7A43] tabular-nums mt-1">
              {formatLiters(diagnosis.dailyWaterTargetLiters)} L
            </p>
            <p className="text-xs text-[#495D51] mt-1">Dose calibrada para seu peso</p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#495D51]">Déficit hídrico atual</p>
            <p className="font-display text-3xl sm:text-4xl font-bold text-[#C44012] tabular-nums mt-1">
              {diagnosis.waterDeficitLiters > 0 ? `-${formatLiters(diagnosis.waterDeficitLiters)} L` : 'Em dia'}
            </p>
            <p className="text-xs text-[#495D51] mt-1">
              Consumo atual: {formatLiters(diagnosis.currentWaterEstimateLiters)} L/dia
            </p>
          </div>
        </div>
      </section>

      {/* Clean Full-Focus Projection Chart */}
      <section id="projecao" className="scroll-mt-20 max-w-5xl mx-auto px-4 sm:px-6 pb-12">
        <div className="bg-white border border-[#D6DFD2] rounded-2xl p-6 sm:p-8 flex flex-col gap-5">
          <div>
            <p className="text-xs font-semibold text-[#1B7A43] mb-1">Projeção de 21 dias</p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#11261B] leading-tight">
              21 dias no protocolo vs. continuar tentando no improviso
            </h2>
          </div>
          <ProjectionChart points={diagnosis.projection} targetWeight={diagnosis.targetWeight} />
        </div>
      </section>

      {/* Primary Aggressive Offer Card */}
      <section id="liberar-protocolo" className="scroll-mt-20 max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-[#11261B] text-[#F6F8F4] rounded-2xl p-6 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#7AD39B] mb-2">
            {diagnosis.firstName
              ? `Condição especial para ${diagnosis.firstName} · Vagas com bônus`
              : 'Condição especial · Vagas com bônus'}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.02] mb-3">
            Guia 21 Dias com Chia + Planilha + Bônus
          </h2>
          <p className="text-sm sm:text-base text-[#D3DDD6] leading-relaxed max-w-2xl mb-7">
            {diagnosis.firstName
              ? `${diagnosis.firstName}, pare de tentar ${diagnosis.gender === 'mulher' ? 'sozinha' : 'sozinho'}.`
              : `Pare de tentar ${diagnosis.gender === 'mulher' ? 'sozinha' : 'sozinho'}.`}{' '}
            Você leva o <strong className="text-white">Guia do Desafio 21 Dias com Chia + planilha completa</strong>{' '}
            (personalizado conforme a sua avaliação e enviado no seu{' '}
            <strong className="text-white">WhatsApp e e-mail</strong>), mais comunidade ativa, acompanhamento real e
            uma <strong className="text-white">consulta grátis com nutricionista</strong>.
          </p>

          {/* High-visibility 3-column bonus highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-7">
            <div className="bg-[#1A3828] border border-[#3B7655] rounded-xl p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#1B7A43] text-white shrink-0">
                  <Users className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#7AD39B]">Incluso</span>
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-white leading-tight">
                  Comunidade no WhatsApp
                </h3>
                <p className="text-sm text-[#D8E5DD] mt-1 leading-snug">
                  Mais de <strong className="text-white">500 pessoas ativas</strong> todos os dias.
                </p>
              </div>
            </div>

            <div className="bg-[#1A3828] border border-[#3B7655] rounded-xl p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#1B7A43] text-white shrink-0">
                  <CalendarCheck className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#7AD39B]">21 dias</span>
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-white leading-tight">
                  Acompanhamento completo
                </h3>
                <p className="text-sm text-[#D8E5DD] mt-1 leading-snug">
                  Suporte durante <strong className="text-white">todos os 21 dias</strong> do desafio.
                </p>
              </div>
            </div>

            <div className="bg-[#232D1B] border border-[#C44012] rounded-xl p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#C44012] text-white shrink-0">
                  <Stethoscope className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF9B73]">Bônus grátis</span>
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-white leading-tight">
                  1 consulta grátis com nutricionista
                </h3>
                <p className="text-sm text-[#E5EADF] mt-1 leading-snug">
                  Inclusa <strong className="text-white">sem custo extra</strong> para ajustar seu plano.
                </p>
              </div>
            </div>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-3 text-sm text-[#EDF2EA] mb-8">
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#7AD39B] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong className="text-white">Guia personalizado + planilha</strong> conforme sua avaliação
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#7AD39B] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Envio imediato pelo WhatsApp e e-mail</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#7AD39B] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Meta calibrada ({formatLiters(diagnosis.dailyWaterTargetLiters)} L/dia) ·{' '}
                {diagnosis.selectedGoalsLabels.join(', ')}
              </span>
            </li>
          </ul>

          <div className="pt-7 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-[#7AD39B] mb-1.5">
                Pagamento único · Sem mensalidade · Economize R$ 100,00
              </p>
              <p className="text-sm font-medium text-[#A8B8AE] tabular-nums mb-0.5">
                De <span className="line-through decoration-[#C44012] decoration-2">R$ 129,90</span> por
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-semibold text-[#7AD39B]">R$</span>
                <span className="font-display text-5xl sm:text-6xl font-bold text-white tabular-nums leading-none">
                  29,90
                </span>
              </div>
              <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-[#D3DDD6]">
                <ShieldCheck className="w-4 h-4 text-[#7AD39B] shrink-0" aria-hidden="true" />
                <span>Envio no WhatsApp e e-mail · Garantia de 7 dias</span>
              </p>
            </div>

            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-4 px-8 text-base font-semibold text-white bg-[#C44012] hover:bg-[#A3330C] rounded-md transition-colors cursor-pointer min-h-[56px] whitespace-nowrap shrink-0"
            >
              <span>Liberar Desafio 21 Dias com Chia</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
