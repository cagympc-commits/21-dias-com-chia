import { useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Instagram, Play } from 'lucide-react';
import { TOTAL_STEPS } from '../utils/quizLogic';

const VIDEO_URL = 'https://u.pone.rs/fhdmmooz.mp4';
const AVATAR_URL = 'https://u.pone.rs/lljaadpx.jpg';
const INSTAGRAM_HANDLE = '@ga.meireles';
const INSTAGRAM_URL = 'https://www.instagram.com/ga.meireles/';

interface ExpertVideoScreenProps {
  onBack: () => void;
  onContinue: () => void;
}

export function ExpertVideoScreen({ onBack, onContinue }: ExpertVideoScreenProps) {
  const [isLandscape, setIsLandscape] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="animate-step-enter">
        <div className="flex items-center justify-between gap-4 text-xs sm:text-sm text-[#495D51] mb-3 tabular-nums">
          <span className="font-semibold text-[#1B7A43]">Antes da última etapa · Vídeo especial</span>
          <span>{Math.round(((TOTAL_STEPS - 1) / TOTAL_STEPS) * 100)}% concluído</span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#11261B] leading-[1.04] mb-3">
          Assista ao que Gabriel Meireles explica sobre a chia
        </h1>
        <p className="text-sm sm:text-base text-[#495D51] leading-relaxed mb-6 max-w-2xl">
          Dê o play antes de definir sua meta final e gerar seu diagnóstico de 21 dias.
        </p>

        <div className="bg-white border border-[#D6DFD2] rounded-2xl p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[#E1E8DD]">
            <div>
              <p className="text-base font-bold text-[#11261B] leading-tight">Gabriel Meireles</p>
              <p className="text-xs text-[#495D51] mt-0.5">Falando sobre a chia na rotina</p>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B7A43] hover:text-[#145F33] transition-colors whitespace-nowrap shrink-0"
            >
              {!avatarError && (
                <img
                  src={AVATAR_URL}
                  alt="Foto de Gabriel Meireles"
                  onError={() => setAvatarError(true)}
                  className="w-8 h-8 rounded-full object-cover border border-[#D6DFD2] shrink-0"
                />
              )}
              <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{INSTAGRAM_HANDLE}</span>
            </a>
          </div>

          {videoError ? (
            <div className="rounded-xl bg-[#EDF2EA] border border-[#D6DFD2] p-8 text-center space-y-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#11261B] text-white mx-auto">
                <Play className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-sm text-[#495D51] max-w-sm mx-auto">
                Não foi possível reproduzir o vídeo aqui agora. Você pode abri-lo diretamente ou avançar para a última etapa.
              </p>
              <a
                href={VIDEO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B7A43] hover:bg-[#145F33] rounded-md transition-colors"
              >
                <span>Abrir vídeo</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <div
              className={`mx-auto rounded-xl overflow-hidden bg-[#11261B] ${
                isLandscape ? 'w-full max-w-2xl' : 'w-full max-w-sm'
              }`}
            >
              <video
                src={VIDEO_URL}
                controls
                playsInline
                preload="metadata"
                onLoadedMetadata={(e) => {
                  const vid = e.currentTarget;
                  if (vid.videoWidth > 0 && vid.videoHeight > 0) {
                    setIsLandscape(vid.videoWidth > vid.videoHeight);
                  }
                }}
                onPlay={() => setHasPlayed(true)}
                onError={() => setVideoError(true)}
                aria-label="Vídeo de Gabriel Meireles (@ga.meireles) falando sobre a chia"
                className="block w-full max-h-[70vh] object-contain bg-[#11261B]"
              >
                Seu navegador não suporta a reprodução deste vídeo.{' '}
                <a href={VIDEO_URL} target="_blank" rel="noopener noreferrer" className="underline">
                  Abrir vídeo
                </a>
              </video>
            </div>
          )}
        </div>

        <div className="mt-8 pt-6 border-t border-[#D6DFD2] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#495D51] hover:text-[#11261B] transition-colors cursor-pointer min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Voltar</span>
          </button>

          {hasPlayed || videoError ? (
            <button
              type="button"
              onClick={onContinue}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#1B7A43] hover:bg-[#145F33] rounded-md transition-colors cursor-pointer min-h-[48px] whitespace-nowrap animate-step-enter"
            >
              <span>Próxima etapa</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          ) : (
            <p className="text-xs sm:text-sm text-[#495D51] text-right">
              Aperte play no vídeo para liberar a próxima etapa
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
