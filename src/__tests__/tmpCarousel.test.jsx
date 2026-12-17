import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import React from 'react';
import { CartProvider } from '../context/CartContext';
import Inicio from '../vistas/Inicio';

describe('carousel temporal', () => {
  it('renderiza el carrusel con los cinco videos de TikTok', () => {
    const html = renderToString(
      <CartProvider>
        <Inicio setApartadoActivo={() => {}} onVerFicha={() => {}} />
      </CartProvider>
    );
    expect(html).toContain('PULVERIZADORAS DE PINTURA AIRLESS');
    expect(html.match(/src="\/videos\/tiktok-\d+\.mp4"/g)).toHaveLength(5);
    expect(html.match(/<media-controller/g)).toHaveLength(5);
    expect(html.match(/<media-play-button/g)).toHaveLength(10);
    expect(html.match(/<media-mute-button/g)).toHaveLength(5);
    expect(html).not.toContain('<media-volume-range');
    expect(html).not.toContain('controls=""');
    expect(html).not.toContain('autoplay=""');
    expect(html).not.toContain('muted=""');
    expect(html).toContain('loop=""');
    expect(html).toContain('no-scrollbar');
    expect(html).toContain('sticky top-0');
    expect(html).toContain('h-[300vh]');
    expect(html).toContain('w-[95%]');
    expect(html).toContain('w-max mx-auto');
  });
});
