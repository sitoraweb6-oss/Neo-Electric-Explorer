import { CarColor, RimStyle, MetricSpec, FAQItem, CarModel } from './types';

export const COLORS: CarColor[] = [
  {
    id: 'apex-orange',
    name: 'Apex Solar Orange (Mandarin)',
    hex: '#FF5722',
    accentHex: '#FFE0B2',
    price: 'Included',
    description: 'The signature launch color of the Deus Hyperion. A deeply saturated, high-gloss orange finish reflecting pure performance visual lines.'
  },
  {
    id: 'liquid-silver',
    name: 'Liquid Silver Metallic',
    hex: '#D2D4DB',
    accentHex: '#3B5BFF',
    price: 'Included',
    description: 'An advanced multi-layer metallic finish that accentuates the Neo\'s aerodynamic sculpting with fluid light reflections.'
  },
  {
    id: 'racing-green',
    name: 'British Racing Green',
    hex: '#0F3C28',
    accentHex: '#FFFFFF',
    price: '+£1,250',
    description: 'A deep, deep British racing heritage green that represents absolute prestige and executive restraint with a pearlescent sparkle.'
  },
  {
    id: 'cosmic-black',
    name: 'Cosmic Charcoal Obsidian',
    hex: '#141517',
    accentHex: '#3B5BFF',
    price: '+£850',
    description: 'An obsidian black that completely absorbs ambient light, highlighting the glowing laser lights and aerodynamic profile.'
  },
  {
    id: 'chili-red',
    name: 'Chili Red Gloss',
    hex: '#BE123C',
    accentHex: '#FFFFFF',
    price: 'Included',
    description: 'A passionate, highly active solid gloss red that demands attention on both tight mountain passes and city centers.'
  },
  {
    id: 'aura-blue',
    name: 'Electric Aura Blue',
    hex: '#3B5BFF',
    accentHex: '#E0E7FF',
    price: '+£1,500',
    description: 'The signature Neo Electric color. A deeply saturated electric blue that shimmers with purple under-tones in natural sunlight.'
  }
];

export const RIMS: RimStyle[] = [
  {
    id: 'aero-propeller',
    name: '20" Forged Carbon Turbofans',
    type: 'Kevlar Composite Aero',
    price: 'Included',
    svgConfig: 'aero'
  },
  {
    id: 'v-spoke',
    name: '21" Chronos Magnesium Monoblocks',
    type: 'Aviation-Grade Forged',
    price: '+£45,000',
    svgConfig: 'cyber'
  },
  {
    id: 'stealth-disc',
    name: '21" Apex Carbon-ceramic Venturis',
    type: 'Track Titanium Lock',
    price: '+£65,000',
    svgConfig: 'stealth'
  }
];

export const MODEL_SPECS: Record<string, MetricSpec[]> = {
  'neo-hyperspace': [
    { id: 'top-speed', label: 'Top V-Max', value: '258 mph', subLabel: 'Aerodynamic Slip Limit', iconType: 'speed' },
    { id: 'weight', label: 'Curb Mass', value: '3,740 lbs', subLabel: 'Full Carbon Monocoque', iconType: 'weight' },
    { id: 'range', label: 'Solid-State Range', value: '480 mi', subLabel: '900V Silicon-Anode Cells', iconType: 'battery' },
    { id: 'accel', label: '0-60 mph Thrust', value: '1.74 s', subLabel: 'Quad-Motor Infinite Yaw', iconType: 'acceleration' }
  ],
  'neo-performance': [
    { id: 'top-speed', label: 'Top V-Max', value: '220 mph', subLabel: 'Active Downforce Active', iconType: 'speed' },
    { id: 'weight', label: 'Curb Mass', value: '3,480 lbs', subLabel: 'Honeycomb Flax Chassis', iconType: 'weight' },
    { id: 'range', label: 'Solid-State Range', value: '412 mi', subLabel: 'Rapid Liquid Cool Rails', iconType: 'battery' },
    { id: 'accel', label: '0-60 mph Thrust', value: '2.10 s', subLabel: 'Overboost Slip Launch', iconType: 'acceleration' }
  ],
  'neo-electric': [
    { id: 'top-speed', label: 'Top V-Max', value: '195 mph', subLabel: 'Track Limited Standard', iconType: 'speed' },
    { id: 'weight', label: 'Curb Mass', value: '3,210 lbs', subLabel: 'Apex Weight-Optimized Shell', iconType: 'weight' },
    { id: 'range', label: 'Solid-State Range', value: '350 mi', subLabel: 'Dual-Motor Commute Efficiency', iconType: 'battery' },
    { id: 'accel', label: '0-60 mph Thrust', value: '2.65 s', subLabel: 'Instant Kinetic Vector', iconType: 'acceleration' }
  ]
};

export const VEHICLE_MODELS: CarModel[] = [
  {
    id: 'neo-hyperspace',
    name: 'DEUS HYPERION',
    tagline: 'The Pinnacle of Megawatt Electric Hypercars',
    basePrice: '£2,450,000',
    hp: '2,011 HP',
    rangeMiles: '480 mi',
    topSpeedMph: '258 mph',
    zeroToSixtySec: '1.74 sec',
    weightLbs: '3,740 lbs',
    specs: MODEL_SPECS['neo-hyperspace'],
    description: 'An absolute masterpiece of automotive transcendence. The Deus Hyperion combines quad ultra-high-torque axial flux motors, an autoclave carbon-fiber monocoque core, 900V structural battery matrix grids, and proactive ground-effect venturi channels.'
  },
  {
    id: 'neo-performance',
    name: 'CHRONOS GT',
    tagline: 'The Ultimate High-Aero Grand Tourer',
    basePrice: '£1,280,000',
    hp: '1,400 HP',
    rangeMiles: '412 mi',
    topSpeedMph: '220 mph',
    zeroToSixtySec: '2.10 sec',
    weightLbs: '3,480 lbs',
    specs: MODEL_SPECS['neo-performance'],
    description: 'Bespoke hand-tailored luxury coupled with active aerodynamic flaps that morph real-time to control boundary-layer vortex lift. Experience absolute, silent velocity with 1,400 horsepower dispatched instantaneously to twin carbon rotor axles.'
  },
  {
    id: 'neo-electric',
    name: 'APEX SPYDER',
    tagline: 'Pure Asphalt Symphony and Lightweight Track DNA',
    basePrice: '£850,000',
    hp: '950 HP',
    rangeMiles: '350 mi',
    topSpeedMph: '195 mph',
    zeroToSixtySec: '2.65 sec',
    weightLbs: '3,210 lbs',
    specs: MODEL_SPECS['neo-electric'],
    description: 'Optimized for high-lateral G limits. By adopting flax bio-resins and removing luxury weight fluff, the Apex Spyder is a raw mechanical scalpel producing 950 HP and lightning sharp steering feedback on mountain tarmac.'
  }
];

export const BRAND_PRINCIPLES = [
  {
    title: 'Swiss Editorial Design Discipline',
    subtitle: 'Whitespace is a feature, not emptiness.',
    description: 'Every layout border, contrast value, typographic spacing, and aesthetic element is measured using rigid metric grids. We let information breathe in its most raw, architectural form.'
  },
  {
    title: 'Megawatt Thermal Core Thrusters',
    subtitle: 'Axial Flux Motor Technology.',
    description: 'Traditional heavy radial motors are replaced with hand-wound axial flux core disks. Located directly inside the wheel carbon hubs, latency from pedal command to acceleration is sub-1 millisecond.'
  },
  {
    title: 'Autoclave Monocoque Carbon Cells',
    subtitle: 'Constructed to resist extreme kinetic yaw.',
    description: 'Designed under aerospace stress patterns, the hypercar carbon capsule is cured in a high-pressure autoclave. It offers unprecedented torsional rigidity exceeding 65,000 Nm per degree or deflective deformation.'
  }
];

export const TECHNICAL_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How fast can the Deus Hyperion charge using high-voltage rails?',
    answer: 'Using our structural liquid-to-air cooling channels and 350kW liquid-cooled charging rails, the 900V structural cell battery pack recovers 10% to 80% energy state in exactly 14 minutes and 30 seconds.'
  },
  {
    id: 'faq-2',
    question: 'How does the axial-flux torque vectoring handle extreme lateral G-forces?',
    answer: 'With quad active computers mapping corner loads 2,000 times per second, torque output is redirected immediately between the inner and outer hub motors. This actively pulls the car into apexes, eliminating understeer.'
  },
  {
    id: 'faq-3',
    question: 'Are the active aero flaps and rear spoiler automatically adaptive?',
    answer: 'Yes. Depending on user drive setups like High V-Max, Aero slip, or Active Track Downforce, the front grille channels and the rear active wing adjust real-time to balance drag coefficients down to 0.17 Cd.'
  },
  {
    id: 'faq-4',
    question: 'How can the structural carbon monocoque cockpit be serviced?',
    answer: 'The front and rear subframes are bolted to the central capsule using high-grade aerospace titanium pins. If a collision damages crumple sections, they are replaced modules-first without affecting the rigid driver cabin capsule.'
  }
];
