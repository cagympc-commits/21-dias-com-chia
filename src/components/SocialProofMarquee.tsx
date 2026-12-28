import type { TestimonialItem } from '../data/quizSteps';
import { ResilientImage } from './ResilientImage';

interface SocialProofMarqueeProps {
  items: TestimonialItem[];
  fadeBgClass: string;
}

export function SocialProofMarquee({ items, fadeBgClass }: SocialProofMarqueeProps) {
  // Scale animation duration proportionally to card count so speed feels identical across filters
  const durationSeconds = Math.max(20, items.length * 4);

  const renderCard = (item: TestimonialItem, keyPrefix: string, idx: number, isClone: boolean) => (
    <article
      key={`${keyPrefix}-${item.name}-${idx}`}
      aria-hidden={isClone ? 'true' : undefined}
      className="w-[300px] sm:w-[360px] shrink-0 bg-white border border-[#D6DFD2] rounded-xl p-6 flex flex-col justify-between gap-6"
    >
      <div>
        <p className="text-sm font-bold text-[#C44012] mb-3">{item.result}</p>
        <p className="text-sm sm:text-[15px] text-[#11261B] leading-relaxed">“{item.quote}”</p>
      </div>
      <div className="flex items-center gap-3.5 pt-4 border-t border-[#EDF2EA]">
        <ResilientImage
          src={item.avatar}
          alt={isClone ? '' : `Foto de ${item.name}`}
          className="w-12 h-12 rounded-full object-cover object-top shrink-0"
          fallbackTitle={item.name}
        />
        <div className="min-w-0">
          <p className="text-sm font-bold text-[#11261B] truncate">{item.name}</p>
          <p className="text-xs text-[#495D51] leading-snug">
            {item.profile} · {item.city}
          </p>
        </div>
      </div>
    </article>
  );

  return (
    <div className="marquee-wrapper relative w-full overflow-hidden py-1" data-testid="social-proof-marquee">
      {/* Subtle side edge fades matching parent section background */}
      <div
        className={`pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r ${fadeBgClass} to-transparent`}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l ${fadeBgClass} to-transparent`}
        aria-hidden="true"
      />

      <div
        className="animate-marquee flex w-max items-stretch"
        style={{ animationDuration: `${durationSeconds}s` }}
      >
        <div className="flex items-stretch gap-6 pr-6">
          {items.map((item, idx) => renderCard(item, 'primary', idx, false))}
        </div>
        <div className="flex items-stretch gap-6 pr-6" aria-hidden="true">
          {items.map((item, idx) => renderCard(item, 'clone', idx, true))}
        </div>
      </div>
    </div>
  );
}
