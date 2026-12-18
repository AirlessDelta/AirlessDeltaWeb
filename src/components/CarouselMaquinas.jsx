import React, { useRef } from 'react';
import ReproductorElegante from './ReproductorElegante';

const videosTikTok = [
  '7665143690335243541',
  '7667657323824844053',
  '7668485354822847764',
  '7684869952263720212',
  '7692138656835964212',
];

export function pauseOtherVideo(activeVideo, nextVideo) {
  if (activeVideo && activeVideo !== nextVideo) {
    activeVideo.pause();
  }
}

export default function CarouselMaquinas() {
  const activeVideoRef = useRef(null);

  const handleVideoPlay = (video) => {
    pauseOtherVideo(activeVideoRef.current, video);
    activeVideoRef.current = video;
  };

  return (
    <section
      className="pt-12 sm:pt-16 pb-0 bg-white"
      aria-label="Carrusel horizontal de videos de TikTok"
    >
      <div className="w-[95%] max-w-none mx-auto px-4 lg:px-8">
        <div className="mb-8 pb-6">
          <h2 className="font-condensed font-bold text-3xl sm:text-4xl uppercase text-navy tracking-tight">
            PULVERIZADORAS DE PINTURA AIRLESS
          </h2>
          <p className="font-barlow text-sm text-muted mt-1">
            Aplicaciones reales, equipos y resultados de nuestros clientes.
          </p>
        </div>

        <div
          className="overflow-x-auto no-scrollbar snap-x snap-mandatory overscroll-x-contain"
          aria-label="Videos de TikTok de DELTA"
        >
          <div className="flex gap-4 w-max mx-auto">
            {videosTikTok.map((videoId) => (
              <div
                key={videoId}
                className="shrink-0 w-[280px] sm:w-[320px] overflow-hidden snap-start"
              >
                <ReproductorElegante
                  rutaVideo={`/videos/tiktok-${videoId}.mp4`}
                  titulo={`Video de TikTok DELTA ${videoId}`}
                  colorPrincipal="#3b82f6"
                  onPlay={handleVideoPlay}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
