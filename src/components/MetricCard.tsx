import React from 'react';
import { motion } from 'motion/react';
import { Gauge, Scale, BatteryCharging, Zap } from 'lucide-react';
import { MetricSpec } from '../types';

interface MetricCardProps {
  spec: MetricSpec;
  index: number;
  key?: string | number;
}

export default function MetricCard({ spec, index }: MetricCardProps) {
  // Select matching Lucide icon with luxury branding
  const getIcon = () => {
    switch (spec.iconType) {
      case 'speed':
        return <Gauge className="w-5 h-5 text-neutral-800" />;
      case 'weight':
        return <Scale className="w-5 h-5 text-neutral-800" />;
      case 'battery':
        return <BatteryCharging className="w-5 h-5 text-neutral-800" />;
      case 'acceleration':
        return <Zap className="w-5 h-5 text-neutral-800" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={{ 
        y: -4,
        scale: 1.02,
        boxShadow: "0 20px 40px rgba(0,0,0,0.06)"
      }}
      className="bg-white border border-neutral-100 p-5 rounded-2xl shadow-sm transition-all duration-300 flex flex-col justify-between h-[120px]"
    >
      <div className="flex items-center justify-between w-full">
        <span className="text-[11px] font-mono tracking-wider text-neutral-400 uppercase">
          {spec.label}
        </span>
        <div className="p-1.5 bg-neutral-50 rounded-lg">
          {getIcon()}
        </div>
      </div>
      <div>
        <div className="text-2xl font-sans font-semibold text-neutral-900 tracking-tight">
          {spec.value}
        </div>
        <div className="text-[11px] text-neutral-400 font-medium truncate mt-0.5">
          {spec.subLabel}
        </div>
      </div>
    </motion.div>
  );
}
