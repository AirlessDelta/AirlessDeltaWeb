import React, { useEffect, useRef } from 'react';
import {
  MediaController,
  MediaControlBar,
  MediaPlayButton,
  MediaMuteButton,
  MediaTimeRange,
  MediaTimeDisplay,
  MediaFullscreenButton,
} from 'media-chrome/react';

export default function ReproductorElegante({
  rutaVideo,
  titulo,
  colorPrincipal = '#ffffff',
  onPlay,
}) {
  const controllerRef = useRef(null);

  useEffect(() => {
    const controller = controllerRef.current;
    if (!controller) return undefined;

    const syncFullscreenClass = () => {
      const isFullscreen =
        document.fullscreenElement === controller
        || document.webkitFullscreenElement === controller;

      controller.classList.toggle(
        'is-fullscreen',
        isFullscreen
      );

      if (isFullscreen) {
        controller.style.width = '100vw';
        controller.style.height = '100vh';
        controller.style.aspectRatio = 'auto';
        controller.style.borderRadius = '0';
      } else {
        controller.style.width = '100%';
        controller.style.height = 'auto';
        controller.style.aspectRatio = '9 / 16';
        controller.style.borderRadius = '16px';
      }
    };

    document.addEventListener('fullscreenchange', syncFullscreenClass);
    document.addEventListener('webkitfullscreenchange', syncFullscreenClass);
    syncFullscreenClass();

    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreenClass);
      document.removeEventListener('webkitfullscreenchange', syncFullscreenClass);
    };
  }, []);

  return (
    <MediaController
      ref={controllerRef}
      style={{
        width: '100%',
        aspectRatio: '9 / 16',
        borderRadius: '16px',
        overflow: 'hidden',
        '--media-primary-color': '#ffffff',
        '--media-accent-color': colorPrincipal,
        '--media-control-background': 'transparent',
        '--media-range-bar-color': colorPrincipal,
        '--media-range-thumb-background': colorPrincipal,
      }}
    >
      <video
  slot="media"
  src={rutaVideo}
  loop
  playsInline
  preload="metadata"
  aria-label={titulo}
  onPlay={(event) => onPlay?.(event.currentTarget)}
  style={{
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  }}
>
  Tu navegador no admite la reproducción de video.
</video>

      <MediaPlayButton
        slot="centered-chrome"
        className="sutro-central-play"
        style={{
          width: '72px',
          height: '72px',
          borderRadius: '999px',
          zIndex: 2,
          '--media-primary-color': '#ffffff',
          '--media-secondary-color': 'rgba(15, 23, 42, 0.72)',
          '--media-control-background': 'rgba(15, 23, 42, 0.72)',
          '--media-control-bar-display': 'inline-flex',
        }}
      />

      <MediaControlBar
        className="sutro-control-bar"
        style={{
          position: 'absolute',
          bottom: '12px',
          left: '12px',
          right: '12px',
          width: 'auto',
          zIndex: 2,
          gap: '2px',
          padding: '4px',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.22)',
          background: 'rgba(2, 6, 23, 0.92)',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 6px 18px rgba(0, 0, 0, 0.28)',
          '--media-control-height': '24px',
          '--media-control-padding': '2px',
          '--media-button-icon-width': '20px',
          '--media-button-icon-height': '20px',
        }}
      >
        <MediaPlayButton />
        <MediaMuteButton />
        <MediaTimeRange style={{ flex: 1, minWidth: '54px' }} />
        <MediaTimeDisplay showduration />
        <MediaFullscreenButton />
      </MediaControlBar>
    </MediaController>
  );
}
