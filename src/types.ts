export interface CarColor {
  id: string;
  name: string;
  hex: string;
  accentHex: string;
  price: string;
  description: string;
}

export interface RimStyle {
  id: string;
  name: string;
  type: string;
  price: string;
  svgConfig: string;
}

export interface MetricSpec {
  id: string;
  label: string;
  value: string;
  subLabel: string;
  iconType: 'speed' | 'weight' | 'battery' | 'acceleration';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface CarModel {
  id: string;
  name: string;
  tagline: string;
  basePrice: string;
  hp: string;
  rangeMiles: string;
  topSpeedMph: string;
  zeroToSixtySec: string;
  weightLbs: string;
  specs: MetricSpec[];
  description: string;
}
