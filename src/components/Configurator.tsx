import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Sliders, ToggleLeft, ToggleRight, Glasses, Shield } from 'lucide-react';
import { CarColor, RimStyle, CarModel } from '../types';
import { COLORS, RIMS } from '../data';

interface ConfiguratorProps {
  selectedModel: CarModel;
  selectedColor: CarColor;
  setSelectedColor: (color: CarColor) => void;
  selectedRim: RimStyle;
  setSelectedRim: (rim: RimStyle) => void;
  headlightsOn: boolean;
  setHeadlightsOn: (on: boolean) => void;
  showXRay: boolean;
  setShowXRay: (show: boolean) => void;
}

export default function Configurator({
  selectedModel,
  selectedColor,
  setSelectedColor,
  selectedRim,
  setSelectedRim,
  headlightsOn,
  setHeadlightsOn,
  showXRay,
  setShowXRay,
}: ConfiguratorProps) {
  return (
    <div className="bg-white border border-neutral-150 p-6 md:p-8 rounded-3xl h-full flex flex-col justify-between space-y-8 shadow-sm">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
          <div>
            <h3 className="text-lg font-sans font-bold text-neutral-900 tracking-tight flex items-center gap-2">
              <Sliders className="w-4 h-4 text-blue-600" /> Live Configuration Panel
            </h3>
            <p className="text-neutral-400 text-xs mt-0.5">Customize your design matrix synchronously.</p>
          </div>
          <span className="text-xs font-mono font-bold bg-neutral-100 px-2.5 py-1 rounded text-neutral-800">
            {selectedModel.basePrice} Base
          </span>
        </div>

        {/* EXTERIOR HUE SELECTION */}
        <div className="space-y-3">
          <label className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase font-bold block">
            1. Exterior Hue Finish
          </label>
          <div className="flex flex-wrap gap-2.5">
            {COLORS.map((color) => {
              const isSelected = selectedColor.id === color.id;
              return (
                <button
                  key={color.id}
                  onClick={() => {
                    setSelectedColor(color);
                    // Disable XRay when choosing a color so the color change is plainly visible
                    setShowXRay(false);
                  }}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    isSelected ? 'ring-2 ring-black ring-offset-2 scale-110' : 'hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                >
                  {isSelected && (
                    <span 
                      className="w-2.5 h-2.5 rounded-full" 
                      style={{ backgroundColor: color.accentHex }} 
                    />
                  )}
                </button>
              );
            })}
          </div>
          <div className="bg-neutral-50 p-3 rounded-xl border border-neutral-100">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-neutral-800">{selectedColor.name}</span>
              <span className="font-mono text-neutral-400">{selectedColor.price}</span>
            </div>
            <p className="text-[10px] text-neutral-500 mt-1 leading-relaxed">
              {selectedColor.description}
            </p>
          </div>
        </div>

        {/* FORGED ALLOYS WHEELS SELECTION */}
        <div className="space-y-3">
          <label className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase font-bold block">
            2. High-Performance Alloys
          </label>
          <div className="space-y-2">
            {RIMS.map((rim) => {
              const isSelected = selectedRim.id === rim.id;
              return (
                <button
                  key={rim.id}
                  onClick={() => setSelectedRim(rim)}
                  className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
                    isSelected
                      ? 'border-neutral-900 bg-neutral-950 text-white'
                      : 'border-neutral-200 text-neutral-700 hover:bg-neutral-50'
                  }`}
                >
                  <div>
                    <span className="block text-xs font-semibold">{rim.name}</span>
                    <span className="block text-[10px] opacity-60 font-mono uppercase mt-0.5">{rim.type}</span>
                  </div>
                  <span className="text-xs font-mono font-semibold">{rim.price}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* VEHICLE TECH SWITCHES: Lights and Blueprint X-Ray */}
        <div className="space-y-3 pt-2">
          <label className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase font-bold block">
            3. Dynamic Active Matrices
          </label>
          
          <div className="grid grid-cols-2 gap-3">
            {/* LED Headlights switch */}
            <button
              onClick={() => setHeadlightsOn(!headlightsOn)}
              className={`p-3 rounded-xl border transition-all text-left flex flex-col justify-between h-[80px] ${
                headlightsOn
                  ? 'border-yellow-250 bg-yellow-50/40 text-yellow-800 shadow-sm'
                  : 'border-neutral-200 text-neutral-600 hover:bg-neutral-50'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-[10px] font-mono uppercase tracking-wider">Matrix LEDs</span>
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
              </div>
              <span className="text-xs font-bold">{headlightsOn ? 'System: Active' : 'System: Silenced'}</span>
            </button>

            {/* X-Ray Powertrain blueprint switch */}
            <button
              onClick={() => setShowXRay(!showXRay)}
              className={`p-3 rounded-xl border transition-all text-left flex flex-col justify-between h-[80px] ${
                showXRay
                  ? 'border-cyan-500 bg-cyan-50/40 text-cyan-800 shadow-sm'
                  : 'border-neutral-200 text-neutral-600 hover:bg-neutral-50'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-[10px] font-mono uppercase tracking-wider">X-Ray Blueprint</span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              </div>
              <span className="text-xs font-bold">{showXRay ? 'Blueprint: Active' : 'Blueprint: Switched'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* FOOTER TOTAL */}
      <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
        <div>
          <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest block">ESTIMATED VALUATION</span>
          <span className="text-xl font-sans font-bold text-neutral-900 tracking-tight">
            {selectedModel.basePrice}
          </span>
        </div>
        <a
          href="#dealer-consultation-form"
          className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-mono font-bold text-xs rounded-full shadow-md transition-colors uppercase tracking-widest"
        >
          Build Complete
        </a>
      </div>
    </div>
  );
}
