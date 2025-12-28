// thermodynamics.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Zeroth Law",
    question: "The Zeroth Law of Thermodynamics leads to the concept of:",
    options: [
      "Internal Energy",
      "Heat",
      "Pressure",
      "Temperature"
    ],
    answer: "Temperature",
    explanation: "The Zeroth Law characterizes temperature as the physical quantity that determines thermal equilibrium.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "First Law",
    question: "The First Law of Thermodynamics is a statement of conservation of:",
    options: [
      "Momentum",
      "Energy",
      "Mass",
      "Temperature"
    ],
    answer: "Energy",
    explanation: "The First Law (ΔQ = ΔU + ΔW) is the general law of conservation of energy applied to heat and work.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "First Law Formula",
    question: "Which equation represents the First Law of Thermodynamics?",
    options: [
      "ΔQ = ΔU + ΔW",
      "ΔQ = ΔU - ΔW",
      "ΔW = ΔQ + ΔU",
      "ΔU = ΔQ + ΔW"
    ],
    answer: "ΔQ = ΔU + ΔW",
    explanation: "Heat supplied (ΔQ) equals change in internal energy (ΔU) plus work done by the system (ΔW).",
    difficulty: "Easy"
  },
  {
    id: 4,
    topic: "Internal Energy",
    question: "The internal energy of an ideal gas depends only on:",
    options: [
      "Pressure",
      "Volume",
      "Temperature",
      "Path taken"
    ],
    answer: "Temperature",
    explanation: "For an ideal gas, internal energy is a function of temperature only.",
    difficulty: "Concept"
  },
  {
    id: 5,
    topic: "Work Done",
    question: "Work done by a gas during expansion is given by:",
    options: [
      "W = P ΔV",
      "W = V ΔP",
      "W = P / ΔV",
      "W = ΔP / V"
    ],
    answer: "W = P ΔV",
    explanation: "For small volume change, Work = Pressure × Change in Volume.",
    difficulty: "Easy"
  },
  {
    id: 6,
    topic: "Isothermal Process",
    question: "In an isothermal process, which quantity remains constant?",
    options: [
      "Pressure",
      "Volume",
      "Temperature",
      "Entropy"
    ],
    answer: "Temperature",
    explanation: "Isothermal means constant temperature (ΔT = 0).",
    difficulty: "Easy"
  },
  {
    id: 7,
    topic: "Isothermal Process",
    question: "For an isothermal process of an ideal gas, the change in internal energy (ΔU) is:",
    options: [
      "Positive",
      "Negative",
      "Zero",
      "Infinite"
    ],
    answer: "Zero",
    explanation: "Since U depends only on T, and T is constant, ΔU = 0.",
    difficulty: "Concept"
  },
  {
    id: 8,
    topic: "Adiabatic Process",
    question: "In an adiabatic process:",
    options: [
      "Temperature is constant",
      "No heat flows into or out of the system (ΔQ = 0)",
      "Pressure is constant",
      "Volume is constant"
    ],
    answer: "No heat flows into or out of the system (ΔQ = 0)",
    explanation: "Adiabatic means the system is insulated from surroundings, so ΔQ = 0.",
    difficulty: "Easy"
  },
  {
    id: 9,
    topic: "Adiabatic Relation",
    question: "The relation between P and V for an adiabatic process of an ideal gas is:",
    options: [
      "PV = constant",
      "PV^γ = constant",
      "P/V = constant",
      "P^γ V = constant"
    ],
    answer: "PV^γ = constant",
    explanation: "For adiabatic processes, PV^γ = constant, where γ = Cp/Cv.",
    difficulty: "Medium"
  },
  {
    id: 10,
    topic: "Specific Heats",
    question: "The ratio of specific heats γ is defined as:",
    options: [
      "Cp - Cv",
      "Cp / Cv",
      "Cv / Cp",
      "Cp + Cv"
    ],
    answer: "Cp / Cv",
    explanation: "Gamma (γ) is the ratio of molar specific heat at constant pressure to that at constant volume.",
    difficulty: "Easy"
  },
  {
    id: 11,
    topic: "Mayer's Relation",
    question: "Which of the following is Mayer's relation?",
    options: [
      "Cp + Cv = R",
      "Cp - Cv = R",
      "Cp / Cv = R",
      "Cp × Cv = R"
    ],
    answer: "Cp - Cv = R",
    explanation: "For an ideal gas, Cp - Cv = R.",
    difficulty: "Medium"
  },
  {
    id: 12,
    topic: "Isochoric Process",
    question: "In an isochoric process:",
    options: [
      "Pressure is constant",
      "Volume is constant",
      "Temperature is constant",
      "Work done is maximum"
    ],
    answer: "Volume is constant",
    explanation: "Isochoric means constant volume.",
    difficulty: "Easy"
  },
  {
    id: 13,
    topic: "Work in Isochoric",
    question: "Work done by the gas in an isochoric process is:",
    options: [
      "P ΔV",
      "Zero",
      "nR ΔT",
      "Infinite"
    ],
    answer: "Zero",
    explanation: "Since volume does not change (ΔV = 0), Work (PΔV) is zero.",
    difficulty: "Concept"
  },
  {
    id: 14,
    topic: "Isobaric Process",
    question: "In an isobaric process:",
    options: [
      "Volume is constant",
      "Temperature is constant",
      "Pressure is constant",
      "Heat is zero"
    ],
    answer: "Pressure is constant",
    explanation: "Isobaric means constant pressure.",
    difficulty: "Easy"
  },
  {
    id: 15,
    topic: "Work Done",
    question: "In an isobaric expansion, work done is:",
    options: [
      "0",
      "P(V2 - V1)",
      "RT ln(V2/V1)",
      "(P1V1 - P2V2)/(γ-1)"
    ],
    answer: "P(V2 - V1)",
    explanation: "Since P is constant, W = ∫P dV = P(V2 - V1).",
    difficulty: "Medium"
  },
  {
    id: 16,
    topic: "Isothermal Work",
    question: "Work done in an isothermal expansion of an ideal gas is:",
    options: [
      "P(V2 - V1)",
      "μRT ln(V2/V1)",
      "(P1V1 - P2V2)/(γ-1)",
      "Zero"
    ],
    answer: "μRT ln(V2/V1)",
    explanation: "W = ∫(nRT/V)dV = nRT ln(V2/V1).",
    difficulty: "Medium"
  },
  {
    id: 17,
    topic: "Cyclic Process",
    question: "In a cyclic process, the change in internal energy is:",
    options: [
      "Maximum",
      "Minimum",
      "Zero",
      "Depends on path"
    ],
    answer: "Zero",
    explanation: "Since the system returns to the initial state and U is a state variable, ΔU = 0.",
    difficulty: "Concept"
  },
  {
    id: 18,
    topic: "Cyclic Process",
    question: "The net work done in a cyclic process equals:",
    options: [
      "Zero",
      "Net heat absorbed",
      "Change in internal energy",
      "Change in temperature"
    ],
    answer: "Net heat absorbed",
    explanation: "From First Law, if ΔU = 0, then ΔW = ΔQ.",
    difficulty: "Concept"
  },
  {
    id: 19,
    topic: "Second Law",
    question: "The Second Law of Thermodynamics states that:",
    options: [
      "Energy is conserved",
      "Heat cannot spontaneously flow from cold to hot",
      "Entropy decreases in isolated systems",
      "Absolute zero can be reached"
    ],
    answer: "Heat cannot spontaneously flow from cold to hot",
    explanation: "Clausius statement: Heat cannot flow from a colder to a hotter body without external work.",
    difficulty: "Easy"
  },
  {
    id: 20,
    topic: "Heat Engine",
    question: "A heat engine converts:",
    options: [
      "Mechanical work into heat",
      "Heat into mechanical work",
      "Electrical energy into heat",
      "Internal energy into mass"
    ],
    answer: "Heat into mechanical work",
    explanation: "A heat engine absorbs heat from a source and converts part of it into work.",
    difficulty: "Easy"
  },
  {
    id: 21,
    topic: "Efficiency",
    question: "Efficiency (η) of a heat engine is defined as:",
    options: [
      "Heat Released / Heat Absorbed",
      "Work Done / Heat Absorbed",
      "Heat Absorbed / Work Done",
      "Work Done / Heat Released"
    ],
    answer: "Work Done / Heat Absorbed",
    explanation: "Efficiency is the ratio of useful output (Work) to the input (Heat Absorbed).",
    difficulty: "Medium"
  },
  {
    id: 22,
    topic: "Carnot Engine",
    question: "The efficiency of a Carnot engine depends on:",
    options: [
      "Nature of the working substance",
      "Temperatures of source and sink",
      "Volume of the cylinder",
      "Pressure of the gas"
    ],
    answer: "Temperatures of source and sink",
    explanation: "Carnot efficiency depends only on the absolute temperatures of the source and sink.",
    difficulty: "Medium"
  },
  {
    id: 23,
    topic: "Carnot Efficiency",
    question: "The formula for efficiency of a Carnot engine is:",
    options: [
      "η = 1 - T2/T1",
      "η = 1 + T2/T1",
      "η = T1/T2 - 1",
      "η = 1 - T1/T2"
    ],
    answer: "η = 1 - T2/T1",
    explanation: "η = 1 - (Sink Temp / Source Temp).",
    difficulty: "Medium"
  },
  {
    id: 24,
    topic: "Refrigerator",
    question: "The Coefficient of Performance (α) of a refrigerator is:",
    options: [
      "Q2 / W",
      "W / Q2",
      "Q1 / W",
      "W / Q1"
    ],
    answer: "Q2 / W",
    explanation: "CoP is the ratio of heat extracted from the cold reservoir (Q2) to the work done (W).",
    difficulty: "Medium"
  },
  {
    id: 25,
    topic: "Reversibility",
    question: "A process is reversible only if it is:",
    options: [
      "Fast and adiabatic",
      "Quasi-static and non-dissipative",
      "Isochoric",
      "Spontaneous"
    ],
    answer: "Quasi-static and non-dissipative",
    explanation: "Reversibility requires infinitely slow changes (quasi-static) and no dissipative forces like friction.",
    difficulty: "Concept"
  },
  {
    id: 26,
    topic: "State Variable",
    question: "Which of the following is NOT a state variable?",
    options: [
      "Internal Energy",
      "Pressure",
      "Work",
      "Temperature"
    ],
    answer: "Work",
    explanation: "Work and Heat are path functions, not state variables. P, V, T, U are state variables.",
    difficulty: "Concept"
  },
  {
    id: 27,
    topic: "Numerical",
    question: "If a gas expands from 1 L to 3 L at constant pressure of 2 atm, work done is:",
    options: [
      "4 atm·L",
      "2 atm·L",
      "6 atm·L",
      "0 atm·L"
    ],
    answer: "4 atm·L",
    explanation: "W = P(V2 - V1) = 2(3 - 1) = 4 atm·L.",
    difficulty: "Medium"
  },
  {
    id: 28,
    topic: "Concepts",
    question: "Can the efficiency of a heat engine be 100%?",
    options: [
      "Yes, if friction is removed",
      "Yes, if Carnot engine is used",
      "No, because T_sink cannot be 0 K",
      "Yes, in space"
    ],
    answer: "No, because T_sink cannot be 0 K",
    explanation: "According to the Second Law, efficiency cannot be 100% as some heat must be rejected.",
    difficulty: "Concept"
  },
  {
    id: 29,
    topic: "Units",
    question: "The SI unit of Work and Heat is:",
    options: [
      "Watt",
      "Pascal",
      "Joule",
      "Newton"
    ],
    answer: "Joule",
    explanation: "Both are forms of energy transfer, measured in Joules.",
    difficulty: "Easy"
  },
  {
    id: 30,
    topic: "Adiabatic Work",
    question: "Work done in an adiabatic process is given by:",
    options: [
      "nR(T1 - T2) / (γ - 1)",
      "nR(T1 - T2)",
      "P ΔV",
      "Zero"
    ],
    answer: "nR(T1 - T2) / (γ - 1)",
    explanation: "W = (P1V1 - P2V2)/(γ-1) = nR(T1 - T2)/(γ-1).",
    difficulty: "Hard"
  },
  {
    id: 31,
    topic: "Numerical",
    question: "A Carnot engine operates between 400 K and 300 K. Its efficiency is:",
    options: [
      "25%",
      "75%",
      "33%",
      "100%"
    ],
    answer: "25%",
    explanation: "η = 1 - 300/400 = 1 - 0.75 = 0.25 = 25%.",
    difficulty: "Medium"
  },
  {
    id: 32,
    topic: "Second Law",
    question: "The Kelvin-Planck statement of the Second Law relates to:",
    options: [
      "Heat Engines",
      "Refrigerators",
      "Thermal Expansion",
      "Specific Heat"
    ],
    answer: "Heat Engines",
    explanation: "It states that no engine can convert all absorbed heat into work.",
    difficulty: "Concept"
  },
  {
    id: 33,
    topic: "Specific Heat",
    question: "Specific heat at constant pressure (Cp) is greater than Cv because:",
    options: [
      "Work is done in expanding against external pressure",
      "Heat is lost",
      "Internal energy decreases",
      "Volume decreases"
    ],
    answer: "Work is done in expanding against external pressure",
    explanation: "At constant pressure, part of heat goes into work done for expansion, so more heat is needed to raise temp.",
    difficulty: "Concept"
  },
  {
    id: 34,
    topic: "Slope",
    question: "The slope of an adiabatic curve (P-V graph) is _____ times the slope of an isothermal curve.",
    options: [
      "γ",
      "1/γ",
      "γ²",
      "1"
    ],
    answer: "γ",
    explanation: "Slope adiabatic = -γ(P/V), Slope isothermal = -(P/V).",
    difficulty: "Hard"
  },
  {
    id: 35,
    topic: "Equilibrium",
    question: "Two systems are in thermal equilibrium if they have the same:",
    options: [
      "Internal Energy",
      "Heat",
      "Temperature",
      "Pressure"
    ],
    answer: "Temperature",
    explanation: "Definition of thermal equilibrium (Zeroth Law).",
    difficulty: "Easy"
  },
  {
    id: 36,
    topic: "Sign Convention",
    question: "Heat absorbed by the system is taken as:",
    options: [
      "Positive",
      "Negative",
      "Zero",
      "Imaginary"
    ],
    answer: "Positive",
    explanation: "Standard convention: Heat added to system is positive, heat removed is negative.",
    difficulty: "Easy"
  },
  {
    id: 37,
    topic: "Sign Convention",
    question: "Work done by the system (expansion) is taken as:",
    options: [
      "Positive",
      "Negative",
      "Zero",
      "Variable"
    ],
    answer: "Positive",
    explanation: "In physics, work done BY the gas is positive (W = PΔV where ΔV > 0).",
    difficulty: "Easy"
  },
  {
    id: 38,
    topic: "Equation of State",
    question: "The equation of state relates:",
    options: [
      "Only Pressure and Volume",
      "Pressure, Volume, and Temperature",
      "Heat and Work",
      "Internal Energy and Entropy"
    ],
    answer: "Pressure, Volume, and Temperature",
    explanation: "An equation of state describes the connection between state variables P, V, T.",
    difficulty: "Concept"
  },
  {
    id: 39,
    topic: "Refrigerator",
    question: "If the door of a refrigerator is kept open in a room, the room temperature:",
    options: [
      "Decreases",
      "Increases",
      "Remains same",
      "Fluctuates"
    ],
    answer: "Increases",
    explanation: "The refrigerator pumps heat from inside to the room + heat from work done by compressor. Net effect is heating.",
    difficulty: "Application"
  },
  {
    id: 40,
    topic: "Concepts",
    question: "A process that occurs infinitely slowly is called:",
    options: [
      "Quasi-static",
      "Adiabatic",
      "Free expansion",
      "Rapid"
    ],
    answer: "Quasi-static",
    explanation: "A quasi-static process is one where the system is always in equilibrium with surroundings.",
    difficulty: "Concept"
  },
  {
    id: 41,
    topic: "Free Expansion",
    question: "In free expansion of an ideal gas (expansion into vacuum), the work done is:",
    options: [
      "Maximum",
      "Minimum",
      "Zero",
      "PΔV"
    ],
    answer: "Zero",
    explanation: "Against vacuum, external pressure is zero, so W = 0.",
    difficulty: "Medium"
  },
  {
    id: 42,
    topic: "Free Expansion",
    question: "In free expansion of an ideal gas, the change in temperature is:",
    options: [
      "Zero",
      "Positive",
      "Negative",
      "Undefined"
    ],
    answer: "Zero",
    explanation: "Since W=0 and Q=0 (adiabatic usually assumed or insulated), ΔU=0, so ΔT=0 for ideal gas.",
    difficulty: "Hard"
  },
  {
    id: 43,
    topic: "Carnot Cycle",
    question: "The Carnot cycle consists of:",
    options: [
      "Two isothermals and two isochorics",
      "Two isothermals and two adiabatics",
      "Two isobarics and two adiabatics",
      "Four isothermals"
    ],
    answer: "Two isothermals and two adiabatics",
    explanation: "Carnot cycle: Isothermal expansion, Adiabatic expansion, Isothermal compression, Adiabatic compression.",
    difficulty: "Medium"
  },
  {
    id: 44,
    topic: "Numerical",
    question: "Heat supplied to a system is 100 J and work done by the system is 40 J. Change in internal energy is:",
    options: [
      "140 J",
      "60 J",
      "100 J",
      "40 J"
    ],
    answer: "60 J",
    explanation: "ΔU = ΔQ - ΔW = 100 - 40 = 60 J.",
    difficulty: "Easy"
  },
  {
    id: 45,
    topic: "Water",
    question: "For water, the triple point occurs at pressure of:",
    options: [
      "1 atm",
      "0.006 atm",
      "100 atm",
      "0.5 atm"
    ],
    answer: "0.006 atm",
    explanation: "Triple point of water is at 273.16 K and 0.006 atm (611 Pa).",
    difficulty: "Fact"
  },
  {
    id: 46,
    topic: "Phase Diagram",
    question: "The curve separating solid and liquid regions in a Phase Diagram is called:",
    options: [
      "Fusion curve",
      "Vaporization curve",
      "Sublimation curve",
      "Triple line"
    ],
    answer: "Fusion curve",
    explanation: "Fusion curve (or melting curve) separates solid and liquid phases.",
    difficulty: "Concept"
  },
  {
    id: 47,
    topic: "Units",
    question: "Calorie is defined as heat required to raise 1g of water from:",
    options: [
      "0°C to 1°C",
      "14.5°C to 15.5°C",
      "99°C to 100°C",
      "20°C to 21°C"
    ],
    answer: "14.5°C to 15.5°C",
    explanation: "Standard definition of calorie.",
    difficulty: "Fact"
  },
  {
    id: 48,
    topic: "Concepts",
    question: "Which engine has the maximum possible efficiency between two temperatures?",
    options: [
      "Steam Engine",
      "Diesel Engine",
      "Carnot Engine",
      "Petrol Engine"
    ],
    answer: "Carnot Engine",
    explanation: "Carnot's theorem states no engine can be more efficient than a Carnot engine operating between same temperatures.",
    difficulty: "Easy"
  },
  {
    id: 49,
    topic: "Relation",
    question: "1 Calorie is approximately equal to:",
    options: [
      "1 J",
      "4.186 J",
      "10 J",
      "8.31 J"
    ],
    answer: "4.186 J",
    explanation: "Mechanical equivalent of heat: 1 cal = 4.186 J.",
    difficulty: "Fact"
  },
  {
    id: 50,
    topic: "Gas Law",
    question: "For an adiabatic process, the temperature-volume relation is:",
    options: [
      "TV = constant",
      "TV^(γ-1) = constant",
      "TV^γ = constant",
      "T/V = constant"
    ],
    answer: "TV^(γ-1) = constant",
    explanation: "Derived from PV^γ=const and PV=nRT. T V^(γ-1) = constant.",
    difficulty: "Hard"
  }
];