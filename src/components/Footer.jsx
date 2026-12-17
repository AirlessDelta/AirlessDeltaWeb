import React from 'react';
import { ArrowUp, Facebook, Instagram, Music2 } from 'lucide-react';
import { deltaData } from '../data/deltaData';
import { useCart } from '../context/CartContext';
import { siteRoutes } from '../config/siteSeo';

export default function Footer({ setApartadoActivo, onScrollToTop }) {
  const { empresa } = deltaData;
  const { abrirCarrito } = useCart();

  const scrollToTop = () => {
    if (onScrollToTop) {
      onScrollToTop();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const irApartado = (id, event) => {
    event.preventDefault();
    setApartadoActivo(id);
    scrollToTop();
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
            <h4 className="font-condensed font-bold text-sm uppercase tracking-wider text-white mb-3">
              SÍGUENOS
            </h4>
            <div className="flex flex-wrap gap-2 mb-6">
              {empresa.redesSociales.map((red) => {
                const esFacebook = red.nombre === 'Facebook';
                const esInstagram = red.nombre === 'Instagram';
                const SocialIcon = esFacebook ? Facebook : esInstagram ? Instagram : Music2;

                return (
                  <a
                    key={red.nombre}
                    href={red.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 border px-3 py-2 font-condensed text-xs font-bold uppercase tracking-wide transition-colors ${
                      esFacebook
                        ? 'border-[#1877F2] bg-[#1877F2]/10 text-[#60A5FA] hover:bg-[#1877F2] hover:text-white'
                        : esInstagram
                          ? 'border-[#E1306C] bg-[#E1306C]/10 text-[#F472B6] hover:bg-[#E1306C] hover:text-white'
                          : 'border-[#FE2C55] bg-black text-white hover:border-[#25F4EE] hover:text-[#25F4EE]'
                    }`}
                  >
                    <SocialIcon
                      className={`h-4 w-4 ${
                        esFacebook
                          ? ''
                          : esInstagram
                            ? ''
                            : 'text-[#25F4EE] drop-shadow-[1px_1px_0_#FE2C55]'
                      }`}
                      aria-hidden="true"
                    />
                    {red.nombre}
                    <span className="sr-only">(se abre en una pestaña nueva)</span>
                  </a>
                );
              })}
            </div>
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
              {deltaData.apartados.map((apartado) => (
                <li key={apartado.id}>
                  <a
                    href={siteRoutes[apartado.id].path}
                    onClick={(event) => irApartado(apartado.id, event)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {apartado.label}
                  </a>
                </li>
              ))}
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
                  Teléfono fijo / WhatsApp de ventas:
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
                {empresa.horario.split(' | ').map((horario) => (
                  <span key={horario} className="block">
                    {horario}
                  </span>
                ))}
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
              id="scroll-to-top"
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-white hover:text-blue-light transition-colors font-condensed uppercase tracking-wider cursor-pointer"
              aria-label="Volver al inicio"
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
