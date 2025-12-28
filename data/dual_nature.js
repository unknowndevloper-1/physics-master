// dual_nature.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Photoelectric Effect",
    question: "Photoelectric effect proves the:",
    options: ["Particle nature of light", "Wave nature of light", "Magnetic nature", "Chemical nature"],
    answer: "Particle nature of light",
    explanation: "Interaction of photons (particles) with electrons.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Work Function",
    question: "Minimum energy required to eject an electron from a metal surface is:",
    options: ["Work Function (Φ0)", "Kinetic Energy", "Threshold Energy", "Potential Energy"],
    answer: "Work Function (Φ0)",
    explanation: "Definition of work function.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Einstein Equation",
    question: "Einstein's photoelectric equation is:",
    options: [
      "K_max = hν - Φ0",
      "K_max = hν + Φ0",
      "K_max = Φ0 - hν",
      "K_max = hν"
    ],
    answer: "K_max = hν - Φ0",
    explanation: "Energy of photon = Work function + Max Kinetic Energy.",
    difficulty: "Medium"
  },
  {
    id: 4,
    topic: "Photon Energy",
    question: "Energy of a photon of frequency ν is:",
    options: ["E = hν", "E = h/ν", "E = hν²", "E = h"],
    answer: "E = hν",
    explanation: "Planck's quantum theory.",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "Momentum",
    question: "Momentum of a photon is:",
    options: ["p = h/λ", "p = hλ", "p = mc", "p = E"],
    answer: "p = h/λ",
    explanation: "p = E/c = hν/c = h/λ.",
    difficulty: "Easy"
  },
  {
    id: 6,
    topic: "De Broglie Wavelength",
    question: "De Broglie wavelength λ associated with a particle of momentum p is:",
    options: ["λ = h/p", "λ = p/h", "λ = hp", "λ = h/p²"],
    answer: "λ = h/p",
    explanation: "Hypothesis of matter waves.",
    difficulty: "Easy"
  },
  {
    id: 7,
    topic: "Wavelength formula",
    question: "De Broglie wavelength in terms of kinetic energy K is:",
    options: ["h / √(2mK)", "h / √(mK)", "h / 2mK", "√(2mK) / h"],
    answer: "h / √(2mK)",
    explanation: "p = √(2mK), so λ = h/√(2mK).",
    difficulty: "Medium"
  },
  {
    id: 8,
    topic: "Stopping Potential",
    question: "Stopping potential V0 depends on:",
    options: ["Frequency of incident light", "Intensity of incident light", "Distance of source", "Time of irradiation"],
    answer: "Frequency of incident light",
    explanation: "eV0 = K_max = hν - Φ0. Depends on ν.",
    difficulty: "Medium"
  },
  {
    id: 9,
    topic: "Saturation Current",
    question: "Saturation photocurrent depends on:",
    options: ["Intensity of incident light", "Frequency", "Stopping potential", "Work function"],
    answer: "Intensity of incident light",
    explanation: "More intensity -> more photons -> more electrons.",
    difficulty: "Medium"
  },
  {
    id: 10,
    topic: "Threshold Frequency",
    question: "Photoelectric emission occurs only if incident frequency is:",
    options: ["Greater than threshold frequency", "Less than threshold frequency", "Equal to zero", "Any frequency"],
    answer: "Greater than threshold frequency",
    explanation: "Energy hν must exceed work function hν0.",
    difficulty: "Easy"
  },
  {
    id: 11,
    topic: "Davisson-Germer",
    question: "Davisson-Germer experiment confirmed:",
    options: ["Wave nature of electrons", "Particle nature of light", "Charge of electron", "Nucleus"],
    answer: "Wave nature of electrons",
    explanation: "Observed electron diffraction.",
    difficulty: "Fact"
  },
  {
    id: 12,
    topic: "Mass of Photon",
    question: "Rest mass of a photon is:",
    options: ["Zero", "hν/c²", "Infinite", "1 amu"],
    answer: "Zero",
    explanation: "Photons travel at c, so rest mass must be zero.",
    difficulty: "Concept"
  },
  {
    id: 13,
    topic: "Unit",
    question: "Planck's constant h has dimensions of:",
    options: ["Angular Momentum", "Energy", "Power", "Force"],
    answer: "Angular Momentum",
    explanation: "Joule-second (J s) is same as Angular Momentum.",
    difficulty: "Medium"
  },
  {
    id: 14,
    topic: "Value",
    question: "Value of h is approx:",
    options: ["6.63 x 10^-34 J s", "1.6 x 10^-19 J s", "9.1 x 10^-31 J s", "3 x 10^8"],
    answer: "6.63 x 10^-34 J s",
    explanation: "Standard constant.",
    difficulty: "Fact"
  },
  {
    id: 15,
    topic: "Electron Wavelength",
    question: "Wavelength of electron accelerated by V volts is approx:",
    options: ["1.227 / √V nm", "12.27 / √V nm", "122.7 / √V nm", "√V nm"],
    answer: "1.227 / √V nm",
    explanation: "λ = 12.27 Å / √V = 1.227 nm / √V.",
    difficulty: "Medium"
  },
  {
    id: 16,
    topic: "Graph",
    question: "Slope of Stopping Potential (V0) vs Frequency (ν) graph is:",
    options: ["h/e", "h", "e/h", "Φ0"],
    answer: "h/e",
    explanation: "V0 = (h/e)ν - (Φ0/e). Slope is h/e.",
    difficulty: "Medium"
  },
  {
    id: 17,
    topic: "Matter Waves",
    question: "Matter waves are:",
    options: ["Probability waves", "Electromagnetic waves", "Sound waves", "Mechanical waves"],
    answer: "Probability waves",
    explanation: "Associated with probability of finding particle.",
    difficulty: "Concept"
  },
  {
    id: 18,
    topic: "Numerical",
    question: "Work function is 2eV. Threshold wavelength is:",
    options: ["620 nm", "1240 nm", "310 nm", "400 nm"],
    answer: "620 nm",
    explanation: "λ0 = 1240 eV nm / Φ(eV) = 1240 / 2 = 620 nm.",
    difficulty: "Medium"
  },
  {
    id: 19,
    topic: "Intensity",
    question: "Increasing intensity of light increases:",
    options: ["Number of photoelectrons", "Kinetic energy of electrons", "Stopping potential", "Work function"],
    answer: "Number of photoelectrons",
    explanation: "Intensity is number of photons per unit area. More photons -> more electrons.",
    difficulty: "Easy"
  },
  {
    id: 20,
    topic: "Time Lag",
    question: "Time lag between incidence of light and emission of photoelectron is:",
    options: ["Negligible (~10^-9 s)", "1 second", "1 minute", "Variable"],
    answer: "Negligible (~10^-9 s)",
    explanation: "Photoelectric effect is instantaneous.",
    difficulty: "Fact"
  },
  {
    id: 21,
    topic: "Alkali Metals",
    question: "Alkali metals are suitable for photoelectric effect because:",
    options: ["Low work function", "High work function", "High density", "Conductivity"],
    answer: "Low work function",
    explanation: "Electrons are loosely bound, can be ejected by visible light.",
    difficulty: "Medium"
  },
  {
    id: 22,
    topic: "Lenard",
    question: "Lenard observed that current flows only when:",
    options: ["UV light falls on emitter", "IR light falls", "Emitter is heated", "Darkness"],
    answer: "UV light falls on emitter",
    explanation: "Historical observation of photoelectric effect.",
    difficulty: "Fact"
  },
  {
    id: 23,
    topic: "Numerical",
    question: "Calculate energy of photon of wavelength 400 nm.",
    options: ["3.1 eV", "1.5 eV", "5 eV", "2 eV"],
    answer: "3.1 eV",
    explanation: "E = 1240 / 400 = 3.1 eV.",
    difficulty: "Medium"
  },
  {
    id: 24,
    topic: "Stopping Potential",
    question: "If Kinetic Energy of electron is 5 eV, stopping potential is:",
    options: ["5 V", "-5 V", "2.5 V", "10 V"],
    answer: "5 V",
    explanation: "Kmax = e V0. If Kmax = 5eV, V0 = 5V.",
    difficulty: "Easy"
  },
  {
    id: 25,
    topic: "Concept",
    question: "Can a photon transfer all its energy to an electron?",
    options: ["Yes", "No", "Only in vacuum", "Partially"],
    answer: "Yes",
    explanation: "In photoelectric effect, photon is completely absorbed.",
    difficulty: "Concept"
  },
  {
    id: 26,
    topic: "Comparison",
    question: "Which has shorter de Broglie wavelength: Proton or Electron (at same speed)?",
    options: ["Proton", "Electron", "Same", "Neutron"],
    answer: "Proton",
    explanation: "λ = h/mv. Mass of proton is larger, so λ is smaller.",
    difficulty: "Medium"
  },
  {
    id: 27,
    topic: "Comparison",
    question: "Which has shorter de Broglie wavelength: Proton or Electron (at same Energy)?",
    options: ["Proton", "Electron", "Same", "Neutron"],
    answer: "Proton",
    explanation: "λ = h/√(2mK). Larger mass implies smaller λ.",
    difficulty: "Hard"
  },
  {
    id: 28,
    topic: "Uncertainty",
    question: "Heisenberg Uncertainty Principle states:",
    options: ["Δx Δp ≥ h/4π", "Δx Δp = 0", "Δx / Δp = h", "Δx + Δp = h"],
    answer: "Δx Δp ≥ h/4π",
    explanation: "Fundamental limit on precision of position and momentum.",
    difficulty: "Fact"
  },
  {
    id: 29,
    topic: "Numerical",
    question: "Momentum of photon of frequency 1.5 x 10^13 Hz?",
    options: ["3.3 x 10^-29", "10^-20", "6.6 x 10^-34", "1"],
    answer: "3.3 x 10^-29",
    explanation: "p = hν/c.",
    difficulty: "Hard"
  },
  {
    id: 30,
    topic: "Wave-Particle",
    question: "Light exhibits:",
    options: ["Both wave and particle nature", "Only wave nature", "Only particle nature", "None"],
    answer: "Both wave and particle nature",
    explanation: "Dual nature of radiation.",
    difficulty: "Easy"
  },
  {
    id: 31,
    topic: "Work Function",
    question: "Work function of Caesium is:",
    options: ["2.14 eV", "5 eV", "10 eV", "0.1 eV"],
    answer: "2.14 eV",
    explanation: "Lowest work function among metals.",
    difficulty: "Fact"
  },
  {
    id: 32,
    topic: "Photocell",
    question: "A device based on photoelectric effect is:",
    options: ["Photocell", "LED", "Transformer", "Generator"],
    answer: "Photocell",
    explanation: "Converts light energy to electrical energy.",
    difficulty: "Easy"
  },
  {
    id: 33,
    topic: "Effect",
    question: "If distance of light source is halved, saturation current:",
    options: ["Quadruples", "Doubles", "Remains same", "Halves"],
    answer: "Quadruples",
    explanation: "Intensity I ∝ 1/r². If r -> r/2, I -> 4I. Current ∝ I.",
    difficulty: "Medium"
  },
  {
    id: 34,
    topic: "Relation",
    question: "Graph of K_max vs 1/λ is:",
    options: ["Straight line not passing through origin", "Parabola", "Hyperbola", "Straight line through origin"],
    answer: "Straight line not passing through origin",
    explanation: "K = hc(1/λ) - Φ. Linear relation with intercept.",
    difficulty: "Medium"
  },
  {
    id: 35,
    topic: "Matter Wave",
    question: "De Broglie wavelength of a tennis ball moving at 20m/s is:",
    options: ["Extremely small (undetectable)", "Large", "1 meter", "Visible"],
    answer: "Extremely small (undetectable)",
    explanation: "h is very small, m is large. λ ~ 10^-34 m.",
    difficulty: "Concept"
  },
  {
    id: 36,
    topic: "Definition",
    question: "Threshold frequency is the frequency below which:",
    options: ["No emission occurs", "Emission is max", "Current is constant", "Stopping potential is zero"],
    answer: "No emission occurs",
    explanation: "Minimum frequency to overcome work function.",
    difficulty: "Easy"
  },
  {
    id: 37,
    topic: "Intercept",
    question: "Intercept on potential axis in V0 vs ν graph represents:",
    options: ["-Φ0/e", "h", "Φ0", "e"],
    answer: "-Φ0/e",
    explanation: "V0 = (h/e)ν - Φ0/e.",
    difficulty: "Hard"
  },
  {
    id: 38,
    topic: "Efficiency",
    question: "Photoelectric efficiency is generally:",
    options: ["Very low (<1%)", "100%", "50%", "10%"],
    answer: "Very low (<1%)",
    explanation: "Most photons do not eject electrons.",
    difficulty: "Fact"
  },
  {
    id: 39,
    topic: "History",
    question: "Einstein received Nobel Prize for:",
    options: ["Photoelectric Effect", "Relativity", "Brownian Motion", "Gravity"],
    answer: "Photoelectric Effect",
    explanation: "Awarded in 1921.",
    difficulty: "Fact"
  },
  {
    id: 40,
    topic: "Energy",
    question: "Kinetic energy of photoelectron depends on:",
    options: ["Frequency", "Intensity", "Time", "Distance"],
    answer: "Frequency",
    explanation: "Kmax increases with frequency.",
    difficulty: "Easy"
  },
  {
    id: 41,
    topic: "Wave",
    question: "Wave nature of light can explain:",
    options: ["Interference", "Photoelectric effect", "Compton effect", "Blackbody radiation"],
    answer: "Interference",
    explanation: "Interference is a wave phenomenon. Others require particle nature.",
    difficulty: "Easy"
  },
  {
    id: 42,
    topic: "Particle",
    question: "Particle nature of light is shown by:",
    options: ["Photoelectric effect", "Interference", "Diffraction", "Polarization"],
    answer: "Photoelectric effect",
    explanation: "Requires photon concept.",
    difficulty: "Easy"
  },
  {
    id: 43,
    topic: "Charge",
    question: "Specific charge of electron is:",
    options: ["e/m", "m/e", "e", "m"],
    answer: "e/m",
    explanation: "Ratio of charge to mass.",
    difficulty: "Easy"
  },
  {
    id: 44,
    topic: "Force",
    question: "Force exerted by light beam of Power P on absorbing surface is:",
    options: ["P/c", "2P/c", "P", "Pc"],
    answer: "P/c",
    explanation: "Force = Rate of change of momentum = (E/c)/t = P/c.",
    difficulty: "Medium"
  },
  {
    id: 45,
    topic: "Isotope",
    question: "Isotopes have same:",
    options: ["Protons", "Neutrons", "Mass Number", "Nucleons"],
    answer: "Protons",
    explanation: "Same Z, different A.",
    difficulty: "Easy"
  },
  {
    id: 46,
    topic: "Numerical",
    question: "If ν < ν0, stopping potential is:",
    options: ["Not defined", "Zero", "Negative", "Positive"],
    answer: "Not defined",
    explanation: "No emission happens, so no stopping potential.",
    difficulty: "Concept"
  },
  {
    id: 47,
    topic: "Gas",
    question: "Discharge through gases produces:",
    options: ["Cathode rays", "X-rays", "Alpha rays", "Gamma rays"],
    answer: "Cathode rays",
    explanation: "Streams of electrons.",
    difficulty: "Fact"
  },
  {
    id: 48,
    topic: "Diffraction",
    question: "Electron microscope uses:",
    options: ["Matter waves of electrons", "Light waves", "X-rays", "Sound waves"],
    answer: "Matter waves of electrons",
    explanation: "Very short De Broglie wavelength allows high resolution.",
    difficulty: "Concept"
  },
  {
    id: 49,
    topic: "Momentum",
    question: "If KE is doubled, De Broglie wavelength becomes:",
    options: ["1/√2 times", "1/2 times", "2 times", "√2 times"],
    answer: "1/√2 times",
    explanation: "λ ∝ 1/√K. K -> 2K, λ -> λ/√2.",
    difficulty: "Medium"
  },
  {
    id: 50,
    topic: "Radiation",
    question: "Black body radiation spectrum was explained by:",
    options: ["Planck", "Maxwell", "Newton", "Hertz"],
    answer: "Planck",
    explanation: "Quantum hypothesis.",
    difficulty: "Fact"
  }
];