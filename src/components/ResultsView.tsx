import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, ShieldCheck } from 'lucide-react';
import { ASSETS, FAQ_ITEMS, PHASE_BREAKDOWN, TESTIMONIALS } from '../data/quizSteps';
import {
  formatKg,
  formatLiters,
  type DiagnosisResult,
  type LeadSubmission,
} from '../utils/quizLogic';
import { ProjectionChart } from './ProjectionChart';
import { ResilientImage } from './ResilientImage';
import { SocialProofMarquee } from './SocialProofMarquee';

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
      {/* Aggressive Personalized Diagnosis Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-12 lg:pt-14">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-medium text-[#1B7A43] mb-3">
            Diagnóstico concluído
            {diagnosis.firstName ? ` · ${diagnosis.firstName}` : ''} ·{' '}
            {diagnosis.gender === 'homem' ? 'Homem' : 'Mulher'}
            {diagnosis.age ? ` · ${diagnosis.age} anos` : ''} · {formatKg(diagnosis.currentWeight)} kg →{' '}
            {formatKg(diagnosis.targetWeight)} kg
          </p>
          <h1
            className="font-display font-bold tracking-tight text-[#11261B] leading-[1.03] mb-4"
            style={{ fontSize: 'clamp(2.35rem, 4.2vw, 3.85rem)' }}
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
        <div className="mt-10 pt-8 border-t border-[#D6DFD2] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="text-xs font-medium text-[#495D51]">Seu IMC atual</p>
            <p className="font-display text-3xl sm:text-4xl font-bold text-[#11261B] tabular-nums mt-1">
              {formatKg(diagnosis.bmi.value)}
            </p>
            <p className="text-xs text-[#C44012] font-semibold mt-1">{diagnosis.bmi.label}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#495D51]">Meta total declarada</p>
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
            <p className="text-xs text-[#495D51] mt-1">Calculado para ativar a chia</p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#495D51]">Déficit hídrico atual</p>
            <p className="font-display text-3xl sm:text-4xl font-bold text-[#C44012] tabular-nums mt-1">
              {diagnosis.waterDeficitLiters > 0 ? `-${formatLiters(diagnosis.waterDeficitLiters)} L` : 'Em dia'}
            </p>
            <p className="text-xs text-[#495D51] mt-1">
              Consumo estimado: {formatLiters(diagnosis.currentWaterEstimateLiters)} L/dia
            </p>
          </div>
        </div>
      </section>

      {/* Projection Chart & Primary Blocker */}
      <section id="projecao" className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        {(() => {
          const stackUnderChart = diagnosis.blockers.length >= 3;
          const hasSleep = Boolean(diagnosis.sleepInsight);
          const hasBowel = Boolean(diagnosis.bowelInsight);
          const insightCount = (hasSleep ? 1 : 0) + (hasBowel ? 1 : 0) + 1;
          const rowColsClass =
            insightCount === 3
              ? 'md:grid-cols-3'
              : insightCount === 2
              ? 'md:grid-cols-2'
              : 'md:grid-cols-1';

          const sleepCard = hasSleep ? (
            <div className="bg-white border border-[#D6DFD2] rounded-xl p-6 h-full">
              <p className="text-xs font-semibold text-[#1B7A43] mb-1.5">Leitura do seu sono</p>
              <p className="text-sm text-[#11261B] leading-relaxed">{diagnosis.sleepInsight}</p>
            </div>
          ) : null;

          const bowelCard = hasBowel ? (
            <div className="bg-white border border-[#D6DFD2] rounded-xl p-6 h-full">
              <p className="text-xs font-semibold text-[#1B7A43] mb-1.5">Leitura do seu intestino</p>
              <p className="text-sm text-[#11261B] leading-relaxed">{diagnosis.bowelInsight}</p>
            </div>
          ) : null;

          const awarenessCard = (
            <div className="bg-[#EDF2EA] border border-[#D6DFD2] rounded-xl p-6 h-full">
              <p className="text-xs font-semibold text-[#1B7A43] mb-1.5">Sobre o Desafio 21 Dias com Chia</p>
              <p className="text-sm text-[#11261B] leading-relaxed">{diagnosis.chiaAwarenessCopy}</p>
            </div>
          );

          return (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                <div className="lg:col-span-7 flex flex-col gap-6">
                  <div className="bg-white border border-[#D6DFD2] rounded-xl p-6 sm:p-8 flex flex-col gap-5 flex-1">
                    <div>
                      <p className="text-xs font-medium text-[#1B7A43] mb-1">Curva estimada em 21 dias</p>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#11261B]">
                        A diferença entre seguir um protocolo e continuar no improviso
                      </h2>
                    </div>
                    <ProjectionChart points={diagnosis.projection} targetWeight={diagnosis.targetWeight} />
                  </div>

                  {stackUnderChart && (
                    <>
                      {(hasSleep || hasBowel) && (
                        <div
                          className={`grid grid-cols-1 ${
                            hasSleep && hasBowel ? 'sm:grid-cols-2' : ''
                          } gap-6`}
                        >
                          {sleepCard}
                          {bowelCard}
                        </div>
                      )}
                      {awarenessCard}
                    </>
                  )}
                </div>

                <div className="lg:col-span-5 flex flex-col">
                  <div className="bg-[#11261B] text-[#F6F8F4] rounded-xl p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-medium text-[#7AD39B] mb-2">
                        {diagnosis.blockers.length > 1
                          ? `Seus ${diagnosis.blockers.length} maiores freios hoje`
                          : 'Seu maior freio hoje'}
                      </p>

                      <div className="space-y-5">
                        {diagnosis.blockers.map((blocker, idx) => (
                          <div
                            key={blocker.key}
                            className={idx > 0 ? 'pt-4 border-t border-white/15' : ''}
                          >
                            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2 leading-tight">
                              {blocker.title}
                            </h2>
                            <p className="text-sm text-[#D3DDD6] leading-relaxed">{blocker.copy}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <p className="text-sm text-[#7AD39B] leading-relaxed pt-4 mt-6 border-t border-white/15">
                      {diagnosis.hydrationAlert}
                    </p>
                  </div>
                </div>
              </div>

              {!stackUnderChart && (
                <div className={`grid grid-cols-1 ${rowColsClass} gap-6 mt-6`}>
                  {sleepCard}
                  {bowelCard}
                  {awarenessCard}
                </div>
              )}
            </>
          );
        })()}
      </section>

      {/* Personalized Daily Chia Ritual */}
      <section id="seu-ritual" className="bg-[#EDF2EA] border-t border-b border-[#D6DFD2] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs sm:text-sm font-medium text-[#1B7A43] mb-2">Prévia do seu plano diário</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#11261B] mb-6">
                Como a chia entra na sua rotina pelos próximos 21 dias
              </h2>

              <div className="divide-y divide-[#C8D4C2] border-t border-b border-[#C8D4C2]">
                <div className="py-4">
                  <p className="text-xs font-semibold text-[#1B7A43] mb-1">01. Manhã (em jejum ou pré-café)</p>
                  <p className="text-sm sm:text-base text-[#11261B] leading-relaxed">
                    {diagnosis.dailyChiaProtocol.morning}
                  </p>
                </div>
                <div className="py-4">
                  <p className="text-xs font-semibold text-[#1B7A43] mb-1">02. Antes do almoço</p>
                  <p className="text-sm sm:text-base text-[#11261B] leading-relaxed">
                    {diagnosis.dailyChiaProtocol.preLunch}
                  </p>
                </div>
                <div className="py-4">
                  <p className="text-xs font-semibold text-[#1B7A43] mb-1">03. Fim de tarde ou noite</p>
                  <p className="text-sm sm:text-base text-[#11261B] leading-relaxed">
                    {diagnosis.dailyChiaProtocol.evening}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl overflow-hidden aspect-[16/9] bg-[#DCE4D8]">
                <ResilientImage
                  src={ASSETS.protocolMeal}
                  alt="Tigela de chia hidratada com kiwi e hortelã ao lado de jarra de água com limão"
                  className="w-full h-full object-cover"
                  fallbackTitle="Ritual diário com chia"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
                {PHASE_BREAKDOWN.map((phase) => (
                  <div key={phase.period}>
                    <p className="text-xs font-semibold text-[#1B7A43] tabular-nums mb-1">{phase.period}</p>
                    <h3 className="font-display text-lg font-bold text-[#11261B] mb-1">{phase.title}</h3>
                    <p className="text-xs sm:text-sm text-[#495D51] leading-relaxed">{phase.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offer & Conversion Card */}
      <section id="liberar-protocolo" className="scroll-mt-20 max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-[#11261B] text-[#F6F8F4] rounded-2xl p-6 sm:p-10">
          <div>
            <p className="text-xs font-semibold text-[#7AD39B] mb-2">
              {diagnosis.firstName
                ? `Oferta personalizada para ${diagnosis.firstName}`
                : 'Oferta do seu diagnóstico'}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.03] mb-3">
              Desafio 21 Dias com Chia
            </h2>
            <p className="text-sm sm:text-base text-[#D3DDD6] leading-relaxed max-w-2xl mb-7">
              Receba o roteiro completo ajustado ao seu peso, com cardápio prático de baixa fome, lista de compras
              simples, horários exatos da chia e tracker de hidratação diária.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm text-[#EDF2EA] mb-8">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#7AD39B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Meta diária calibrada: {formatLiters(diagnosis.dailyWaterTargetLiters)} L de água
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#7AD39B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Objetivos: {diagnosis.selectedGoalsLabels.join(', ')}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#7AD39B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {diagnosis.blockers.length > 1
                    ? `Estratégia contra ${diagnosis.blockers.length} sabotadores identificados`
                    : `Estratégia contra: ${diagnosis.primaryBlockerTitle.toLowerCase()}`}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#7AD39B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Plano de 3 semanas com lista de compras e acompanhamento</span>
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
                  <span>Acesso imediato · Garantia de 7 dias</span>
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
        </div>
      </section>

      {/* Testimonials Adjacent to Lead Form */}
      <section id="depoimentos" className="pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#11261B]">
            Quem já aplicou os 21 dias com chia
          </h2>
        </div>

        <SocialProofMarquee items={TESTIMONIALS} fadeBgClass="from-[#F6F8F4]" />
      </section>

      {/* FAQ Accordion */}
      <section id="duvidas-resultado" className="max-w-4xl mx-auto px-4 sm:px-6 pb-20">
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
