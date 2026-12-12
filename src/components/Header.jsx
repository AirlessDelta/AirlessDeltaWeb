import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { deltaData } from '../data/deltaData';
import { useCart } from '../context/CartContext';
import { featureFlags } from '../config/featureFlags';
import { siteRoutes } from '../config/siteSeo';

/**
 * Cabecera Sticky con navegación Hallmark:
 * - Botón de Carrito opcional según featureFlags de entrega
 * - Menú móvil accesible con cierre por Escape y áreas táctiles >= 44x44px
 */
export default function Header({ apartadoActivo, setApartadoActivo, onScrollToTop }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems, abrirCarrito } = useCart();

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (id, event) => {
    event?.preventDefault();
    setApartadoActivo(id);
    setMobileMenuOpen(false);
    if (onScrollToTop) {
      onScrollToTop();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // En el menú desktop excluimos 'contacto' porque ya tiene su botón primario 'ASESORÍA & VENTAS'
  const navItemsDesktop = deltaData.apartados.filter((item) => item.id !== 'contacto');

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-line-soft shadow-sm">
      <div className="max-w-[1240px] mx-auto px-4 lg:px-6 xl:px-8 h-20 flex items-center justify-between gap-2 xl:gap-4 flex-nowrap">
        
        {/* Logotipo horizontal DELTA */}
        <button
          type="button"
          onClick={() => handleNavClick('inicio')}
          className="flex items-center gap-2 group text-left cursor-pointer outline-none focus:outline-none select-none flex-shrink-0"
          style={{ outline: 'none', boxShadow: 'none' }}
          aria-label="DELTA Industrial Spray Machine · El Salvador"
        >
          <img
            src="/img/logo-delta-horizontal.png"
            alt="DELTA Industrial Spray Machine"
            className="h-[38px] w-auto sm:h-[46px] xl:h-[52px] object-contain flex-shrink-0 group-hover:scale-[1.02] transition-transform"
          />
        </button>

        {/* Desktop Nav - Apartados (Espaciado milimétrico para 0 desbordes en laptops) */}
        <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2.5 2xl:space-x-4 flex-shrink" aria-label="Navegación principal">
          {navItemsDesktop.map((item) => {
            const isActive = apartadoActivo === item.id;
            return (
              <a
                key={item.id}
                href={siteRoutes[item.id].path}
                onClick={(event) => handleNavClick(item.id, event)}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center font-condensed font-bold text-[12px] xl:text-[13px] tracking-[0.03em] uppercase py-2 px-1 xl:px-2 cursor-pointer transition-colors relative max-w-[112px] whitespace-normal text-center leading-tight outline-none focus:outline-none focus:ring-0 active:outline-none focus-visible:outline-none select-none border-0 ${
                  isActive
                    ? 'text-blue border-b-2 border-blue'
                    : 'text-navy hover:text-blue'
                }`}
                style={{ outline: 'none', boxShadow: 'none', borderTop: 'none', borderLeft: 'none', borderRight: 'none' }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Botón Carrito (si está activo) y Botón Primario de Asesoría */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-3 flex-shrink-0">
          {featureFlags.carritoCotizacion && (
            <button
              type="button"
              onClick={abrirCarrito}
              className="relative px-2.5 xl:px-3 py-2 bg-navy hover:bg-navy-deep text-white border border-navy transition-all flex items-center gap-1.5 xl:gap-2 cursor-pointer group shadow-sm select-none outline-none focus:outline-none min-h-[44px]"
              aria-label={`Ver lista de cotización (${totalItems} productos)`}
            >
              <ShoppingBag className="w-4 h-4 text-slate-300 group-hover:scale-110 transition-transform" />
              <span className="font-condensed font-bold text-xs uppercase tracking-wider hidden xl:inline">
                COTIZACIÓN
              </span>
              {totalItems > 0 && (
                <span className="bg-blue text-white text-[11px] font-condensed font-bold px-1.5 py-0.2 rounded-full min-w-[18px] text-center shadow">
                  {totalItems}
                </span>
              )}
            </button>
          )}

          {/* Botón Primario: Asesoría Técnica & Ventas */}
          <a
            href={siteRoutes.contacto.path}
            onClick={(event) => handleNavClick('contacto', event)}
            className="btn-primary py-2 px-3 xl:px-4 text-xs xl:text-sm tracking-wider select-none outline-none focus:outline-none whitespace-nowrap min-h-[44px]"
          >
            <span className="hidden xl:inline">ASESORÍA & VENTAS</span>
            <span className="xl:hidden">ASESORÍA</span>
          </a>
        </div>

        {/* Mobile Right Icons (Carrito condicional + Menú Hamburguesa >= 44px) */}
        <div className="lg:hidden flex items-center gap-1">
          {featureFlags.carritoCotizacion && (
            <button
              type="button"
              onClick={abrirCarrito}
              className="relative w-11 h-11 flex items-center justify-center text-navy hover:text-blue transition-colors focus:outline-none cursor-pointer"
              aria-label={`Ver lista de cotización (${totalItems} productos)`}
            >
              <ShoppingBag className="w-6 h-6 text-blue" />
              {totalItems > 0 && (
                <span className="absolute top-1.5 right-1.5 bg-blue text-white text-[10px] font-condensed font-bold w-5 h-5 rounded-circle flex items-center justify-center shadow">
                  {totalItems}
                </span>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-11 h-11 flex items-center justify-center text-navy hover:text-blue transition-colors focus:outline-none cursor-pointer"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu (Ajustado exactamente debajo del header) */}
      {mobileMenuOpen && (
        <div data-lenis-prevent className="lg:hidden fixed inset-x-0 top-20 bottom-0 bg-navy text-white z-50 flex flex-col justify-between p-6 overflow-y-auto overscroll-contain animate-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col space-y-1 pt-2" aria-label="Menú móvil de apartados">
            <span className="font-condensed text-xs font-bold uppercase tracking-widest text-blue-light mb-3 block">
              APARTADOS DEL SITIO
            </span>
            {deltaData.apartados.map((item, index) => {
              const isActive = apartadoActivo === item.id;
              return (
                <a
                  key={item.id}
                  href={siteRoutes[item.id].path}
                  onClick={(event) => handleNavClick(item.id, event)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-left font-condensed font-bold text-2xl uppercase tracking-wider py-3 px-3 min-h-[48px] border-b border-white/10 flex items-center justify-between transition-colors focus:outline-none ${
                    isActive ? 'text-white font-extrabold bg-white/10' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span>{item.label}</span>
                  </span>
                  <span className="text-xs font-normal text-muted-dark font-barlow">
                    0{index + 1}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="pt-6 pb-4 flex flex-col gap-3">
            {featureFlags.carritoCotizacion && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  abrirCarrito();
                }}
                className="btn-primary w-full py-3.5 px-4 text-base tracking-wider flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>VER MI LISTA DE COTIZACIÓN ({totalItems})</span>
              </button>
            )}
            <a
              href={siteRoutes.contacto.path}
              onClick={(event) => handleNavClick('contacto', event)}
              className="btn-primary w-full text-center py-3 text-base min-h-[48px]"
            >
              SOLICITAR ASESORÍA Y COTIZACIÓN
            </a>
            <div className="text-center font-barlow text-xs text-slate-300">
              WhatsApp El Salvador: {deltaData.empresa.celularWhatsapp}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
