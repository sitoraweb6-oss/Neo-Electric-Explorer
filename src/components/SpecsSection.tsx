import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Fuel, ShieldCheck, Cpu, Battery, Gauge, Zap } from 'lucide-react';
import { CarModel } from '../types';

interface SpecsSectionProps {
  selectedModel: CarModel;
}

export default function SpecsSection({ selectedModel }: SpecsSectionProps) {
  const [chargeStation, setChargeStation] = useState<'standard' | 'ultra' | 'liquid'>('liquid');
  const [batteryLevel, setBatteryLevel] = useState(10);
  const [chargingSpeedActive, setChargingSpeedActive] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(14);

  // Station configs
  const stationDetails = {
    standard: { name: '50kW Public DC Fast Charger', time: '1 hr 12m', power: '50 kW', rate: 1.5, activeSeconds: 72 },
    ultra: { name: '150kW High-Speed Grid Station', time: '28 mins', power: '150 kW', rate: 4.5, activeSeconds: 28 },
    liquid: { name: '350kW Next-Gen Liquid Rail', time: '14 mins 30s', power: '350 kW', rate: 10.0, activeSeconds: 14 }
  };

  // Battery charge simulator
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (chargingSpeedActive) {
      interval = setInterval(() => {
        setBatteryLevel((prev) => {
          if (prev >= 80) {
            setChargingSpeedActive(false);
            return 80;
          }
          return Math.min(80, prev + stationDetails[chargeStation].rate);
        });
        setSecondsRemaining((prev) => {
          if (prev <= 0) return 0;
          return prev - 1;
        });
      }, 800);
    }
    return () => clearInterval(interval);
  }, [chargingSpeedActive, chargeStation]);

  const handleStartSim = () => {
    setBatteryLevel(10);
    setSecondsRemaining(stationDetails[chargeStation].activeSeconds);
    setChargingSpeedActive(true);
  };

  return (
    <section id="specs-and-metrics" className="py-24 px-6 md:px-12 bg-neutral-50 rounded-3xl mt-12 border border-neutral-100">
      <div className="max-w-7xl mx-auto">
        
        {/* Headings */}
        <div className="mb-16 text-center md:text-left">
          <span className="text-[12px] font-mono uppercase tracking-widest text-blue-600 font-bold bg-blue-50 px-3 py-1 rounded-full">
            Performance Metrics & Analytics
          </span>
          <h2 className="text-4xl md:text-5xl font-sans font-bold tracking-tight text-neutral-900 mt-4 max-w-xl">
            Meticulously Engineered Calibration
          </h2>
          <p className="text-neutral-500 font-sans text-base md:text-lg max-w-2xl mt-4 leading-relaxed">
            Every component of the Neo Electric is modeled synchronously to achieve cohesive, low-damping driving mechanics. Tap into real-time physical estimations below.
          </p>
        </div>

        {/* Specification grid & Charging simulator split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Detailed Spec Lists */}
          <div className="space-y-6">
            <h3 className="text-xl font-sans font-semibold text-neutral-800 border-b border-neutral-200 pb-3 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-neutral-500" /> Drive Core Architecture ({selectedModel.name})
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-neutral-100 p-5 rounded-2xl">
                <span className="text-xs font-mono text-neutral-400 block mb-1">HORSEPOWER OUTPUT</span>
                <span className="text-2xl font-semibold text-neutral-900 font-sans">{selectedModel.hp}</span>
              </div>
              <div className="bg-white border border-neutral-100 p-5 rounded-2xl">
                <span className="text-xs font-mono text-neutral-400 block mb-1">0 - 60 MPH SPEED</span>
                <span className="text-2xl font-semibold text-neutral-900 font-sans">{selectedModel.zeroToSixtySec}</span>
              </div>
              <div className="bg-white border border-neutral-100 p-5 rounded-2xl">
                <span className="text-xs font-mono text-neutral-400 block mb-1">TOP VEHICLE VELOCITY</span>
                <span className="text-2xl font-semibold text-neutral-900 font-sans">{selectedModel.topSpeedMph}</span>
              </div>
              <div className="bg-white border border-neutral-100 p-5 rounded-2xl">
                <span className="text-xs font-mono text-neutral-400 block mb-1">MAX RANGE CAPABILITY</span>
                <span className="text-2xl font-semibold text-neutral-900 font-sans">{selectedModel.rangeMiles}</span>
              </div>
            </div>

            {/* Zero to Sixty comparative bars */}
            <div className="bg-white border border-neutral-100 p-6 rounded-2xl mt-6">
              <h4 className="text-sm font-semibold tracking-tight text-neutral-700 uppercase font-mono mb-4">
                0-60 MPH Acceleration Benchmark (Secs)
              </h4>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-neutral-600 mb-1">
                    <span>Neo Hyperspace Model</span>
                    <span className="text-blue-600">1.99s</span>
                  </div>
                  <div className="w-full h-2.5 bg-neutral-100 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: '19.9%' }} transition={{ duration: 1 }} className="h-full bg-blue-600 rounded-full" />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-xs font-semibold text-neutral-600 mb-1">
                    <span>Neo Performance SE</span>
                    <span>3.12s</span>
                  </div>
                  <div className="w-full h-2.5 bg-neutral-100 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: '31.2%' }} transition={{ duration: 1 }} className="h-full bg-neutral-500 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-neutral-600 mb-1">
                    <span>Conventional Premium EV Coupe</span>
                    <span>4.10s</span>
                  </div>
                  <div className="w-full h-2.5 bg-neutral-100 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: '41%' }} transition={{ duration: 1 }} className="h-full bg-neutral-400 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-neutral-600 mb-1">
                    <span>Standard Urban Electric</span>
                    <span>6.90s</span>
                  </div>
                  <div className="w-full h-2.5 bg-neutral-100 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: '69%' }} transition={{ duration: 1 }} className="h-full bg-neutral-300 pointer-events-none rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Extreme interactive charging simulator */}
          <div className="bg-white border border-neutral-150 p-8 rounded-3xl shadow-sm space-y-6">
            <h3 className="text-xl font-sans font-semibold text-neutral-800 flex items-center gap-2">
              <Battery className="w-5 h-5 text-blue-600" /> Active 800V Ion Charging Rail Simulator
            </h3>
            <p className="text-neutral-500 text-sm">
              Explore how charging density scales. Toggle your station power grids, start the charger, and view active thermodynamic estimations.
            </p>

            {/* Station selectors */}
            <div className="grid grid-cols-3 gap-2">
              {(['standard', 'ultra', 'liquid'] as const).map((station) => {
                const isActive = chargeStation === station;
                return (
                  <button
                    key={station}
                    onClick={() => {
                      setChargeStation(station);
                      setBatteryLevel(10);
                      setChargingSpeedActive(false);
                      setSecondsRemaining(stationDetails[station].activeSeconds);
                    }}
                    disabled={chargingSpeedActive}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      isActive
                        ? 'border-blue-600 bg-blue-50/50 text-blue-700 font-bold'
                        : 'border-neutral-200 text-neutral-500 hover:border-neutral-300 hover:bg-neutral-50'
                    } ${chargingSpeedActive ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <span className="block text-[10px] font-mono uppercase tracking-wider">
                      {station === 'liquid' ? 'Liquid rail' : station === 'ultra' ? 'Super grid' : 'Standard'}
                    </span>
                    <span className="block text-xs font-semibold mt-1">
                      {stationDetails[station].power}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Simulated Live Charging Indicator */}
            <div className="bg-neutral-900 text-white rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-3 opacity-10">
                <Zap className="w-20 h-20 text-cyan-400" />
              </div>

              <div className="flex justify-between items-center mb-4">
                <div>
                  <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest block">ACTIVE STATE</span>
                  <span className="text-sm font-semibold">{stationDetails[chargeStation].name}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">ESTIMATED TIMER</span>
                  <span className="text-sm font-bold text-cyan-300 font-mono">
                    {chargingSpeedActive ? `${secondsRemaining}s simulated` : stationDetails[chargeStation].time}
                  </span>
                </div>
              </div>

              {/* Glowing horizontal charging gauge scale */}
              <div className="relative h-7 bg-neutral-800 rounded-full overflow-hidden border border-neutral-700">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 shadow-[0_0_12px_rgba(6,182,212,0.6)]"
                  style={{ width: `${batteryLevel}%` }}
                  transition={{ ease: 'easeOut' }}
                />
                
                {/* Micro notches */}
                <div className="absolute inset-0 flex justify-between px-4 pointer-events-none text-[10px] font-mono font-bold items-center text-white/80">
                  <span>10% CAP</span>
                  <span>45% STATE</span>
                  <span>80% CEILING</span>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4">
                <div>
                  <span className="text-3xl font-mono font-semibold text-cyan-400 tracking-tight">
                    {Math.round(batteryLevel)}%
                  </span>
                  <span className="text-[10px] uppercase font-mono text-neutral-400 block mt-0.5">Charge capacity state</span>
                </div>
                <button
                  onClick={handleStartSim}
                  className="px-5 py-2.5 bg-white text-neutral-950 font-mono font-bold text-xs rounded-full hover:bg-neutral-200 transition-colors z-20 shadow"
                >
                  {chargingSpeedActive ? 'SYSTEM ACTIVE...' : 'ENGAGE RAPID PLUG'}
                </button>
              </div>
            </div>

            {/* Performance and Safety labels */}
            <div className="flex gap-4 p-4.5 bg-neutral-50 rounded-2xl border border-neutral-100 text-xs text-neutral-500 leading-relaxed">
              <ShieldCheck className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
              <span>
                <strong>Integrated Thermal Rails:</strong> Continuous 350kW liquid charging requires cooling refrigerant flow to protect battery longevity. Active cell safety modules automatically regulate micro-amp thresholds.
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
