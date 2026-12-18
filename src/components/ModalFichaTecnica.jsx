import React, { useEffect } from 'react';
import { X, Check, Phone, Plus, FileDown } from 'lucide-react';
import { deltaData } from '../data/deltaData';
import { useCart } from '../context/CartContext';
import { featureFlags } from '../config/featureFlags';

/**
 * Ficha Técnica con diseño híbrido Modal / Bottom-Sheet según SkillNexthezia:
 * - Totalmente contenido dentro del viewport (sin desbordes ni cortes horizontales)
 * - Muestra la imagen real de la máquina extraída de la Ficha Técnica oficial
 * - En móvil se adapta como Bottom Sheet accesible con arrastre
 * - En escritorio como panel modal centrado con backdrop blur
 * - Manejo de teclado (Escape para cerrar) y bloqueo de scroll de fondo
 */
export default function ModalFichaTecnica({ maquina, onClose, onCotizar }) {
  if (!maquina) return null;
  const { agregarItem, abrirCarrito } = useCart();

  // PDF de la ficha técnica: cada máquina define su archivo en `fichaPdf` (deltaData.js),
  // ubicado en public/catalogos/fichas/. Si no lo define, se usa el nombre FT <nombre>.pdf.
  const fichaPdfUrl = encodeURI(
    maquina.fichaPdf || `/catalogos/fichas/FT ${maquina.nombre}.pdf`
  );

  // WhatsApp no permite adjuntar archivos desde un enlace: se envía la URL pública de la foto,
  // que WhatsApp muestra como vista previa dentro del chat.
  const imagenUrl = new URL(maquina.imagen, window.location.origin).href;
  const mensajeWhatsapp =
    `Hola Grupo Partes, deseo cotizar el equipo ${maquina.nombre}.\n\nFoto del equipo: ${imagenUrl}`;
  const enlaceWhatsapp = `https://wa.me/${deltaData.empresa.whatsappClean}?text=${encodeURIComponent(mensajeWhatsapp)}`;

  // Envía la foto como archivo adjunto real usando el menú "Compartir" del dispositivo.
  // Si el navegador no lo soporta (la mayoría de escritorios), abre WhatsApp con el enlace de la foto.
  const enviarWhatsappConFoto = async () => {
    try {
      const respuesta = await fetch(maquina.imagen);
      const blob = await respuesta.blob();
      const archivo = new File([blob], `${maquina.id}.png`, { type: blob.type || 'image/png' });
      const datos = {
        files: [archivo],
        text: `Hola Grupo Partes, deseo cotizar el equipo ${maquina.nombre}.`,
      };
      if (navigator.canShare && navigator.canShare(datos)) {
        await navigator.share(datos);
        return;
      }
    } catch (error) {
      if (error && error.name === 'AbortError') return; // la persona canceló
    }
    window.open(enlaceWhatsapp, '_blank', 'noopener,noreferrer');
  };

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-titulo"
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-navy/80 backdrop-blur-sm overflow-hidden"
      onClick={onClose}
    >
      <div
        className="bg-white text-navy w-full sm:max-w-3xl border-t-4 sm:border-2 border-navy shadow-2xl relative max-h-[90dvh] sm:max-h-[85vh] flex flex-col overflow-hidden animate-in slide-in-from-bottom sm:zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Drag / Sheet Handle Indicator */}
        <div className="sm:hidden w-12 h-1 bg-line-crisp rounded-circle mx-auto my-2 flex-shrink-0" />

        {/* Modal Top Bar */}
        <div className="bg-navy text-white p-4 sm:p-5 flex items-center justify-between border-b border-navy-card flex-shrink-0">
          <div className="pr-2 min-w-0">
            <span className="text-[11px] font-condensed font-bold tracking-widest text-blue-light uppercase block">
              FICHA TÉCNICA OFICIAL · DELTA 2027
            </span>
            <h3 id="modal-titulo" className="font-condensed font-bold text-xl sm:text-2xl uppercase tracking-tight">
              {maquina.nombre}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-11 h-11 flex items-center justify-center text-white hover:text-blue-light hover:bg-white/10 transition-colors focus:outline-none min-h-[44px] min-w-[44px] flex-shrink-0 cursor-pointer"
            aria-label="Cerrar ficha técnica"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body with smooth internal scroll */}
        <div data-lenis-prevent className="p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto overflow-x-hidden flex-1 overscroll-contain">

          {/* Header Product Showcase with Real Extracted Image */}
          <div className="bg-panel p-4 sm:p-5 border border-line flex flex-col sm:flex-row items-center gap-5">
            <div className="w-36 h-36 sm:w-44 sm:h-44 studio-stage border border-line p-3 flex items-center justify-center flex-shrink-0 relative overflow-hidden">
              <img
                src={maquina.imagen}
                alt={maquina.nombre}
                className="max-h-full max-w-full object-contain filter drop-shadow-md"
              />
            </div>
            <div className="min-w-0 flex-1 text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
                <span className="bg-blue text-white font-condensed font-bold text-xs uppercase px-2.5 py-0.5">
                  {maquina.tag2027}
                </span>
                <span className="bg-navy text-white font-condensed font-bold text-xs uppercase px-2.5 py-0.5">
                  PRESIÓN: {maquina.presion}
                </span>
              </div>
              <h4 className="font-condensed font-bold text-lg sm:text-xl text-navy uppercase leading-tight mb-1">
                {maquina.subtitulo}
              </h4>
              <p className="font-barlow text-xs text-muted mb-3">
                Línea distribuida y respaldada por Grupo Partes, El Salvador.
              </p>
              <div className="inline-flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-xs font-condensed font-bold text-blue uppercase bg-white px-3 py-1.5 border border-line">
                <span>CAUDAL: {maquina.caudal}</span>
                <span>•</span>
                <span>POTENCIA: {maquina.potencia}</span>
                <span>•</span>
                <span>BOQUILLA MÁX: {maquina.boquillaMax}</span>
              </div>
            </div>
          </div>

          {/* Technical Specs Grid: Responsive, sin recortes ni desbordes */}
          <div>
            <h4 className="font-condensed font-bold text-base uppercase tracking-wider text-navy border-b border-navy pb-1 mb-3">
              ESPECIFICACIONES TÉCNICAS DE FÁBRICA
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3 w-full">
              <div className="p-3 bg-panel border border-line min-w-0 flex flex-col justify-between">
                <span className="font-condensed text-[11px] uppercase text-muted block font-bold tracking-wider">MOTOR / VOLTAJE</span>
                <span className="font-condensed font-bold text-sm text-navy leading-tight mt-1">{maquina.motor}</span>
              </div>
              <div className="p-3 bg-panel border border-line min-w-0 flex flex-col justify-between">
                <span className="font-condensed text-[11px] uppercase text-muted block font-bold tracking-wider">POTENCIA MOTOR</span>
                <span className="font-condensed font-bold text-sm text-blue leading-tight mt-1">{maquina.potencia}</span>
              </div>
              <div className="p-3 bg-panel border border-line min-w-0 flex flex-col justify-between">
                <span className="font-condensed text-[11px] uppercase text-muted block font-bold tracking-wider">CAUDAL MÁXIMO</span>
                <span className="font-condensed font-bold text-sm text-navy leading-tight mt-1">{maquina.caudal}</span>
              </div>
              <div className="p-3 bg-panel border border-line min-w-0 flex flex-col justify-between">
                <span className="font-condensed text-[11px] uppercase text-muted block font-bold tracking-wider">PRESIÓN MÁXIMA</span>
                <span className="font-condensed font-bold text-sm text-navy leading-tight mt-1">{maquina.presion}</span>
              </div>
              <div className="p-3 bg-panel border border-line min-w-0 flex flex-col justify-between">
                <span className="font-condensed text-[11px] uppercase text-muted block font-bold tracking-wider">RENDIMIENTO / ÁREA</span>
                <span className="font-condensed font-bold text-sm text-navy leading-tight mt-1">{maquina.produccion}</span>
              </div>
              <div className="p-3 bg-panel border border-line min-w-0 flex flex-col justify-between">
                <span className="font-condensed text-[11px] uppercase text-muted block font-bold tracking-wider">BOQUILLA MÁXIMA</span>
                <span className="font-condensed font-bold text-sm text-navy leading-tight mt-1">{maquina.boquillaMax}</span>
              </div>
              <div className="p-3 bg-panel border border-line min-w-0 flex flex-col justify-between">
                <span className="font-condensed text-[11px] uppercase text-muted block font-bold tracking-wider">PESO TOTAL</span>
                <span className="font-condensed font-bold text-sm text-navy leading-tight mt-1">{maquina.peso}</span>
              </div>
              <div className="p-3 bg-panel border border-line min-w-0 flex flex-col justify-between">
                <span className="font-condensed text-[11px] uppercase text-muted block font-bold tracking-wider">
                  {maquina.maxManguera ? 'MÁXIMO MANGUERA' : 'CHASIS / ESTILO'}
                </span>
                <span className="font-condensed font-bold text-sm text-navy leading-tight mt-1">
                  {maquina.maxManguera || maquina.estilo}
                </span>
              </div>
              <div className="p-3 bg-panel border border-line min-w-0 flex flex-col justify-between">
                <span className="font-condensed text-[11px] uppercase text-muted block font-bold tracking-wider">RESISTENCIA & USO</span>
                <span className="font-condensed font-bold text-sm text-navy leading-tight mt-1">{maquina.resistencia}</span>
              </div>
            </div>
          </div>

          {/* Materiales y Pinturas Homologadas */}
          <div>
            <h4 className="font-condensed font-bold text-base uppercase tracking-wider text-navy border-b border-navy pb-1 mb-3">
              MATERIALES Y RECUBRIMIENTOS APTOS
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
              {maquina.materiales.map((mat, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2 bg-panel border border-line min-w-0">
                  <Check className="w-4 h-4 text-blue flex-shrink-0" />
                  <span className="font-barlow text-xs text-navy truncate font-medium">{mat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Ventajas Tecnológicas */}
          <div>
            <h4 className="font-condensed font-bold text-base uppercase tracking-wider text-navy border-b border-navy pb-1 mb-3">
              VENTAJAS DE INGENIERÍA
            </h4>
            <ul className="space-y-2 font-barlow text-xs sm:text-sm text-navy">
              {maquina.ventajas.map((v, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-2 h-2 rounded-circle bg-blue flex-shrink-0 mt-1.5" />
                  <span className="leading-snug">{v}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Garantía y Respaldo Oficial Grupo Partes */}
          <div className="p-4 bg-panel border border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-white border border-line flex items-center justify-center flex-shrink-0 text-navy">
                <Check className="w-4 h-4 text-blue" />
              </div>
              <div>
                <strong className="font-condensed font-bold text-sm uppercase block tracking-wider text-navy">
                  RESPALDO Y GARANTÍA OFICIAL · GRUPO PARTES
                </strong>
                <span className="font-barlow text-xs text-muted">
                  {deltaData.empresa.beneficioGarantia}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="bg-paper p-4 sm:p-5 border-t border-line flex flex-col-reverse sm:flex-row items-center justify-between gap-3 flex-shrink-0">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary py-2.5 px-4 text-xs flex-1 sm:flex-none text-center min-h-[44px]"
            >
              CERRAR
            </button>

            <a
              href={fichaPdfUrl}
              download={`FT ${maquina.nombre}.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] bg-white border border-blue text-blue hover:bg-blue hover:text-white font-condensed font-bold text-xs uppercase tracking-wider transition-colors select-none cursor-pointer"
            >
              <FileDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
              <span>DESCARGAR PDF</span>
              <span className="sr-only">(se abre en una pestaña nueva)</span>
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2 w-full sm:w-auto">
            {featureFlags.carritoCotizacion ? (
              <button
                type="button"
                onClick={() => {
                  agregarItem({
                    id: maquina.id,
                    nombre: maquina.nombre,
                    tipo: 'maquina',
                    imagen: maquina.imagen,
                    subtitulo: maquina.subtitulo,
                    detalle: `Presión: ${maquina.presion} · Motor: ${maquina.motor} · Caudal: ${maquina.caudal}`,
                  });
                  onClose();
                  abrirCarrito();
                }}
                className="btn-primary py-2.5 px-5 text-xs w-full sm:w-auto flex items-center justify-center gap-1.5 min-h-[44px]"
              >
                <Plus className="w-4 h-4" />
                <span>+ AGREGAR A COTIZACIÓN</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  if (onCotizar) onCotizar(maquina.nombre);
                }}
                className="btn-primary py-2.5 px-5 text-xs w-full sm:w-auto flex items-center justify-center gap-1.5 min-h-[44px]"
              >
                <span>SOLICITAR COTIZACIÓN</span>
              </button>
            )}

            <button
              type="button"
              onClick={enviarWhatsappConFoto}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-navy hover:bg-navy-deep text-white border border-navy font-condensed font-bold text-xs uppercase tracking-wider transition-colors min-h-[44px] select-none cursor-pointer"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>COTIZAR POR WHATSAPP</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
