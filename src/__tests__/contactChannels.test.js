import { describe, expect, it } from 'vitest';
import React from 'react';
import { renderToString } from 'react-dom/server';
import Contacto from '../vistas/Contacto';
import {
  buildContactGmailUrl,
  buildContactMessage,
  buildContactWhatsAppUrl,
} from '../vistas/Contacto';
import { buildQuotationGmailUrl } from '../context/CartContext';

const formData = {
  nombre: 'Ana Pérez',
  empresa: 'Constructora Delta',
  email: 'ana@example.com',
  telefono: '+503 7000-0000',
  equipoInteres: 'DELTA 395 XR',
  tipoMaterial: 'Pintura látex',
  mensaje: 'Cotizar para un proyecto residencial',
};

describe('Canales para solicitudes de contacto', () => {
  it('deja equipo y material sin preseleccionar cuando no se especifica un modelo', () => {
    const html = renderToString(React.createElement(Contacto));

    expect(html).toMatch(/<option value="" selected="">Sin seleccionar equipo \(opcional\)/);
    expect(html).toMatch(/<option value="" selected="">Sin seleccionar material \(opcional\)/);
  });

  it('precarga un solo producto en el selector del formulario', () => {
    const html = renderToString(
      React.createElement(Contacto, { modeloPrecargado: 'DELTA ULTRA MAX II 495 XR' })
    );

    expect(html).toMatch(
      /<option value="DELTA ULTRA MAX II 495 XR" selected="">DELTA ULTRA MAX II 495 XR/
    );
  });

  it('incluye únicamente el equipo o material que se seleccionó en el mensaje', () => {
    const soloEquipo = buildContactMessage({
      ...formData,
      equipoInteres: 'DELTA ULTRA MAX II 495 XR',
      tipoMaterial: '',
    });
    expect(soloEquipo).toContain('Equipo de interés: DELTA ULTRA MAX II 495 XR');
    expect(soloEquipo).not.toContain('Material:');

    const soloMaterial = buildContactMessage({
      ...formData,
      equipoInteres: '',
      tipoMaterial: 'Pintura Látex / Acrílica',
    });
    expect(soloMaterial).not.toContain('Equipo de interés:');
    expect(soloMaterial).toContain('Material: Pintura Látex / Acrílica');
  });

  it('prepara el borrador de WhatsApp para el número de ventas e incluye los datos', () => {
    const url = new URL(buildContactWhatsAppUrl(formData, '50360307155'));

    expect(`${url.origin}${url.pathname}`).toBe('https://wa.me/50360307155');
    expect(url.searchParams.get('text')).toContain('ana@example.com');
    expect(url.searchParams.get('text')).toContain('Cotizar para un proyecto residencial');
  });

  it('abre Gmail de ventas con destinatario, asunto y borrador de cotización', () => {
    const url = new URL(buildContactGmailUrl(formData, 'ventas@airlessdelta.com'));

    expect(url.origin + url.pathname).toBe('https://mail.google.com/mail/');
    expect(url.searchParams.get('view')).toBe('cm');
    expect(url.searchParams.get('to')).toBe('ventas@airlessdelta.com');
    expect(url.searchParams.get('su')).toContain('DELTA 395 XR');
    expect(url.searchParams.get('body')).toBe(buildContactMessage(formData));
  });

  it('abre Gmail de ventas con el mensaje formal de la cotización del carrito', () => {
    const url = new URL(buildQuotationGmailUrl('SOLICITUD DE COTIZACIÓN FORMAL'));

    expect(url.origin + url.pathname).toBe('https://mail.google.com/mail/');
    expect(url.searchParams.get('to')).toBe('ventas@airlessdelta.com');
    expect(url.searchParams.get('body')).toBe('SOLICITUD DE COTIZACIÓN FORMAL');
  });
});
