import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Sparkles, SlidersHorizontal, ArrowRight, Eye, 
  HelpCircle, ChevronDown, CheckCircle, Info, Landmark,
  Globe2, Leaf, ShoppingCart
} from 'lucide-react';

import { VEHICLE_MODELS, COLORS, RIMS, BRAND_PRINCIPLES, TECHNICAL_FAQS } from './data';
import { CarModel, CarColor, RimStyle } from './types';

// Importing custom designed modules
import CarVisualizer from './components/CarVisualizer';
import MetricCard from './components/MetricCard';
import VideoTile from './components/VideoTile';
import SpecsSection from './components/SpecsSection';
import GallerySection from './components/GallerySection';
import Configurator from './components/Configurator';
import InquiryForm from './components/InquiryForm';
import CoreAttribution from './components/core-attribution';

export default function App() {
  const [selectedModel, setSelectedModel] = useState<CarModel>(VEHICLE_MODELS[0]); // Default to Hyperspace
  const [selectedColor, setSelectedColor] = useState<CarColor>(COLORS[0]); // Default Silver
  const [selectedRim, setSelectedRim] = useState<RimStyle>(RIMS[0]); // Default Aero Alloy
  const [headlightsOn, setHeadlightsOn] = useState<boolean>(true);
  const [showXRay, setShowXRay] = useState<boolean>(false);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  
  // Accordion active FAQ index state
  const [activeFaq, setActiveFaq] = useState<string | null>(null);

  const handleSelectModel = (model: CarModel) => {
    setSelectedModel(model);
    // Find matching specs if they update
  };

  return (
    <div className="min-h-screen bg-[#ECEEF2] flex items-center justify-center p-0 sm:p-4 md:p-8 select-none font-sans leading-normal text-neutral-900 antialiased">
      {/* 
        FLOATING PAGE CONTAINER (Exactly configured as requested: centered, max-width, 
        floating feel, rounded corners with whitespace boundary).
      */}
      <div className="w-full max-w-[1560px] bg-[#F5F6F8] rounded-none sm:rounded-[32px] shadow-[0_24px_80px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col min-h-[95vh] border border-[#E5E7EB] relative">
        
        {/* TOP COMPACT NAVIGATION HEADER */}
        <header className="px-6 md:px-12 py-5 flex items-center justify-between border-b border-neutral-100 bg-[#F5F6F8]/85 backdrop-blur-md sticky top-0 z-40 transition-all">
          
          {/* Menu button on left (Toggles luxurious brand drawer) */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDrawerOpen(true)}
              className="p-2 -ml-2 rounded-full hover:bg-neutral-200/50 text-neutral-800 transition-colors flex items-center justify-center"
              aria-label="Toggle brand sidebar menu"
              id="nav-drawer-trigger-btn"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="hidden sm:inline text-[11px] font-mono tracking-widest text-[#6B7280] uppercase">
              ABOUT
            </span>
          </div>

          {/* Central Logo - Elegant winged brand icon representation */}
          <div className="flex flex-col items-center select-none cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <svg viewBox="0 0 240 60" className="w-28 sm:w-36 h-auto">
              {/* Wing outlines left */}
              <path d="M70,30 C30,30 20,40 10,40 C30,22 65,22 80,30" fill="none" stroke="#121212" strokeWidth="2.5" />
              <line x1="30" y1="31" x2="65" y2="31" stroke="#121212" strokeWidth="1" />
              <line x1="45" y1="36" x2="60" y2="36" stroke="#121212" strokeWidth="1" />

              {/* Central Badge */}
              <circle cx="120" cy="30" r="16" fill="none" stroke="#121212" strokeWidth="2.5" />
              <circle cx="120" cy="30" r="12" fill="none" stroke="#121212" strokeWidth="1" />
              <text x="120" y="34" fill="#121212" fontSize="9" fontWeight="800" textAnchor="middle" fontFamily="sans-serif" letterSpacing="1">NEO</text>

              {/* Wing outlines right */}
              <path d="M170,30 C210,30 220,40 230,40 C210,22 175,22 160,30" fill="none" stroke="#121212" strokeWidth="2.5" />
              <line x1="210" y1="31" x2="175" y2="31" stroke="#121212" strokeWidth="1" />
              <line x1="195" y1="36" x2="180" y2="36" stroke="#121212" strokeWidth="1" />
            </svg>
          </div>

          {/* Right links and micro profile picture */}
          <div className="flex items-center gap-4 sm:gap-6">
            <nav className="hidden md:flex gap-6 text-[12px] font-mono tracking-wider font-semibold text-neutral-600 uppercase">
              <a href="#gallery-exploration" className="hover:text-black transition-colors">Explore</a>
              <a href="#configurator-interactive-preview" className="hover:text-black transition-colors">Configure</a>
              <a href="#specs-and-metrics" className="hover:text-black transition-colors">Specs</a>
              <a href="#dealer-consultation-form" className="hover:text-black transition-colors">Inquire</a>
            </nav>

            <div className="flex items-center gap-3 border-l border-neutral-250 pl-4 sm:pl-6">
              {/* Fake profile / notification dot */}
              <div className="relative cursor-pointer hover:scale-105 transition-transform" aria-label="Cart link">
                <div className="p-1.5 rounded-full hover:bg-neutral-200/50">
                  <ShoppingCart className="w-4 h-4 text-neutral-800" />
                </div>
                <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-blue-600 rounded-full" />
              </div>
              
              {/* Micro avatar */}
              <div className="w-7 h-7 rounded-full bg-neutral-800 overflow-hidden border border-neutral-200 shadow-sm hidden xs:block">
                <div className="w-full h-full bg-gradient-to-tr from-blue-500 to-indigo-700 flex items-center justify-center text-[10px] font-bold text-white uppercase">
                  AM
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* HERO SECTION INTERIOR HERO SPLIT (matches layout percentages column rule!) */}
        <main className="flex-1">
          <section className="px-6 md:px-12 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative overflow-hidden">
            
            {/* Ambient vector backdrop lines indicating draft vector flow */}
            <div className="absolute inset-0 pointer-events-none select-none opacity-40">
              <div className="absolute top-1/4 left-1/4 w-[500px] h-0.5 bg-gradient-to-r from-transparent via-neutral-300 to-transparent rotate-12" />
              <div className="absolute bottom-1/3 right-1/4 w-[600px] h-0.5 bg-gradient-to-r from-transparent via-neutral-300 to-transparent rotate-12" />
            </div>

            {/* LEFT COLUMN: EDITORIAL STATEMENT (Approx left 30-33%) */}
            <div className="lg:col-span-4 flex flex-col justify-center space-y-7 z-10 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 text-white rounded-full text-[11px] font-mono tracking-widest font-bold self-center lg:self-start uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                Electric Overdriven
              </div>

              <div className="space-y-3">
                {/* Micro Category Tag */}
                <span className="text-[12px] font-mono uppercase tracking-widest text-neutral-500 font-bold block">
                  {selectedModel.tagline}
                </span>
                
                {/* Giant Title */}
                <h1 className="text-5xl md:text-6xl xl:text-7.5xl font-sans font-extrabold tracking-tighter text-neutral-950 leading-[0.9] uppercase">
                  {selectedModel.name}
                </h1>
              </div>

              {/* Dynamic model description */}
              <p className="text-neutral-500 font-sans text-sm md:text-base leading-relaxed max-w-md mx-auto lg:mx-0">
                {selectedModel.description}
              </p>

              {/* Valuation detail */}
              <div className="pt-2">
                <span className="text-[11px] font-mono text-neutral-400 tracking-widest uppercase block">
                  Initial Launch Valuation
                </span>
                <span className="text-3xl font-sans font-bold text-neutral-900 tracking-tight">
                  From {selectedModel.basePrice}
                </span>
              </div>

              {/* Actions triggers */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-3">
                {/* Build button link with elegant side icon trigger */}
                <a
                  href="#configurator-interactive-preview"
                  className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-mono font-bold tracking-widest uppercase rounded-full shadow-md transition-all flex items-center justify-center gap-3 group"
                >
                  Configure Yours
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </a>

                {/* X-Ray live interactive scanner button */}
                <button
                  onClick={() => setShowXRay(!showXRay)}
                  className={`w-full sm:w-auto px-6 py-4 border rounded-full text-xs font-mono font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                    showXRay
                      ? 'border-cyan-500 bg-cyan-50 text-cyan-800 shadow-sm'
                      : 'border-neutral-300 hover:border-neutral-400 text-neutral-700 bg-white shadow-sm'
                  }`}
                  id="hero-xray-toggle-btn"
                >
                  <Eye className="w-4 h-4" />
                  {showXRay ? 'Exterior Shell' : 'Powertrain Core'}
                </button>
              </div>
            </div>

            {/* CENTER COLUMN: OVERSIZED SUBJECT (Approx center 45%) */}
            <div className="lg:col-span-5 flex items-center justify-center relative min-h-[460px] lg:min-h-[620px] select-none z-20">
              <CarVisualizer
                colorHex={selectedColor.hex}
                headlightsOn={headlightsOn}
                wheelsType={selectedRim.svgConfig}
                showXRay={showXRay}
              />
            </div>

            {/* RIGHT COLUMN: UTILITY METRICS STACK (Approx right 25%) */}
            <div className="lg:col-span-3 flex flex-col justify-center space-y-4 z-10 w-full">
              <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 font-bold block text-center lg:text-left mb-1">
                Real-Time Indexes
              </span>
              
              {/* Dynamic metric tile outputs */}
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
                {selectedModel.specs.map((spec, index) => (
                  <MetricCard key={spec.id} spec={spec} index={index} />
                ))}
              </div>

              {/* Immersive Sound Soundscapes Video utility preview */}
              <VideoTile />
            </div>

          </section>

          {/* ACTIVE MODEL GRID SELECTOR BAR */}
          <div className="px-6 md:px-12 py-8 bg-neutral-100/50 border-y border-neutral-200">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-[#6B7280] uppercase font-bold">
                  CHOOSE PROPULSION ARCHITECTURE
                </span>
                <p className="text-xs text-neutral-500 mt-1">Select alternative Neo configurations below to update parameters globally.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full md:w-auto">
                {VEHICLE_MODELS.map((model) => {
                  const isSelected = selectedModel.id === model.id;
                  return (
                    <button
                      key={model.id}
                      onClick={() => handleSelectModel(model)}
                      className={`px-5 py-4 rounded-xl border text-left transition-all ${
                        isSelected
                          ? 'border-blue-600 bg-white shadow-sm text-neutral-900 font-bold ring-1 ring-blue-600/20'
                          : 'border-neutral-200 bg-neutral-50 text-neutral-600 hover:bg-neutral-100'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-mono tracking-wider font-bold">
                          {model.id === 'neo-hyperspace' ? 'HYPERSPACE' : model.id === 'neo-performance' ? 'PERFORMANCE SE' : 'URBAN BASIC'}
                        </span>
                        {isSelected && <span className="w-1.5 h-1.5 bg-blue-600 rounded-full" />}
                      </div>
                      <div className="text-xs font-semibold mt-1 font-sans flex justify-between gap-2">
                        <span>{model.hp}</span>
                        <span className="text-neutral-400 font-normal">{model.basePrice}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* INTERACTIVE FULL CONFIGURATOR PANEL AND VISUALIZER BLOCK */}
          <section id="configurator-interactive-preview" className="py-24 px-6 md:px-12 bg-white rounded-3xl mt-12 border border-neutral-150">
            <div className="max-w-7xl mx-auto">
              
              {/* Title Header */}
              <div className="mb-16 text-center md:text-left">
                <span className="text-[12px] font-mono uppercase tracking-widest text-blue-600 font-bold bg-blue-50 px-3 py-1 rounded-full">
                  Dynamic Studio Configurator
                </span>
                <h2 className="text-4xl md:text-5xl font-sans font-bold tracking-tight text-neutral-900 mt-4 max-w-xl">
                  Construct Your Architectural Spec
                </h2>
                <p className="text-neutral-500 font-sans text-sm md:text-base mt-2 max-w-2xl">
                  Alter color formulations, alloy hub weights, and scan blueprint layouts. Watch parameters synchronize inside the central digital model instantly.
                </p>
              </div>

              {/* Split layout: Car preview on left, configurator tools on right */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Giant Interactive Car View with control toggles */}
                <div className="lg:col-span-7 bg-[#F5F6F8] rounded-3xl p-6 border border-neutral-150 relative h-full flex items-center justify-center overflow-hidden min-h-[440px] md:min-h-[500px]">
                  {/* Floating active mode label */}
                  <div className="absolute top-6 left-6 z-30 font-mono text-xs uppercase text-neutral-400 flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${showXRay ? 'bg-cyan-500 animate-pulse' : 'bg-blue-600'}`} />
                    {showXRay ? 'BLUEPRINT SCAN LAYER ENGAGED' : `${selectedColor.name} paint Layer`}
                  </div>

                  <CarVisualizer
                    colorHex={selectedColor.hex}
                    headlightsOn={headlightsOn}
                    wheelsType={selectedRim.svgConfig}
                    showXRay={showXRay}
                  />

                  {/* Micro controller key on bottom left */}
                  <div className="absolute bottom-6 left-6 z-30 space-y-1.5 hidden xs:block">
                    <div className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest">Active matrix parameter:</div>
                    <div className="text-[10px] font-mono text-neutral-600 bg-white/70 backdrop-blur-md border border-neutral-200 px-2 py-0.5 rounded leading-none flex items-center gap-1.5">
                      <span>Rims: {selectedRim.name}</span>
                    </div>
                  </div>
                </div>

                {/* Configurator Controls panel */}
                <div className="lg:col-span-5 h-full">
                  <Configurator
                    selectedModel={selectedModel}
                    selectedColor={selectedColor}
                    setSelectedColor={setSelectedColor}
                    selectedRim={selectedRim}
                    setSelectedRim={setSelectedRim}
                    headlightsOn={headlightsOn}
                    setHeadlightsOn={setHeadlightsOn}
                    showXRay={showXRay}
                    setShowXRay={setShowXRay}
                  />
                </div>

              </div>
            </div>
          </section>

          {/* PERFORMANCE METRICS INTEGRITY */}
          <SpecsSection selectedModel={selectedModel} />

          {/* DYNAMIC BLUEPRINTS BENTO GALLERY */}
          <GallerySection />

          {/* SUSTAINABLE & CIRCULAR PRINCIPLES */}
          <section className="py-24 px-6 md:px-12 bg-neutral-900 text-white rounded-3xl mt-12 border border-neutral-800 relative overflow-hidden">
            <div className="absolute -bottom-1/4 -right-1/4 w-[400px] h-[400px] rounded-full bg-emerald-500/5 blur-3xl" />
            <div className="max-w-7xl mx-auto">
              
              <div className="mb-16 max-w-xl">
                <span className="text-[12px] font-mono uppercase tracking-widest text-emerald-400 font-bold bg-emerald-950/70 border border-emerald-800/40 px-3 py-1 rounded-full">
                  Circular Manufacturing Ecosystem
                </span>
                <h2 className="text-4xl md:text-5xl font-sans font-bold tracking-tight text-white mt-4">
                  Decoupled from Petroleum Synthetics
                </h2>
              </div>

              {/* Grid bento detailing structural flax principles etc */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {BRAND_PRINCIPLES.map((principle, idx) => (
                  <div key={idx} className="bg-neutral-950 border border-neutral-800 p-8 rounded-2xl flex flex-col justify-between h-[300px]">
                    <div>
                      <div className="p-2 bg-neutral-900 rounded-lg inline-block text-emerald-400 mb-6">
                        {idx === 0 ? <Globe2 className="w-5 h-5" /> : idx === 1 ? <Leaf className="w-5 h-5" /> : <Info className="w-5 h-5" />}
                      </div>
                      <h3 className="text-lg font-sans font-semibold text-white">{principle.title}</h3>
                      <p className="text-emerald-300 font-mono text-[11px] mt-1">{principle.subtitle}</p>
                    </div>
                    <p className="text-neutral-400 text-xs leading-relaxed mt-4">
                      {principle.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* DYNAMIC FORM INQUIRY COMPONENT */}
          <InquiryForm 
            selectedModel={selectedModel} 
            selectedColor={selectedColor} 
            selectedRim={selectedRim} 
          />

          {/* TECHNICAL FAQS COMPONENT ACCORDION */}
          <section className="py-24 px-6 md:px-12 bg-neutral-50 rounded-3xl mt-12 border border-neutral-100">
            <div className="max-w-4xl mx-auto">
              
              <div className="text-center mb-16">
                <HelpCircle className="w-8 h-8 text-neutral-400 mx-auto" />
                <h2 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-neutral-900 mt-4">
                  Technical Specifications FAQ
                </h2>
                <p className="text-neutral-500 text-sm mt-2 max-w-lg mx-auto">
                  Understand the mechanical bounds, battery thresholds, and warranty structures governing our hyperclean platform.
                </p>
              </div>

              {/* Accordion List */}
              <div className="space-y-4">
                {TECHNICAL_FAQS.map((faq) => {
                  const isExpanded = activeFaq === faq.id;
                  return (
                    <div 
                      key={faq.id} 
                      className="bg-white border border-neutral-150 rounded-2xl overflow-hidden transition-all duration-300"
                    >
                      <button
                        onClick={() => setActiveFaq(isExpanded ? null : faq.id)}
                        className="w-full p-6 text-left flex items-center justify-between gap-4 font-sans font-semibold text-neutral-800 hover:text-black focus:outline-none"
                      >
                        <span className="text-sm md:text-base leading-tight">{faq.question}</span>
                        <ChevronDown className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform duration-300 ${isExpanded ? 'rotate-180 text-blue-600' : ''}`} />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <div className="px-6 pb-6 pt-1 text-xs md:text-sm text-neutral-500 leading-relaxed border-t border-neutral-50 font-sans">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

            </div>
          </section>

        </main>

        {/* COMPACT BRAND EDITORIAL FOOTER */}
        <footer className="px-6 md:px-12 py-12 border-t border-neutral-200 bg-neutral-50 flex flex-col md:flex-row md:items-center md:justify-between gap-8 text-xs text-neutral-500">
          <div className="space-y-4">
            <div>
              <span className="text-[11px] font-mono tracking-widest text-[#121212] uppercase font-bold block">
                NEO PERFORMANCE GLOBAL
              </span>
              <p className="max-w-sm leading-relaxed mt-1">
                Continuous technological design, carbon integration, and composite metallurgy. Rendered inside a localized sandboxed preview container with extreme digital precision.
              </p>
            </div>
            <div>
              <CoreAttribution variant="footer" />
            </div>
          </div>
          
          <div className="flex flex-col gap-4 text-right">
            <div className="flex flex-wrap gap-x-8 gap-y-4 text-[11px] font-mono uppercase tracking-wider font-semibold">
              <a href="#configurator-interactive-preview" className="hover:text-black transition-colors">Digital config</a>
              <a href="#specs-and-metrics" className="hover:text-black transition-colors">Physical parameters</a>
              <a href="#dealer-consultation-form" className="hover:text-black transition-colors">Reserve Queue</a>
              <span className="text-neutral-300">|</span>
              <span className="text-neutral-400 hover:text-black cursor-pointer">© 2026 Neo Automotive Inc.</span>
            </div>
          </div>
        </footer>

        {/* LUXURIOUS ABOUT & PRODUCTS SIDEBAR DRAWER */}
        <AnimatePresence>
          {drawerOpen && (
            <>
              {/* Backing dismiss overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                onClick={() => setDrawerOpen(false)}
                className="fixed inset-0 bg-black z-55 cursor-pointer backdrop-blur-xs"
              />

              {/* Actual sidebar drawer content */}
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="fixed top-0 bottom-0 left-0 w-full max-w-md bg-neutral-950 text-white z-55 shadow-2xl p-8 md:p-10 flex flex-col justify-between overflow-y-auto"
              >
                <div className="space-y-12">
                  {/* Drawer Header */}
                  <div className="flex items-center justify-between border-b border-neutral-800 pb-5">
                    <div className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest font-bold text-neutral-400">
                      <Sparkles className="w-4 h-4 text-cyan-400" /> NEO SYSTEM DIRECTORY
                    </div>
                    <button
                      onClick={() => setDrawerOpen(false)}
                      className="p-1.5 rounded-full hover:bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition-colors"
                      aria-label="Dismiss sidebar"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* SECTION 1: Brand Story & Philosophy */}
                  <div className="space-y-4">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block">
                      OUR ORIGIN & PHILOSOPHY
                    </span>
                    <h3 className="text-xl font-sans font-bold tracking-tight">
                      Swiss Aesthetic Rigour & Extreme Acceleration
                    </h3>
                    <p className="text-neutral-400 text-xs md:text-sm leading-relaxed">
                      Founded at the base of the Bernese Alps, Neo was tasked with answering a single severe engineering dilemma: Can an electric hatchback carry track traction limits while maintaining absolute, clean visual minimalism of Swiss layout structures?
                    </p>
                    <p className="text-neutral-400 text-xs md:text-sm leading-relaxed">
                      By eliminating artificial sound pipes, plastic dashboard widgets, and redundant digital screens, we create space. A space where drivers connect directly to the axle torque indexing.
                    </p>
                  </div>

                  {/* SECTION 2: Dynamic Products line-up overview */}
                  <div className="space-y-4">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block">
                      PRODUCTS LINEUP GRID
                    </span>
                    <div className="space-y-2.5">
                      {VEHICLE_MODELS.map((model) => (
                        <div
                          key={model.id}
                          onClick={() => {
                            setSelectedModel(model);
                            setDrawerOpen(false);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`p-4 rounded-xl border cursor-pointer hover:bg-neutral-900/50 transition-colors ${
                            selectedModel.id === model.id
                              ? 'border-cyan-500 bg-neutral-900'
                              : 'border-neutral-800 bg-black/40'
                          }`}
                        >
                          <div className="flex justify-between items-center text-xs font-mono font-semibold">
                            <span>{model.name}</span>
                            <span className="text-cyan-400">{model.basePrice}</span>
                          </div>
                          <span className="block text-[10px] text-neutral-400 mt-1">{model.tagline}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CONTACT & HOTLINE INFO */}
                  <div className="space-y-3 pt-4 border-t border-neutral-900">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block">
                      CONCIERGE CONTACT HOTLINE
                    </span>
                    <div className="text-xs text-neutral-400 space-y-1.5 font-mono">
                      <div className="flex justify-between">
                        <span>Direct Registry:</span>
                        <span className="text-white font-bold">+44 (0) 20 7946 0192</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Electronic Mail:</span>
                        <span className="text-white font-bold">concierge@neo-electric.com</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Zurich Workshop:</span>
                        <span className="text-white font-bold">Bahnhofstrasse 12, 8001 CH</span>
                      </div>
                    </div>
                  </div>

                </div>

                <div className="pt-8 border-t border-neutral-900 text-center text-[10px] font-mono text-neutral-500 uppercase">
                  Neo Systems • Secured Container Build
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Floating Developer Attribution Section */}
        <CoreAttribution variant="floating" />

      </div>
    </div>
  );
}
