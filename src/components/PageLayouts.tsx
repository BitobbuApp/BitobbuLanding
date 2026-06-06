import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, User, Building2, ChevronRight } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

interface SolucionesPageProps {
  badge: string;
  h1: string;
  heroText: string;
  ctaText: string;
  ctaLink: string;
  problemaH2: string;
  problemaText: React.ReactNode;
  solucionH2: string;
  solucionCards: { title: string; description: string; icon: any }[];
  cierreH2: string;
  cierreText: string;
  onLogin?: () => void;
}

export function SolucionesPage({
  badge, h1, heroText, ctaText, ctaLink,
  problemaH2, problemaText, solucionH2, solucionCards,
  cierreH2, cierreText, onLogin
}: SolucionesPageProps) {
  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans">
      <Navbar onLogin={onLogin} />
      
      {/* 2. Hero 60/40 */}
      <section className="pt-32 pb-16 px-4 md:px-8 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-[60%] flex flex-col items-start text-left">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-gray-100 border border-gray-200 mb-6 text-sm font-bold">
            {badge}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold leading-tight mb-6 text-[#111111]">
            {h1}
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-xl">
            {heroText}
          </p>
          <a href={ctaLink} className="h-14 px-8 inline-flex items-center justify-center bg-[#D2FC31] text-[#111111] text-base font-bold rounded-xl hover:bg-[#bce427] transition-all duration-300">
            {ctaText}
            <ArrowRight size={18} className="ml-2" />
          </a>
        </div>
        <div className="w-full md:w-[40%]">
          <div className="aspect-[4/3] bg-gray-100 rounded-2xl border border-gray-200 flex items-center justify-center text-gray-400 font-bold overflow-hidden">
            [IMAGE: Dashboard/Hero {badge}]
          </div>
        </div>
      </section>

      {/* 3. Bloque de problema */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-display font-extrabold mb-6 text-[#111111]">
            {problemaH2}
          </h2>
          <div className="text-lg text-gray-600 leading-relaxed max-w-3xl font-sans">
            {problemaText}
          </div>
        </div>
      </section>

      {/* 4. Bloque de solución / beneficios */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-[#111111]">
            {solucionH2}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {solucionCards.map((card, idx) => (
            <div key={idx} className="bg-white border border-gray-100 p-8 rounded-2xl shadow-sm">
              <div className="w-14 h-14 bg-[#111111] rounded-2xl flex items-center justify-center mb-6">
                <card.icon size={28} className="text-[#D2FC31]" />
              </div>
              <h3 className="text-xl font-bold font-display mb-4 text-[#111111]">
                {card.title}
              </h3>
              <p className="text-gray-600">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Bloque de cierre (40/60) */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 bg-gray-50 rounded-3xl mb-12">
        <div className="w-full md:w-[40%] flex flex-col items-start px-4 md:px-8">
          <h2 className="text-3xl font-display font-extrabold mb-6 text-[#111111]">
            {cierreH2}
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            {cierreText}
          </p>
          <a href={ctaLink} className="h-12 px-6 inline-flex items-center justify-center bg-[#111111] text-white text-base font-bold rounded-xl hover:bg-gray-800 transition-all duration-300">
            {ctaText}
          </a>
        </div>
        <div className="w-full md:w-[60%] px-4 md:px-8">
          <div className="aspect-[16/9] bg-white rounded-2xl border border-gray-200 flex items-center justify-center text-gray-400 font-bold overflow-hidden shadow-sm">
            [IMAGE: Interfaz de usuario final]
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

interface PlataformaPageProps {
  badge: string;
  h1: string;
  heroText: string;
  ctaText: string;
  ctaLink: string;
  problemaH2: string;
  problemaText: React.ReactNode;
  solucionH2: string;
  solucionCards: { title: string; description: string; icon: any }[];
  cierreH2: string;
  cierreText: string;
  onLogin?: () => void;
}

export function PlataformaPage({
  badge, h1, heroText, ctaText, ctaLink,
  problemaH2, problemaText, solucionH2, solucionCards,
  cierreH2, cierreText, onLogin
}: PlataformaPageProps) {
  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans">
      <Navbar onLogin={onLogin} />
      
      {/* 2. Hero 40/60 (Inverted for platform pages) */}
      <section className="pt-32 pb-16 px-4 md:px-8 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-[40%] flex flex-col items-start text-left">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-gray-100 border border-gray-200 mb-6 text-sm font-bold">
            {badge}
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-extrabold leading-tight mb-6 text-[#111111]">
            {h1}
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            {heroText}
          </p>
          <a href={ctaLink} className="h-14 px-8 inline-flex items-center justify-center bg-[#D2FC31] text-[#111111] text-base font-bold rounded-xl hover:bg-[#bce427] transition-all duration-300">
            {ctaText}
            <ArrowRight size={18} className="ml-2" />
          </a>
        </div>
        <div className="w-full md:w-[60%]">
          <div className="aspect-[16/9] bg-gray-100 rounded-2xl border border-gray-200 flex items-center justify-center text-gray-400 font-bold overflow-hidden shadow-xl">
            [IMAGE: Screenshot funcional ({badge})]
          </div>
        </div>
      </section>

      {/* 3. Bloque de problema */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-display font-extrabold mb-6 text-[#111111]">
            {problemaH2}
          </h2>
          <div className="text-lg text-gray-600 leading-relaxed max-w-3xl font-sans">
            {problemaText}
          </div>
        </div>
      </section>

      {/* 4. Bloque de solución / beneficios */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-[#111111]">
            {solucionH2}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {solucionCards.map((card, idx) => (
            <div key={idx} className="bg-white border border-gray-100 p-8 rounded-2xl shadow-sm">
              <div className="w-14 h-14 bg-[#111111] rounded-2xl flex items-center justify-center mb-6">
                <card.icon size={28} className="text-[#D2FC31]" />
              </div>
              <h3 className="text-xl font-bold font-display mb-4 text-[#111111]">
                {card.title}
              </h3>
              <p className="text-gray-600">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Bloque de cierre (Centrado) */}
      <section className="py-32 px-4 md:px-8 w-full bg-[#012D61] text-white">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-6 text-white">
            {cierreH2}
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            {cierreText}
          </p>
          <a href={ctaLink} className="h-14 px-10 inline-flex items-center justify-center bg-[#D2FC31] text-[#111111] text-lg font-bold rounded-xl hover:bg-[#bce427] transition-all duration-300">
            {ctaText}
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
