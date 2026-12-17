import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { deltaData } from '../data/deltaData';
import { buildMachineWhatsAppQuoteUrl } from '../context/CartContext';

describe('Integridad de Datos DELTA 2027 (Catálogo y Ficha Técnica)', () => {
  it('asigna las fotos compartidas al escaparate y verifica que existan', () => {
    const modelosHero = JSON.parse(readFileSync(resolve('src/data/heroMaquinas.json'), 'utf8'));

    expect(modelosHero.map(({ id, imagen }) => [id, imagen])).toEqual([
      ['395-xr', '/img/maquinas/hero-395-xr.jpg'],
      ['1095-xp', '/img/maquinas/hero-1095-xp.jpg'],
      ['mark-v', '/img/maquinas/hero-mark-v.jpg'],
      ['gmax-7900', '/img/maquinas/hero-gmax-7900.jpg'],
    ]);
    modelosHero.forEach(({ imagen }) => {
      expect(existsSync(resolve('public', imagen.slice(1)))).toBe(true);
    });
  });

  it('asigna las fotos compartidas a los seis modelos del catálogo', () => {
    const imagenes = Object.fromEntries(
      deltaData.maquinas
        .filter(({ id }) =>
          ['395-xr', '1095-xp', 'mark-v', 'gmax-7900', '495-xr', 'mark-x'].includes(id)
        )
        .map(({ id, imagen }) => [id, imagen])
    );

    expect(imagenes).toEqual({
      '395-xr': '/img/maquinas/hero-395-xr.jpg',
      '1095-xp': '/img/maquinas/hero-1095-xp.jpg',
      'mark-v': '/img/maquinas/hero-mark-v.jpg',
      'gmax-7900': '/img/maquinas/hero-gmax-7900.jpg',
      '495-xr': '/img/maquinas/495-xr-nueva.jpg',
      'mark-x': '/img/maquinas/mark-x-nueva.jpg',
    });
    Object.values(imagenes).forEach((imagen) => {
      expect(existsSync(resolve('public', imagen.slice(1)))).toBe(true);
    });
  });

  it('contiene la información oficial de la empresa Grupo Partes El Salvador', () => {
    expect(deltaData.empresa.nombre).toContain('DELTA');
    expect(deltaData.empresa.distribuidorOficial).toBe('GRUPO PARTES');
    expect(deltaData.empresa.telefonoFijo).toBe('+503 2319-4425');
    expect(deltaData.empresa.celularWhatsapp).toBe('+503 6030 7155');
    expect(deltaData.empresa.whatsappClean).toBe('50360307155');
    expect(deltaData.empresa.email).toBe('ventas@airlessdelta.com');
    expect(deltaData.empresa.direccion).toContain('Lourdes Colón');
  });

  it('contiene exactamente los 8 apartados para la navegación', () => {
    expect(deltaData.apartados).toHaveLength(8);
    const ids = deltaData.apartados.map((a) => a.id);
    expect(ids).toEqual([
      'inicio',
      'maquinaria',
      'accesorios',
      'repuestos',
      'aplicaciones',
      'mantenimiento',
      'nosotros',
      'contacto',
    ]);
  });

  it('contiene las 13 máquinas oficiales con especificaciones completas', () => {
    expect(deltaData.maquinas.length).toBe(13);
    deltaData.maquinas.forEach((m) => {
      expect(m.id).toBeTruthy();
      expect(m.nombre).toBeTruthy();
      expect(m.categoria).toBeTruthy();
      expect(m.motor).toBeTruthy();
      expect(m.potencia).toBeTruthy();
      expect(m.caudal).toBeTruthy();
      expect(m.presion).toBeTruthy();
      expect(m.materiales.length).toBeGreaterThan(0);
      expect(m.tag2027).toBe('Línea 2027');
    });
  });

  it('mantiene el orden solicitado en el hero y el catálogo, con ficha 2027 correcta', () => {
    const nombres = deltaData.maquinas.map((m) => m.nombre);
    expect(nombres.slice(0, 6)).toEqual([
      'DELTA ULTRA MAX II 395 XR',
      'DELTA ULTRA 1095 XP',
      'DELTA ULTRA MARK V',
      'DELTA GMAX II 7900',
      'DELTA ULTRA MAX II 495 XR',
      'DELTA ULTRA MARK X',
    ]);

    const maquina = (id) => deltaData.maquinas.find((m) => m.id === id);
    expect(maquina('395-xr')).toMatchObject({
      motor: 'Brushless 220V (Controlador Electrónico)',
      potencia: '1.5 kW (1,500 W)',
      caudal: '2.0 Litros / Minuto',
      peso: '16.5 kg',
    });
    expect(maquina('495-xr')).toMatchObject({
      motor: 'Brushless 110V (Controlador Electrónico)',
      potencia: '2300 W',
      caudal: '2.2 Litros / Minuto',
      peso: '17 kg',
    });
    expect(maquina('gmax-7900')).toMatchObject({
      motor: 'HONDA 6.5 HP (Gasolina)',
      potencia: '6.5 HP',
      caudal: '8.7 Litros / Minuto',
      peso: '69 kg',
    });
  });

  it('incluye modelos emblemáticos de los PDFs (395 XR, Mark V, GMAX 7900, H20, DT-311, DT-5500)', () => {
    const nombres = deltaData.maquinas.map((m) => m.nombre);
    expect(nombres).toContain('DELTA ULTRA MAX II 395 XR');
    expect(nombres).toContain('DELTA ULTRA MAX II 495 XR');
    expect(nombres).toContain('DELTA ULTRA 1095 XP');
    expect(nombres).toContain('DELTA ULTRA MARK V');
    expect(nombres).toContain('DELTA ULTRA MARK X');
    expect(nombres).toContain('DELTA GMAX II 7900');
    expect(nombres).toContain('DELTA H20-1');
    expect(nombres).toContain('DELTA H20-4');
    expect(nombres).toContain('DELTA DT-311');
    expect(nombres).toContain('DELTA DT-5500');
  });

  it('incluye los modelos de tráfico, mortero y concreto solicitados', () => {
    const nombres = deltaData.maquinas.map((m) => m.nombre);
    [
      'DELTA H20-1',
      'DELTA H20-4',
      'DELTA DT-311',
      'DELTA DT-511',
      'DELTA DT-711',
      'DELTA DT-5500',
      'DELTA DT-7500',
    ].forEach((nombre) => expect(nombres).toContain(nombre));
  });

  it('incluye los equipos Industrial / Naval con especificaciones bajo consulta', () => {
    expect(deltaData.categoriasMaquinaria.map((categoria) => categoria.id)).toContain(
      'industrial-naval'
    );
    expect(deltaData.equiposEspeciales.map((equipo) => equipo.nombre)).toEqual([
      'GH 933',
      'KING 74:1',
    ]);
  });

  it('incluye los 22 accesorios oficiales de la modificación 3', () => {
    expect(deltaData.accesorios.map((seccion) => seccion.id)).toEqual([
      'pistolas',
      'boquillas',
      'mangueras',
      'extensiones',
      'filtros',
      'otros',
    ]);
    expect(deltaData.accesorios.reduce((total, seccion) => total + seccion.items.length, 0)).toBe(22);
    const pistolas = deltaData.accesorios.find((seccion) => seccion.id === 'pistolas');
    expect(pistolas.documento).toBe('/catalogos/pistola-airless-7200-psi.pdf');
    expect(existsSync(resolve('public', pistolas.documento.slice(1)))).toBe(true);
    const imagenes = deltaData.accesorios.flatMap((seccion) =>
      seccion.items.map((item) => item.imagen)
    );
    expect(new Set(imagenes).size).toBe(22);
    imagenes.forEach((imagen) => {
      expect(imagen).toMatch(/^\/img\/accesorios\/productos\/[a-z0-9-]+\.webp$/);
      expect(existsSync(resolve('public', imagen.slice(1)))).toBe(true);
    });
  });

  it('contiene el cronograma de mantenimiento oficial en 4 fases', () => {
    expect(deltaData.mantenimientoCronograma).toHaveLength(4);
    const frecuencias = deltaData.mantenimientoCronograma.map((f) => f.frecuencia);
    expect(frecuencias[0]).toContain('DIARIO');
    expect(frecuencias[1]).toContain('SEMANAL');
    expect(frecuencias[2]).toContain('MENSUAL');
    expect(frecuencias[3]).toContain('ANUAL');
  });

  it('contiene los 6 campos beneficiados de la industria', () => {
    expect(deltaData.camposBeneficiados).toHaveLength(6);
    const ids = deltaData.camposBeneficiados.map((c) => c.id);
    expect(ids.slice(0, 4)).toEqual([
      'residencial',
      'comercial-institucional',
      'metalmecanica',
      'ebanisteria',
    ]);
    deltaData.camposBeneficiados.slice(0, 4).forEach((sector) => {
      expect(existsSync(resolve('public', sector.imagen.slice(1)))).toBe(true);
    });
    expect(ids).toContain('construccion-pesada');
    expect(ids).toContain('vial-municipal');
  });

  it('asigna imágenes reales extraídas de los PDFs a todas las entidades', () => {
    // Empresa
    expect(deltaData.empresa.imagenBodega).toBe('/img/empresa/bodega-salvador.jpg');
    expect(deltaData.empresa.imagenHero).toBe('/img/hero/hero-airless.webp');

    // 13 Máquinas
    deltaData.maquinas.forEach((m) => {
      expect(m.imagen).toBeTruthy();
      expect(m.imagen).toMatch(/^\/img\/maquinas\/[a-z0-9\-]+\.(webp|jpg|png)$/);
    });

    // Accesorios
    deltaData.accesorios.forEach((acc) => {
      expect(acc.imagen).toBeTruthy();
      expect(acc.imagen).toMatch(/^\/img\/accesorios\/productos\/[a-z0-9-]+\.webp$/);
      expect(existsSync(resolve('public', acc.imagen.slice(1)))).toBe(true);
    });

    // Repuestos
    deltaData.repuestos.forEach((rep) => {
      expect(rep.imagen).toBeTruthy();
      expect(rep.imagen).toContain('/img/repuestos/');
    });

    // Campos beneficiados
    deltaData.camposBeneficiados.forEach((c) => {
      expect(c.imagen).toBeTruthy();
      expect(c.imagen).toMatch(/^\/img\/industrias\//);
    });
  });

  it('genera enlaces de cotización WhatsApp con el número y modelo exactos', () => {
    const url = new URL(buildMachineWhatsAppQuoteUrl('DELTA ULTRA MAX II 395 XR'));
    expect(url.origin + url.pathname).toBe('https://wa.me/50360307155');
    expect(url.searchParams.get('text')).toBe(
      'Hola Grupo Partes El Salvador, deseo cotizar el equipo: DELTA ULTRA MAX II 395 XR.'
    );
  });
});
