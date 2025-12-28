// alternating_current.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "AC Parameters",
    question: "In India, household AC supply has frequency:",
    options: [
      "50 Hz",
      "60 Hz",
      "100 Hz",
      "220 Hz"
    ],
    answer: "50 Hz",
    explanation: "Standard frequency in India is 50 Hz.",
    difficulty: "Fact"
  },
  {
    id: 2,
    topic: "RMS Value",
    question: "RMS value of AC current I₀ is:",
    options: [
      "I₀ / √2",
      "I₀ / 2",
      "I₀",
      "2 I₀"
    ],
    answer: "I₀ / √2",
    explanation: "I_rms = I_peak / √2 ≈ 0.707 I_peak.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Mean Value",
    question: "Mean value of AC over a complete cycle is:",
    options: [
      "Zero",
      "I₀",
      "I₀/2",
      "2I₀/π"
    ],
    answer: "Zero",
    explanation: "Positive and negative halves cancel out.",
    difficulty: "Easy"
  },
  {
    id: 4,
    topic: "Resistor",
    question: "In a pure resistive AC circuit, phase difference between V and I is:",
    options: [
      "0",
      "π/2",
      "π",
      "-π/2"
    ],
    answer: "0",
    explanation: "Voltage and current are in phase.",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "Inductor",
    question: "In a pure inductive circuit, Voltage _____ Current.",
    options: [
      "Leads by π/2",
      "Lags by π/2",
      "Is in phase with",
      "Opposes"
    ],
    answer: "Leads by π/2",
    explanation: "V leads I by 90° in inductor (ICE - Inductor Current Eml (lags)).",
    difficulty: "Medium"
  },
  {
    id: 6,
    topic: "Capacitor",
    question: "In a pure capacitive circuit, Current _____ Voltage.",
    options: [
      "Leads by π/2",
      "Lags by π/2",
      "Is in phase with",
      "Leads by π"
    ],
    answer: "Leads by π/2",
    explanation: "I leads V by 90° in capacitor (ICE).",
    difficulty: "Medium"
  },
  {
    id: 7,
    topic: "Reactance",
    question: "Inductive Reactance X_L is given by:",
    options: [
      "ωL",
      "1/ωL",
      "ω/L",
      "L/ω"
    ],
    answer: "ωL",
    explanation: "X_L = 2πfL = ωL.",
    difficulty: "Easy"
  },
  {
    id: 8,
    topic: "Reactance",
    question: "Capacitive Reactance X_C is given by:",
    options: [
      "1/ωC",
      "ωC",
      "C/ω",
      "ω/C"
    ],
    answer: "1/ωC",
    explanation: "X_C = 1/(2πfC) = 1/ωC.",
    difficulty: "Easy"
  },
  {
    id: 9,
    topic: "Impedance",
    question: "Impedance Z of a series LCR circuit is:",
    options: [
      "√[R² + (X_L - X_C)²]",
      "R + X_L + X_C",
      "√[R² + (X_L + X_C)²]",
      "R + X_L - X_C"
    ],
    answer: "√[R² + (X_L - X_C)²]",
    explanation: "Vector sum of Resistance and Reactance.",
    difficulty: "Medium"
  },
  {
    id: 10,
    topic: "Resonance",
    question: "Resonance occurs in LCR circuit when:",
    options: [
      "X_L = X_C",
      "R = 0",
      "X_L = 0",
      "X_C = 0"
    ],
    answer: "X_L = X_C",
    explanation: "At resonance, inductive reactance cancels capacitive reactance.",
    difficulty: "Easy"
  },
  {
    id: 11,
    topic: "Resonant Frequency",
    question: "Resonant angular frequency ω₀ is:",
    options: [
      "1/√(LC)",
      "√(LC)",
      "LC",
      "1/LC"
    ],
    answer: "1/√(LC)",
    explanation: "ωL = 1/ωC => ω² = 1/LC => ω = 1/√(LC).",
    difficulty: "Medium"
  },
  {
    id: 12,
    topic: "Power Factor",
    question: "Power factor is defined as:",
    options: [
      "cos φ",
      "sin φ",
      "tan φ",
      "cot φ"
    ],
    answer: "cos φ",
    explanation: "It is the cosine of the phase difference φ.",
    difficulty: "Easy"
  },
  {
    id: 13,
    topic: "Power Factor",
    question: "Power factor cos φ is also equal to:",
    options: [
      "R / Z",
      "Z / R",
      "X / Z",
      "R / X"
    ],
    answer: "R / Z",
    explanation: "From impedance triangle, cos φ = R/Z.",
    difficulty: "Medium"
  },
  {
    id: 14,
    topic: "Power",
    question: "Average power in AC circuit is:",
    options: [
      "V_rms I_rms cos φ",
      "V_rms I_rms",
      "V_rms I_rms sin φ",
      "Zero"
    ],
    answer: "V_rms I_rms cos φ",
    explanation: "True power depends on the power factor.",
    difficulty: "Medium"
  },
  {
    id: 15,
    topic: "Wattless Current",
    question: "Current in a pure inductor or capacitor consumes no power. It is called:",
    options: [
      "Wattless current",
      "Eddy current",
      "Direct current",
      "Displacement current"
    ],
    answer: "Wattless current",
    explanation: "Power factor is 0 (cos 90), so Power = 0.",
    difficulty: "Concept"
  },
  {
    id: 16,
    topic: "Q-Factor",
    question: "Quality Factor Q determines:",
    options: [
      "Sharpness of resonance",
      "Power consumption",
      "Frequency",
      "Voltage"
    ],
    answer: "Sharpness of resonance",
    explanation: "Higher Q means sharper resonance and better selectivity.",
    difficulty: "Medium"
  },
  {
    id: 17,
    topic: "Q-Factor Formula",
    question: "Q-factor is given by:",
    options: [
      "(1/R) √(L/C)",
      "(1/C) √(L/R)",
      "(1/L) √(R/C)",
      "R √(C/L)"
    ],
    answer: "(1/R) √(L/C)",
    explanation: "Q = ω₀L/R = (1/R)√(L/C).",
    difficulty: "Hard"
  },
  {
    id: 18,
    topic: "Transformer",
    question: "Transformer works on:",
    options: [
      "AC only",
      "DC only",
      "Both AC and DC",
      "Batteries"
    ],
    answer: "AC only",
    explanation: "Requires changing flux (AC) to induce emf.",
    difficulty: "Easy"
  },
  {
    id: 19,
    topic: "Transformer Ratio",
    question: "For a transformer, turns ratio Ns/Np is equal to:",
    options: [
      "Vs / Vp",
      "Vp / Vs",
      "Ip / Is",
      "A and C"
    ],
    answer: "A and C",
    explanation: "Vs/Vp = Ns/Np = Ip/Is (for ideal transformer).",
    difficulty: "Medium"
  },
  {
    id: 20,
    topic: "Step-Up Transformer",
    question: "In a step-up transformer:",
    options: [
      "Vs > Vp and Is < Ip",
      "Vs > Vp and Is > Ip",
      "Vs < Vp",
      "Frequency increases"
    ],
    answer: "Vs > Vp and Is < Ip",
    explanation: "Voltage increases, but current decreases (Power constant).",
    difficulty: "Medium"
  },
  {
    id: 21,
    topic: "LC Oscillations",
    question: "In an LC circuit, energy oscillates between:",
    options: [
      "Electric field of C and Magnetic field of L",
      "Resistor and Inductor",
      "Heat and Light",
      "Sound and Electrical energy"
    ],
    answer: "Electric field of C and Magnetic field of L",
    explanation: "Energy shifts between capacitor (electric) and inductor (magnetic).",
    difficulty: "Concept"
  },
  {
    id: 22,
    topic: "Frequency of LC",
    question: "Frequency of free LC oscillations is:",
    options: [
      "1 / 2π√(LC)",
      "√(LC)",
      "2π√(LC)",
      "1 / LC"
    ],
    answer: "1 / 2π√(LC)",
    explanation: "Same as resonant frequency.",
    difficulty: "Medium"
  },
  {
    id: 23,
    topic: "Numerical",
    question: "Peak voltage is 311 V. RMS voltage is:",
    options: [
      "220 V",
      "311 V",
      "110 V",
      "440 V"
    ],
    answer: "220 V",
    explanation: "V_rms = 311 / 1.414 ≈ 220 V.",
    difficulty: "Easy"
  },
  {
    id: 24,
    topic: "Numerical",
    question: "At 50 Hz, X_C = 100Ω. At 100 Hz, X_C will be:",
    options: [
      "50 Ω",
      "200 Ω",
      "100 Ω",
      "25 Ω"
    ],
    answer: "50 Ω",
    explanation: "X_C ∝ 1/f. Frequency doubles, reactance halves.",
    difficulty: "Medium"
  },
  {
    id: 25,
    topic: "Numerical",
    question: "At 50 Hz, X_L = 100Ω. At 100 Hz, X_L will be:",
    options: [
      "200 Ω",
      "50 Ω",
      "100 Ω",
      "400 Ω"
    ],
    answer: "200 Ω",
    explanation: "X_L ∝ f. Frequency doubles, reactance doubles.",
    difficulty: "Medium"
  },
  {
    id: 26,
    topic: "Measurement",
    question: "Hot wire ammeters measure:",
    options: [
      "RMS value of AC",
      "Peak value",
      "Average value",
      "DC value only"
    ],
    answer: "RMS value of AC",
    explanation: "Based on heating effect (I²R), which relates to RMS.",
    difficulty: "Concept"
  },
  {
    id: 27,
    topic: "Phase",
    question: "At resonance, phase difference between V and I is:",
    options: [
      "0",
      "90°",
      "180°",
      "45°"
    ],
    answer: "0",
    explanation: "Circuit behaves as pure resistive, so φ = 0.",
    difficulty: "Easy"
  },
  {
    id: 28,
    topic: "Impedance",
    question: "At resonance, impedance is:",
    options: [
      "Minimum (equal to R)",
      "Maximum",
      "Zero",
      "Infinite"
    ],
    answer: "Minimum (equal to R)",
    explanation: "X_L cancels X_C, Z = R (minimum).",
    difficulty: "Medium"
  },
  {
    id: 29,
    topic: "Current",
    question: "At resonance in series LCR, current is:",
    options: [
      "Maximum",
      "Minimum",
      "Zero",
      "Unstable"
    ],
    answer: "Maximum",
    explanation: "Since Z is minimum, I = V/Z is maximum.",
    difficulty: "Easy"
  },
  {
    id: 30,
    topic: "Power",
    question: "Power factor at resonance is:",
    options: [
      "1",
      "0",
      "0.5",
      "Infinity"
    ],
    answer: "1",
    explanation: "cos 0 = 1.",
    difficulty: "Easy"
  },
  {
    id: 31,
    topic: "Transformer",
    question: "Core of transformer is laminated to reduce:",
    options: [
      "Eddy current loss",
      "Flux leakage",
      "Copper loss",
      "Hysteresis loss"
    ],
    answer: "Eddy current loss",
    explanation: "Lamination increases resistance to eddy currents.",
    difficulty: "Easy"
  },
  {
    id: 32,
    topic: "Transformer",
    question: "Soft iron core is used to reduce:",
    options: [
      "Hysteresis loss",
      "Copper loss",
      "Flux leakage",
      "Noise"
    ],
    answer: "Hysteresis loss",
    explanation: "Soft iron has low hysteresis loop area.",
    difficulty: "Easy"
  },
  {
    id: 33,
    topic: "Application",
    question: "A choke coil uses which property?",
    options: [
      "High inductance, low resistance",
      "High resistance, low inductance",
      "High capacitance",
      "High mutual inductance"
    ],
    answer: "High inductance, low resistance",
    explanation: "Limits current via reactance without consuming power (Wattless).",
    difficulty: "Application"
  },
  {
    id: 34,
    topic: "Form Factor",
    question: "Form factor for sine wave is:",
    options: [
      "1.11",
      "1.414",
      "0.707",
      "0.637"
    ],
    answer: "1.11",
    explanation: "Ratio of RMS to Average value (π / 2√2 ≈ 1.11).",
    difficulty: "Hard"
  },
  {
    id: 35,
    topic: "Numerical",
    question: "L=1H, C=1µF. Resonant angular frequency is:",
    options: [
      "1000 rad/s",
      "100 rad/s",
      "10 rad/s",
      "1 rad/s"
    ],
    answer: "1000 rad/s",
    explanation: "ω = 1/√(1 * 10^-6) = 1/10^-3 = 1000.",
    difficulty: "Medium"
  },
  {
    id: 36,
    topic: "Phasor",
    question: "A phasor is a:",
    options: [
      "Rotating vector",
      "Scalar",
      "Graph",
      "Frequency"
    ],
    answer: "Rotating vector",
    explanation: "Represents oscillating quantities as vectors rotating at ω.",
    difficulty: "Concept"
  },
  {
    id: 37,
    topic: "DC Block",
    question: "Which component blocks DC but allows AC?",
    options: [
      "Capacitor",
      "Inductor",
      "Resistor",
      "Diode"
    ],
    answer: "Capacitor",
    explanation: "For DC (f=0), X_C = 1/0 = Infinite (Block). For AC, X_C is finite.",
    difficulty: "Concept"
  },
  {
    id: 38,
    topic: "AC Block",
    question: "Which component allows DC but opposes AC?",
    options: [
      "Inductor",
      "Capacitor",
      "Resistor",
      "None"
    ],
    answer: "Inductor",
    explanation: "For DC, X_L=0 (Pass). For AC, X_L is high (Oppose).",
    difficulty: "Concept"
  },
  {
    id: 39,
    topic: "Power",
    question: "Power is dissipated only in:",
    options: [
      "Resistance",
      "Inductance",
      "Capacitance",
      "All"
    ],
    answer: "Resistance",
    explanation: "Pure L and C consume zero average power.",
    difficulty: "Easy"
  },
  {
    id: 40,
    topic: "Numerical",
    question: "100Ω resistor connected to 200V, 50Hz supply. Net power is:",
    options: [
      "400 W",
      "200 W",
      "100 W",
      "2 W"
    ],
    answer: "400 W",
    explanation: "P = V²/R = 200²/100 = 40000/100 = 400 W.",
    difficulty: "Medium"
  },
  {
    id: 41,
    topic: "Sharpness",
    question: "Sharpness of resonance is measured by:",
    options: [
      "Q-factor (Quality factor)",
      "Power factor",
      "Form factor",
      "Peak factor"
    ],
    answer: "Q-factor (Quality factor)",
    explanation: "Bandwidth Δω = ω₀/Q. Higher Q, smaller bandwidth (sharper).",
    difficulty: "Medium"
  },
  {
    id: 42,
    topic: "Bandwidth",
    question: "Bandwidth of resonance depends on:",
    options: [
      "R",
      "L only",
      "C only",
      "Source"
    ],
    answer: "R",
    explanation: "Bandwidth increases with Resistance R (Lower Q).",
    difficulty: "Hard"
  },
  {
    id: 43,
    topic: "Analogy",
    question: "In mechanical-electrical analogy, Inductance L corresponds to:",
    options: [
      "Mass m",
      "Force constant k",
      "Friction",
      "Displacement"
    ],
    answer: "Mass m",
    explanation: "Inertia of the circuit.",
    difficulty: "Concept"
  },
  {
    id: 44,
    topic: "Analogy",
    question: "In mechanical-electrical analogy, 1/C corresponds to:",
    options: [
      "Force constant k",
      "Mass m",
      "Velocity",
      "Force"
    ],
    answer: "Force constant k",
    explanation: "Spring stiffness corresponds to elastance 1/C.",
    difficulty: "Concept"
  },
  {
    id: 45,
    topic: "Long Distance",
    question: "AC is preferred for long distance transmission because:",
    options: [
      "It can be stepped up/down efficiently",
      "It is safer",
      "It flows faster",
      "It has no resistance"
    ],
    answer: "It can be stepped up/down efficiently",
    explanation: "Transformers allow high voltage transmission reducing I²R loss.",
    difficulty: "Easy"
  },
  {
    id: 46,
    topic: "Transformer",
    question: "Ideal transformer efficiency is:",
    options: [
      "100%",
      "50%",
      "90%",
      "0%"
    ],
    answer: "100%",
    explanation: "Output power = Input power (No loss assumed).",
    difficulty: "Easy"
  },
  {
    id: 47,
    topic: "Resonance",
    question: "In parallel LCR, impedance at resonance is:",
    options: [
      "Maximum",
      "Minimum",
      "Zero",
      "R"
    ],
    answer: "Maximum",
    explanation: "Parallel resonance is called anti-resonance; impedance is max (rejector circuit).",
    difficulty: "Hard"
  },
  {
    id: 48,
    topic: "Safety",
    question: "The shock from 220V AC is more severe than 220V DC because:",
    options: [
      "Peak voltage is 311V",
      "Frequency is 50Hz",
      "AC attracts",
      "DC repels"
    ],
    answer: "Peak voltage is 311V",
    explanation: "The peak value exceeds the rated RMS value significantly.",
    difficulty: "Concept"
  },
  {
    id: 49,
    topic: "RMS",
    question: "Which value of AC do we use for power calculation normally?",
    options: [
      "RMS",
      "Peak",
      "Average",
      "Instantaneous"
    ],
    answer: "RMS",
    explanation: "RMS values are equivalent to DC values for power/heating.",
    difficulty: "Easy"
  },
  {
    id: 50,
    topic: "Displacement Current",
    question: "Displacement current arises due to:",
    options: [
      "Changing Electric Flux",
      "Changing Magnetic Flux",
      "Steady Current",
      "Static Charge"
    ],
    answer: "Changing Electric Flux",
    explanation: "Id = ε₀ dφE/dt. Missing term in Ampere's law found by Maxwell.",
    difficulty: "Concept"
  }
];