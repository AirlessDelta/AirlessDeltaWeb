import React, { useEffect, useRef } from 'react';
import ReproductorElegante from './ReproductorElegante';

const videosTikTok = [
  '7665143690335243541',
  '7667657323824844053',
  '7668485354822847764',
  '7684869952263720212',
  '7692138656835964212',
];

export default function CarouselMaquinas() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return undefined;

    let frameId = 0;

    const updateHorizontalPosition = () => {
      const sectionRect = section.getBoundingClientRect();
      const containerWidth = track.parentElement?.clientWidth ?? 0;
      const horizontalDistance = Math.max(0, track.scrollWidth - containerWidth);
      const hasHorizontalOverflow = horizontalDistance > 0;

      section.style.height = hasHorizontalOverflow ? '300vh' : '100vh';

      const scrollDistance = section.offsetHeight - window.innerHeight;
      const progress = scrollDistance > 0
        ? Math.min(1, Math.max(0, -sectionRect.top / scrollDistance))
        : 0;

      track.style.transform = `translate3d(${-progress * horizontalDistance}px, 0, 0)`;
      frameId = 0;
    };

    const requestUpdate = () => {
      if (!frameId) frameId = window.requestAnimationFrame(updateHorizontalPosition);
    };

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    requestUpdate();

    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="h-[300vh]"
      aria-label="Carrusel horizontal de videos de TikTok"
    >
      <div className="sticky top-0 h-screen overflow-hidden flex items-center bg-white">
        <div className="w-[95%] max-w-none mx-auto px-4 lg:px-8">
          <div className="mb-8 pb-6 border-b border-line">
            <h2 className="font-condensed font-bold text-3xl sm:text-4xl uppercase text-navy tracking-tight">
              PULVERIZADORAS DE PINTURA AIRLESS
            </h2>
            <p className="font-barlow text-sm text-muted mt-1">
              Aplicaciones reales, equipos y resultados de nuestros clientes.
            </p>
          </div>

          <div className="overflow-hidden no-scrollbar" aria-label="Videos de TikTok de DELTA">
            <div ref={trackRef} className="flex gap-4 w-max mx-auto will-change-transform">
              {videosTikTok.map((videoId) => (
                <div
                  key={videoId}
                  className="shrink-0 w-[280px] sm:w-[320px] overflow-hidden"
                >
                  <ReproductorElegante
                    rutaVideo={`/videos/tiktok-${videoId}.mp4`}
                    titulo={`Video de TikTok DELTA ${videoId}`}
                    colorPrincipal="#3b82f6"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
