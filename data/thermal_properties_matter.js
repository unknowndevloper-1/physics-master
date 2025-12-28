// thermal_properties_matter.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Temperature Scales",
    question: "The relation between Celsius (tc) and Fahrenheit (tf) scales is:",
    options: [
      "tf = (9/5)tc + 32",
      "tf = (5/9)tc + 32",
      "tf = (9/5)tc - 32",
      "tf = tc + 273.15"
    ],
    answer: "tf = (9/5)tc + 32",
    explanation: "This is the standard conversion formula between Celsius and Fahrenheit.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Ideal Gas Equation",
    question: "The ideal gas equation connecting Pressure (P), Volume (V), and Absolute Temperature (T) is:",
    options: [
      "PV = nRT",
      "PV = kT",
      "P/V = nRT",
      "PV = nR/T"
    ],
    answer: "PV = nRT",
    explanation: "PV = nRT is the ideal gas law where n is moles and R is universal gas constant.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Absolute Zero",
    question: "Absolute zero corresponds to:",
    options: [
      "0 °C",
      "-273.15 °C",
      "-100 °C",
      "32 °F"
    ],
    answer: "-273.15 °C",
    explanation: "0 Kelvin is equivalent to -273.15 degrees Celsius.",
    difficulty: "Easy"
  },
  {
    id: 4,
    topic: "Thermal Expansion",
    question: "The coefficient of linear expansion (αl) is defined as:",
    options: [
      "Δl / l",
      "Δl / (l ΔT)",
      "l ΔT / Δl",
      "Δl × ΔT"
    ],
    answer: "Δl / (l ΔT)",
    explanation: "αl = (Δl/l) / ΔT. It is the fractional change in length per unit change in temperature.",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "Thermal Expansion",
    question: "The relation between coefficient of volume expansion (αv) and linear expansion (αl) for isotropic solids is:",
    options: [
      "αv = αl",
      "αv = 2αl",
      "αv = 3αl",
      "αv = αl²"
    ],
    answer: "αv = 3αl",
    explanation: "For isotropic solids, volume expansion coefficient is 3 times the linear expansion coefficient.",
    difficulty: "Medium"
  },
  {
    id: 6,
    topic: "Thermal Expansion",
    question: "The relation between coefficient of area expansion (αa) and linear expansion (αl) is:",
    options: [
      "αa = αl",
      "αa = 2αl",
      "αa = 3αl",
      "αa = αl/2"
    ],
    answer: "αa = 2αl",
    explanation: "Area expansion coefficient is 2 times the linear expansion coefficient.",
    difficulty: "Medium"
  },
  {
    id: 7,
    topic: "Anomalous Expansion",
    question: "Water exhibits anomalous expansion between:",
    options: [
      "0 °C and 4 °C",
      "4 °C and 100 °C",
      "-4 °C and 0 °C",
      "It never expands on cooling"
    ],
    answer: "0 °C and 4 °C",
    explanation: "Water contracts when heated from 0 °C to 4 °C, reaching maximum density at 4 °C.",
    difficulty: "Fact"
  },
  {
    id: 8,
    topic: "Specific Heat",
    question: "Specific Heat Capacity (s) is defined as:",
    options: [
      "s = ΔQ / (m ΔT)",
      "s = ΔQ / ΔT",
      "s = m ΔQ / ΔT",
      "s = ΔQ / m"
    ],
    answer: "s = ΔQ / (m ΔT)",
    explanation: "It is the amount of heat per unit mass required to raise the temperature by 1 degree.",
    difficulty: "Easy"
  },
  {
    id: 9,
    topic: "Molar Specific Heat",
    question: "Molar specific heat (C) is related to specific heat (s) by (where μ is molar mass):",
    options: [
      "C = s",
      "C = μs",
      "C = s/μ",
      "C = μ/s"
    ],
    answer: "C = μs",
    explanation: "Molar specific heat is heat capacity per mole. Since 1 mole has mass μ, C = μs.",
    difficulty: "Medium"
  },
  {
    id: 10,
    topic: "Gas Capacities",
    question: "For ideal gases, the relation between Cp and Cv is:",
    options: [
      "Cp - Cv = R",
      "Cp + Cv = R",
      "Cp / Cv = R",
      "Cp = Cv"
    ],
    answer: "Cp - Cv = R",
    explanation: "Mayer's relation: Cp - Cv = R.",
    difficulty: "Medium"
  },
  {
    id: 11,
    topic: "Latent Heat",
    question: "Heat required to change the state of unit mass of substance without changing temperature is:",
    options: [
      "Specific Heat",
      "Latent Heat",
      "Heat Capacity",
      "Thermal Conductivity"
    ],
    answer: "Latent Heat",
    explanation: "Q = mL. Latent heat L is the heat per unit mass for phase change at constant temperature.",
    difficulty: "Easy"
  },
  {
    id: 12,
    topic: "Latent Heat",
    question: "The value of Latent Heat of Fusion of water is:",
    options: [
      "335 kJ/kg",
      "2256 kJ/kg",
      "4.18 kJ/kg",
      "100 kJ/kg"
    ],
    answer: "335 kJ/kg",
    explanation: "Latent heat of fusion of ice is approximately 335 kJ/kg (or 80 kcal/kg).",
    difficulty: "Fact"
  },
  {
    id: 13,
    topic: "Heat Transfer",
    question: "Heat transfer due to actual motion of matter is called:",
    options: [
      "Conduction",
      "Convection",
      "Radiation",
      "Advection"
    ],
    answer: "Convection",
    explanation: "Convection involves the macroscopic movement of fluid carrying heat.",
    difficulty: "Easy"
  },
  {
    id: 14,
    topic: "Conduction",
    question: "Rate of heat flow (H) through a bar of length L, area A, and conductivity K is:",
    options: [
      "H = KA(T1 - T2) / L",
      "H = K(T1 - T2) / (LA)",
      "H = KA L (T1 - T2)",
      "H = (T1 - T2) / KA"
    ],
    answer: "H = KA(T1 - T2) / L",
    explanation: "Fourier's Law of heat conduction: H = -KA(dT/dx) or KAΔT/L.",
    difficulty: "Medium"
  },
  {
    id: 15,
    topic: "Newton's Law of Cooling",
    question: "Newton's Law of Cooling states that the rate of cooling is proportional to:",
    options: [
      "Temperature of the body",
      "Temperature of surroundings",
      "Excess temperature of body over surroundings",
      "Surface area only"
    ],
    answer: "Excess temperature of body over surroundings",
    explanation: "-dQ/dt ∝ (T2 - T1) where T2 is body temp and T1 is surrounding temp.",
    difficulty: "Medium"
  },
  {
    id: 16,
    topic: "Radiation",
    question: "Stefan-Boltzmann Law states that energy radiated per unit time by a blackbody is proportional to:",
    options: [
      "T",
      "T²",
      "T³",
      "T⁴"
    ],
    answer: "T⁴",
    explanation: "E = σAT⁴. Radiated power is proportional to the fourth power of absolute temperature.",
    difficulty: "Medium"
  },
  {
    id: 17,
    topic: "Wien's Displacement Law",
    question: "Wien's Law states that λm T = constant. The value of the constant is:",
    options: [
      "2.9 x 10⁻³ m K",
      "6.67 x 10⁻¹¹ m K",
      "3 x 10⁸ m K",
      "1.38 x 10⁻²³ m K"
    ],
    answer: "2.9 x 10⁻³ m K",
    explanation: "The Wien's constant b = 2.9 x 10⁻³ m K.",
    difficulty: "Fact"
  },
  {
    id: 18,
    topic: "Unit",
    question: "The SI unit of Thermal Conductivity (K) is:",
    options: [
      "J s⁻¹ m⁻¹ K⁻¹",
      "J m K⁻¹",
      "W m K",
      "W m⁻² K⁻¹"
    ],
    answer: "J s⁻¹ m⁻¹ K⁻¹",
    explanation: "From H = KAΔT/L => K = HL / (AΔT). Unit = (J/s) m / (m² K) = W m⁻¹ K⁻¹ or J s⁻¹ m⁻¹ K⁻¹.",
    difficulty: "Medium"
  },
  {
    id: 19,
    topic: "Triple Point",
    question: "The triple point of water is at:",
    options: [
      "273.16 K",
      "273.15 K",
      "0 K",
      "373.15 K"
    ],
    answer: "273.16 K",
    explanation: "The standard fixed point for temperature scale is the triple point of water at 273.16 K.",
    difficulty: "Fact"
  },
  {
    id: 20,
    topic: "Numerical",
    question: "Convert 27°C to Kelvin.",
    options: [
      "300 K",
      "273 K",
      "246 K",
      "327 K"
    ],
    answer: "300 K",
    explanation: "T(K) = t(°C) + 273.15. 27 + 273.15 ≈ 300 K.",
    difficulty: "Easy"
  },
  {
    id: 21,
    topic: "Convection",
    question: "Sea breeze is caused by:",
    options: [
      "Conduction",
      "Radiation",
      "Convection",
      "Advection"
    ],
    answer: "Convection",
    explanation: "Land heats up faster than water, causing air to rise and creating a convection current.",
    difficulty: "Easy"
  },
  {
    id: 22,
    topic: "Thermal Expansion",
    question: "Which expands more for the same temperature rise: Aluminum or Copper?",
    options: [
      "Aluminum",
      "Copper",
      "Both same",
      "Depends on initial length"
    ],
    answer: "Aluminum",
    explanation: "Coefficient of expansion for Al (2.5x10^-5) is higher than Cu (1.7x10^-5).",
    difficulty: "Medium"
  },
  {
    id: 23,
    topic: "Calorimetry",
    question: "The principle of calorimetry is based on conservation of:",
    options: [
      "Mass",
      "Energy",
      "Momentum",
      "Temperature"
    ],
    answer: "Energy",
    explanation: "Heat Lost = Heat Gained. This is conservation of energy.",
    difficulty: "Easy"
  },
  {
    id: 24,
    topic: "Change of State",
    question: "The transition from solid directly to gas is called:",
    options: [
      "Melting",
      "Boiling",
      "Sublimation",
      "Condensation"
    ],
    answer: "Sublimation",
    explanation: "Sublimation is the direct change from solid to gas phase.",
    difficulty: "Easy"
  },
  {
    id: 25,
    topic: "Change of State",
    question: "Regelation is the phenomenon of:",
    options: [
      "Melting under pressure and refreezing on release of pressure",
      "Boiling under pressure",
      "Sublimation of ice",
      "Expansion of water"
    ],
    answer: "Melting under pressure and refreezing on release of pressure",
    explanation: "Ice melts at lower temp under high pressure (skating principle).",
    difficulty: "Concept"
  },
  {
    id: 26,
    topic: "Radiation",
    question: "A perfect black body is one which:",
    options: [
      "Reflects all radiation",
      "Absorbs all radiation falling on it",
      "Transmits all radiation",
      "Is black in color"
    ],
    answer: "Absorbs all radiation falling on it",
    explanation: "Definition of black body.",
    difficulty: "Concept"
  },
  {
    id: 27,
    topic: "Numerical",
    question: "How much heat is required to raise 1 kg of water by 1 °C?",
    options: [
      "1 J",
      "4186 J",
      "1000 J",
      "335 J"
    ],
    answer: "4186 J",
    explanation: "Specific heat of water is approx 4186 J/kg K.",
    difficulty: "Medium"
  },
  {
    id: 28,
    topic: "Latent Heat",
    question: "Why does steam cause more severe burns than boiling water at 100°C?",
    options: [
      "Steam is hotter",
      "Steam has higher specific heat",
      "Steam possesses extra latent heat of vaporization",
      "Steam penetrates skin"
    ],
    answer: "Steam possesses extra latent heat of vaporization",
    explanation: "Steam releases large latent heat (2256 kJ/kg) upon condensing.",
    difficulty: "Application"
  },
  {
    id: 29,
    topic: "Thermal Conductivity",
    question: "Which of the following has the highest thermal conductivity?",
    options: [
      "Wood",
      "Water",
      "Copper",
      "Air"
    ],
    answer: "Copper",
    explanation: "Metals are good conductors. Copper is an excellent thermal conductor.",
    difficulty: "Easy"
  },
  {
    id: 30,
    topic: "Newton's Law",
    question: "For small temperature differences, the cooling curve (Temp vs Time) is:",
    options: [
      "Parabolic",
      "Exponential decay",
      "Linear",
      "Sinusoidal"
    ],
    answer: "Exponential decay",
    explanation: "Newton's law leads to T(t) = T_env + (T_initial - T_env)e^(-kt).",
    difficulty: "Medium"
  },
  {
    id: 31,
    topic: "Radiation",
    question: "The color of a star indicates its:",
    options: [
      "Distance",
      "Mass",
      "Temperature",
      "Velocity"
    ],
    answer: "Temperature",
    explanation: "Based on Wien's Displacement Law, peak wavelength (color) depends on Temperature.",
    difficulty: "Concept"
  },
  {
    id: 32,
    topic: "Phase Diagram",
    question: "The point where solid, liquid, and gas phases coexist in equilibrium is:",
    options: [
      "Critical Point",
      "Boiling Point",
      "Triple Point",
      "Melting Point"
    ],
    answer: "Triple Point",
    explanation: "Definition of Triple Point.",
    difficulty: "Concept"
  },
  {
    id: 33,
    topic: "Numerical",
    question: "An iron bar (L=10m, α=10^-5 /°C) is heated by 10°C. Change in length is:",
    options: [
      "1 mm",
      "1 cm",
      "1 m",
      "0.1 mm"
    ],
    answer: "1 mm",
    explanation: "Δl = l α ΔT = 10 * 10^-5 * 10 = 10^-3 m = 1 mm.",
    difficulty: "Medium"
  },
  {
    id: 34,
    topic: "Gas Constant",
    question: "The value of Universal Gas Constant R is:",
    options: [
      "8.31 J mol⁻¹ K⁻¹",
      "1.98 J mol⁻¹ K⁻¹",
      "4.18 J mol⁻¹ K⁻¹",
      "9.8 J mol⁻¹ K⁻¹"
    ],
    answer: "8.31 J mol⁻¹ K⁻¹",
    explanation: "Standard value R = 8.31 J mol⁻¹ K⁻¹.",
    difficulty: "Fact"
  },
  {
    id: 35,
    topic: "Specific Heat",
    question: "Water is used as a coolant because:",
    options: [
      "It is cheap",
      "It has high specific heat capacity",
      "It has low boiling point",
      "It is transparent"
    ],
    answer: "It has high specific heat capacity",
    explanation: "High specific heat allows it to absorb large amounts of heat with small temp rise.",
    difficulty: "Application"
  },
  {
    id: 36,
    topic: "Conduction",
    question: "In steady state conduction, the temperature of cross-sections of the rod:",
    options: [
      "Increases with time",
      "Decreases with time",
      "Remains constant with time but varies with position",
      "Is same everywhere"
    ],
    answer: "Remains constant with time but varies with position",
    explanation: "In steady state, temperature at any point does not change with time.",
    difficulty: "Concept"
  },
  {
    id: 37,
    topic: "Unit",
    question: "What is the SI unit of coefficient of linear expansion?",
    options: [
      "meter",
      "K⁻¹ (per Kelvin)",
      "Pascal",
      "Joule"
    ],
    answer: "K⁻¹ (per Kelvin)",
    explanation: "It is fractional change per degree temp, so unit is 1/K or K⁻¹.",
    difficulty: "Easy"
  },
  {
    id: 38,
    topic: "Radiation",
    question: "Greenhouse effect is due to:",
    options: [
      "UV radiation",
      "Visible light",
      "Infrared radiation trapped by atmosphere",
      "Gamma rays"
    ],
    answer: "Infrared radiation trapped by atmosphere",
    explanation: "Earth radiates IR which is absorbed/reflected by greenhouse gases.",
    difficulty: "Application"
  },
  {
    id: 39,
    topic: "Numerical",
    question: "If a black body at 27°C (300K) is heated to 327°C (600K), radiated power increases by factor:",
    options: [
      "2",
      "4",
      "8",
      "16"
    ],
    answer: "16",
    explanation: "E ∝ T⁴. (600/300)⁴ = 2⁴ = 16.",
    difficulty: "Hard"
  },
  {
    id: 40,
    topic: "Boiling",
    question: "Boiling point of water at high altitude is:",
    options: [
      "100 °C",
      "Higher than 100 °C",
      "Lower than 100 °C",
      "0 °C"
    ],
    answer: "Lower than 100 °C",
    explanation: "Atmospheric pressure is lower, so boiling point decreases.",
    difficulty: "Application"
  },
  {
    id: 41,
    topic: "Heat Capacity",
    question: "Heat capacity depends on:",
    options: [
      "Mass of the body",
      "Nature of material",
      "Both Mass and Material",
      "Temperature change only"
    ],
    answer: "Both Mass and Material",
    explanation: "Heat Capacity S = ms. Depends on mass and specific heat (material).",
    difficulty: "Medium"
  },
  {
    id: 42,
    topic: "Relation",
    question: "Which mode of heat transfer does not require a medium?",
    options: [
      "Conduction",
      "Convection",
      "Radiation",
      "None"
    ],
    answer: "Radiation",
    explanation: "Radiation is electromagnetic waves and can travel through vacuum.",
    difficulty: "Easy"
  },
  {
    id: 43,
    topic: "Ideal Gas",
    question: "For an ideal gas, volume expansion coefficient αv is equal to:",
    options: [
      "T",
      "1/T",
      "T²",
      "1/T²"
    ],
    answer: "1/T",
    explanation: "From PV=nRT at const P, V ∝ T => dV/V = dT/T => αv = (dV/V)/dT = 1/T.",
    difficulty: "Hard"
  },
  {
    id: 44,
    topic: "Measurement",
    question: "Which thermometer is suitable for measuring very high temperatures?",
    options: [
      "Mercury thermometer",
      "Gas thermometer",
      "Pyrometer",
      "Alcohol thermometer"
    ],
    answer: "Pyrometer",
    explanation: "Pyrometers measure radiation emitted by hot bodies, suitable for high temps.",
    difficulty: "Fact"
  },
  {
    id: 45,
    topic: "Numerical",
    question: "50g of ice at 0°C is mixed with 50g water at 80°C. Final temperature is:",
    options: [
      "40°C",
      "0°C",
      "10°C",
      "80°C"
    ],
    answer: "0°C",
    explanation: "Heat to melt ice = 50*80 = 4000 cal. Heat from water cooling to 0 = 50*1*80 = 4000 cal. Exact match, so final T=0°C (all ice melts).",
    difficulty: "Hard"
  },
  {
    id: 46,
    topic: "Phase Change",
    question: "During phase change, the specific heat capacity is theoretically:",
    options: [
      "Zero",
      "Infinite",
      "1",
      "Negative"
    ],
    answer: "Infinite",
    explanation: "s = Q / (m ΔT). Since ΔT = 0 during phase change, s becomes infinite.",
    difficulty: "Concept"
  },
  {
    id: 47,
    topic: "Stefan's Law",
    question: "If the surface area of a black body is doubled, keeping T constant, the radiated power:",
    options: [
      "Remains same",
      "Doubles",
      "Halves",
      "Quadruples"
    ],
    answer: "Doubles",
    explanation: "Power P = σAT⁴. P ∝ A.",
    difficulty: "Easy"
  },
  {
    id: 48,
    topic: "Thermal Stress",
    question: "A rod constrained at ends is cooled. The type of stress developed is:",
    options: [
      "Compressive",
      "Tensile",
      "Shear",
      "None"
    ],
    answer: "Tensile",
    explanation: "Cooling causes contraction; preventing this contraction creates tensile stress.",
    difficulty: "Medium"
  },
  {
    id: 49,
    topic: "Unit",
    question: "The unit of Molar Gas Constant R is:",
    options: [
      "J/K",
      "cal/°C",
      "J mol⁻¹ K⁻¹",
      "N m"
    ],
    answer: "J mol⁻¹ K⁻¹",
    explanation: "SI unit is Joule per mole per Kelvin.",
    difficulty: "Easy"
  },
  {
    id: 50,
    topic: "Graph",
    question: "In the spectral energy distribution of a black body, as T increases, the peak wavelength λm:",
    options: [
      "Increases",
      "Decreases",
      "Remains constant",
      "Becomes zero"
    ],
    answer: "Decreases",
    explanation: "Wien's Law: λm ∝ 1/T. Peak shifts to shorter wavelengths (blue shift).",
    difficulty: "Concept"
  }
];