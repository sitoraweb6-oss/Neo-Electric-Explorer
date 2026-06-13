import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, Sparkles, SlidersHorizontal, Eye } from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  aestheticFocus: string;
  blueprintSVG: React.ReactNode;
}

export default function GallerySection() {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  // High-fidelity industrial schematic design cards
  const galleryItems: GalleryItem[] = [
    {
      id: 'aero-aerodynamics',
      title: 'Active Aero Venturi Channels',
      subtitle: 'Dynamic Boundary Layer Optimization',
      category: 'Exterior Aerodynamics',
      description: 'The front grille flaps slide closed at speed to redirect oncoming high-pressure air through side-gills. This creates an air-curtain around the spinning wheels, completely neutralizing negative drag vortex induction.',
      aestheticFocus: 'Coefficiency: 0.19 Cd | Carbon composite duct vents',
      blueprintSVG: (
        <svg viewBox="0 0 400 240" className="w-full h-full bg-neutral-950 text-cyan-400 p-4">
          <path d="M50,120 C100,60 250,60 350,120 M50,120 C100,180 250,180 350,120" stroke="currentColor" fill="none" strokeWidth="2.5" strokeDasharray="5 3" />
          <path d="M30,120 L370,120" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3 4" />
          <path d="M120,80 L280,160" stroke="currentColor" fill="none" strokeWidth="1" opacity="0.3" />
          <circle cx="200" cy="120" r="40" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <text x="200" y="125" fill="#fff" fontSize="12" fontFamily="monospace" textAnchor="middle" letterSpacing="2">AERO VECTOR</text>
        </svg>
      )
    },
    {
      id: 'body-sculpting',
      title: 'Tethered Carbon Fiber Roof Frame',
      subtitle: 'Weight Reduction via Flax-Bio Resin Alloys',
      category: 'Chassis Metallurgy',
      description: 'By substituting standard aluminum roof plates with structural resin-infused natural flax sheets, we lower the vehicle center of gravity by exactly 4.2 centimeters, allowing razor-sharp cornering yaw rate.',
      aestheticFocus: 'Stiffness factor: 42 GPa | Recyclable circular compounding',
      blueprintSVG: (
        <svg viewBox="0 0 400 240" className="w-full h-full bg-neutral-900 text-teal-400 p-4">
          <rect x="60" y="40" width="280" height="150" rx="20" fill="none" stroke="currentColor" strokeWidth="2" />
          <line x1="60" y1="115" x2="340" y2="115" stroke="currentColor" strokeWidth="1" strokeDasharray="8 4" />
          <line x1="200" y1="40" x2="200" y2="190" stroke="#fbbf24" strokeWidth="1.5" />
          <rect x="110" y="70" width="180" height="90" rx="10" fill="#1e293b" opacity="0.5" />
          <text x="200" y="118" fill="currentColor" fontSize="11" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">STRUCTURAL FLX-CELL</text>
        </svg>
      )
    },
    {
      id: 'interior-cockpit',
      title: 'Editorial HUD & Minimal Driver Rail',
      subtitle: 'Retina projection with zero physical tactile clutter',
      category: 'Human Machine Interface',
      description: 'All speedometer and navigational charts are projected directly onto the dual-reflective sapphire windshield pane. Features physical toggle dials milled from cold monolithic solid billet steel.',
      aestheticFocus: 'Projection distance: 2.2m | Latency: 4ms ultra-refresh',
      blueprintSVG: (
        <svg viewBox="0 0 400 240" className="w-full h-full bg-black text-amber-400 p-4">
          <circle cx="200" cy="180" r="140" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.8" />
          <path d="M110,130 C150,150 250,150 290,130" stroke="currentColor" strokeWidth="3" fill="none" />
          <rect x="180" y="60" width="40" height="20" rx="4" fill="#fbbf24" stroke="none" />
          <text x="200" y="74" fill="#000" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">HUD ACT</text>
          <text x="200" y="200" fill="#fff" fontSize="14" fontFamily="monospace" textAnchor="middle">200 MPH MAX</text>
        </svg>
      )
    }
  ];

  return (
    <section id="gallery-exploration" className="py-24 px-6 md:px-12 bg-white rounded-3xl mt-12 border border-neutral-150">
      <div className="max-w-7xl mx-auto">
        
        {/* Headings */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-[12px] font-mono uppercase tracking-widest text-neutral-400 font-bold">
              Engineering Deep-Dive Detail
            </span>
            <h2 className="text-4xl md:text-5xl font-sans font-bold tracking-tight text-neutral-900 mt-4 max-w-xl">
              Constructed Through High Editorial Symmetries
            </h2>
          </div>
          <div className="md:max-w-md text-neutral-500 text-sm leading-relaxed">
            Click on any schematics layout grid to maximize full-scale blueprint parameters and discover the rigorous research defining Neo Electric.
          </div>
        </div>

        {/* Gallery bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              onClick={() => setActiveItem(item)}
              className="group bg-neutral-50 rounded-2xl border border-neutral-150 overflow-hidden cursor-pointer flex flex-col justify-between h-[440px] transition-all duration-300 shadow-sm hover:shadow-md"
            >
              {/* Schematic view */}
              <div className="aspect-[4/3] w-full overflow-hidden relative border-b border-neutral-200">
                {item.blueprintSVG}
                <div className="absolute inset-0 bg-neutral-950/0 group-hover:bg-neutral-950/20 transition-colors duration-300 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-10 h-10 rounded-full bg-white text-neutral-900 flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </motion.div>
                </div>
              </div>

              {/* Specs and editorial texts */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-blue-600 uppercase font-bold">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-sans font-bold mt-1.5 text-neutral-900 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-neutral-500 text-xs leading-relaxed mt-2 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between text-[11px] font-mono text-neutral-400">
                  <span>{item.aestheticFocus}</span>
                  <span className="text-blue-600 font-bold group-hover:translate-x-1.5 transition-transform flex items-center gap-1">
                    Blueprint <Maximize2 className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FULLSCREEN BLUEPRINT SPECS OVERLAY DIALOG */}
        <AnimatePresence>
          {activeItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 p-4 md:p-8 z-50 flex items-center justify-center backdrop-blur-md"
              onClick={() => setActiveItem(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                transition={{ type: "spring", damping: 25 }}
                className="w-full max-w-4xl bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-auto max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Visual rendering block */}
                <div className="w-full md:w-1/2 bg-black h-[240px] md:h-auto flex items-center justify-center relative">
                  {activeItem.blueprintSVG}
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded border border-white/10 text-[10px] font-mono text-neutral-400 uppercase">
                    Isometric Schematic Simulation
                  </div>
                </div>

                {/* Narrative block */}
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-between space-y-6 text-white bg-neutral-950">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest font-bold">
                        {activeItem.category}
                      </span>
                      <button
                        onClick={() => setActiveItem(null)}
                        className="text-neutral-400 hover:text-white font-mono text-xs uppercase"
                      >
                        [ESC] CLOSE
                      </button>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-sans font-bold tracking-tight">
                      {activeItem.title}
                    </h3>

                    <h4 className="text-sm font-sans font-medium text-neutral-400 italic">
                      {activeItem.subtitle}
                    </h4>

                    <p className="text-neutral-300 text-sm leading-relaxed">
                      {activeItem.description}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-neutral-800 space-y-2">
                    <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block">
                      Core Aesthetic Indexes
                    </span>
                    <div className="text-xs font-mono text-neutral-300">
                      {activeItem.aestheticFocus}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
