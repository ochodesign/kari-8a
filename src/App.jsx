import React from "react";
import Header from "./components/Header";
import HeroExtraordinario from "./components/HeroExtraordinario";
import ServiciosGrafico from "./components/ServiciosGrafico";
import GaleriaGrafica from "./components/GaleriaGrafica";
import FotografiaEventos from "./components/FotografiaEventos";
import ProcesoGrafico from "./components/ProcesoGrafico";
import TestimoniosGrafico from "./components/TestimoniosGrafico";
import PreguntasGrafico from "./components/PreguntasGrafico";
import Contacto from "./components/Contacto";
import Footer from "./components/Footer";
import BtnFlotante from "./components/BtnFlotante";
import '../styles/tailwind.css';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <Header />

      {/* Secciones principales institucionales/gráficas */}
      <main className="flex-grow">
    <HeroExtraordinario />
    <ServiciosGrafico />
    <GaleriaGrafica />
    <ProcesoGrafico />
    <FotografiaEventos />
    <TestimoniosGrafico />
    <PreguntasGrafico />
    <Contacto />
      </main>

      {/* Footer */}
      <Footer />

      {/* Botón flotante derecho */}
      <BtnFlotante />
    </div>
  );
}

export default App;