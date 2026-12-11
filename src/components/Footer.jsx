import React from 'react';
import { ArrowUp } from 'lucide-react';
import { deltaData } from '../data/deltaData';
import { useCart } from '../context/CartContext';

export default function Footer({ setApartadoActivo }) {
  const { empresa } = deltaData;
  const { abrirCarrito } = useCart();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const irApartado = (id) => {
    setApartadoActivo(id);
    window.location.hash = id;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-deep text-slate-400 border-t border-navy-card">
      <div className="max-w-[1240px] mx-auto px-4 lg:px-10 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
          
          {/* Col 1: Marca y distribuidor */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/img/logo-delta-horizontal.png"
                alt="DELTA Industrial Spray Machine"
                className="h-10 w-auto object-contain flex-shrink-0 brightness-0 invert"
              />
              <span className="font-condensed text-[10px] tracking-widest text-slate-400 uppercase">
                GRUPO PARTES · EL SALVADOR
              </span>
            </div>
            <p className="font-barlow text-sm text-slate-400 leading-relaxed mb-6">
              Conocemos las exigencias de cada aplicación y los materiales para recomendar el equipo adecuado y optimizar resultados.
            </p>
            <div className="inline-block border border-white/20 px-3 py-1 text-[11px] font-condensed font-bold uppercase tracking-wider text-slate-300">
              LÍNEA 2027 HOMOLOGADA
            </div>
          </div>

          {/* Col 2: Apartados Principales */}
          <div>
            <h4 className="font-condensed font-bold text-lg uppercase tracking-wider text-white mb-4 border-b border-navy-card pb-2">
              APARTADOS DEL SITIO
            </h4>
            <ul className="space-y-2.5 font-barlow text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => irApartado('inicio')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => irApartado('maquinaria')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Maquinaria
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => irApartado('accesorios')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Accesorios
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => irApartado('repuestos')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Repuestos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => irApartado('aplicaciones')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Tipo de Proyecto
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => irApartado('mantenimiento')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Mantenimiento / Formación Técnica
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={abrirCarrito}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Mi Cotización (Carrito de compras)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => irApartado('nosotros')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Nosotros / Distribuir Delta
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Modelos Clave */}
          <div>
            <h4 className="font-condensed font-bold text-lg uppercase tracking-wider text-white mb-4 border-b border-navy-card pb-2">
              EQUIPOS DESTACADOS
            </h4>
            <ul className="space-y-2 font-barlow text-xs text-slate-400">
              <li>DELTA ULTRA MAX II 395 XR</li>
              <li>DELTA ULTRA MAX II 495 XR</li>
              <li>DELTA ULTRA 1095 XP</li>
              <li>DELTA ULTRA MARK V</li>
              <li>DELTA ULTRA MARK X</li>
              <li>DELTA GMAX II 7900</li>
              <li>DELTA H20-1 & H20-4</li>
              <li>DELTA DT-311 & DT-511</li>
              <li>DELTA DT-5500</li>
            </ul>
          </div>

          {/* Col 4: Casa Matriz */}
          <div>
            <h4 className="font-condensed font-bold text-lg uppercase tracking-wider text-white mb-4 border-b border-navy-card pb-2">
              MATRIZ & BODEGA
            </h4>
            <div className="space-y-3 font-barlow text-sm text-slate-400">
              <p>
                <strong className="text-white block font-condensed uppercase tracking-wider text-xs">
                  Dirección:
                </strong>
                {empresa.direccion}
              </p>
              <p>
                <strong className="text-white block font-condensed uppercase tracking-wider text-xs">
                  Teléfono & WhatsApp:
                </strong>
                {empresa.telefonoFijo} · {empresa.celularWhatsapp}
              </p>
              <p>
                <strong className="text-white block font-condensed uppercase tracking-wider text-xs">
                  Email de Ventas:
                </strong>
                {empresa.email}
              </p>
              <p>
                <strong className="text-white block font-condensed uppercase tracking-wider text-xs">
                  Horario:
                </strong>
                {empresa.horario}
              </p>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-navy-card flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-barlow text-slate-500">
          <div>
            © {new Date().getFullYear()} DELTA Industrial Spray Machines · Grupo Partes El Salvador. Todos los derechos reservados.
          </div>
          <div className="flex items-center gap-6">
            <span className="font-condensed uppercase tracking-wider">
              Documentación técnica extraída de Catálogo y Ficha 2027
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-white hover:text-blue-light transition-colors font-condensed uppercase tracking-wider cursor-pointer"
            >
              <span>SUBIR</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
