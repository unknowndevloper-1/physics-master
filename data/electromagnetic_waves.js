// electromagnetic_waves.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Source",
    question: "Electromagnetic waves are produced by:",
    options: [
      "Accelerated charges",
      "Static charges",
      "Charges moving with constant velocity",
      "Current carrying wire"
    ],
    answer: "Accelerated charges",
    explanation: "Accelerating charge radiates energy as EM waves.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Nature",
    question: "Electromagnetic waves are:",
    options: [
      "Transverse",
      "Longitudinal",
      "Mechanical",
      "Stationary"
    ],
    answer: "Transverse",
    explanation: "E and B fields oscillate perpendicular to propagation direction.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Fields",
    question: "In EM waves, the phase difference between E and B fields is:",
    options: [
      "0",
      "π/2",
      "π",
      "π/4"
    ],
    answer: "0",
    explanation: "E and B oscillate in phase (peaks coincide).",
    difficulty: "Medium"
  },
  {
    id: 4,
    topic: "Direction",
    question: "Direction of propagation of EM wave is given by:",
    options: [
      "E × B",
      "B × E",
      "E . B",
      "E + B"
    ],
    answer: "E × B",
    explanation: "Poynting vector S = (E × B)/μ₀ gives direction of energy flow.",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "Speed",
    question: "Speed of EM waves in vacuum c is:",
    options: [
      "1 / √(μ₀ε₀)",
      "√(μ₀ε₀)",
      "μ₀ε₀",
      "1 / μ₀ε₀"
    ],
    answer: "1 / √(μ₀ε₀)",
    explanation: "Maxwell's formula c = 1/√(μ₀ε₀) ≈ 3x10^8 m/s.",
    difficulty: "Medium"
  },
  {
    id: 6,
    topic: "Relation",
    question: "Relation between magnitudes of E and B in vacuum is:",
    options: [
      "E = cB",
      "B = cE",
      "E = B/c",
      "E = B"
    ],
    answer: "E = cB",
    explanation: "Ratio of amplitudes E₀/B₀ = c.",
    difficulty: "Easy"
  },
  {
    id: 7,
    topic: "Energy Density",
    question: "Average energy density of E field is:",
    options: [
      "1/2 ε₀ E²",
      "ε₀ E²",
      "1/2 E²/ε₀",
      "1/4 ε₀ E²"
    ],
    answer: "1/4 ε₀ E²",
    explanation: "Average of sin² is 1/2. Peak energy is 1/2 ε₀ E₀². Average is 1/4 ε₀ E₀².",
    difficulty: "Hard"
  },
  {
    id: 8,
    topic: "Energy",
    question: "Total average energy density is shared between E and B:",
    options: [
      "Equally",
      "More in E",
      "More in B",
      "Randomly"
    ],
    answer: "Equally",
    explanation: "u_E = u_B. Total u = u_E + u_B = 2 u_E.",
    difficulty: "Medium"
  },
  {
    id: 9,
    topic: "Displacement Current",
    question: "Displacement current is due to:",
    options: [
      "Time varying electric field",
      "Flow of electrons",
      "Time varying magnetic field",
      "Steady electric field"
    ],
    answer: "Time varying electric field",
    explanation: "Id = ε₀ dφE/dt.",
    difficulty: "Easy"
  },
  {
    id: 10,
    topic: "Spectrum",
    question: "Which has the highest frequency?",
    options: [
      "Gamma rays",
      "X-rays",
      "UV rays",
      "Radio waves"
    ],
    answer: "Gamma rays",
    explanation: "Order: Radio, Micro, IR, Visible, UV, X-ray, Gamma (Highest f).",
    difficulty: "Easy"
  },
  {
    id: 11,
    topic: "Spectrum",
    question: "Which has the longest wavelength?",
    options: [
      "Radio waves",
      "Microwaves",
      "Visible light",
      "X-rays"
    ],
    answer: "Radio waves",
    explanation: "Radio waves have wavelengths from meters to kilometers.",
    difficulty: "Easy"
  },
  {
    id: 12,
    topic: "Application",
    question: "Waves used for Radar communication are:",
    options: [
      "Microwaves",
      "Radio waves",
      "IR rays",
      "UV rays"
    ],
    answer: "Microwaves",
    explanation: "Microwaves (short wavelength) are suitable for radar.",
    difficulty: "Medium"
  },
  {
    id: 13,
    topic: "Application",
    question: "Waves used for LASIK eye surgery:",
    options: [
      "UV rays",
      "X-rays",
      "IR rays",
      "Microwaves"
    ],
    answer: "UV rays",
    explanation: "Ultraviolet lasers are used for precision surgery.",
    difficulty: "Fact"
  },
  {
    id: 14,
    topic: "Application",
    question: "Waves used in remote controls:",
    options: [
      "Infrared",
      "UV",
      "Microwaves",
      "X-rays"
    ],
    answer: "Infrared",
    explanation: "IR LEDs are used in remotes.",
    difficulty: "Easy"
  },
  {
    id: 15,
    topic: "Application",
    question: "Ozone layer absorbs:",
    options: [
      "Ultraviolet rays",
      "Infrared rays",
      "Visible light",
      "Radio waves"
    ],
    answer: "Ultraviolet rays",
    explanation: "Protects Earth from harmful UV radiation.",
    difficulty: "Easy"
  },
  {
    id: 16,
    topic: "Application",
    question: "Greenhouse effect is mainly due to:",
    options: [
      "Infrared rays",
      "UV rays",
      "X-rays",
      "Gamma rays"
    ],
    answer: "Infrared rays",
    explanation: "IR (Heat) radiation is trapped by atmosphere.",
    difficulty: "Medium"
  },
  {
    id: 17,
    topic: "Speed",
    question: "Speed of EM waves in a medium is:",
    options: [
      "1 / √(με)",
      "1 / √(μ₀ε₀)",
      "√(με)",
      "c"
    ],
    answer: "1 / √(με)",
    explanation: "v = 1/√(με) = c/n.",
    difficulty: "Medium"
  },
  {
    id: 18,
    topic: "Refractive Index",
    question: "Refractive index n is given by:",
    options: [
      "√(μr εr)",
      "μr εr",
      "√(μr / εr)",
      "1 / √(μr εr)"
    ],
    answer: "√(μr εr)",
    explanation: "n = c/v = √(με) / √(μ₀ε₀) = √(μr εr).",
    difficulty: "Medium"
  },
  {
    id: 19,
    topic: "Maxwell",
    question: "Maxwell's Equations unify:",
    options: [
      "Electricity and Magnetism",
      "Electricity and Optics",
      "Magnetism and Optics",
      "All of the above"
    ],
    answer: "All of the above",
    explanation: "Unification of Electricity, Magnetism and Light (Optics).",
    difficulty: "Concept"
  },
  {
    id: 20,
    topic: "Ampere-Maxwell Law",
    question: "The modified Ampere's Law is:",
    options: [
      "∮ B.dl = μ₀(Ic + Id)",
      "∮ B.dl = μ₀Ic",
      "∮ B.dl = μ₀Id",
      "∮ B.dl = 0"
    ],
    answer: "∮ B.dl = μ₀(Ic + Id)",
    explanation: "Includes conduction current Ic and displacement current Id.",
    difficulty: "Medium"
  },
  {
    id: 21,
    topic: "Momentum",
    question: "Momentum p carried by EM wave of energy U is:",
    options: [
      "U/c",
      "Uc",
      "U/c²",
      "Zero"
    ],
    answer: "U/c",
    explanation: "p = U/c (for complete absorption).",
    difficulty: "Medium"
  },
  {
    id: 22,
    topic: "Pressure",
    question: "Radiation pressure on a perfectly absorbing surface (Intensity I) is:",
    options: [
      "I/c",
      "2I/c",
      "I c",
      "I"
    ],
    answer: "I/c",
    explanation: "Pressure P = I/c (Absorbing). For reflecting it is 2I/c.",
    difficulty: "Hard"
  },
  {
    id: 23,
    topic: "Production",
    question: "X-rays are produced by:",
    options: [
      "Bombarding metal target with high energy electrons",
      "Radioactive decay",
      "Hot bodies",
      "Vibration of atoms"
    ],
    answer: "Bombarding metal target with high energy electrons",
    explanation: "Sudden deceleration of electrons produces X-rays.",
    difficulty: "Fact"
  },
  {
    id: 24,
    topic: "Production",
    question: "Gamma rays are produced by:",
    options: [
      "Nuclear origin (Radioactive decay)",
      "Electrons",
      "Atoms",
      "Antenna"
    ],
    answer: "Nuclear origin (Radioactive decay)",
    explanation: "Gamma rays come from nucleus transitions.",
    difficulty: "Fact"
  },
  {
    id: 25,
    topic: "Production",
    question: "Radio waves are produced by:",
    options: [
      "Accelerating charges in wires (Antennas)",
      "Hot bodies",
      "Nucleus",
      "Lasers"
    ],
    answer: "Accelerating charges in wires (Antennas)",
    explanation: "LC circuits/Antennas produce radio waves.",
    difficulty: "Fact"
  },
  {
    id: 26,
    topic: "Numerical",
    question: "Frequency of wave with wavelength 300m is:",
    options: [
      "1 MHz",
      "100 MHz",
      "1 kHz",
      "10 MHz"
    ],
    answer: "1 MHz",
    explanation: "f = c/λ = 3x10^8 / 300 = 10^6 Hz = 1 MHz.",
    difficulty: "Easy"
  },
  {
    id: 27,
    topic: "Numerical",
    question: "If E₀ = 30 V/m, then B₀ is:",
    options: [
      "10^-7 T",
      "3 x 10^8 T",
      "90 T",
      "1 T"
    ],
    answer: "10^-7 T",
    explanation: "B₀ = E₀/c = 30 / 3x10^8 = 10^-7 T.",
    difficulty: "Medium"
  },
  {
    id: 28,
    topic: "Spectrum",
    question: "Wavelength range of visible light is approx:",
    options: [
      "400 nm to 700 nm",
      "1 mm to 1 m",
      "1 nm to 10 nm",
      "100 m to 1000 m"
    ],
    answer: "400 nm to 700 nm",
    explanation: "Violet (400nm) to Red (700nm).",
    difficulty: "Fact"
  },
  {
    id: 29,
    topic: "Displacement Current",
    question: "Displacement current exists:",
    options: [
      "Inside capacitor plates during charging",
      "In a wire carrying DC",
      "Only in vacuum",
      "Never"
    ],
    answer: "Inside capacitor plates during charging",
    explanation: "Where electric field is changing with time.",
    difficulty: "Easy"
  },
  {
    id: 30,
    topic: "Continuity",
    question: "Sum of Conduction and Displacement current is:",
    options: [
      "Continuous",
      "Discontinuous",
      "Zero",
      "Infinite"
    ],
    answer: "Continuous",
    explanation: "Total current has the property of continuity along the circuit.",
    difficulty: "Concept"
  },
  {
    id: 31,
    topic: "Hertz Experiment",
    question: "Hertz experimentally confirmed existence of:",
    options: [
      "Electromagnetic Waves",
      "Electrons",
      "Protons",
      "Current"
    ],
    answer: "Electromagnetic Waves",
    explanation: "Hertz produced and detected EM waves (1887).",
    difficulty: "Fact"
  },
  {
    id: 32,
    topic: "Marconi",
    question: "Marconi is known for:",
    options: [
      "Wireless Communication",
      "X-rays",
      "Light bulb",
      "Telephone"
    ],
    answer: "Wireless Communication",
    explanation: "Transmitted radio signals across the Atlantic.",
    difficulty: "Fact"
  },
  {
    id: 33,
    topic: "Wave",
    question: "Which of the following is NOT an EM wave?",
    options: [
      "Sound wave",
      "Radio wave",
      "X-ray",
      "Light"
    ],
    answer: "Sound wave",
    explanation: "Sound is a mechanical wave requiring a medium.",
    difficulty: "Easy"
  },
  {
    id: 34,
    topic: "Propagation",
    question: "EM waves do not require:",
    options: [
      "Material medium",
      "Source",
      "Energy",
      "Time"
    ],
    answer: "Material medium",
    explanation: "They can travel through vacuum.",
    difficulty: "Easy"
  },
  {
    id: 35,
    topic: "Poynting Vector",
    question: "Poynting vector S represents:",
    options: [
      "Power per unit area",
      "Energy",
      "Force",
      "Momentum"
    ],
    answer: "Power per unit area",
    explanation: "Rate of energy flow (Intensity).",
    difficulty: "Medium"
  },
  {
    id: 36,
    topic: "Direction",
    question: "E is along X, B is along Y. Wave propagates along:",
    options: [
      "Z-axis",
      "X-axis",
      "Y-axis",
      "-Z axis"
    ],
    answer: "Z-axis",
    explanation: "Direction is X cross Y = Z.",
    difficulty: "Easy"
  },
  {
    id: 37,
    topic: "Intensity",
    question: "Intensity I is related to E₀ by:",
    options: [
      "1/2 c ε₀ E₀²",
      "c ε₀ E₀²",
      "1/2 ε₀ E₀²",
      "c E₀²"
    ],
    answer: "1/2 c ε₀ E₀²",
    explanation: "I = Energy Density * c = (1/4 ε₀ E₀² + 1/4 B₀²/μ₀) * c = 1/2 c ε₀ E₀².",
    difficulty: "Hard"
  },
  {
    id: 38,
    topic: "Frequency",
    question: "Frequency of AC mains is 50 Hz. Frequency of E field in EM wave produced is:",
    options: [
      "50 Hz",
      "100 Hz",
      "25 Hz",
      "0"
    ],
    answer: "50 Hz",
    explanation: "Frequency of wave equals frequency of source.",
    difficulty: "Easy"
  },
  {
    id: 39,
    topic: "Heat",
    question: "Heat waves are:",
    options: [
      "Infrared waves",
      "UV waves",
      "Radio waves",
      "Microwaves"
    ],
    answer: "Infrared waves",
    explanation: "IR causes heating effect.",
    difficulty: "Easy"
  },
  {
    id: 40,
    topic: "Cancer",
    question: "Used to destroy cancer cells:",
    options: [
      "Gamma rays",
      "Radio waves",
      "Visible light",
      "Microwaves"
    ],
    answer: "Gamma rays",
    explanation: "High energy Gamma rays (Radiotherapy).",
    difficulty: "Fact"
  },
  {
    id: 41,
    topic: "Water Purification",
    question: "Used in water purifiers to kill germs:",
    options: [
      "UV rays",
      "IR rays",
      "Radio waves",
      "X-rays"
    ],
    answer: "UV rays",
    explanation: "UV radiation is germicidal.",
    difficulty: "Fact"
  },
  {
    id: 42,
    topic: "Crystal Structure",
    question: "Used to study crystal structure:",
    options: [
      "X-rays",
      "Radio waves",
      "UV rays",
      "IR rays"
    ],
    answer: "X-rays",
    explanation: "X-ray diffraction (wavelength comparable to atomic spacing).",
    difficulty: "Fact"
  },
  {
    id: 43,
    topic: "Mobile",
    question: "Mobile phones use:",
    options: [
      "Radio waves / Microwaves",
      "UV waves",
      "X-rays",
      "Sound waves directly"
    ],
    answer: "Radio waves / Microwaves",
    explanation: "UHF Radio waves or Microwaves.",
    difficulty: "Easy"
  },
  {
    id: 44,
    topic: "Polarization",
    question: "EM waves can be polarized. This proves they are:",
    options: [
      "Transverse",
      "Longitudinal",
      "Mechanical",
      "Stationary"
    ],
    answer: "Transverse",
    explanation: "Only transverse waves can be polarized.",
    difficulty: "Concept"
  },
  {
    id: 45,
    topic: "Consistency",
    question: "Displacement current makes which law consistent?",
    options: [
      "Ampere's Circuital Law",
      "Gauss's Law",
      "Faraday's Law",
      "Ohm's Law"
    ],
    answer: "Ampere's Circuital Law",
    explanation: "Removed inconsistency for capacitors.",
    difficulty: "Medium"
  },
  {
    id: 46,
    topic: "Spectrum",
    question: "1 nm corresponds to:",
    options: [
      "X-rays / UV",
      "Radio",
      "Microwave",
      "Infrared"
    ],
    answer: "X-rays / UV",
    explanation: "Boundary of X-ray and UV.",
    difficulty: "Hard"
  },
  {
    id: 47,
    topic: "Oscillator",
    question: "Source of EM waves is often:",
    options: [
      "LC Oscillator",
      "Resistor",
      "Battery",
      "Inductor"
    ],
    answer: "LC Oscillator",
    explanation: "Oscillating charges in LC circuit produce waves.",
    difficulty: "Medium"
  },
  {
    id: 48,
    topic: "Ionosphere",
    question: "Radio waves reflected by ionosphere are:",
    options: [
      "Sky waves (Short wave)",
      "Space waves",
      "Ground waves",
      "Microwaves"
    ],
    answer: "Sky waves (Short wave)",
    explanation: "Ionosphere reflects SW band allowing long distance comm.",
    difficulty: "Fact"
  },
  {
    id: 49,
    topic: "Equation",
    question: "∫ E.dl = -dφB/dt represents:",
    options: [
      "Faraday's Law",
      "Gauss's Law",
      "Ampere's Law",
      "Coulomb's Law"
    ],
    answer: "Faraday's Law",
    explanation: "Maxwell's equation form of Faraday's law.",
    difficulty: "Medium"
  },
  {
    id: 50,
    topic: "Equation",
    question: "∫ B.dA = 0 represents:",
    options: [
      "Gauss's Law for Magnetism",
      "Gauss's Law for Electricity",
      "Ampere's Law",
      "Faraday's Law"
    ],
    answer: "Gauss's Law for Magnetism",
    explanation: "Non-existence of monopoles.",
    difficulty: "Medium"
  }
];