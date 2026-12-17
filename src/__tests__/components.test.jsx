import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToString } from 'react-dom/server';
import ToastSnackbar from '../components/ToastSnackbar';
import SkeletonCard from '../components/SkeletonCard';
import ModuloEnConstruccion from '../components/ModuloEnConstruccion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ModalCarritoCotizacion from '../components/ModalCarritoCotizacion';
import Inicio from '../vistas/Inicio';
import Maquinaria from '../vistas/Maquinaria';
import Accesorios from '../vistas/Accesorios';
import { CartProvider, formatWhatsAppQuotation } from '../context/CartContext';
import { featureFlags } from '../config/featureFlags';

describe('Renderizado de Componentes UI Nexthezia Hallmark', () => {
  it('renderiza ToastSnackbar con mensaje y rol de accesibilidad polite', () => {
    const html = renderToString(
      <ToastSnackbar mensaje="Cotización enviada exitosamente" tipo="exito" />
    );
    expect(html).toContain('Cotización enviada exitosamente');
    expect(html).toContain('role="status"');
    expect(html).toContain('aria-live="polite"');
  });

  it('no renderiza nada si ToastSnackbar no tiene mensaje', () => {
    const html = renderToString(<ToastSnackbar mensaje="" />);
    expect(html).toBe('');
  });

  it('renderiza SkeletonCard con clases shimmer para CLS = 0', () => {
    const html = renderToString(<SkeletonCard />);
    expect(html).toContain('skeleton-shimmer');
    expect(html).toContain('animate-pulse');
  });

  it('renderiza el módulo en desarrollo con sus entregables y acciones', () => {
    const html = renderToString(
      <ModuloEnConstruccion
        modulo={featureFlags.modulosEnDesarrollo.mantenimiento}
        setApartadoActivo={() => {}}
      />
    );
    expect(html).toContain('TALLER &amp; MANTENIMIENTO PREVENTIVO');
    expect(html).not.toContain('FASE 2');
    expect(html).toContain('VOLVER AL CATÁLOGO DE MAQUINARIA');
  });

  it('el Carrito no se renderiza si isOpen es false', () => {
    const html = renderToString(
      <CartProvider>
        <ModalCarritoCotizacion onNavegarApartado={() => {}} onMostrarToast={() => {}} />
      </CartProvider>
    );
    expect(html).toBe('');
  });

  it('renderiza Header limpio con acción principal de asesoría', () => {
    const html = renderToString(
      <CartProvider>
        <Header apartadoActivo="inicio" setApartadoActivo={() => {}} />
      </CartProvider>
    );
    expect(html).toContain('DELTA');
    expect(html).toContain('ASESORÍA &amp; VENTAS');
    expect(html).toContain('Tipo de proyectos');
    expect(html).toContain('Mantenimiento / Formación técnica');
    expect(html).toContain('Nosotros / Distribuir Delta');
  });

  it('renderiza el footer corporativo sin duplicar el bloque de respaldo técnico', () => {
    const html = renderToString(
      <CartProvider>
        <Footer setApartadoActivo={() => {}} />
      </CartProvider>
    );
    expect(html).toContain('APARTADOS DEL SITIO');
    expect(html).not.toContain('RESPALDO TÉCNICO Y DEMOSTRACIÓN EN BODEGA');
    expect(html).toContain('href="/"');
    expect(html).toContain('href="/tipo-de-proyectos/"');
    expect(html).toContain('href="/contacto/"');
    expect(html).not.toContain('Inicio y Comparativa Pascal');
    expect(html).toContain('Conocemos las exigencias de cada aplicación y los materiales para recomendar el equipo adecuado y optimizar resultados.');
    expect(html).toContain('Lunes a Viernes: 8:00 AM - 5:30 PM');
    expect(html).toContain('Sábado: 8:00 AM - 12:30 PM');
    expect(html).toContain('<li>DELTA ULTRA MAX II 395 XR</li>');
    expect(html).toContain('<li>DELTA ULTRA MARK X</li>');
    expect(html).toContain('href="https://www.facebook.com/profile.php?id=61584221212292"');
    expect(html).toContain('href="https://www.instagram.com/airlessdeltasv?lqvp=MXd4NXd1bmNuMXZlMg%3D%3D"');
    expect(html).toContain('href="https://www.tiktok.com/@airlesssv"');
    expect(html.match(/rel="noopener noreferrer"/g)).toHaveLength(3);
    expect(html).toContain('lucide-facebook');
    expect(html).toContain('lucide-instagram');
    expect(html).toContain('lucide-music2');
    expect(html).toContain('border-[#1877F2]');
    expect(html).toContain('text-[#25F4EE]');
    expect(html).toContain('#FE2C55');
    expect(html).not.toContain('1500 Brushless');
    expect(html).not.toContain('Motor Honda 6.5 HP');
    expect(html).not.toContain('Señalización Vial');
    expect(html).not.toContain('Bomba de Concreto Colado');
  });

  it('renderiza Inicio con Hero industrial editorial y sin variables indefinidas', () => {
    const html = renderToString(
      <CartProvider>
        <Inicio setApartadoActivo={() => {}} onVerFicha={() => {}} />
      </CartProvider>
    );
    expect(html).toContain('Máquinas Airless DELTA en El Salvador');
    expect(html).toContain('máquinas airless en El Salvador');
    expect(html).toContain('Asesoría técnica personalizada, visitas de campo');
    expect(html).toContain('SERIE PROFESIONAL 2027');
    expect(html).toContain('DELTA GMAX II 7900');
    expect(html.match(/<h2[^>]*>([^<]+)<\/h2>/)?.[1]).toBe('DELTA GMAX II 7900');
    expect(html.replace(/<!-- -->/g, '')).toContain('01 - DELTA ULTRA MAX II 395 XR');
    expect(html).toContain('Sector Residencial');
    expect(html).not.toContain('bg-black');
    expect(html).toContain('font-condensed font-bold text-xl sm:text-2xl uppercase leading-tight text-navy mb-3');
    expect(html).not.toContain('absolute bottom-3 left-3');
    expect(html).toContain('MÁQUINAS PULVERIZADORAS DESTACADAS');
    const sectores = [
      'Sector Residencial',
      'Sector Comercial e Institucional',
      'Sector Metalmecánica y Estructuras',
      'Carpintería y Talleres de Madera',
    ].map((nombre) => html.indexOf(nombre));
    expect(sectores.every((index) => index >= 0)).toBe(true);
    expect(sectores).toEqual([...sectores].sort((a, b) => a - b));
    expect(html).toContain('Proyectos de hogar, apartamentos y remodelación');
    expect(html).toContain('Soporte técnico preventivo y reparación de equipos, demostración de equipos en bodega y formación técnica de operador y técnico airless.');
  });

  it('renderiza Maquinaria con filtros y barra de búsqueda completa', () => {
    const html = renderToString(
      <CartProvider>
        <Maquinaria onVerFicha={() => {}} onCotizar={() => {}} />
      </CartProvider>
    );
    expect(html).toContain('CATÁLOGO DE MAQUINARIA INDUSTRIAL');
    expect(html).toContain('Buscar por modelo');
    expect(html).toContain('GH 933');
    expect(html).toContain('KING 74:1');
    expect(html).toContain('Solicite al asesor la ficha técnica');
  });

  it('muestra la imagen de cada uno de los 22 accesorios', () => {
    const html = renderToString(
      <CartProvider>
        <Accesorios />
      </CartProvider>
    );
    expect(
      (html.match(
        /<img src="\/img\/accesorios\/productos\/[^"]+" alt="[^"]+" loading="lazy" decoding="async"/g
      ) || [])
    ).toHaveLength(22);
  });
});

describe('Lógica del Carrito y Mensaje de WhatsApp Multiproducto', () => {
  it('genera un mensaje de WhatsApp estructurado con múltiples productos de diferentes categorías', () => {
    const items = [
      {
        id: '395-xr',
        nombre: 'DELTA ULTRA MAX II 395 XR',
        tipo: 'maquina',
        subtitulo: 'Pulverizadora Airless Eléctrica Brushless',
        cantidad: 1,
      },
      {
        id: 'acc-1',
        nombre: 'Pistola Delta Contractor 4-Dedos',
        tipo: 'accesorio',
        subtitulo: 'Presión 3600 PSI',
        cantidad: 2,
      },
      {
        id: 'rep-D-395-01',
        nombre: 'Kit de Empaquetaduras V-Packing',
        tipo: 'repuesto',
        codigo: 'D-395-01',
        cantidad: 3,
      },
    ];

    const clienteInfo = {
      nombre: 'Carlos Hernández',
      empresa: 'Constructora San Salvador',
      ubicacion: 'Lourdes Colón',
      notas: 'Requerimos entrega en obra y crédito fiscal.',
    };

    const mensaje = formatWhatsAppQuotation(items, clienteInfo);
    expect(mensaje).toContain('SOLICITUD DE COTIZACIÓN FORMAL');
    expect(mensaje).toContain('DELTA INDUSTRIAL SPRAY MACHINES');
    expect(mensaje).toContain('GRUPO PARTES EL SALVADOR');
    expect(mensaje).toContain('Carlos Hernández');
    expect(mensaje).toContain('Constructora San Salvador');
    expect(mensaje).toContain('Lourdes Colón');
    expect(mensaje).toContain('DELTA ULTRA MAX II 395 XR');
    expect(mensaje).toContain('Pistola Delta Contractor 4-Dedos');
    expect(mensaje).toContain('D-395-01');
    expect(mensaje).toContain('6 items solicitados');
    expect(mensaje).toContain('Requerimos entrega en obra y crédito fiscal.');
  });
});
