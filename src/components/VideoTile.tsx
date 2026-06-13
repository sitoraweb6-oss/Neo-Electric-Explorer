import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X, Volume2, VolumeX, Radio } from 'lucide-react';

export default function VideoTile() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlayingSound, setIsPlayingSound] = useState(true);

  return (
    <>
      {/* Small play tile matching reference layout */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -4, scale: 1.01 }}
        onClick={() => setIsOpen(true)}
        className="relative group rounded-2xl overflow-hidden cursor-pointer bg-neutral-900 border border-neutral-800 h-[110px] w-full shadow-sm"
      >
        {/* Abstract vector motion lines representing high-speed driving in matrix space */}
        <div className="absolute inset-0 bg-cover bg-center overflow-hidden opacity-50 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-800 via-neutral-900 to-black">
          {/* Animated vector headlights drawing */}
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Speed line simulation */}
            <div className="absolute w-[180px] h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent rotate-[-12deg] -translate-x-12 animate-pulse" />
            <div className="absolute w-[200px] h-[1px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent rotate-[-12deg] translate-x-8" />
            {/* Minimal car back lights outline */}
            <div className="flex gap-4 items-center justify-center opacity-80">
              <span className="w-6 h-1 bg-red-600 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
              <span className="text-[10px] font-mono tracking-widest text-neutral-400">NEO-DRIVE</span>
              <span className="w-6 h-1 bg-red-600 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
            </div>
          </div>
        </div>

        {/* Glossy overlay reflection */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-neutral-50/10 transition-opacity group-hover:opacity-80" />

        {/* Circular glowing play control centered */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-full bg-white text-neutral-900 flex items-center justify-center shadow-lg transition-transform"
          >
            <Play className="w-4 h-4 fill-neutral-900 stroke-none translate-x-[1px]" />
          </motion.div>
        </div>

        {/* Micro-indicators */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="text-[9px] font-mono tracking-widest text-neutral-400 uppercase">
            EXPLORE CINEMATIC
          </span>
          <span className="text-[9px] font-mono text-cyan-400 font-bold bg-cyan-950/60 px-1.5 py-0.5 rounded border border-cyan-800/40">
            01:45
          </span>
        </div>
      </motion.div>

      {/* LUXURY FULLSCREEN CINEMATIC SOUNDSCAPES DIALOG */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex flex-col items-center justify-center p-6 backdrop-blur-xl"
          >
            {/* Decorative background grids */}
            <div className="absolute inset-0 grid grid-cols-12 opacity-5 pointer-events-none">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="border-r border-white h-full" />
              ))}
            </div>

            {/* Escape button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 p-3 rounded-full hover:bg-white/10 text-white transition-colors z-50 flex items-center gap-2 font-mono text-xs uppercase"
            >
              <X className="w-5 h-5" /> CLOSE PREVIEW
            </button>

            {/* Interactive vehicle simulation / sound visualizer container */}
            <div className="relative w-full max-w-4xl bg-neutral-950 border border-neutral-900 rounded-3xl p-8 overflow-hidden z-20 shadow-2xl flex flex-col md:flex-row gap-8 items-center">
              {/* Electric pulse glow */}
              <div className="absolute -top-1/4 -right-1/4 w-[300px] h-[300px] rounded-full bg-blue-500/10 blur-3xl" />
              <div className="absolute -bottom-1/4 -left-1/4 w-[300px] h-[300px] rounded-full bg-cyan-500/10 blur-3xl" />

              {/* Visualized schematic video simulator */}
              <div className="w-full md:w-1/2 flex flex-col gap-4">
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                  <Radio className="w-4 h-4 animate-pulse" /> SYNTACTIC SOUND MODULE ACTIVE
                </span>
                <h3 className="text-3xl font-sans tracking-tight font-semibold text-white">
                  Soundscapes of the Neo Propulsion Core
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  Instead of artificial cylinder combustion simulation, Neo projects an ultra-low frequency kinetic hum modeled from electric magnetic fields, giving feedback directly matching axle strain indices.
                </p>

                {/* Micro control switches */}
                <div className="flex gap-3 items-center mt-4">
                  <button
                    onClick={() => setIsPlayingSound(!isPlayingSound)}
                    className="flex items-center gap-2 font-mono text-xs bg-white text-black px-4 py-2.5 rounded-full font-bold hover:bg-neutral-200 transition-colors"
                  >
                    {isPlayingSound ? (
                      <>
                        <Volume2 className="w-4 h-4" /> MUTE CORE HUM
                      </>
                    ) : (
                      <>
                        <VolumeX className="w-4 h-4" /> ENGAGE CORE HUM
                      </>
                    )}
                  </button>
                  <span className="text-neutral-500 text-[11px] font-mono">
                    800V Synth Oscillator
                  </span>
                </div>
              </div>

              {/* Sound visualizer wave curves */}
              <div className="w-full md:w-1/2 bg-neutral-900/60 border border-neutral-800 rounded-2xl p-6 h-[220px] flex flex-col justify-between relative overflow-hidden">
                <div className="text-[10px] font-mono text-neutral-500 uppercase flex justify-between">
                  <span>Frequency: 184 Hz</span>
                  <span>Harmonics: 3rd Order Liquid</span>
                </div>

                {/* Simulated equalizer bars */}
                <div className="flex items-end justify-between gap-1 w-full h-[100px] px-2">
                  {Array.from({ length: 32 }).map((_, i) => {
                    const animationDelay = i * 0.04;
                    return (
                      <motion.div
                        key={i}
                        animate={
                          isPlayingSound
                            ? {
                                height: [
                                  `${Math.sin(i / 2) * 35 + 50}%`,
                                  `${Math.cos(i / 1.5) * 45 + 55}%`,
                                  `${Math.sin(i / 3) * 20 + 30}%`,
                                  `${Math.sin(i / 2) * 35 + 50}%`,
                                ],
                              }
                            : { height: '8%' }
                        }
                        transition={{
                          duration: 2.2,
                          repeat: Infinity,
                          delay: animationDelay,
                          ease: 'easeInOut',
                        }}
                        className={`w-full rounded-full transition-colors duration-500 ${
                          isPlayingSound ? 'bg-gradient-to-t from-blue-600 to-cyan-400' : 'bg-neutral-800'
                        }`}
                      />
                    );
                  })}
                </div>

                <div className="flex justify-between items-center text-[11px] font-mono text-neutral-400">
                  <span className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${isPlayingSound ? 'bg-emerald-500 animate-ping' : 'bg-neutral-600'}`} />
                    {isPlayingSound ? "SIMULATION BROADCASTING" : "PROPULSION MUTED"}
                  </span>
                  <span className="text-neutral-500">Volts: 800V RMS</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
