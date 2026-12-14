import React, { useState, useEffect } from 'react';
import { useLenis } from 'lenis/react';
import Header from './components/Header';
import Footer from './components/Footer';
import ToastSnackbar from './components/ToastSnackbar';
import ModalFichaTecnica from './components/ModalFichaTecnica';
import ModalCarritoCotizacion from './components/ModalCarritoCotizacion';
import ModuloEnConstruccion from './components/ModuloEnConstruccion';
import { CartProvider } from './context/CartContext';
import { featureFlags } from './config/featureFlags';
import SeoMetadata from './components/SeoMetadata';
import { getRouteIdFromLocation, siteRoutes } from './config/siteSeo';

import Inicio from './vistas/Inicio';
import Maquinaria from './vistas/Maquinaria';
import Accesorios from './vistas/Accesorios';
import Repuestos from './vistas/Repuestos';
import Aplicaciones from './vistas/Aplicaciones';
import Mantenimiento from './vistas/Mantenimiento';
import Nosotros from './vistas/Nosotros';
import Contacto from './vistas/Contacto';

/**
 * Aplicación Airless DELTA — Nexthezia Hallmark Architecture:
 * - 8 apartados sincronizados con URL Hash y rollout progresivo por fases
 * - Modal / Bottom-sheet interactivo para fichas técnicas
 * - Toast / Snackbar no bloqueante para feedback instantáneo
 */
export default function App() {
  const [apartadoActivo, setApartadoActivo] = useState(() =>
    getRouteIdFromLocation(window.location.pathname, window.location.hash)
  );
  const [modeloPrecargado, setModeloPrecargado] = useState('');
  const [maquinaModal, setMaquinaModal] = useState(null);
  const [toast, setToast] = useState(null); // { mensaje, tipo }
  const lenis = useLenis();

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0);
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Mantiene compatibles los enlaces antiguos con hash y el historial del navegador.
  useEffect(() => {
    const syncLocation = () => {
      const routeId = getRouteIdFromLocation(window.location.pathname, window.location.hash);
      if (window.location.hash) {
        window.history.replaceState(null, '', siteRoutes[routeId].path);
      }
      setApartadoActivo(routeId);
    };

    syncLocation();
    window.addEventListener('popstate', syncLocation);
    window.addEventListener('hashchange', syncLocation);
    return () => {
      window.removeEventListener('popstate', syncLocation);
      window.removeEventListener('hashchange', syncLocation);
    };
  }, []);

  const mostrarToast = (mensaje, tipo = 'exito') => {
    setToast({ mensaje, tipo });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const navegarApartado = (id) => {
    const routeId = siteRoutes[id] ? id : 'inicio';
    const path = siteRoutes[routeId].path;
    if (window.location.pathname !== path || window.location.hash) {
      window.history.pushState(null, '', path);
    }
    setApartadoActivo(routeId);
    scrollToTop();
  };

  const handleCotizarModelo = (nombreModelo) => {
    setModeloPrecargado(nombreModelo);
    navegarApartado('contacto');
  };

  const renderApartado = () => {
    const moduloPendiente = featureFlags.modulosEnDesarrollo[apartadoActivo];
    if (moduloPendiente) {
      return (
        <ModuloEnConstruccion
          modulo={moduloPendiente}
          setApartadoActivo={navegarApartado}
        />
      );
    }

    switch (apartadoActivo) {
      case 'inicio':
        return (
          <Inicio
            setApartadoActivo={navegarApartado}
            onVerFicha={(m) => setMaquinaModal(m)}
            onCotizar={handleCotizarModelo}
          />
        );
      case 'maquinaria':
        return (
          <Maquinaria
            onVerFicha={(m) => setMaquinaModal(m)}
            setApartadoActivo={navegarApartado}
            onCotizar={handleCotizarModelo}
          />
        );
      case 'accesorios':
        return <Accesorios setApartadoActivo={navegarApartado} />;
      case 'repuestos':
        return <Repuestos setApartadoActivo={navegarApartado} />;
      case 'aplicaciones':
        return <Aplicaciones setApartadoActivo={navegarApartado} />;
      case 'mantenimiento':
        return <Mantenimiento setApartadoActivo={navegarApartado} />;
      case 'nosotros':
        return <Nosotros setApartadoActivo={navegarApartado} />;
      case 'contacto':
        return (
          <Contacto
            modeloPrecargado={modeloPrecargado}
            onMostrarToast={mostrarToast}
          />
        );
      default:
        return (
          <Inicio
            setApartadoActivo={navegarApartado}
            onVerFicha={(m) => setMaquinaModal(m)}
            onCotizar={handleCotizarModelo}
          />
        );
    }
  };

  return (
    <CartProvider onMostrarToast={mostrarToast}>
      <div className="min-h-[100dvh] flex flex-col bg-paper text-navy font-sans antialiased overflow-x-hidden selection:bg-blue selection:text-white">
        <SeoMetadata routeId={apartadoActivo} />

        {/* 1. Header sticky con navegación Hallmark */}
        <Header
          apartadoActivo={apartadoActivo}
          setApartadoActivo={navegarApartado}
          onScrollToTop={scrollToTop}
        />

        {/* 2. Contenido dinámico del apartado activo */}
        <main className="flex-1">{renderApartado()}</main>

        {/* 3. Footer corporativo institucional */}
        <Footer setApartadoActivo={navegarApartado} onScrollToTop={scrollToTop} />

        {/* 4. Modal / Slide-over Drawer del Carrito (solo activo cuando el flag está encendido) */}
        {featureFlags.carritoCotizacion && (
          <ModalCarritoCotizacion
            onNavegarApartado={navegarApartado}
            onMostrarToast={mostrarToast}
          />
        )}

        {/* 5. Modal / Bottom Sheet de Ficha Técnica */}
        {maquinaModal && (
          <ModalFichaTecnica
            maquina={maquinaModal}
            onClose={() => setMaquinaModal(null)}
            onCotizar={handleCotizarModelo}
          />
        )}

        {/* 6. Toast / Snackbar de Notificación no bloqueante */}
        {toast && (
          <ToastSnackbar
            mensaje={toast.mensaje}
            tipo={toast.tipo}
            onClose={() => setToast(null)}
          />
        )}
      </div>
    </CartProvider>
  );
}
