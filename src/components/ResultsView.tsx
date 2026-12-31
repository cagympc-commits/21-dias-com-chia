import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, ShieldCheck } from 'lucide-react';
import { ASSETS, FAQ_ITEMS, PHASE_BREAKDOWN } from '../data/quizSteps';
import {
  formatKg,
  formatLiters,
  type DiagnosisResult,
  type LeadSubmission,
} from '../utils/quizLogic';
import { ProjectionChart } from './ProjectionChart';
import { ResilientImage } from './ResilientImage';

interface ResultsViewProps {
  diagnosis: DiagnosisResult;
  lead: LeadSubmission | null;
  onSubmitLead: (lead: LeadSubmission) => void;
  onReset: () => void;
}

const CHECKOUT_URL = 'https://ggcheckout.app/checkout/v2/IY5kTS35vRReDFOtAFEhLq';

export function ResultsView({ diagnosis }: ResultsViewProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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

      {/* High-Visibility Preview of What the User Receives */}
      <section id="seu-ritual" className="scroll-mt-20 max-w-5xl mx-auto px-4 sm:px-6 pb-12">
        <div className="bg-[#EDF2EA] border-2 border-[#C7D6C1] rounded-2xl p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-7 border-b border-[#C8D4C2]">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1B7A43] mb-2">
                <span>
                  {diagnosis.firstName
                    ? `Prévia do que ${diagnosis.firstName} vai receber`
                    : 'Prévia do que você vai receber'}
                </span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#11261B] leading-[1.04]">
                Veja uma amostra do seu Guia 21 Dias com Chia
              </h2>
              <p className="text-sm sm:text-base text-[#3A4C41] mt-2 leading-relaxed">
                Abaixo está a prévia da rotina diária e das 3 fases que chegam completas no seu WhatsApp e e-mail junto
                com a planilha de acompanhamento.
              </p>
            </div>
            <span className="inline-flex items-center self-start md:self-auto px-3 py-1.5 rounded-md bg-white border border-[#C7D6C1] text-xs font-bold text-[#11261B] whitespace-nowrap shrink-0">
              Amostra do guia + planilha
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
            {/* Left: 3 crisp white dose preview cards */}
            <div className="lg:col-span-5 flex flex-col gap-3.5">
              {[
                { num: '01', title: 'Manhã', copy: diagnosis.dailyChiaProtocol.morning },
                { num: '02', title: 'Antes do almoço', copy: diagnosis.dailyChiaProtocol.preLunch },
                { num: '03', title: 'Fim de tarde ou noite', copy: diagnosis.dailyChiaProtocol.evening },
              ].map((dose) => (
                <div
                  key={dose.num}
                  className="bg-white border border-[#D2DCCD] rounded-xl p-4 sm:p-5 flex items-start gap-3.5 flex-1"
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#1B7A43] text-white font-display text-lg font-bold leading-none shrink-0 mt-0.5 tabular-nums">
                    {dose.num}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#11261B] mb-1">{dose.title}</p>
                    <p className="text-sm text-[#3A4C41] leading-relaxed">{dose.copy}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Visual meal preview */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="rounded-xl overflow-hidden border border-[#C7D6C1] bg-[#DCE4D8] aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[280px]">
                <ResilientImage
                  src={ASSETS.protocolMeal}
                  alt="Tigela de chia hidratada com kiwi e hortelã ao lado de jarra de água com limão"
                  className="w-full h-full object-cover"
                  fallbackTitle="Prévia do ritual diário com chia"
                />
              </div>
            </div>
          </div>

          {/* 3 crisp white phase preview cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            {PHASE_BREAKDOWN.map((phase) => (
              <div
                key={phase.period}
                className="bg-white border border-[#D2DCCD] rounded-xl p-5 flex flex-col"
              >
                <p className="text-xs font-bold text-[#1B7A43] uppercase tracking-wide tabular-nums mb-1.5">
                  {phase.period}
                </p>
                <h3 className="font-display text-xl font-bold text-[#11261B] leading-tight mb-2">{phase.title}</h3>
                <p className="text-sm text-[#3A4C41] leading-relaxed">{phase.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-[#C8D4C2] flex justify-end">
            <a
              href="#liberar-protocolo"
              onClick={(e) => {
                const target = document.getElementById('liberar-protocolo');
                if (target) {
                  e.preventDefault();
                  target.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1B7A43] hover:bg-[#145F33] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Ver como liberar agora</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Primary Aggressive Offer Card */}
      <section id="liberar-protocolo" className="scroll-mt-20 max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-[#11261B] text-[#F6F8F4] rounded-2xl p-6 sm:p-10">
          <p className="text-xs font-semibold text-[#7AD39B] mb-2">
            {diagnosis.firstName
              ? `Guia personalizado de ${diagnosis.firstName} · Pronto para envio`
              : 'Guia personalizado · Pronto para envio'}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.02] mb-3">
            Guia do Desafio 21 Dias com Chia + Planilha
          </h2>
          <p className="text-sm sm:text-base text-[#D3DDD6] leading-relaxed max-w-2xl mb-7">
            {diagnosis.firstName ? `${diagnosis.firstName}, pare de adiar.` : 'Pare de adiar.'} Você vai receber o{' '}
            <strong className="text-white">Guia do Desafio 21 Dias com Chia + planilha completa</strong>, enviados
            direto no seu <strong className="text-white">WhatsApp e no seu e-mail</strong>. Cada guia é montado de
            forma personalizada conforme a sua avaliação.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm text-[#EDF2EA] mb-8">
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#7AD39B] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Guia personalizado + planilha de acompanhamento de 21 dias</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#7AD39B] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Envio imediato pelo WhatsApp e pelo e-mail</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#7AD39B] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Meta diária calibrada: {formatLiters(diagnosis.dailyWaterTargetLiters)} L de água</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#7AD39B] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Foco direto em: {diagnosis.selectedGoalsLabels.join(', ')}</span>
            </li>
          </ul>

          <div className="pt-7 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-[#D3DDD6] mb-1">Pagamento único · Sem mensalidade</p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-semibold text-[#7AD39B]">R$</span>
                <span className="font-display text-5xl sm:text-6xl font-bold text-white tabular-nums leading-none">
                  27,90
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

      {/* FAQ Accordion */}
      <section id="duvidas-resultado" className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#11261B] mb-6">Perguntas diretas</h2>
        <div className="divide-y divide-[#D6DFD2] border-t border-b border-[#D6DFD2]">
          {FAQ_ITEMS.map((item, idx) => {
            const expanded = openFaq === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpenFaq(expanded ? null : idx)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer min-h-[56px]"
                >
                  <span className="text-base font-semibold text-[#11261B]">{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#495D51] shrink-0 transition-transform duration-200 ${
                      expanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {expanded && <p className="pb-5 text-sm sm:text-base text-[#495D51] leading-relaxed">{item.answer}</p>}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
