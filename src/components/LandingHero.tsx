import { ArrowRight, Check } from 'lucide-react';
import { ASSETS, PHASE_BREAKDOWN, TESTIMONIALS } from '../data/quizSteps';
import { TOTAL_STEPS } from '../utils/quizLogic';
import { ResilientImage } from './ResilientImage';
import { SocialProofMarquee } from './SocialProofMarquee';

interface LandingHeroProps {
  onStartQuiz: (presetGender?: 'mulher' | 'homem') => void;
}

export function LandingHero({ onStartQuiz }: LandingHeroProps) {
  return (
    <main id="topo">
      {/* Split 2-column Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-12 lg:pt-10 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-[#1B7A43] mb-3">
              Avaliação rápida em {TOTAL_STEPS} etapas · Para homens e mulheres
            </p>
            <h1
              className="font-display font-bold tracking-tight text-[#11261B] leading-[1.03] mb-4"
              style={{ fontSize: 'clamp(2.4rem, 3.85vw, 3.5rem)' }}
            >
              Chega de passar fome para perder a barriga. Descubra como secar nos próximos 21 dias com chia.
            </h1>
            <p className="text-base text-[#495D51] leading-relaxed max-w-xl mb-6">
              Responda {TOTAL_STEPS} perguntas diretas sobre seu perfil, sono, intestino, peso e água diária. Em menos
              de 2 minutos você recebe seu diagnóstico nutricional completo e o protocolo exato para desinchar, travar a
              compulsão e destravar a queima.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                type="button"
                onClick={() => onStartQuiz()}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-semibold text-white bg-[#C44012] hover:bg-[#A3330C] rounded-md transition-colors cursor-pointer whitespace-nowrap min-h-[52px]"
              >
                <span>Começar avaliação gratuita</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full h-full min-h-[280px] sm:min-h-[340px] lg:max-h-[470px] rounded-xl overflow-hidden bg-[#E6ECE3]">
              <ResilientImage
                src={ASSETS.heroRitual}
                alt="Copo alto de água gelada com sementes de chia hidratadas, rodela de limão verde e hortelã fresca ao lado de uma tigela de chia"
                className="w-full h-full object-cover"
                fallbackTitle="Ritual diário 21 Dias com Chia"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column metric strip below hero split */}
        <div className="mt-8 pt-6 border-t border-[#D6DFD2] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="font-display text-3xl sm:text-4xl font-bold text-[#11261B] tabular-nums">{TOTAL_STEPS} etapas</p>
            <p className="text-xs sm:text-sm text-[#495D51] mt-1">Perguntas objetivas e personalizadas</p>
          </div>
          <div>
            <p className="font-display text-3xl sm:text-4xl font-bold text-[#11261B] tabular-nums">21 dias</p>
            <p className="text-xs sm:text-sm text-[#495D51] mt-1">Ciclo direto para quebrar a rotina antiga</p>
          </div>
          <div>
            <p className="font-display text-3xl sm:text-4xl font-bold text-[#11261B] tabular-nums">90 seg</p>
            <p className="text-xs sm:text-sm text-[#495D51] mt-1">Tempo médio para preparar cada dose</p>
          </div>
          <div>
            <p className="font-display text-3xl sm:text-4xl font-bold text-[#1B7A43] tabular-nums">10x mais volume</p>
            <p className="text-xs sm:text-sm text-[#495D51] mt-1">Expansão da fibra hidratada no estômago</p>
          </div>
        </div>
      </section>

      {/* Aggressive Problem / Mechanism Section */}
      <section id="como-funciona" className="bg-[#11261B] text-[#F6F8F4] py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs sm:text-sm font-medium text-[#7AD39B] mb-3">
              Verdade nua e crua sobre emagrecimento
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.05] text-white">
              Você não falha por falta de vergonha na cara. Você falha porque entra na briga com fome.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/15 pt-10">
            <div>
              <p className="font-display text-xl font-bold text-[#7AD39B] mb-2">01. Dieta da fome não dura</p>
              <p className="text-sm sm:text-base text-[#D3DDD6] leading-relaxed">
                Cortar comida no grito só dura até quarta-feira à noite. Quando a ansiedade bate, o prato volta dobrado e
                o efeito sanfona cobra juros.
              </p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-[#7AD39B] mb-2">02. Chia seca é dinheiro no lixo</p>
              <p className="text-sm sm:text-base text-[#D3DDD6] leading-relaxed">
                Sem a proporção correta de água e tempo de hidratação, você não ativa o gel solúvel que segura o apetite
                e desincha o abdômen.
              </p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-[#7AD39B] mb-2">03. Dose calibrada por peso</p>
              <p className="text-sm sm:text-base text-[#D3DDD6] leading-relaxed">
                Um homem de 95 kg e uma mulher de 68 kg não bebem a mesma água nem precisam do mesmo horário de saciedade.
                O quiz calcula exatamente o seu ponto.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Protocol Preview Section */}
      <section id="protocolo" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="rounded-xl overflow-hidden bg-[#E6ECE3] aspect-[16/9]">
              <ResilientImage
                src={ASSETS.protocolMeal}
                alt="Preparação nutricional com tigela de chia hidratada com kiwi e hortelã e jarra de água com limão"
                className="w-full h-full object-cover"
                fallbackTitle="Protocolo 21 Dias com Chia"
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#1B7A43] mb-2">O que acontece em 3 semanas</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#11261B] leading-[1.06]">
                Três fases claras para destravar sua balança
              </h2>
            </div>

            <div className="divide-y divide-[#D6DFD2] border-t border-b border-[#D6DFD2]">
              {PHASE_BREAKDOWN.map((phase) => (
                <div key={phase.period} className="py-4">
                  <p className="text-xs font-semibold text-[#1B7A43] tabular-nums mb-1">{phase.period}</p>
                  <h3 className="font-display text-xl font-bold text-[#11261B] mb-1">{phase.title}</h3>
                  <p className="text-sm text-[#495D51] leading-relaxed">{phase.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Adjacent to Offer */}
      <section id="resultados" className="bg-[#EDF2EA] border-t border-b border-[#D6DFD2] py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#11261B]">
              Quem cansou de adiar colheu diferença nas primeiras semanas
            </h2>
          </div>
        </div>

        <SocialProofMarquee items={TESTIMONIALS} fadeBgClass="from-[#EDF2EA]" />
      </section>

      {/* Final Conversion Band */}
      <section id="duvidas" className="max-w-4xl mx-auto px-4 sm:px-6 py-16 lg:py-20 text-center">
        <p className="text-xs sm:text-sm font-medium text-[#1B7A43] mb-3">Sem enrolação</p>
        <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#11261B] mb-4">
          Daqui a 21 dias você vai desejar ter começado hoje.
        </h2>
        <p className="text-base text-[#495D51] max-w-xl mx-auto mb-8">
          Responda as {TOTAL_STEPS} perguntas agora e veja quanto você pode eliminar seguindo um plano real para o seu
          peso, seu sono, seu intestino e sua rotina.
        </p>

        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-[#11261B] mb-8">
          <li className="inline-flex items-center gap-1.5">
            <Check className="w-4 h-4 text-[#1B7A43]" aria-hidden="true" />
            <span>Gratuito e leva menos de 2 min</span>
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Check className="w-4 h-4 text-[#1B7A43]" aria-hidden="true" />
            <span>Calcula IMC e água diária real</span>
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Check className="w-4 h-4 text-[#1B7A43]" aria-hidden="true" />
            <span>Adaptado para homem e mulher</span>
          </li>
        </ul>

        <button
          type="button"
          onClick={() => onStartQuiz()}
          className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-[#C44012] hover:bg-[#A3330C] rounded-md transition-colors cursor-pointer whitespace-nowrap min-h-[52px]"
        >
          <span>Fazer o quiz de {TOTAL_STEPS} etapas agora</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </section>
    </main>
  );
}
