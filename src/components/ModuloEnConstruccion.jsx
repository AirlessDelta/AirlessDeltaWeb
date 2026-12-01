import React from 'react';
import { ArrowLeft, Check, Clock, Phone } from 'lucide-react';
import { deltaData } from '../data/deltaData';

/**
 * Vista sobria de módulo programado para Fase 2 (Hallmark UI + Meta Astryx).
 * Mantiene transparencia de cronograma con el cliente sin clichés ni ruido visual.
 */
export default function ModuloEnConstruccion({ modulo, setApartadoActivo }) {
  if (!modulo) return null;

  return (
    <section className="py-12 lg:py-20 bg-paper min-h-[70dvh] text-navy flex items-center">
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-white border border-line p-6 sm:p-10">
          <div className="h-1 bg-navy w-14 mb-5" />

          <div className="inline-flex items-center gap-2 px-3 py-1 bg-panel border border-line text-blue text-xs font-condensed font-bold uppercase tracking-wider mb-4">
            <Clock className="w-3.5 h-3.5" />
            <span>{modulo.etiquetaFase}</span>
          </div>

          <h1 className="font-condensed font-bold text-3xl sm:text-4xl uppercase text-navy tracking-tight mb-3">
            {modulo.titulo}
          </h1>

          <p className="font-barlow text-base text-muted leading-relaxed max-w-2xl mb-8">
            {modulo.resumen}
          </p>

          <div className="bg-panel border border-line p-5 sm:p-6 mb-8">
            <span className="font-condensed font-bold text-xs uppercase tracking-wider text-navy block mb-3">
              ALCANCE INCLUIDO EN LA ENTREGA FINAL DEL MES
            </span>
            <ul className="space-y-2.5">
              {modulo.entregables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 font-barlow text-sm text-navy">
                  <Check className="w-4 h-4 text-blue flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={() => setApartadoActivo('maquinaria')}
              className="btn-primary py-3 px-6 text-sm flex items-center justify-center gap-2 min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>VOLVER AL CATÁLOGO DE MAQUINARIA</span>
            </button>

            <a
              href={`https://wa.me/${deltaData.empresa.whatsappClean}?text=${encodeURIComponent(
                `Hola Grupo Partes, necesito información inmediata sobre ${modulo.titulo.toLowerCase()}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary py-3 px-6 text-sm flex items-center justify-center gap-2 min-h-[44px]"
            >
              <Phone className="w-4 h-4 text-whatsapp" />
              <span>ATENCIÓN DIRECTA WHATSAPP</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
