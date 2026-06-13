import React from 'react';
import { motion } from 'motion/react';

interface CarVisualizerProps {
  colorHex: string;
  headlightsOn: boolean;
  wheelsType: string;
  showXRay: boolean;
}

export default function CarVisualizer({
  colorHex,
  headlightsOn,
  wheelsType,
  showXRay,
}: CarVisualizerProps) {
  return (
    <div className="relative w-full h-[480px] md:h-[580px] lg:h-[660px] flex flex-col items-center justify-center select-none bg-neutral-900 rounded-3xl p-4 border border-neutral-800/80 shadow-[inset_0_2px_12px_rgba(0,0,0,0.6)] overflow-hidden">
      
      {/* Background technical layout grids to match Swiss editorial tone */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="absolute bottom-4 left-4 font-mono text-[9px] text-white tracking-widest uppercase">SYS.V-MAX ACTIVE</div>
        <div className="absolute top-4 left-4 font-mono text-[9px] text-white tracking-widest uppercase">900V HYPERCAR PLATFORM</div>
        <div className="absolute top-4 right-4 font-mono text-[9px] text-white tracking-widest uppercase">VECTOR LABS LTD.</div>
      </div>

      {/* Headlight illumination effect (glowing onto the background runway) */}
      {headlightsOn && !showXRay && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          className="absolute top-[8%] left-1/2 -translate-x-1/2 w-[380px] h-[380px] pointer-events-none z-10"
        >
          {/* Left headlight beam bloom */}
          <div
            className="absolute left-[45px] top-0 w-[140px] h-[320px]"
            style={{
              background: 'radial-gradient(ellipse at top left, rgba(254,240,138,0.6) 0%, rgba(254,240,138,0.15) 45%, rgba(255,255,255,0) 80%)',
              transform: 'rotate(-10deg) scaleX(1.4)',
              transformOrigin: 'top right',
              filter: 'blur(20px)',
            }}
          />
          {/* Right headlight beam bloom */}
          <div
            className="absolute right-[45px] top-0 w-[140px] h-[320px]"
            style={{
              background: 'radial-gradient(ellipse at top right, rgba(254,240,138,0.6) 0%, rgba(254,240,138,0.15) 45%, rgba(255,255,255,0) 80%)',
              transform: 'rotate(10deg) scaleX(1.4)',
              transformOrigin: 'top left',
              filter: 'blur(20px)',
            }}
          />
        </motion.div>
      )}

      {/* Floating animation container for ultra-premium supercar float */}
      <motion.div
        animate={{
          y: showXRay ? [0, -4, 0] : [0, -10, 0],
          rotateX: [0, 0.4, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative w-[340px] h-[540px] transition-transform duration-700 select-none z-20"
      >
        {/* Car body ground shadow */}
        <div 
          className="absolute inset-[15px] rounded-[60px] bg-black/60 blur-2xl transition-opacity duration-500 z-0" 
          style={{
            transform: 'scaleY(1.1) scaleX(1.02) translateY(25px)',
            opacity: showXRay ? 0.4 : 0.85
          }}
        />

        {/* Ambient ground battery neon reflection glow under the chassis */}
        {showXRay && (
          <div className="absolute inset-[30px] rounded-[50px] bg-cyan-400/20 blur-3xl animate-pulse z-0" />
        )}

        <svg
          id="svg-vehicle-chassis"
          viewBox="0 0 400 680"
          className="w-full h-full select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* TECHNICAL DEF PATHS, GRADIENTS AND METALLIC COLOR LAYERS */}
          <defs>
            {/* Real Carbon Fiber weave diagonal pattern */}
            <pattern id="carbonPattern" width="6" height="6" patternUnits="userSpaceOnUse">
              <rect width="6" height="6" fill="#15171c" />
              <path d="M0,3 L6,3 M3,0 L3,6" stroke="#2a2e36" strokeWidth="1" opacity="0.5" />
              <path d="M0,0 L6,6" stroke="#0b0c10" strokeWidth="1.2" />
            </pattern>

            {/* Glowing gold ceramic brake rotors */}
            <radialGradient id="brakeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ff781e" />
              <stop offset="60%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#451a03" stopOpacity="0" />
            </radialGradient>

            {/* Hardware multi-layer metallic color gradient reflection on paint shell */}
            <linearGradient id="bodyMetallic" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
              <stop offset="25%" stopColor={colorHex} />
              <stop offset="50%" stopColor={colorHex} />
              <stop offset="75%" stopColor="#08080a" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.15" />
            </linearGradient>

            {/* Aerodynamic wing contrast gradient */}
            <linearGradient id="wingMetallic" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1e1e24" />
              <stop offset="50%" stopColor="#3a3d46" />
              <stop offset="100%" stopColor="#1e1e24" />
            </linearGradient>

            {/* Glass roof gradient representing deep luxury cockpit reflection */}
            <linearGradient id="glassRoof" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0a0d14" />
              <stop offset="35%" stopColor="#1e293b" />
              <stop offset="85%" stopColor="#0c111c" />
              <stop offset="100%" stopColor="#020408" />
            </linearGradient>

            {/* Chrome elements reflection */}
            <linearGradient id="chromeGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="35%" stopColor="#f8fafc" />
              <stop offset="50%" stopColor="#cbd5e1" />
              <stop offset="65%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>

            {/* Neon blueprints battery gradient code */}
            <linearGradient id="batteryGlow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="50%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#0891b2" />
            </linearGradient>
          </defs>

          {/* BACKGROUND ENGINE HARDWARE (WHEELS, ROTORS, BRAKES) */}
          <g id="g-wheels">
            {/* Front-left wheel & caliper assembly */}
            <g id="front-left-wheel-group" className="transition-all duration-300">
              <rect x="18" y="140" width="34" height="75" rx="10" fill="#121316" />
              {/* Gold Carbon Ceramic brake disc and caliper */}
              <circle cx="35" cy="177" r="11" fill="none" stroke="#f59e0b" strokeWidth="2.5" opacity="0.9" />
              <path d="M30,168 A11,11 0 0,1 40,168" fill="none" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
              {wheelsType === 'cyber' ? (
                <circle cx="35" cy="177" r="15" fill="#64748b" stroke="#e2e8f0" strokeWidth="2.5" />
              ) : wheelsType === 'stealth' ? (
                <circle cx="35" cy="177" r="15" fill="#0f172a" stroke="#475569" strokeWidth="2" />
              ) : (
                <circle cx="35" cy="177" r="15" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
              )}
              {/* Turbofans ventilation spokes details */}
              <line x1="35" y1="165" x2="35" y2="189" stroke="#1e293b" strokeWidth="1.5" opacity="0.7" />
              <line x1="23" y1="177" x2="47" y2="177" stroke="#1e293b" strokeWidth="1.5" opacity="0.7" />
            </g>

            {/* Front-right wheel & caliper assembly */}
            <g id="front-right-wheel-group" className="transition-all duration-300">
              <rect x="348" y="140" width="34" height="75" rx="10" fill="#121316" />
              {/* Gold Carbon Ceramic brake disc and caliper */}
              <circle cx="365" cy="177" r="11" fill="none" stroke="#f59e0b" strokeWidth="2.5" opacity="0.9" />
              <path d="M360,168 A11,11 0 0,1 370,168" fill="none" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
              {wheelsType === 'cyber' ? (
                <circle cx="365" cy="177" r="15" fill="#64748b" stroke="#e2e8f0" strokeWidth="2.5" />
              ) : wheelsType === 'stealth' ? (
                <circle cx="365" cy="177" r="15" fill="#0f172a" stroke="#475569" strokeWidth="2" />
              ) : (
                <circle cx="365" cy="177" r="15" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
              )}
              {/* Turbofans ventilation spokes details */}
              <line x1="365" y1="165" x2="365" y2="189" stroke="#1e293b" strokeWidth="1.5" opacity="0.7" />
              <line x1="353" y1="177" x2="377" y2="177" stroke="#1e293b" strokeWidth="1.5" opacity="0.7" />
            </g>

            {/* Rear-left wheel & caliper assembly (Thicker rear track) */}
            <g id="rear-left-wheel-group" className="transition-all duration-300">
              <rect x="14" y="475" width="38" height="85" rx="12" fill="#121316" />
              {/* Gold Carbon Ceramic brake disc and caliper */}
              <circle cx="33" cy="517" r="12" fill="none" stroke="#f59e0b" strokeWidth="3" opacity="0.9" />
              <path d="M28,507 A12,12 0 0,1 38,507" fill="none" stroke="#ef4444" strokeWidth="5.5" strokeLinecap="round" />
              {wheelsType === 'cyber' ? (
                <circle cx="33" cy="517" r="16" fill="#64748b" stroke="#e2e8f0" strokeWidth="2.5" />
              ) : wheelsType === 'stealth' ? (
                <circle cx="33" cy="517" r="16" fill="#0f172a" stroke="#475569" strokeWidth="2" />
              ) : (
                <circle cx="33" cy="517" r="16" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
              )}
              {/* Turbofans ventilation spokes details */}
              <line x1="33" y1="503" x2="33" y2="531" stroke="#1e293b" strokeWidth="1.5" opacity="0.7" />
              <line x1="19" y1="517" x2="47" y2="517" stroke="#1e293b" strokeWidth="1.5" opacity="0.7" />
            </g>

            {/* Rear-right wheel & caliper assembly (Thicker rear track) */}
            <g id="rear-right-wheel-group" className="transition-all duration-300">
              <rect x="348" y="475" width="38" height="85" rx="12" fill="#121316" />
              {/* Gold Carbon Ceramic brake disc and caliper */}
              <circle cx="367" cy="517" r="12" fill="none" stroke="#f59e0b" strokeWidth="3" opacity="0.9" />
              <path d="M362,507 A12,12 0 0,1 372,507" fill="none" stroke="#ef4444" strokeWidth="5.5" strokeLinecap="round" />
              {wheelsType === 'cyber' ? (
                <circle cx="367" cy="517" r="16" fill="#64748b" stroke="#e2e8f0" strokeWidth="2.5" />
              ) : wheelsType === 'stealth' ? (
                <circle cx="367" cy="517" r="16" fill="#0f172a" stroke="#475569" strokeWidth="2" />
              ) : (
                <circle cx="367" cy="517" r="16" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
              )}
              {/* Turbofans spokes details */}
              <line x1="367" y1="503" x2="367" y2="531" stroke="#1e293b" strokeWidth="1.5" opacity="0.7" />
              <line x1="353" y1="517" x2="381" y2="517" stroke="#1e293b" strokeWidth="1.5" opacity="0.7" />
            </g>
          </g>

          {/* DYNAMIC METALLIC CHASSIS (EK EK JAYGAY EK EK RONG - DIFFERENT COLOURED PANELS!) */}
          <g id="g-car-exterior">
            {/* 1. Underlying central chassis tub base (Gloss black / carbon fiber core) */}
            <path
              id="center-core-accent"
              d="M120,53 C120,53 145,46 200,46 C255,46 280,53 280,53 L290,130 L110,130 Z"
              fill="#101318"
              stroke="#07080a"
              strokeWidth="1.5"
              style={{ opacity: showXRay ? 0.12 : 1 }}
            />

            {/* 2. Main customizable painted side panels / fender arcs (Gets selection color!) */}
            <path
              id="mainPaintedHaunchLeft"
              d="M100,55 
                 C80,75 52,110 46,160 
                 C42,210 46,280 43,330 
                 C40,380 44,480 45,500 
                 C46,550 52,580 82,624 
                 L112,624 L102,510 L68,500 L68,460 L100,430 L95,290 L70,220 L78,160 L114,130 Z"
              fill="url(#bodyMetallic)" // Dynamic Metallic color selection
              stroke="#0b0c0f"
              strokeWidth="1.5"
              className="transition-all duration-700 ease-in-out"
              style={{
                opacity: showXRay ? 0.15 : 1,
              }}
            />

            <path
              id="mainPaintedHaunchRight"
              d="M300,55 
                 C320,75 348,110 354,160 
                 C358,210 354,280 357,330 
                 C360,380 356,480 355,500 
                 C354,550 348,580 318,624 
                 L288,624 L298,510 L332,500 L332,460 L300,430 L305,290 L330,220 L322,160 L286,130 Z"
              fill="url(#bodyMetallic)" // Dynamic Metallic color selection
              stroke="#0b0c0f"
              strokeWidth="1.5"
              className="transition-all duration-700 ease-in-out"
              style={{
                opacity: showXRay ? 0.15 : 1,
              }}
            />

            {/* 3. Center accent nosecone bonnet scoop (Stays raw carbon fiber or dark obsidian for high contrast) */}
            <path
              id="carbonCenterNosecone"
              d="M110,130 L290,130 L260,180 H140 Z"
              fill="url(#carbonPattern)"
              stroke="#07080b"
              strokeWidth="1.5"
              style={{ opacity: showXRay ? 0.12 : 1 }}
            />

            {/* 4. Rear deck engine ventilation shield (Gets the colorHex accent!) */}
            <path
              id="rearPaintedVentCover"
              d="M112,624 C140,642 160,648 200,648 C240,648 260,642 288,624 L276,515 L124,515 Z"
              fill={colorHex}
              stroke="#0d0e12"
              strokeWidth="1.5"
              style={{
                opacity: showXRay ? 0.12 : 0.95,
              }}
              className="transition-all duration-700 ease-in-out"
            />

            {/* Highlight panel cutouts on rear fenders */}
            {!showXRay && (
              <>
                <path d="M43,330 C60,335 90,345 95,365" stroke="#ffffff" strokeWidth="1" fill="none" opacity="0.3" />
                <path d="M357,330 C340,335 310,345 305,365" stroke="#ffffff" strokeWidth="1" fill="none" opacity="0.3" />
              </>
            )}

            {/* Elegant glass panoramic sports cockpit canopy */}
            <path
              id="windshieldAndGlassRoof"
              d="M115,185 
                 C115,185 135,172 200,172 
                 C265,172 285,185 285,185 
                 C308,245 315,310 315,400 
                 C315,475 300,500 285,510 
                 C250,532 150,532 115,510 
                 C100,500 85,475 85,400 
                 C85,310 92,245 115,185 Z"
              fill="url(#glassRoof)"
              stroke="#090b0e"
              strokeWidth="2.5"
              style={{
                opacity: showXRay ? 0.2 : 1,
              }}
            />

            {/* Carbon Fiber Canopy frame over active cockpit */}
            {!showXRay && (
              <g id="carbon-canopy-arch">
                {/* Outward structural framing */}
                <path
                  d="M124,295 
                     C124,295 150,285 200,285 
                     C250,285 276,295 276,295 
                     C288,340 292,375 292,435 
                     C292,465 282,482 268,492 
                     C244,510 156,510 132,492 
                     C118,482 108,465 108,435 
                     C108,380 112,340 124,295 Z"
                  fill="url(#carbonPattern)"
                  stroke="#121418"
                  strokeWidth="2"
                />
                
                {/* Visual glass solar screen split bar */}
                <rect x="145" y="315" width="110" height="75" rx="10" fill="#0d111a" stroke="#252c38" strokeWidth="1.5" />
                <line x1="145" y1="352" x2="255" y2="352" stroke="#202a3a" strokeWidth="1.5" />
                
                {/* Dual orange micro accents on carbon canopy edges */}
                <path d="M135,320 L135,360" stroke={colorHex} strokeWidth="1.5" className="transition-all duration-700" />
                <path d="M265,320 L265,360" stroke={colorHex} strokeWidth="1.5" className="transition-all duration-700" />
              </g>
            )}

            {/* NACA active cooling ducts on sides */}
            {!showXRay && (
              <g id="body-naca-ducts" opacity="0.9">
                <polygon points="62,290 74,312 55,312" fill="#090a0d" />
                <polygon points="338,290 326,312 345,312" fill="#090a0d" />
              </g>
            )}

            {/* ADVANCED REAR WING ASSEMBLY (RAW CARBON MEETS CORNER COLOR ACCENTS) */}
            {!showXRay && (
              <g id="active-rear-wing">
                {/* High-rigidity carbon pylons */}
                <rect x="156" y="585" width="10" height="30" fill="url(#carbonPattern)" stroke="#000" strokeWidth="1" />
                <rect x="234" y="585" width="10" height="30" fill="url(#carbonPattern)" stroke="#000" strokeWidth="1" />
                
                {/* Active wing profile spanning rear width */}
                <path
                  d="M50,612 
                     C90,610 310,610 350,612 
                     C362,612 365,622 352,624 
                     C320,626 80,626 48,624 
                     C35,622 38,612 50,612 Z"
                  fill="url(#carbonPattern)"
                  stroke="#08090d"
                  strokeWidth="1.5"
                />

                {/* Left Active Endplate (Matches the user selected car body colorHex!) */}
                <path d="M40,600 L52,604 L48,632 L36,628 Z" fill={colorHex} stroke="#000" strokeWidth="1.2" className="transition-all duration-700" />
                
                {/* Right Active Endplate (Matches the user selected car body colorHex!) */}
                <path d="M360,600 L348,604 L352,632 L364,628 Z" fill={colorHex} stroke="#000" strokeWidth="1.2" className="transition-all duration-700" />
              </g>
            )}

            {/* Aggressive LED laser light arrays */}
            <g id="led-headlights-brackets">
              {/* Left light bars */}
              <path
                d="M80,80 L96,110 L90,118 Z"
                fill={headlightsOn && !showXRay ? '#fef08a' : '#27272a'}
                stroke="#0f172a"
                strokeWidth="1.5"
                style={{
                  filter: headlightsOn && !showXRay ? 'drop-shadow(0 0 6px #fef08a)' : 'none',
                }}
              />
              {/* Right light bars */}
              <path
                d="M320,80 L304,110 L310,118 Z"
                fill={headlightsOn && !showXRay ? '#fef08a' : '#27272a'}
                stroke="#0f172a"
                strokeWidth="1.5"
                style={{
                  filter: headlightsOn && !showXRay ? 'drop-shadow(0 0 6px #fef08a)' : 'none',
                }}
              />
            </g>

            {/* Rear LED Active Warning taillight block */}
            <rect
              x="58"
              y="636"
              width="44"
              height="8"
              rx="3"
              fill={headlightsOn && !showXRay ? '#f43f5e' : '#4c0519'}
              stroke="#000"
              strokeWidth="1"
              style={{
                filter: headlightsOn && !showXRay ? 'drop-shadow(0 0 5px #ff1155)' : 'none',
              }}
            />
            <rect
              x="298"
              y="636"
              width="44"
              height="8"
              rx="3"
              fill={headlightsOn && !showXRay ? '#f43f5e' : '#4c0519'}
              stroke="#000"
              strokeWidth="1"
              style={{
                filter: headlightsOn && !showXRay ? 'drop-shadow(0 0 5px #ff1155)' : 'none',
              }}
            />

            {/* Center carbon quad exhaust tips */}
            {!showXRay && (
              <g id="quad-exhaust-system" transform="translate(182, 646)">
                <rect x="0" y="0" width="8" height="12" rx="1" fill="#475569" stroke="#000" />
                <rect x="10" y="0" width="8" height="12" rx="1" fill="#475569" stroke="#000" />
                <rect x="20" y="0" width="8" height="12" rx="1" fill="#475569" stroke="#000" />
                <rect x="30" y="0" width="8" height="12" rx="1" fill="#475569" stroke="#000" />
              </g>
            )}
          </g>

          {/* CHASSIS X-RAY OVERLAY WITH PERSISTENT DYNAMIC COMPONENT LABELS */}
          {showXRay && (
            <g id="g-car-internal-blueprint" className="opacity-100 transition-opacity duration-300">
              {/* Internal chassis frame bounds */}
              <rect x="76" y="210" width="248" height="360" rx="30" fill="none" stroke="#22d3ee" strokeWidth="2" strokeDasharray="6 4" opacity="0.6" />

              {/* Front dual axial flux performance motors */}
              <g id="front-motor" transform="translate(145, 125)">
                <rect x="0" y="0" width="110" height="55" rx="10" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />
                <ellipse cx="55" cy="27" rx="22" ry="15" fill="#1e293b" stroke="#14b8a6" strokeWidth="1.5" />
                <line x1="-30" y1="27" x2="140" y2="27" stroke="#06b6d4" strokeWidth="2" opacity="0.7" />
                <text x="55" y="-6" fill="#22d3ee" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace" letterSpacing="1">FRONT AXIAL FLUX</text>
              </g>

              {/* High-Voltage 900V Structural Silicon-Anode Solid State Battery Array */}
              <g id="lithium-battery-pack" transform="translate(90, 245)">
                <rect x="0" y="0" width="220" height="210" rx="16" fill="url(#batteryGlow)" opacity="0.25" />
                <rect x="0" y="0" width="220" height="210" rx="16" fill="none" stroke="#22d3ee" strokeWidth="2.5" />

                {/* Battery array compartments displaying modular carbon cells */}
                <rect x="15" y="15" width="40" height="50" rx="6" fill="#0c111d" stroke="#0891b2" strokeWidth="1.5" />
                <rect x="65" y="15" width="40" height="50" rx="6" fill="#0c111d" stroke="#0891b2" strokeWidth="1.5" />
                <rect x="115" y="15" width="40" height="50" rx="6" fill="#0c111d" stroke="#0891b2" strokeWidth="1.5" />
                <rect x="165" y="15" width="40" height="50" rx="6" fill="#0c111d" stroke="#0891b2" strokeWidth="1.5" />

                <rect x="15" y="80" width="40" height="50" rx="6" fill="#0c111d" stroke="#0891b2" strokeWidth="1.5" />
                <rect x="65" y="80" width="40" height="50" rx="6" fill="#0c111d" stroke="#0891b2" strokeWidth="1.5" />
                <rect x="115" y="80" width="40" height="50" rx="6" fill="#0c111d" stroke="#0891b2" strokeWidth="1.5" />
                <rect x="165" y="80" width="40" height="50" rx="6" fill="#0c111d" stroke="#0891b2" strokeWidth="1.5" />

                <rect x="15" y="145" width="40" height="50" rx="6" fill="#0c111d" stroke="#0891b2" strokeWidth="1.5" />
                <rect x="65" y="145" width="40" height="50" rx="6" fill="#0c111d" stroke="#0891b2" strokeWidth="1.5" />
                <rect x="115" y="145" width="40" height="50" rx="6" fill="#0c111d" stroke="#0891b2" strokeWidth="1.5" />
                <rect x="165" y="145" width="40" height="50" rx="6" fill="#0c111d" stroke="#0891b2" strokeWidth="1.5" />

                <text x="110" y="110" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace" letterSpacing="1.5">SOLID-STATE PACK</text>
                <text x="110" y="125" fill="#22d3ee" fontSize="8" textAnchor="middle" fontFamily="monospace">900V ULTRA-COOL ARRAYS</text>
              </g>

              {/* Rear dual axial flux high-performance vector motors */}
              <g id="rear-motor" transform="translate(130, 485)">
                <rect x="0" y="0" width="140" height="60" rx="10" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />
                <ellipse cx="70" cy="30" rx="28" ry="16" fill="#1e293b" stroke="#14b8a6" strokeWidth="1.5" />
                <line x1="-40" y1="30" x2="180" y2="30" stroke="#06b6d4" strokeWidth="2.5" opacity="0.7" />
                <text x="70" y="-6" fill="#22d3ee" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace" letterSpacing="1">REAR ADAPTIVE VEKTOR</text>
              </g>

              {/* High-voltage liquid cooled busbars */}
              <path d="M200,180 L200,245" stroke="#f97316" strokeWidth="3" fill="none" opacity="0.8" />
              <path d="M200,455 L200,485" stroke="#f97316" strokeWidth="3" fill="none" opacity="0.8" />
              <circle cx="200" cy="190" r="4.5" fill="#f97316" />
              <circle cx="200" cy="470" r="4.5" fill="#f97316" />
            </g>
          )}
        </svg>
      </motion.div>

      {/* Static premium bottom info indicators */}
      <div className="absolute bottom-4 left-4 z-30 pointer-events-none flex flex-col">
        <span className="text-[10px] font-mono text-neutral-400 tracking-wider">CHASSIS CORE SCALE</span>
        <span className="text-[11px] font-mono font-bold text-white uppercase tracking-widest">{showXRay ? 'DIAGNOSTIC ENG_RUN' : 'AERO ACTIVE'}</span>
      </div>

      <div className="absolute bottom-4 right-4 z-30 pointer-events-none text-right">
        <span className="text-[9px] font-mono text-neutral-500 uppercase">Interactive Configurator Workspace v4.2</span>
      </div>
    </div>
  );
}
