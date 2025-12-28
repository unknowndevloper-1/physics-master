// mechanical_properties_fluids.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Pressure",
    question: "Pressure is defined as:",
    options: [
      "Force per unit area",
      "Normal force per unit area",
      "Mass per unit volume",
      "Energy per unit volume"
    ],
    answer: "Normal force per unit area",
    explanation: "Pressure is the normal force exerted by the fluid per unit area.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Units",
    question: "1 Pascal (Pa) is equivalent to:",
    options: [
      "1 N m",
      "1 N/m²",
      "1 dyne/cm²",
      "1 atm"
    ],
    answer: "1 N/m²",
    explanation: "The SI unit of pressure is pascal (Pa), where 1 Pa = 1 N m⁻².",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Pascal's Law",
    question: "Pascal's Law states that in an enclosed fluid at rest:",
    options: [
      "Pressure decreases with depth",
      "Pressure is transmitted undiminished to every point",
      "Pressure is zero everywhere",
      "Pressure depends on the shape of container"
    ],
    answer: "Pressure is transmitted undiminished to every point",
    explanation: "Pressure applied to an enclosed fluid is transmitted undiminished to every portion of the fluid and the walls.",
    difficulty: "Easy"
  },
  {
    id: 4,
    topic: "Hydraulic Lift",
    question: "A hydraulic lift works on the principle of:",
    options: [
      "Archimedes' Principle",
      "Bernoulli's Principle",
      "Pascal's Law",
      "Torricelli's Law"
    ],
    answer: "Pascal's Law",
    explanation: "Hydraulic lifts use Pascal's law to multiply force.",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "Variation of Pressure",
    question: "The pressure difference between two points separated by vertical height h in a static fluid of density ρ is:",
    options: [
      "P2 - P1 = ρgh",
      "P2 - P1 = ρg/h",
      "P2 - P1 = h/ρg",
      "P2 - P1 = 0"
    ],
    answer: "P2 - P1 = ρgh",
    explanation: "The gauge pressure at depth h is P = ρgh.",
    difficulty: "Easy"
  },
  {
    id: 6,
    topic: "Units",
    question: "1 atmosphere (atm) is approximately equal to:",
    options: [
      "1.01 × 10⁵ Pa",
      "10³ Pa",
      "76 Pa",
      "1 Pa"
    ],
    answer: "1.01 × 10⁵ Pa",
    explanation: "1 atm = 1.013 × 10⁵ Pa.",
    difficulty: "Fact"
  },
  {
    id: 7,
    topic: "Archimedes' Principle",
    question: "The buoyant force on a body immersed in a fluid is equal to:",
    options: [
      "Weight of the body",
      "Volume of the body",
      "Weight of the fluid displaced",
      "Density of the fluid"
    ],
    answer: "Weight of the fluid displaced",
    explanation: "Archimedes' Principle states that buoyant force equals the weight of the fluid displaced by the body.",
    difficulty: "Easy"
  },
  {
    id: 8,
    topic: "Continuity Equation",
    question: "For an incompressible fluid flowing in a pipe, the Equation of Continuity is:",
    options: [
      "A1 v1 = A2 v2",
      "A1 / v1 = A2 / v2",
      "A1 + v1 = A2 + v2",
      "v1 / A1 = v2 / A2"
    ],
    answer: "A1 v1 = A2 v2",
    explanation: "Mass conservation for incompressible fluids implies Av = constant.",
    difficulty: "Medium"
  },
  {
    id: 9,
    topic: "Bernoulli's Principle",
    question: "Bernoulli's Principle is a statement of conservation of:",
    options: [
      "Mass",
      "Momentum",
      "Energy",
      "Angular Momentum"
    ],
    answer: "Energy",
    explanation: "It relates pressure, kinetic energy, and potential energy per unit volume.",
    difficulty: "Concept"
  },
  {
    id: 10,
    topic: "Bernoulli's Equation",
    question: "Which expression represents Bernoulli's equation?",
    options: [
      "P + ρgh + (1/2)ρv² = Constant",
      "P + ρgh = Constant",
      "P + (1/2)ρv² = Constant",
      "ρgh + (1/2)ρv² = Constant"
    ],
    answer: "P + ρgh + (1/2)ρv² = Constant",
    explanation: "The sum of pressure, potential energy per unit volume, and kinetic energy per unit volume is constant.",
    difficulty: "Medium"
  },
  {
    id: 11,
    topic: "Torricelli's Law",
    question: "The speed of efflux v from an open tank through a hole at depth h is:",
    options: [
      "v = √(gh)",
      "v = √(2gh)",
      "v = 2gh",
      "v = gh"
    ],
    answer: "v = √(2gh)",
    explanation: "Torricelli's law states v = √(2gh), same as free fall speed.",
    difficulty: "Medium"
  },
  {
    id: 12,
    topic: "Venturi Meter",
    question: "A Venturi meter is used to measure:",
    options: [
      "Fluid density",
      "Flow speed",
      "Viscosity",
      "Surface tension"
    ],
    answer: "Flow speed",
    explanation: "Venturi meter measures flow speed using Bernoulli's principle.",
    difficulty: "Concept"
  },
  {
    id: 13,
    topic: "Viscosity",
    question: "Viscosity is the property of a fluid that:",
    options: [
      "Increases its pressure",
      "Opposes relative motion between its layers",
      "Reduces its density",
      "Increases its temperature"
    ],
    answer: "Opposes relative motion between its layers",
    explanation: "Viscosity is internal friction in a fluid.",
    difficulty: "Easy"
  },
  {
    id: 14,
    topic: "Stokes' Law",
    question: "The viscous drag force F on a sphere of radius r moving with velocity v is:",
    options: [
      "F = 6πηr",
      "F = 6πηrv",
      "F = 4πηr²v",
      "F = ηAv"
    ],
    answer: "F = 6πηrv",
    explanation: "Stokes' Law: F = 6πηrv.",
    difficulty: "Medium"
  },
  {
    id: 15,
    topic: "Terminal Velocity",
    question: "Terminal velocity of a sphere falling in a fluid depends on radius r as:",
    options: [
      "v_t ∝ r",
      "v_t ∝ r²",
      "v_t ∝ 1/r",
      "v_t ∝ 1/r²"
    ],
    answer: "v_t ∝ r²",
    explanation: "Terminal velocity formula derived from Stokes' law shows dependence on r².",
    difficulty: "Medium"
  },
  {
    id: 16,
    topic: "Reynolds Number",
    question: "Turbulent flow occurs when Reynolds number (Re) is:",
    options: [
      "Less than 1000",
      "Greater than 2000 (approx)",
      "Zero",
      "Exactly 1"
    ],
    answer: "Greater than 2000 (approx)",
    explanation: "Flow is laminar for Re < 1000 and becomes turbulent for Re > 2000.",
    difficulty: "Fact"
  },
  {
    id: 17,
    topic: "Surface Tension",
    question: "Surface tension is defined as:",
    options: [
      "Force per unit area",
      "Force per unit length",
      "Work per unit length",
      "Mass per unit area"
    ],
    answer: "Force per unit length",
    explanation: "Surface tension is the force per unit length acting in the plane of the interface.",
    difficulty: "Easy"
  },
  {
    id: 18,
    topic: "Surface Energy",
    question: "Surface energy is numerically equal to:",
    options: [
      "Surface Tension",
      "Viscosity",
      "Pressure",
      "Strain"
    ],
    answer: "Surface Tension",
    explanation: "Surface energy per unit area is numerically equal to surface tension.",
    difficulty: "Concept"
  },
  {
    id: 19,
    topic: "Excess Pressure",
    question: "The excess pressure inside a liquid drop of radius r is:",
    options: [
      "S/r",
      "2S/r",
      "4S/r",
      "S/2r"
    ],
    answer: "2S/r",
    explanation: "For a drop (one liquid-air interface), P_excess = 2S/r.",
    difficulty: "Medium"
  },
  {
    id: 20,
    topic: "Excess Pressure",
    question: "The excess pressure inside a soap bubble of radius r is:",
    options: [
      "2S/r",
      "4S/r",
      "S/r",
      "S/4r"
    ],
    answer: "4S/r",
    explanation: "A bubble has two interfaces (inside and outside), so P_excess = 4S/r.",
    difficulty: "Medium"
  },
  {
    id: 21,
    topic: "Capillary Rise",
    question: "The height h of capillary rise is given by:",
    options: [
      "2S cosθ / (aρg)",
      "S cosθ / (aρg)",
      "aρg / (2S cosθ)",
      "2S / (aρg)"
    ],
    answer: "2S cosθ / (aρg)",
    explanation: "h = 2S cosθ / (aρg), where a is the radius of the capillary.",
    difficulty: "Medium"
  },
  {
    id: 22,
    topic: "Angle of Contact",
    question: "For a liquid that wets the solid surface (like water on glass), the angle of contact is:",
    options: [
      "Obtuse (> 90°)",
      "Acute (< 90°)",
      "90°",
      "180°"
    ],
    answer: "Acute (< 90°)",
    explanation: "Liquids that wet the surface have an acute angle of contact.",
    difficulty: "Concept"
  },
  {
    id: 23,
    topic: "Angle of Contact",
    question: "For mercury on glass (which does not wet), the angle of contact is:",
    options: [
      "Acute",
      "Obtuse",
      "Zero",
      "Undefined"
    ],
    answer: "Obtuse",
    explanation: "Non-wetting liquids have an obtuse angle of contact.",
    difficulty: "Concept"
  },
  {
    id: 24,
    topic: "Numerical",
    question: "Calculate the pressure 10m below the surface of water. (Take g=10 m/s², Patm = 10^5 Pa)",
    options: [
      "10⁵ Pa",
      "2 × 10⁵ Pa",
      "1.1 × 10⁵ Pa",
      "0 Pa"
    ],
    answer: "2 × 10⁵ Pa",
    explanation: "P = Patm + ρgh = 10⁵ + (1000)(10)(10) = 10⁵ + 10⁵ = 2 × 10⁵ Pa.",
    difficulty: "Medium"
  },
  {
    id: 25,
    topic: "Numerical",
    question: "Find the terminal velocity of a rain drop of radius 1mm if coefficient of viscosity is 1.8x10^-5 Pa.s? (Formula check)",
    options: [
      "Use v = 2r²(ρ-σ)g / 9η",
      "Use v = 6πηr",
      "Use v = √(2gh)",
      "Use Bernoulli"
    ],
    answer: "Use v = 2r²(ρ-σ)g / 9η",
    explanation: "This is the correct formula for terminal velocity.",
    difficulty: "Medium"
  },
  {
    id: 26,
    topic: "Concepts",
    question: "Magnus Effect is associated with:",
    options: [
      "Static fluids",
      "Viscous drag",
      "Dynamic lift due to spinning",
      "Surface tension"
    ],
    answer: "Dynamic lift due to spinning",
    explanation: "Dynamic lift on a spinning ball is called the Magnus effect.",
    difficulty: "Concept"
  },
  {
    id: 27,
    topic: "Blood Pressure",
    question: "Blood pressure is usually measured in:",
    options: [
      "Pa",
      "mm of Hg",
      "atm",
      "Torr"
    ],
    answer: "mm of Hg",
    explanation: "Medical standard for BP is mm of Hg (Torr).",
    difficulty: "Fact"
  },
  {
    id: 28,
    topic: "Surface Tension",
    question: "With increase in temperature, surface tension of a liquid generally:",
    options: [
      "Increases",
      "Decreases",
      "Remains constant",
      "Becomes zero immediately"
    ],
    answer: "Decreases",
    explanation: "Surface tension decreases with temperature as molecules have higher kinetic energy.",
    difficulty: "Easy"
  },
  {
    id: 29,
    topic: "Viscosity",
    question: "With increase in temperature, viscosity of liquids:",
    options: [
      "Increases",
      "Decreases",
      "Remains same",
      "Becomes infinite"
    ],
    answer: "Decreases",
    explanation: "Viscosity of liquids decreases with temperature (unlike gases).",
    difficulty: "Easy"
  },
  {
    id: 30,
    topic: "Concept",
    question: "Gauge pressure is:",
    options: [
      "Absolute Pressure",
      "Atmospheric Pressure",
      "Absolute Pressure - Atmospheric Pressure",
      "Zero"
    ],
    answer: "Absolute Pressure - Atmospheric Pressure",
    explanation: "Gauge pressure measures the excess over atmospheric pressure.",
    difficulty: "Easy"
  },
  {
    id: 31,
    topic: "Concept",
    question: "Hydrostatic Paradox states that:",
    options: [
      "Pressure depends on the shape of the vessel",
      "Pressure depends only on depth, not shape of vessel",
      "Water flows upwards",
      "Pressure is zero at bottom"
    ],
    answer: "Pressure depends only on depth, not shape of vessel",
    explanation: "Liquid pressure is independent of the shape of the container or amount of liquid, only depth matters.",
    difficulty: "Concept"
  },
  {
    id: 32,
    topic: "Atmosphere",
    question: "The height of the atmosphere is equivalent to a column of mercury of height:",
    options: [
      "76 cm",
      "760 cm",
      "100 cm",
      "10 m"
    ],
    answer: "76 cm",
    explanation: "1 atm supports 76 cm (760 mm) of Mercury.",
    difficulty: "Easy"
  },
  {
    id: 33,
    topic: "Numerical",
    question: "Calculate the force on a 10cm x 10cm plate at the bottom of a 1m deep water tank.",
    options: [
      "10 N",
      "100 N",
      "1000 N",
      "10000 N"
    ],
    answer: "100 N",
    explanation: "P = ρgh = 1000*10*1 = 10000 Pa. F = P*A = 10000 * (0.1*0.1) = 100 N.",
    difficulty: "Medium"
  },
  {
    id: 34,
    topic: "Density",
    question: "Relative density (Specific Gravity) is:",
    options: [
      "Density of substance / Density of water at 4°C",
      "Density of water / Density of substance",
      "Mass / Volume",
      "Weight in air - Weight in water"
    ],
    answer: "Density of substance / Density of water at 4°C",
    explanation: "Definition of relative density.",
    difficulty: "Easy"
  },
  {
    id: 35,
    topic: "Bernoulli",
    question: "An airfoil (wing) gets lift because:",
    options: [
      "Speed of air is higher above the wing, so pressure is lower",
      "Speed of air is lower above the wing",
      "Air pushes it up directly",
      "Density decreases"
    ],
    answer: "Speed of air is higher above the wing, so pressure is lower",
    explanation: "According to Bernoulli's principle, higher velocity implies lower pressure, creating lift.",
    difficulty: "Concept"
  },
  {
    id: 36,
    topic: "Flow",
    question: "Streamline flow is also known as:",
    options: [
      "Turbulent flow",
      "Laminar flow",
      "Steady flow",
      "High speed flow"
    ],
    answer: "Laminar flow",
    explanation: "Smooth flow with layers gliding over each other is laminar or streamline flow.",
    difficulty: "Easy"
  },
  {
    id: 37,
    topic: "Detergents",
    question: "Detergents clean clothes by:",
    options: [
      "Increasing surface tension of water",
      "Decreasing surface tension of water",
      "Increasing viscosity",
      "Heating the water"
    ],
    answer: "Decreasing surface tension of water",
    explanation: "Lowering surface tension allows water to penetrate pores and clean better.",
    difficulty: "Application"
  },
  {
    id: 38,
    topic: "Numerical",
    question: "Water rises to height h in a capillary. If the radius is halved, the new height will be:",
    options: [
      "h",
      "2h",
      "h/2",
      "4h"
    ],
    answer: "2h",
    explanation: "h ∝ 1/r. If r becomes r/2, h becomes 2h.",
    difficulty: "Medium"
  },
  {
    id: 39,
    topic: "Flow",
    question: "In equation of continuity, the quantity that is conserved is:",
    options: [
      "Mass flux",
      "Volume flux (for incompressible)",
      "Energy flux",
      "Both Mass and Volume flux"
    ],
    answer: "Both Mass and Volume flux",
    explanation: "Av is volume flux, ρAv is mass flux. Both are constant for steady incompressible flow.",
    difficulty: "Concept"
  },
  {
    id: 40,
    topic: "Viscosity",
    question: "The SI unit of coefficient of viscosity (η) is:",
    options: [
      "Pascal",
      "Poiseuille (Pl) or Pa s",
      "Newton",
      "Poise"
    ],
    answer: "Poiseuille (Pl) or Pa s",
    explanation: "The SI unit is Pa s (Pascal-second) or Poiseuille.",
    difficulty: "Fact"
  },
  {
    id: 41,
    topic: "Bernoulli",
    question: "Why do two ships moving parallel close to each other get attracted?",
    options: [
      "Gravitational force",
      "Bernoulli's effect: High speed water between them lowers pressure",
      "Viscous drag",
      "Magnetic effect"
    ],
    answer: "Bernoulli's effect: High speed water between them lowers pressure",
    explanation: "Water velocity increases between ships, pressure drops, and outside pressure pushes them together.",
    difficulty: "Application"
  },
  {
    id: 42,
    topic: "Torricelli",
    question: "If the tank is sealed at the top and pressurized, the speed of efflux:",
    options: [
      "Increases",
      "Decreases",
      "Remains √(2gh)",
      "Becomes zero"
    ],
    answer: "Increases",
    explanation: "The pressure term P in Bernoulli's equation increases, increasing v.",
    difficulty: "Concept"
  },
  {
    id: 43,
    topic: "Surface Tension",
    question: "Why are rain drops spherical?",
    options: [
      "Gravity",
      "Viscosity",
      "Surface Tension minimizes surface area",
      "Air resistance"
    ],
    answer: "Surface Tension minimizes surface area",
    explanation: "Sphere has the minimum surface area for a given volume, minimizing surface energy.",
    difficulty: "Concept"
  },
  {
    id: 44,
    topic: "Material",
    question: "The specific gravity of Mercury is approx:",
    options: [
      "1",
      "13.6",
      "5.5",
      "10"
    ],
    answer: "13.6",
    explanation: "Mercury is 13.6 times denser than water.",
    difficulty: "Fact"
  },
  {
    id: 45,
    topic: "Pressure",
    question: "Open tube manometer measures:",
    options: [
      "Absolute Pressure",
      "Gauge Pressure",
      "Atmospheric Pressure",
      "Volume"
    ],
    answer: "Gauge Pressure",
    explanation: "The height difference corresponds to P - Patm, which is gauge pressure.",
    difficulty: "Medium"
  },
  {
    id: 46,
    topic: "Concept",
    question: "Can Bernoulli's equation be used for turbulent flow?",
    options: [
      "Yes",
      "No",
      "Only for low turbulence",
      "Only if viscous"
    ],
    answer: "No",
    explanation: "Bernoulli's equation strictly applies to streamline (laminar) flow.",
    difficulty: "Concept"
  },
  {
    id: 47,
    topic: "Turbulence",
    question: "The onset of turbulence is predicted by:",
    options: [
      "Archimedes Number",
      "Reynolds Number",
      "Avogadro Number",
      "Stokes Number"
    ],
    answer: "Reynolds Number",
    explanation: "Reynolds number is the critical parameter for flow stability.",
    difficulty: "Fact"
  },
  {
    id: 48,
    topic: "Numerical",
    question: "Determine the excess pressure inside a soap bubble of radius 5mm (S = 2.5x10^-2 N/m).",
    options: [
      "10 Pa",
      "20 Pa",
      "5 Pa",
      "2 Pa"
    ],
    answer: "20 Pa",
    explanation: "P = 4S/r = 4 * 2.5x10⁻² / 5x10⁻³ = 10x10⁻² / 5x10⁻³ = 20 Pa.",
    difficulty: "Medium"
  },
  {
    id: 49,
    topic: "Effect of Gravity",
    question: "In the absence of gravity, capillary rise would be:",
    options: [
      "Zero",
      "Infinite (fills the tube)",
      "Same as on Earth",
      "Depends on diameter"
    ],
    answer: "Infinite (fills the tube)",
    explanation: "Without gravity to oppose the surface tension force, liquid rises to the full length of the tube.",
    difficulty: "Hard"
  },
  {
    id: 50,
    topic: "Measuring Device",
    question: "A device used to measure the pressure of a gas is:",
    options: [
      "Barometer",
      "Manometer",
      "Thermometer",
      "Venturi meter"
    ],
    answer: "Manometer",
    explanation: "Manometers are used to measure pressure differences or gauge pressure.",
    difficulty: "Easy"
  }
];