import React, { useState } from 'react';
import {
  ArrowRight,
  Plus,
  ShoppingBag,
  Check,
  X as XIcon,
} from 'lucide-react';
import { deltaData } from '../data/deltaData';
import { useCart } from '../context/CartContext';
import { featureFlags } from '../config/featureFlags';
import CalculadoraBoquillas from '../components/CalculadoraBoquillas';

export default function Inicio({ setApartadoActivo, onVerFicha, onCotizar }) {
  const { agregarItem, abrirCarrito, totalItems } = useCart();
  const maquinasDestacadas = deltaData.maquinas.filter((m) => m.destacado);

  const handleCotizarDirecto = (nombreModelo) => {
    if (onCotizar) {
      onCotizar(nombreModelo);
    } else {
      setApartadoActivo('contacto');
    }
  };

  // Sectores principales para el selector editorial (cada uno con su fotografía real única)
  const sectoresPrincipales = [
    deltaData.camposBeneficiados.find((c) => c.id === 'vigas-metal'),
    deltaData.camposBeneficiados.find((c) => c.id === 'drywall-tablaroca'),
    deltaData.camposBeneficiados.find((c) => c.id === 'techos-impermeables'),
    deltaData.camposBeneficiados.find((c) => c.id === 'senializacion-vial'),
  ].filter(Boolean);

  const [sectorActivo, setSectorActivo] = useState(sectoresPrincipales[0]);

  // Modelos destacados en el escaparate del Hero (alineados 1:1 con deltaData.js)
  const modelosHero = [
    {
      id: "1095-xp",
      nombre: "DELTA ULTRA 1095 XP",
      subtitulo: "Alto Caudal · Doble Manguera",
      presion: "3250 PSI",
      caudal: "4.8 L/min",
      motor: "Brushless 110V (3000W)",
      boquilla: '0.037"',
      imagen: "/img/maquinas/1095-xp.png",
    },
    {
      id: "395-xr",
      nombre: "DELTA ULTRA MAX II 395 XR",
      subtitulo: "Portátil 20 kg · Uso Continuo",
      presion: "3250 PSI",
      caudal: "2.0 L/min",
      motor: "Brushless 220V (1500W)",
      boquilla: '0.021"',
      imagen: "/img/maquinas/395-xr.png",
    },
    {
      id: "mark-v",
      nombre: "DELTA ULTRA MARK V",
      subtitulo: "Masilla & Epóxicos Densos",
      presion: "3300 PSI",
      caudal: "6.0 L/min",
      motor: "Brushless 220V (4000W)",
      boquilla: '0.039"',
      imagen: "/img/maquinas/mark-v.png",
    },
    {
      id: "gmax-7900",
      nombre: "DELTA GMAX II 7900",
      subtitulo: "Motor Honda GX200 · Autonomía Total",
      presion: "3300 PSI",
      caudal: "8.3 L/min",
      motor: "Gasolina Honda 6.5 HP",
      boquilla: '0.047"',
      imagen: "/img/maquinas/gmax-7900.png",
    },
  ];

  const [modeloHeroActivo, setModeloHeroActivo] = useState(modelosHero[0]);

  const handleAgregarHeroACotizar = () => {
    agregarItem({
      id: modeloHeroActivo.id,
      nombre: modeloHeroActivo.nombre,
      tipo: 'maquina',
      imagen: modeloHeroActivo.imagen,
      subtitulo: modeloHeroActivo.subtitulo,
      detalle: `Presión: ${modeloHeroActivo.presion} · Motor: ${modeloHeroActivo.motor} · Caudal: ${modeloHeroActivo.caudal}`,
    });
  };

  const handleVerFichaDesdeHero = () => {
    const maquinaCompleta = deltaData.maquinas.find((m) => m.id === modeloHeroActivo.id);
    if (maquinaCompleta && onVerFicha) {
      onVerFicha(maquinaCompleta);
    } else {
      setApartadoActivo('maquinaria');
    }
  };

  return (
    <div className="bg-paper text-navy">
      
      {/* 1. HERO EDITORIAL INDUSTRIAL (Fondo arquitectónico real + Escaparate limpio de equipo) */}
      <section className="relative bg-navy text-white pt-10 sm:pt-14 pb-12 lg:pb-16 border-b border-navy-card overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
          style={{ backgroundImage: "url('/img/hero/hero-airless.png')" }}
        />
        <div className="relative z-10 max-w-[1240px] mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.95fr] gap-8 lg:gap-12 items-center">
            
            {/* Columna Izquierda: Propuesta técnica directa sin cajas KPI artificiales */}
            <div>
              <p className="font-condensed font-bold text-xs uppercase tracking-[0.16em] text-blue-light mb-3">
                GRUPO PARTES · DISTRIBUIDOR OFICIAL DELTA EN EL SALVADOR
              </p>

              <h1 className="font-condensed font-bold text-[34px] leading-[1.08] sm:text-[48px] lg:text-[58px] uppercase tracking-tight text-white mb-5">
                SISTEMAS DE PULVERIZACIÓN AIRLESS Y ALTA PRESIÓN
              </h1>

              <p className="font-barlow text-base sm:text-lg leading-relaxed text-slate-200 max-w-xl mb-7">
                Equipos industriales con motores Brushless y Honda a gasolina hasta 3300 PSI. Mayor rendimiento por jornada, cero niebla suspendida y respaldo local de repuestos en Lourdes Colón.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                <button
                  type="button"
                  onClick={() => setApartadoActivo('maquinaria')}
                  className="btn-primary text-center py-3 px-6 text-sm sm:text-base tracking-wider min-h-[48px]"
                >
                  CATÁLOGO DE MAQUINARIA (13 EQUIPOS)
                </button>
                {featureFlags.carritoCotizacion ? (
                  <button
                    type="button"
                    onClick={abrirCarrito}
                    className="px-5 py-3 border border-white/30 hover:border-white text-white font-condensed font-bold text-sm sm:text-base tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer min-h-[48px]"
                  >
                    <ShoppingBag className="w-4 h-4 text-blue-light" />
                    <span>LISTA DE COTIZACIÓN ({totalItems})</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setApartadoActivo('contacto')}
                    className="px-5 py-3 border border-white/30 hover:border-white text-white font-condensed font-bold text-sm sm:text-base tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer min-h-[48px]"
                  >
                    <span>SOLICITAR ASESORÍA</span>
                    <ArrowRight className="w-4 h-4 text-blue-light" />
                  </button>
                )}
              </div>

              {/* Línea editorial de especificaciones (sin 4 cajas KPI tipo dashboard) */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-6 mt-7 border-t border-white/15 font-barlow text-sm text-slate-300">
                <span><strong className="font-condensed text-white uppercase tracking-wide">Hasta 8.3 L/min</strong> caudal</span>
                <span className="text-white/25">·</span>
                <span><strong className="font-condensed text-white uppercase tracking-wide">3300 PSI</strong> presión máx.</span>
                <span className="text-white/25">·</span>
                <span><strong className="font-condensed text-white uppercase tracking-wide">Stock OEM</strong> en El Salvador</span>
              </div>
            </div>

            {/* Columna Derecha: Escaparate limpio de producto sobre fondo blanco */}
            <div className="bg-white text-navy border border-line">
              <div className="p-4 sm:p-5 border-b border-line flex items-center justify-between gap-2 bg-paper">
                <div>
                  <span className="font-condensed font-bold text-[11px] uppercase tracking-wider text-blue block">
                    SERIE PROFESIONAL 2027
                  </span>
                  <h2 className="font-condensed font-bold text-xl uppercase text-navy leading-tight">
                    {modeloHeroActivo.nombre}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handleVerFichaDesdeHero}
                  className="font-condensed font-bold text-xs uppercase text-blue hover:text-navy transition-colors cursor-pointer whitespace-nowrap min-h-[44px] flex items-center gap-1"
                >
                  <span>FICHA TÉCNICA</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="studio-stage p-5 flex items-center justify-center h-56 sm:h-64 border-b border-line">
                <img
                  key={modeloHeroActivo.id}
                  src={modeloHeroActivo.imagen}
                  alt={modeloHeroActivo.nombre}
                  className="max-h-full max-w-full object-contain animate-in fade-in duration-200"
                />
              </div>

              {/* Especificaciones en una línea limpia + acción */}
              <div className="px-4 sm:px-5 py-3.5 bg-white border-b border-line flex flex-wrap items-center justify-between gap-3">
                <div className="font-barlow text-xs sm:text-sm text-muted flex flex-wrap items-center gap-x-3 gap-y-1">
                  <strong className="text-navy font-condensed text-sm">{modeloHeroActivo.presion}</strong>
                  <span>•</span>
                  <strong className="text-navy font-condensed text-sm">{modeloHeroActivo.caudal}</strong>
                  <span>•</span>
                  <span>{modeloHeroActivo.motor}</span>
                </div>
                {featureFlags.carritoCotizacion ? (
                  <button
                    type="button"
                    onClick={handleAgregarHeroACotizar}
                    className="btn-primary py-2 px-4 text-xs min-h-[44px]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>+ COTIZAR</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleCotizarDirecto(modeloHeroActivo.nombre)}
                    className="btn-primary py-2 px-4 text-xs min-h-[44px]"
                  >
                    <span>COTIZAR EQUIPO</span>
                  </button>
                )}
              </div>

              {/* Selector rápido de modelos */}
              <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-line bg-panel">
                {modelosHero.map((m) => {
                  const isSel = modeloHeroActivo.id === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setModeloHeroActivo(m)}
                      className={`min-h-[44px] px-2 py-2 text-xs font-condensed font-bold uppercase transition-colors cursor-pointer truncate ${
                        isSel
                          ? 'bg-navy text-white'
                          : 'text-muted hover:text-navy hover:bg-white'
                      }`}
                    >
                      {m.nombre.replace('DELTA ULTRA MAX II ', '').replace('DELTA ULTRA ', '').replace('DELTA ', '')}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. SECTORES DE APLICACIÓN EN OBRA (Selector Editorial de 2 Columnas — Cero 4 Tarjetas Cliché) */}
      <section className="py-14 lg:py-20 max-w-[1240px] mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-line mb-8">
          <div>
            <h2 className="font-condensed font-bold text-3xl sm:text-4xl uppercase text-navy tracking-tight">
              APLICACIÓN EN OBRA POR SECTOR
            </h2>
            <p className="font-barlow text-sm sm:text-base text-muted mt-1 max-w-2xl">
              Seleccione el tipo de proyecto para revisar el recubrimiento recomendado y la máquina adecuada.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setApartadoActivo('aplicaciones')}
            className="inline-flex items-center gap-2 font-condensed font-bold text-blue hover:text-navy uppercase text-sm cursor-pointer whitespace-nowrap min-h-[44px]"
          >
            <span>VER TODOS LOS SECTORES</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-6 lg:gap-8 items-stretch bg-white border border-line">
          {/* Lista de selección a la izquierda */}
          <div className="divide-y divide-line border-b lg:border-b-0 lg:border-r border-line flex flex-col">
            {sectoresPrincipales.map((sector, idx) => {
              const activo = sectorActivo?.id === sector.id;
              return (
                <button
                  key={sector.id}
                  type="button"
                  onClick={() => setSectorActivo(sector)}
                  className={`flex-1 text-left p-5 sm:p-6 transition-colors cursor-pointer flex items-center justify-between gap-4 min-h-[72px] ${
                    activo ? 'bg-navy text-white' : 'bg-white text-navy hover:bg-panel'
                  }`}
                >
                  <div>
                    <span className={`font-condensed text-xs font-bold uppercase tracking-wider block mb-1 ${activo ? 'text-blue-light' : 'text-muted'}`}>
                      0{idx + 1} · {sector.equipoRecomendado.split('/')[0].trim()}
                    </span>
                    <span className="font-condensed font-bold text-xl uppercase leading-tight block">
                      {sector.titulo}
                    </span>
                  </div>
                  <ArrowRight className={`w-4 h-4 flex-shrink-0 ${activo ? 'text-white' : 'text-muted'}`} />
                </button>
              );
            })}
          </div>

          {/* Detalle del sector seleccionado a la derecha */}
          {sectorActivo && (
            <div className="flex flex-col justify-between">
              <div className="h-56 sm:h-64 bg-panel overflow-hidden border-b border-line">
                <img
                  key={sectorActivo.id}
                  src={sectorActivo.imagen}
                  alt={sectorActivo.titulo}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-condensed font-bold text-2xl uppercase text-navy mb-2">
                    {sectorActivo.titulo}
                  </h3>
                  <p className="font-barlow text-sm text-muted leading-relaxed mb-5">
                    {sectorActivo.descripcion}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {sectorActivo.ventajas.map((v, i) => (
                      <li key={i} className="font-barlow text-sm text-navy flex items-start gap-2">
                        <Check className="w-4 h-4 text-blue flex-shrink-0 mt-0.5" />
                        <span>{v}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="font-condensed font-bold text-xs uppercase text-muted">
                    EQUIPO SUGERIDO: <strong className="text-navy">{sectorActivo.equipoRecomendado}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setApartadoActivo('maquinaria')}
                    className="btn-primary py-2.5 px-5 text-xs min-h-[44px]"
                  >
                    VER EN CATÁLOGO
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. CALCULADORA TÉCNICA (Activable según featureFlags para Fase 2) */}
      {featureFlags.calculadoraBoquillas && (
        <section className="py-14 bg-panel border-y border-line">
          <div className="max-w-[1240px] mx-auto px-4 lg:px-8">
            <CalculadoraBoquillas
              onSeleccionarMaquina={onVerFicha}
              setApartadoActivo={setApartadoActivo}
            />
          </div>
        </section>
      )}

      {/* 4. EQUIPOS DESTACADOS DEL CATÁLOGO (Tarjetas proporcionadas sin cajas internas anidadas) */}
      <section className="py-14 lg:py-20 bg-white border-y border-line">
        <div className="max-w-[1240px] mx-auto px-4 lg:px-8">
          <div className="mb-8 pb-6 border-b border-line flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-condensed font-bold text-3xl sm:text-4xl uppercase text-navy tracking-tight">
                MÁQUINAS PULVERIZADORAS DESTACADAS
              </h2>
              <p className="font-barlow text-sm text-muted mt-1">
                Modelos eléctricos Brushless y de gasolina con entrega inmediata en bodega central.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setApartadoActivo('maquinaria')}
              className="inline-flex items-center gap-2 font-condensed font-bold text-blue hover:text-navy uppercase text-sm cursor-pointer min-h-[44px]"
            >
              <span>VER LOS 13 MODELOS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {maquinasDestacadas.slice(0, 6).map((m) => (
              <div
                key={m.id}
                className="bg-paper border border-line flex flex-col justify-between hover:border-navy transition-colors"
              >
                <div>
                  <div className="px-5 py-3 bg-white border-b border-line flex items-center justify-between">
                    <span className="font-condensed font-bold text-xs text-navy uppercase tracking-wider">
                      {m.potencia}
                    </span>
                    <span className="font-condensed font-bold text-xs text-blue uppercase tracking-wide">
                      {m.presion}
                    </span>
                  </div>

                  {/* Escaparate proporcionado */}
                  <div className="bg-white p-4 flex items-center justify-center h-44 sm:h-48 border-b border-line">
                    <img
                      src={m.imagen}
                      alt={m.nombre}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  <div className="p-5 bg-white">
                    <h3 className="font-condensed font-bold text-2xl uppercase text-navy mb-1 leading-tight">
                      {m.nombre}
                    </h3>
                    <p className="font-barlow text-xs text-muted mb-4 line-clamp-2">
                      {m.subtitulo}
                    </p>

                    <div className="divide-y divide-line-soft border-t border-line-soft font-barlow text-xs">
                      <div className="flex justify-between py-2">
                        <span className="text-muted">Caudal Máx:</span>
                        <strong className="text-navy font-semibold">{m.caudal}</strong>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="text-muted">Rendimiento:</span>
                        <strong className="text-navy font-semibold">{m.produccion}</strong>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="text-muted">Motorización:</span>
                        <strong className="text-navy font-semibold">{m.motor.split('(')[0]}</strong>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-panel border-t border-line flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onVerFicha(m)}
                    className="font-condensed font-bold text-xs text-navy hover:text-blue uppercase transition-colors cursor-pointer min-h-[44px] flex items-center gap-1"
                  >
                    <span>FICHA TÉCNICA</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  {featureFlags.carritoCotizacion ? (
                    <button
                      type="button"
                      onClick={() => handleAgregarACotizar(m)}
                      className="btn-primary py-2 px-4 text-xs inline-flex items-center gap-1.5 cursor-pointer min-h-[44px]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>+ COTIZAR</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleCotizarDirecto(m.nombre)}
                      className="btn-primary py-2 px-4 text-xs inline-flex items-center gap-1.5 cursor-pointer min-h-[44px]"
                    >
                      <span>COTIZAR</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MATRIZ TÉCNICA DE COMPARACIÓN: AIRLESS VS COMPRESOR */}
      <section className="py-14 lg:py-20 bg-paper">
        <div className="max-w-[1240px] mx-auto px-4 lg:px-8">
          <div className="mb-8">
            <h2 className="font-condensed font-bold text-3xl sm:text-4xl uppercase text-navy tracking-tight">
              AIRLESS DE ALTA PRESIÓN VS COMPRESOR TRADICIONAL
            </h2>
            <p className="font-barlow text-sm sm:text-base text-muted mt-1 max-w-3xl">
              Principio hidráulico de Pascal frente a atomización por aire comprimido en obra.
            </p>
          </div>

          <div className="overflow-x-auto border border-line bg-white">
            <table className="w-full text-left border-collapse font-barlow text-sm">
              <thead>
                <tr className="bg-navy text-white font-condensed text-base uppercase tracking-wider">
                  <th className="py-3.5 px-4 sm:px-6 w-1/4">Parámetro Técnico</th>
                  <th className="py-3.5 px-4 sm:px-6 w-3/8 bg-blue">Sistema Airless DELTA (Hidráulico)</th>
                  <th className="py-3.5 px-4 sm:px-6 w-3/8 bg-navy-card">Compresor de Aire Convencional</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line-soft">
                {deltaData.diferenciasAirlessVsCompresor.map((d, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-panel'}>
                    <td className="py-4 px-4 sm:px-6 font-condensed font-bold text-navy uppercase text-sm sm:text-base">
                      {d.caracteristica}
                    </td>
                    <td className="py-4 px-4 sm:px-6 text-navy font-medium bg-blue/5">
                      <div className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{d.airless}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 sm:px-6 text-muted">
                      <div className="flex items-start gap-2">
                        <XIcon className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                        <span>{d.compresor}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. CIERRE CON ASESORÍA DIRECTA */}
      <section className="py-12 bg-white border-t border-line">
        <div className="max-w-[1240px] mx-auto px-4 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="font-condensed font-bold text-2xl sm:text-3xl uppercase text-navy mb-1">
              RESPALDO TÉCNICO Y DEMOSTRACIÓN EN BODEGA
            </h3>
            <p className="font-barlow text-sm text-muted leading-relaxed">
              Incluye 1 mantenimiento preventivo gratuito al primer mes de compra y pruebas hidráulicas hasta 3300 PSI en Lourdes Colón, La Libertad.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setApartadoActivo('contacto')}
            className="btn-primary py-3 px-6 whitespace-nowrap text-sm cursor-pointer min-h-[44px]"
          >
            CONTACTAR ASESOR DE VENTAS
          </button>
        </div>
      </section>

    </div>
  );
}
