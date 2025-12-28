// current_electricity.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Current",
    question: "Electric current I is defined as:",
    options: [
      "dq/dt",
      "q × t",
      "dt/dq",
      "q²t"
    ],
    answer: "dq/dt",
    explanation: "Rate of flow of charge.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Ohm's Law",
    question: "Ohm's Law states that:",
    options: [
      "V = IR",
      "V = I/R",
      "I = VR",
      "R = VI"
    ],
    answer: "V = IR",
    explanation: "Potential difference is proportional to current, V=IR.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Drift Velocity",
    question: "Drift velocity vd is related to current I by:",
    options: [
      "I = n A e vd",
      "I = n A vd",
      "vd = I n A e",
      "I = n e / vd"
    ],
    answer: "I = n A e vd",
    explanation: "I = n A e vd, where n is charge density.",
    difficulty: "Medium"
  },
  {
    id: 4,
    topic: "Resistance",
    question: "Resistance R of a wire depends on dimensions as:",
    options: [
      "R = ρ l / A",
      "R = ρ A / l",
      "R = l / ρ A",
      "R = A / ρ l"
    ],
    answer: "R = ρ l / A",
    explanation: "R is proportional to length and inversely proportional to area.",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "Current Density",
    question: "Current density J is a:",
    options: [
      "Vector quantity",
      "Scalar quantity",
      "Fundamental quantity",
      "Dimensionless quantity"
    ],
    answer: "Vector quantity",
    explanation: "J = I/A (vector direction along current).",
    difficulty: "Easy"
  },
  {
    id: 6,
    topic: "Vector Ohm's Law",
    question: "The vector form of Ohm's Law is:",
    options: [
      "J = σ E",
      "E = σ J",
      "J = ρ E",
      "V = IR"
    ],
    answer: "J = σ E",
    explanation: "Current density J is proportional to Electric field E (σ is conductivity).",
    difficulty: "Medium"
  },
  {
    id: 7,
    topic: "Resistivity",
    question: "Resistivity ρ is reciprocal of:",
    options: [
      "Conductivity σ",
      "Resistance R",
      "Current I",
      "Voltage V"
    ],
    answer: "Conductivity σ",
    explanation: "ρ = 1/σ.",
    difficulty: "Easy"
  },
  {
    id: 8,
    topic: "Mobility",
    question: "Mobility µ is defined as:",
    options: [
      "Drift velocity per unit electric field",
      "Electric field per unit velocity",
      "Current per unit field",
      "Charge per unit mass"
    ],
    answer: "Drift velocity per unit electric field",
    explanation: "µ = |vd| / E.",
    difficulty: "Medium"
  },
  {
    id: 9,
    topic: "Temperature Dependence",
    question: "Resistance of a metal _____ with increase in temperature.",
    options: [
      "Increases",
      "Decreases",
      "Remains same",
      "Becomes zero"
    ],
    answer: "Increases",
    explanation: "R = R₀(1 + αΔT). For metals, α is positive.",
    difficulty: "Easy"
  },
  {
    id: 10,
    topic: "Temperature Dependence",
    question: "Resistance of a semiconductor _____ with increase in temperature.",
    options: [
      "Decreases",
      "Increases",
      "Remains same",
      "Becomes infinite"
    ],
    answer: "Decreases",
    explanation: "For semiconductors, α is negative.",
    difficulty: "Medium"
  },
  {
    id: 11,
    topic: "Power",
    question: "Electrical power P dissipated in a resistor is:",
    options: [
      "I²R",
      "V²/R",
      "VI",
      "All of the above"
    ],
    answer: "All of the above",
    explanation: "P = VI = I²R = V²/R.",
    difficulty: "Easy"
  },
  {
    id: 12,
    topic: "Series Combination",
    question: "For resistors in series, equivalent resistance is:",
    options: [
      "R1 + R2",
      "R1R2 / (R1 + R2)",
      "1/R1 + 1/R2",
      "R1 - R2"
    ],
    answer: "R1 + R2",
    explanation: "Series: R_eq = R1 + R2.",
    difficulty: "Easy"
  },
  {
    id: 13,
    topic: "Parallel Combination",
    question: "For resistors in parallel, equivalent resistance is:",
    options: [
      "R1R2 / (R1 + R2)",
      "R1 + R2",
      "R1R2",
      "R1/R2"
    ],
    answer: "R1R2 / (R1 + R2)",
    explanation: "1/R_eq = 1/R1 + 1/R2.",
    difficulty: "Easy"
  },
  {
    id: 14,
    topic: "Kirchhoff's Junction Rule",
    question: "Kirchhoff's Junction Rule (Current Law) is based on conservation of:",
    options: [
      "Charge",
      "Energy",
      "Momentum",
      "Mass"
    ],
    answer: "Charge",
    explanation: "ΣI = 0 implies no charge accumulation.",
    difficulty: "Easy"
  },
  {
    id: 15,
    topic: "Kirchhoff's Loop Rule",
    question: "Kirchhoff's Loop Rule (Voltage Law) is based on conservation of:",
    options: [
      "Energy",
      "Charge",
      "Momentum",
      "Angular Momentum"
    ],
    answer: "Energy",
    explanation: "ΣΔV = 0 implies work done in a closed loop is zero (conservative field).",
    difficulty: "Easy"
  },
  {
    id: 16,
    topic: "Wheatstone Bridge",
    question: "Condition for a balanced Wheatstone bridge (R1, R2, R3, R4) is:",
    options: [
      "R2/R1 = R4/R3",
      "R1/R2 = R4/R3",
      "R1R2 = R3R4",
      "R1+R2 = R3+R4"
    ],
    answer: "R2/R1 = R4/R3",
    explanation: "Ratio of arms is equal: R2/R1 = R4/R3.",
    difficulty: "Medium"
  },
  {
    id: 17,
    topic: "Potentiometer",
    question: "A potentiometer measures emf more accurately than a voltmeter because:",
    options: [
      "It draws no current at null point",
      "It has low resistance",
      "It is cheaper",
      "It is portable"
    ],
    answer: "It draws no current at null point",
    explanation: "It acts as an ideal voltmeter (infinite resistance) at balance.",
    difficulty: "Medium"
  },
  {
    id: 18,
    topic: "Meter Bridge",
    question: "Meter bridge works on the principle of:",
    options: [
      "Wheatstone Bridge",
      "Potentiometer",
      "Ohm's Law",
      "Joule heating"
    ],
    answer: "Wheatstone Bridge",
    explanation: "It is a practical form of Wheatstone bridge.",
    difficulty: "Easy"
  },
  {
    id: 19,
    topic: "EMF",
    question: "Electromotive force (emf) is:",
    options: [
      "Potential difference when circuit is open",
      "Force on electrons",
      "Potential difference when circuit is closed",
      "Internal resistance"
    ],
    answer: "Potential difference when circuit is open",
    explanation: "Emf is the max potential difference of a cell.",
    difficulty: "Medium"
  },
  {
    id: 20,
    topic: "Internal Resistance",
    question: "Terminal voltage V of a cell (emf ε, internal resistance r) discharging is:",
    options: [
      "V = ε - Ir",
      "V = ε + Ir",
      "V = ε",
      "V = Ir"
    ],
    answer: "V = ε - Ir",
    explanation: "V drops due to internal resistance drop Ir.",
    difficulty: "Medium"
  },
  {
    id: 21,
    topic: "Unit",
    question: "SI unit of resistivity is:",
    options: [
      "Ohm meter (Ω m)",
      "Ohm (Ω)",
      "Ohm/meter",
      "Siemens"
    ],
    answer: "Ohm meter (Ω m)",
    explanation: "R = ρl/A => ρ = RA/l => Ωm²/m = Ωm.",
    difficulty: "Easy"
  },
  {
    id: 22,
    topic: "Unit",
    question: "SI unit of conductivity is:",
    options: [
      "Siemens/meter (S/m) or (Ωm)⁻¹",
      "Ohm meter",
      "Ohm",
      "Volt"
    ],
    answer: "Siemens/meter (S/m) or (Ωm)⁻¹",
    explanation: "Reciprocal of resistivity.",
    difficulty: "Medium"
  },
  {
    id: 23,
    topic: "Numerical",
    question: "Resistance of a wire is 10Ω. Stretched to double length. New resistance is:",
    options: [
      "40Ω",
      "20Ω",
      "10Ω",
      "5Ω"
    ],
    answer: "40Ω",
    explanation: "Volume constant. l -> 2l, A -> A/2. R' = ρ(2l)/(A/2) = 4R.",
    difficulty: "Medium"
  },
  {
    id: 24,
    topic: "Color Code",
    question: "In resistor color code, the third band indicates:",
    options: [
      "Multiplier (10^x)",
      "Tolerance",
      "First digit",
      "Second digit"
    ],
    answer: "Multiplier (10^x)",
    explanation: "Standard 4-band code: 1,2: digits, 3: multiplier, 4: tolerance.",
    difficulty: "Medium"
  },
  {
    id: 25,
    topic: "Color Code",
    question: "Gold band tolerance is:",
    options: [
      "5%",
      "10%",
      "20%",
      "1%"
    ],
    answer: "5%",
    explanation: "Gold = 5%, Silver = 10%.",
    difficulty: "Fact"
  },
  {
    id: 26,
    topic: "Cells in Series",
    question: "Two cells ε1 and ε2 in series (aiding). Net emf is:",
    options: [
      "ε1 + ε2",
      "ε1 - ε2",
      "ε1ε2",
      "Zero"
    ],
    answer: "ε1 + ε2",
    explanation: "In series aiding, emfs add up.",
    difficulty: "Easy"
  },
  {
    id: 27,
    topic: "Cells in Parallel",
    question: "n identical cells (ε, r) in parallel. Net emf is:",
    options: [
      "ε",
      "nε",
      "ε/n",
      "Zero"
    ],
    answer: "ε",
    explanation: "Parallel combination of identical cells gives same emf ε.",
    difficulty: "Medium"
  },
  {
    id: 28,
    topic: "Cells in Parallel",
    question: "n identical cells (ε, r) in parallel. Net internal resistance is:",
    options: [
      "r/n",
      "nr",
      "r",
      "n/r"
    ],
    answer: "r/n",
    explanation: "Resistances in parallel: 1/Req = n/r => Req = r/n.",
    difficulty: "Medium"
  },
  {
    id: 29,
    topic: "Numerical",
    question: "Current in a circuit with V=10V and R=5Ω is:",
    options: [
      "2 A",
      "0.5 A",
      "50 A",
      "10 A"
    ],
    answer: "2 A",
    explanation: "I = V/R = 10/5 = 2 A.",
    difficulty: "Easy"
  },
  {
    id: 30,
    topic: "Relaxation Time",
    question: "Resistivity ρ in terms of relaxation time τ is:",
    options: [
      "m / (n e² τ)",
      "n e² τ / m",
      "m τ / n e²",
      "n e² / m τ"
    ],
    answer: "m / (n e² τ)",
    explanation: "Standard formula deriving from Drude model.",
    difficulty: "Hard"
  },
  {
    id: 31,
    topic: "Ohmic Conductors",
    question: "Ohmic conductors have V-I graph which is:",
    options: [
      "Linear passing through origin",
      "Parabolic",
      "Exponential",
      "Sinusoidal"
    ],
    answer: "Linear passing through origin",
    explanation: "V ∝ I implies straight line.",
    difficulty: "Easy"
  },
  {
    id: 32,
    topic: "Non-ohmic",
    question: "Example of non-ohmic device:",
    options: [
      "Diode",
      "Copper wire",
      "Carbon resistor",
      "Aluminum"
    ],
    answer: "Diode",
    explanation: "Diodes have non-linear V-I characteristics.",
    difficulty: "Easy"
  },
  {
    id: 33,
    topic: "Energy",
    question: "1 kWh (commercial unit) equals:",
    options: [
      "3.6 x 10^6 J",
      "1000 J",
      "3600 J",
      "10^5 J"
    ],
    answer: "3.6 x 10^6 J",
    explanation: "1000 W x 3600 s = 3.6 MJ.",
    difficulty: "Fact"
  },
  {
    id: 34,
    topic: "Resistance",
    question: "Resistance of an ideal ammeter should be:",
    options: [
      "Zero",
      "Infinite",
      "Very high",
      "100Ω"
    ],
    answer: "Zero",
    explanation: "To not affect the current it measures.",
    difficulty: "Concept"
  },
  {
    id: 35,
    topic: "Resistance",
    question: "Resistance of an ideal voltmeter should be:",
    options: [
      "Infinite",
      "Zero",
      "Very low",
      "1Ω"
    ],
    answer: "Infinite",
    explanation: "To not draw current from the circuit.",
    difficulty: "Concept"
  },
  {
    id: 36,
    topic: "Numerical",
    question: "Drift speed is of the order of:",
    options: [
      "mm/s",
      "km/s",
      "m/s",
      "speed of light"
    ],
    answer: "mm/s",
    explanation: "Drift velocity is very small, typically ~10^-4 m/s.",
    difficulty: "Fact"
  },
  {
    id: 37,
    topic: "Alloys",
    question: "Manganin is used for standard resistors because:",
    options: [
      "Its resistance varies very little with temperature",
      "It is cheap",
      "It has high conductivity",
      "It melts easily"
    ],
    answer: "Its resistance varies very little with temperature",
    explanation: "Very low temperature coefficient of resistance.",
    difficulty: "Application"
  },
  {
    id: 38,
    topic: "Superconductivity",
    question: "Superconductors have:",
    options: [
      "Zero resistivity",
      "Infinite resistivity",
      "Zero conductivity",
      "High resistance"
    ],
    answer: "Zero resistivity",
    explanation: "Definition of superconductivity.",
    difficulty: "Fact"
  },
  {
    id: 39,
    topic: "Potentiometer",
    question: "Sensitivity of potentiometer can be increased by:",
    options: [
      "Increasing length of wire",
      "Decreasing length",
      "Increasing current",
      "Increasing thickness"
    ],
    answer: "Increasing length of wire",
    explanation: "This decreases potential gradient (V/L), making it more sensitive.",
    difficulty: "Medium"
  },
  {
    id: 40,
    topic: "Joule's Law",
    question: "Heating effect of current is given by H = ?",
    options: [
      "I²Rt",
      "IRt",
      "I²R",
      "VIt²"
    ],
    answer: "I²Rt",
    explanation: "Joule's law of heating.",
    difficulty: "Easy"
  },
  {
    id: 41,
    topic: "Numerical",
    question: "Power of a 100V, 2A bulb is:",
    options: [
      "200 W",
      "50 W",
      "100 W",
      "400 W"
    ],
    answer: "200 W",
    explanation: "P = VI = 100 * 2 = 200 W.",
    difficulty: "Easy"
  },
  {
    id: 42,
    topic: "Fuse",
    question: "A fuse wire should have:",
    options: [
      "High resistance and low melting point",
      "Low resistance and high melting point",
      "High melting point",
      "High conductivity"
    ],
    answer: "High resistance and low melting point",
    explanation: "High resistance creates heat, low melting point breaks circuit quickly.",
    difficulty: "Application"
  },
  {
    id: 43,
    topic: "Current",
    question: "Current flows from:",
    options: [
      "Higher to lower potential",
      "Lower to higher potential",
      "Independent of potential",
      "Low to high resistance"
    ],
    answer: "Higher to lower potential",
    explanation: "Conventional current direction.",
    difficulty: "Easy"
  },
  {
    id: 44,
    topic: "Electrons",
    question: "In a wire, electrons flow from:",
    options: [
      "Lower to higher potential",
      "Higher to lower potential",
      "Randomly",
      "Do not move"
    ],
    answer: "Lower to higher potential",
    explanation: "Negative charges move towards higher potential.",
    difficulty: "Easy"
  },
  {
    id: 45,
    topic: "Concept",
    question: "Is current a fundamental quantity in SI?",
    options: [
      "Yes",
      "No",
      "Charge is fundamental",
      "Voltage is fundamental"
    ],
    answer: "Yes",
    explanation: "Ampere is one of the 7 base SI units.",
    difficulty: "Fact"
  },
  {
    id: 46,
    topic: "Measurement",
    question: "To measure current, ammeter is connected in:",
    options: [
      "Series",
      "Parallel",
      "Across source",
      "Anywhere"
    ],
    answer: "Series",
    explanation: "To measure flow through a branch, it must be in series.",
    difficulty: "Easy"
  },
  {
    id: 47,
    topic: "Measurement",
    question: "To measure voltage, voltmeter is connected in:",
    options: [
      "Parallel",
      "Series",
      "Inside battery",
      "Anywhere"
    ],
    answer: "Parallel",
    explanation: "To measure difference across two points.",
    difficulty: "Easy"
  },
  {
    id: 48,
    topic: "Efficiency",
    question: "Maximum power transfer theorem states max power is transferred when:",
    options: [
      "Internal resistance equals Load resistance (r=R)",
      "r = 0",
      "R = 0",
      "R is infinite"
    ],
    answer: "Internal resistance equals Load resistance (r=R)",
    explanation: "Condition for maximum power transfer.",
    difficulty: "Medium"
  },
  {
    id: 49,
    topic: "Numerical",
    question: "100W and 200W bulbs in series. Which glows brighter?",
    options: [
      "100W",
      "200W",
      "Same",
      "Neither"
    ],
    answer: "100W",
    explanation: "In series, I is same. P = I²R. R = V²/P_rated. 100W has higher R, so higher brightness.",
    difficulty: "Hard"
  },
  {
    id: 50,
    topic: "Numerical",
    question: "If 1 A current flows for 1 minute, charge passed is:",
    options: [
      "60 C",
      "1 C",
      "3600 C",
      "10 C"
    ],
    answer: "60 C",
    explanation: "Q = It = 1 * 60 = 60 C.",
    difficulty: "Easy"
  }
];