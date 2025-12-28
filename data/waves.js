// waves.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Wave Motion",
    question: "A wave transports:",
    options: [
      "Matter",
      "Energy and Momentum",
      "Particles",
      "Mass"
    ],
    answer: "Energy and Momentum",
    explanation: "Waves transport energy and momentum without the transport of matter.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Wave Types",
    question: "In a transverse wave, particles oscillate:",
    options: [
      "Parallel to the direction of wave propagation",
      "Perpendicular to the direction of wave propagation",
      "In circular paths",
      "They do not oscillate"
    ],
    answer: "Perpendicular to the direction of wave propagation",
    explanation: "Definition of transverse wave.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Wave Types",
    question: "Sound waves in air are:",
    options: [
      "Transverse",
      "Longitudinal",
      "Electromagnetic",
      "Stationary"
    ],
    answer: "Longitudinal",
    explanation: "Sound waves involve compression and rarefaction, so they are longitudinal.",
    difficulty: "Easy"
  },
  {
    id: 4,
    topic: "Wave Equation",
    question: "The standard equation of a plane progressive wave traveling in +x direction is:",
    options: [
      "y(x,t) = A sin(kx - ωt + φ)",
      "y(x,t) = A sin(kx + ωt + φ)",
      "y(x,t) = A cos(kx + ωt)",
      "y(x,t) = A sin(ωt)"
    ],
    answer: "y(x,t) = A sin(kx - ωt + φ)",
    explanation: "The term (kx - ωt) indicates propagation in the positive x direction.",
    difficulty: "Medium"
  },
  {
    id: 5,
    topic: "Wavenumber",
    question: "The angular wavenumber k is related to wavelength λ by:",
    options: [
      "k = 2π/λ",
      "k = 2πλ",
      "k = λ/2π",
      "k = 1/λ"
    ],
    answer: "k = 2π/λ",
    explanation: "k = 2π/λ. It represents spatial frequency.",
    difficulty: "Easy"
  },
  {
    id: 6,
    topic: "Wave Speed",
    question: "The speed of a traveling wave v is given by:",
    options: [
      "v = ω/k",
      "v = k/ω",
      "v = ωk",
      "v = k²ω"
    ],
    answer: "v = ω/k",
    explanation: "v = λν = (2π/k)(ω/2π) = ω/k.",
    difficulty: "Medium"
  },
  {
    id: 7,
    topic: "Speed on String",
    question: "The speed of a transverse wave on a stretched string is:",
    options: [
      "v = √(T/μ)",
      "v = T/μ",
      "v = √(μ/T)",
      "v = μT"
    ],
    answer: "v = √(T/μ)",
    explanation: "v depends on Tension T and linear mass density μ. v = √(T/μ).",
    difficulty: "Medium"
  },
  {
    id: 8,
    topic: "Speed of Sound",
    question: "Newton's formula for speed of sound in gas was:",
    options: [
      "√(P/ρ)",
      "√(γP/ρ)",
      "√(ρ/P)",
      "P/ρ"
    ],
    answer: "√(P/ρ)",
    explanation: "Newton assumed isothermal propagation, giving v = √(P/ρ).",
    difficulty: "Medium"
  },
  {
    id: 9,
    topic: "Laplace Correction",
    question: "Laplace corrected Newton's formula by assuming the process is:",
    options: [
      "Isothermal",
      "Adiabatic",
      "Isobaric",
      "Isochoric"
    ],
    answer: "Adiabatic",
    explanation: "Sound propagation is rapid, so heat exchange is negligible (Adiabatic). Formula: v = √(γP/ρ).",
    difficulty: "Concept"
  },
  {
    id: 10,
    topic: "Superposition",
    question: "The principle of superposition states that the resultant displacement is:",
    options: [
      "The vector sum of individual displacements",
      "The product of individual displacements",
      "The difference of displacements",
      "Zero"
    ],
    answer: "The vector sum of individual displacements",
    explanation: "y_total = y1 + y2 + ....",
    difficulty: "Easy"
  },
  {
    id: 11,
    topic: "Reflection",
    question: "When a wave is reflected from a rigid boundary, the phase change is:",
    options: [
      "0",
      "π (180°)",
      "π/2",
      "2π"
    ],
    answer: "π (180°)",
    explanation: "At a rigid boundary, the reflected wave suffers a phase reversal of π.",
    difficulty: "Medium"
  },
  {
    id: 12,
    topic: "Reflection",
    question: "When a wave is reflected from an open boundary (free end), the phase change is:",
    options: [
      "0",
      "π",
      "π/2",
      "3π/2"
    ],
    answer: "0",
    explanation: "At a free end, there is no phase change.",
    difficulty: "Medium"
  },
  {
    id: 13,
    topic: "Standing Waves",
    question: "Standing waves are formed by the superposition of:",
    options: [
      "Two identical waves traveling in opposite directions",
      "Two identical waves traveling in same direction",
      "Two waves of different frequencies",
      "A wave and a particle"
    ],
    answer: "Two identical waves traveling in opposite directions",
    explanation: "This results in stationary nodes and antinodes.",
    difficulty: "Concept"
  },
  {
    id: 14,
    topic: "Nodes",
    question: "In a standing wave, nodes are points of:",
    options: [
      "Maximum displacement",
      "Zero displacement",
      "Maximum pressure",
      "Maximum velocity"
    ],
    answer: "Zero displacement",
    explanation: "Nodes are points where the amplitude is permanently zero.",
    difficulty: "Easy"
  },
  {
    id: 15,
    topic: "Antinodes",
    question: "The distance between two consecutive nodes (or antinodes) is:",
    options: [
      "λ",
      "λ/2",
      "λ/4",
      "2λ"
    ],
    answer: "λ/2",
    explanation: "Distance between node and next node is λ/2.",
    difficulty: "Medium"
  },
  {
    id: 16,
    topic: "Distance Node-Antinode",
    question: "The distance between a node and the nearest antinode is:",
    options: [
      "λ/2",
      "λ/4",
      "λ",
      "λ/8"
    ],
    answer: "λ/4",
    explanation: "Node to Antinode distance is λ/4.",
    difficulty: "Medium"
  },
  {
    id: 17,
    topic: "String Modes",
    question: "For a string fixed at both ends (length L), the fundamental wavelength λ1 is:",
    options: [
      "L",
      "2L",
      "L/2",
      "4L"
    ],
    answer: "2L",
    explanation: "In fundamental mode, L = λ/2, so λ = 2L.",
    difficulty: "Medium"
  },
  {
    id: 18,
    topic: "String Frequencies",
    question: "The harmonics in a stretched string fixed at both ends are:",
    options: [
      "All integer multiples of fundamental (v, 2v, 3v...)",
      "Only odd multiples (v, 3v, 5v...)",
      "Only even multiples (2v, 4v...)",
      "Random"
    ],
    answer: "All integer multiples of fundamental (v, 2v, 3v...)",
    explanation: "Strings produce all harmonics.",
    difficulty: "Medium"
  },
  {
    id: 19,
    topic: "Closed Pipe",
    question: "In a pipe closed at one end and open at the other, the fundamental wavelength is:",
    options: [
      "2L",
      "4L",
      "L",
      "L/2"
    ],
    answer: "4L",
    explanation: "L = λ/4, so λ = 4L.",
    difficulty: "Medium"
  },
  {
    id: 20,
    topic: "Closed Pipe Frequencies",
    question: "A closed pipe produces harmonics that are:",
    options: [
      "All integer multiples (v, 2v, 3v...)",
      "Only odd multiples (v, 3v, 5v...)",
      "Only even multiples",
      "None"
    ],
    answer: "Only odd multiples (v, 3v, 5v...)",
    explanation: "Closed pipes produce only odd harmonics due to boundary conditions.",
    difficulty: "Medium"
  },
  {
    id: 21,
    topic: "Open Pipe",
    question: "An open pipe (open at both ends) produces harmonics:",
    options: [
      "Only odd",
      "Only even",
      "All integer multiples",
      "No harmonics"
    ],
    answer: "All integer multiples",
    explanation: "Open pipes behave like strings, producing all harmonics.",
    difficulty: "Medium"
  },
  {
    id: 22,
    topic: "Beats",
    question: "Beats are produced by the superposition of two waves with:",
    options: [
      "Same frequency",
      "Slightly different frequencies",
      "Large frequency difference",
      "Different amplitudes only"
    ],
    answer: "Slightly different frequencies",
    explanation: "Beats arise from the interference of waves with slightly different frequencies ν1 and ν2.",
    difficulty: "Concept"
  },
  {
    id: 23,
    topic: "Beat Frequency",
    question: "The beat frequency is given by:",
    options: [
      "ν1 + ν2",
      "|ν1 - ν2|",
      "(ν1 + ν2)/2",
      "ν1 * ν2"
    ],
    answer: "|ν1 - ν2|",
    explanation: "Beat frequency is the difference of the two frequencies.",
    difficulty: "Easy"
  },
  {
    id: 24,
    topic: "Doppler Effect",
    question: "The Doppler Effect is the change in observed frequency due to:",
    options: [
      "Change in intensity",
      "Relative motion between source and observer",
      "Change in medium",
      "Interference"
    ],
    answer: "Relative motion between source and observer",
    explanation: "Definition of Doppler Effect.",
    difficulty: "Easy"
  },
  {
    id: 25,
    topic: "Doppler Formula",
    question: "If source moves towards stationary observer, observed frequency ν' is:",
    options: [
      "ν' = ν v / (v - vs)",
      "ν' = ν v / (v + vs)",
      "ν' = ν (v - vs) / v",
      "ν' = ν"
    ],
    answer: "ν' = ν v / (v - vs)",
    explanation: "Wavelength shortens, so frequency increases. ν' > ν.",
    difficulty: "Medium"
  },
  {
    id: 26,
    topic: "Numerical",
    question: "A wave has frequency 50 Hz and speed 330 m/s. Its wavelength is:",
    options: [
      "6.6 m",
      "0.15 m",
      "66 m",
      "660 m"
    ],
    answer: "6.6 m",
    explanation: "λ = v/ν = 330/50 = 6.6 m.",
    difficulty: "Easy"
  },
  {
    id: 27,
    topic: "Numerical",
    question: "Two tuning forks of 256 Hz and 260 Hz are sounded together. The beat frequency is:",
    options: [
      "4 Hz",
      "258 Hz",
      "516 Hz",
      "2 Hz"
    ],
    answer: "4 Hz",
    explanation: "260 - 256 = 4 Hz.",
    difficulty: "Easy"
  },
  {
    id: 28,
    topic: "Intensity",
    question: "Intensity of a wave is proportional to:",
    options: [
      "Amplitude",
      "Square of Amplitude",
      "Frequency",
      "Inverse of Amplitude"
    ],
    answer: "Square of Amplitude",
    explanation: "I ∝ A².",
    difficulty: "Easy"
  },
  {
    id: 29,
    topic: "Medium Property",
    question: "For a medium to propagate mechanical waves, it must possess:",
    options: [
      "Elasticity and Inertia",
      "Only Elasticity",
      "Only Inertia",
      "Low temperature"
    ],
    answer: "Elasticity and Inertia",
    explanation: "Inertia (mass) stores kinetic energy, Elasticity stores potential energy.",
    difficulty: "Concept"
  },
  {
    id: 30,
    topic: "Phase",
    question: "Two points separated by distance λ have a phase difference of:",
    options: [
      "π",
      "2π",
      "π/2",
      "0"
    ],
    answer: "2π",
    explanation: "A full wavelength corresponds to a phase change of 2π.",
    difficulty: "Medium"
  },
  {
    id: 31,
    topic: "Standing Wave Equation",
    question: "Which equation represents a standing wave?",
    options: [
      "y = 2A sin(kx) cos(ωt)",
      "y = A sin(kx - ωt)",
      "y = A cos(kx + ωt)",
      "y = A log(kx)"
    ],
    answer: "y = 2A sin(kx) cos(ωt)",
    explanation: "Standing wave equation has spatial and temporal parts separated.",
    difficulty: "Medium"
  },
  {
    id: 32,
    topic: "Pressure Wave",
    question: "In a sound wave, a displacement node corresponds to a pressure:",
    options: [
      "Node",
      "Antinode",
      "Zero",
      "Constant"
    ],
    answer: "Antinode",
    explanation: "At a displacement node, compression/strain is maximum, so pressure fluctuation is maximum (antinode).",
    difficulty: "Concept"
  },
  {
    id: 33,
    topic: "Solid Waves",
    question: "Solids can support:",
    options: [
      "Only longitudinal waves",
      "Only transverse waves",
      "Both longitudinal and transverse waves",
      "No waves"
    ],
    answer: "Both longitudinal and transverse waves",
    explanation: "Solids have both bulk and shear modulus, allowing both wave types.",
    difficulty: "Fact"
  },
  {
    id: 34,
    topic: "Gas Waves",
    question: "Gases can support:",
    options: [
      "Only longitudinal waves",
      "Only transverse waves",
      "Both",
      "None"
    ],
    answer: "Only longitudinal waves",
    explanation: "Gases lack shear rigidity, so they cannot support transverse waves.",
    difficulty: "Fact"
  },
  {
    id: 35,
    topic: "Numerical",
    question: "A string of mass 0.1 kg and length 1m has tension 40N. Speed of wave is:",
    options: [
      "20 m/s",
      "400 m/s",
      "40 m/s",
      "10 m/s"
    ],
    answer: "20 m/s",
    explanation: "μ = 0.1 kg/m. v = √(40/0.1) = √400 = 20 m/s.",
    difficulty: "Medium"
  },
  {
    id: 36,
    topic: "Energy",
    question: "In a standing wave, is energy transferred across nodes?",
    options: [
      "Yes",
      "No",
      "Sometimes",
      "Only in vacuum"
    ],
    answer: "No",
    explanation: "Energy is confined between nodes in a standing wave; there is no net transfer.",
    difficulty: "Concept"
  },
  {
    id: 37,
    topic: "Resonance",
    question: "Resonance in an air column occurs when the frequency of the tuning fork equals:",
    options: [
      "Natural frequency of the air column",
      "Zero",
      "Speed of sound",
      "Frequency of Earth"
    ],
    answer: "Natural frequency of the air column",
    explanation: "Resonance condition.",
    difficulty: "Concept"
  },
  {
    id: 38,
    topic: "End Correction",
    question: "In pipes, the antinode is formed slightly outside the open end. This distance is called:",
    options: [
      "Wavelength",
      "End correction (e)",
      "Amplitude",
      "Phase shift"
    ],
    answer: "End correction (e)",
    explanation: "e ≈ 0.6r. It corrects the effective length of the pipe.",
    difficulty: "Medium"
  },
  {
    id: 39,
    topic: "Doppler",
    question: "If observer moves away from stationary source, observed frequency:",
    options: [
      "Increases",
      "Decreases",
      "Remains same",
      "Becomes zero"
    ],
    answer: "Decreases",
    explanation: "Relative velocity reduces, so rate of wave interception decreases.",
    difficulty: "Easy"
  },
  {
    id: 40,
    topic: "Frequency",
    question: "Which characteristic of a wave does NOT change when passing from one medium to another?",
    options: [
      "Speed",
      "Wavelength",
      "Frequency",
      "Amplitude"
    ],
    answer: "Frequency",
    explanation: "Frequency depends on the source, not the medium.",
    difficulty: "Concept"
  },
  {
    id: 41,
    topic: "Numerical",
    question: "Speed of sound at 0°C is 330 m/s. At what temperature is it 660 m/s?",
    options: [
      "273 K",
      "1092 K",
      "546 K",
      "819 K"
    ],
    answer: "1092 K",
    explanation: "v ∝ √T. v' = 2v implies T' = 4T. T = 273K. T' = 4 * 273 = 1092 K.",
    difficulty: "Hard"
  },
  {
    id: 42,
    topic: "Progressive Wave",
    question: "In a progressive wave, the phase difference between two particles depends on:",
    options: [
      "Path difference",
      "Amplitudes",
      "Source intensity",
      "None"
    ],
    answer: "Path difference",
    explanation: "Δφ = (2π/λ) * Δx.",
    difficulty: "Medium"
  },
  {
    id: 43,
    topic: "Wave",
    question: "The distance traveled by a wave in one time period is:",
    options: [
      "Wavelength (λ)",
      "Frequency",
      "Amplitude",
      "1 meter"
    ],
    answer: "Wavelength (λ)",
    explanation: "By definition, λ = vT.",
    difficulty: "Easy"
  },
  {
    id: 44,
    topic: "Echo",
    question: "To hear a distinct echo, the time interval between original and reflected sound must be at least:",
    options: [
      "0.1 s",
      "1 s",
      "0.01 s",
      "0.5 s"
    ],
    answer: "0.1 s",
    explanation: "Persistence of hearing is about 0.1 s.",
    difficulty: "Fact"
  },
  {
    id: 45,
    topic: "Superposition",
    question: "Constructive interference occurs when phase difference is:",
    options: [
      "0, 2π, 4π...",
      "π, 3π, 5π...",
      "π/2, 3π/2...",
      "Random"
    ],
    answer: "0, 2π, 4π...",
    explanation: "Even multiples of π lead to constructive interference (max amplitude).",
    difficulty: "Medium"
  },
  {
    id: 46,
    topic: "String",
    question: "Plucking a string at L/4 produces which mode missing?",
    options: [
      "2nd harmonic",
      "1st harmonic",
      "3rd harmonic",
      "4th harmonic"
    ],
    answer: "2nd harmonic",
    explanation: "Plucking at a point forces that point to be an antinode. It suppresses modes that require a node there.",
    difficulty: "Hard"
  },
  {
    id: 47,
    topic: "Wave Equation",
    question: "Identify the wave traveling in negative x direction:",
    options: [
      "sin(kx - ωt)",
      "sin(kx + ωt)",
      "sin(kx)",
      "cos(ωt)"
    ],
    answer: "sin(kx + ωt)",
    explanation: "Argument (kx + ωt) represents wave moving in -x direction.",
    difficulty: "Medium"
  },
  {
    id: 48,
    topic: "Beats",
    question: "Beats are used to determine:",
    options: [
      "Unknown frequency of a tuning fork",
      "Speed of light",
      "Wavelength of light",
      "Mass of fork"
    ],
    answer: "Unknown frequency of a tuning fork",
    explanation: "By sounding with a known fork and counting beats, unknown frequency is found.",
    difficulty: "Application"
  },
  {
    id: 49,
    topic: "Doppler",
    question: "Doppler effect is applicable to:",
    options: [
      "Sound waves only",
      "Light waves only",
      "Both sound and light",
      "Neither"
    ],
    answer: "Both sound and light",
    explanation: "Doppler effect applies to all waves.",
    difficulty: "Concept"
  },
  {
    id: 50,
    topic: "Sonar",
    question: "SONAR uses which type of waves?",
    options: [
      "Ultrasonic",
      "Infrasonic",
      "Radio waves",
      "Light waves"
    ],
    answer: "Ultrasonic",
    explanation: "Ultrasound (high frequency) is used for underwater detection.",
    difficulty: "Fact"
  }
];