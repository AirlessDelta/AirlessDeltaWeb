import { describe, expect, it } from 'vitest';
import {
  buildContactEmailUrl,
  buildContactMessage,
  buildContactWhatsAppUrl,
} from '../vistas/Contacto';
import { buildQuotationEmailUrl } from '../context/CartContext';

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
  it('prepara el borrador de WhatsApp para el número de prueba e incluye los datos', () => {
    const url = new URL(buildContactWhatsAppUrl(formData, '50371750153'));

    expect(`${url.origin}${url.pathname}`).toBe('https://wa.me/50371750153');
    expect(url.searchParams.get('text')).toContain('ana@example.com');
    expect(url.searchParams.get('text')).toContain('Cotizar para un proyecto residencial');
  });

  it('prepara un correo dirigido a ventas con el mismo contenido de la solicitud', () => {
    const url = new URL(buildContactEmailUrl(formData, 'ventas@airlessdelta.com'));

    expect(url.protocol).toBe('mailto:');
    expect(url.pathname).toBe('ventas@airlessdelta.com');
    expect(url.searchParams.get('subject')).toContain('DELTA 395 XR');
    expect(url.searchParams.get('body')).toBe(buildContactMessage(formData));
  });

  it('prepara por correo el mensaje formal de la cotización del carrito', () => {
    const url = new URL(buildQuotationEmailUrl('SOLICITUD DE COTIZACIÓN FORMAL'));

    expect(url.pathname).toBe('ventas@airlessdelta.com');
    expect(url.searchParams.get('body')).toBe('SOLICITUD DE COTIZACIÓN FORMAL');
  });
});
