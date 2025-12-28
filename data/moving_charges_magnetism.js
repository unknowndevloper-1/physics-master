// moving_charges_magnetism.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Lorentz Force",
    question: "Force on a charge q moving with velocity v in field B is:",
    options: [
      "F = q(v × B)",
      "F = q(v . B)",
      "F = qvB",
      "F = qB/v"
    ],
    answer: "F = q(v × B)",
    explanation: "Magnetic Lorentz force vector formula.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Total Lorentz Force",
    question: "Total force in presence of both E and B fields is:",
    options: [
      "F = q(E + v × B)",
      "F = q(E . v × B)",
      "F = qE + vB",
      "F = q(E × B)"
    ],
    answer: "F = q(E + v × B)",
    explanation: "Sum of electric and magnetic forces.",
    difficulty: "Medium"
  },
  {
    id: 3,
    topic: "Work Done",
    question: "Work done by magnetic force on a moving charge is:",
    options: [
      "Zero",
      "qvB",
      "Infinite",
      "qE"
    ],
    answer: "Zero",
    explanation: "Force is perpendicular to velocity/displacement, so W = 0.",
    difficulty: "Easy"
  },
  {
    id: 4,
    topic: "Cyclotron Frequency",
    question: "Cyclotron frequency ν is given by:",
    options: [
      "qB / 2πm",
      "2πm / qB",
      "qB / m",
      "m / qB"
    ],
    answer: "qB / 2πm",
    explanation: "ν = 1/T = v/2πr = qB/2πm.",
    difficulty: "Medium"
  },
  {
    id: 5,
    topic: "Radius of Path",
    question: "Radius r of circular path of charge in B field is:",
    options: [
      "mv / qB",
      "qB / mv",
      "m / qB",
      "qBv / m"
    ],
    answer: "mv / qB",
    explanation: "mv²/r = qvB => r = mv/qB.",
    difficulty: "Medium"
  },
  {
    id: 6,
    topic: "Biot-Savart Law",
    question: "Magnetic field dB due to current element Idl is:",
    options: [
      "μ₀/4π (I dl × r) / r³",
      "μ₀/4π (I dl × r) / r²",
      "μ₀/4π (I dl . r) / r³",
      "μ₀ I dl / r²"
    ],
    answer: "μ₀/4π (I dl × r) / r³",
    explanation: "Standard Biot-Savart vector form.",
    difficulty: "Medium"
  },
  {
    id: 7,
    topic: "Permeability",
    question: "Value of μ₀ (permeability of free space) is:",
    options: [
      "4π × 10⁻⁷ Tm/A",
      "9 × 10⁹",
      "8.85 × 10⁻¹²",
      "10⁻⁷"
    ],
    answer: "4π × 10⁻⁷ Tm/A",
    explanation: "Standard constant value.",
    difficulty: "Fact"
  },
  {
    id: 8,
    topic: "Straight Wire",
    question: "Magnetic field B at distance r from infinite straight wire carrying current I is:",
    options: [
      "μ₀I / 2πr",
      "μ₀I / 4πr",
      "μ₀I / 2r",
      "μ₀I / r"
    ],
    answer: "μ₀I / 2πr",
    explanation: "Derived from Ampere's Law or Biot-Savart Law.",
    difficulty: "Easy"
  },
  {
    id: 9,
    topic: "Circular Loop",
    question: "Magnetic field at center of circular loop (radius R, current I) is:",
    options: [
      "μ₀I / 2R",
      "μ₀I / 2πR",
      "μ₀I / 4R",
      "Zero"
    ],
    answer: "μ₀I / 2R",
    explanation: "B = μ₀I/2R at center.",
    difficulty: "Medium"
  },
  {
    id: 10,
    topic: "Ampere's Circuital Law",
    question: "∫ B . dl over a closed loop equals:",
    options: [
      "μ₀ I_enclosed",
      "0",
      "I_enclosed / ε₀",
      "μ₀ / I_enclosed"
    ],
    answer: "μ₀ I_enclosed",
    explanation: "Line integral of B is μ₀ times enclosed current.",
    difficulty: "Easy"
  },
  {
    id: 11,
    topic: "Solenoid",
    question: "Field inside a long solenoid with n turns per unit length is:",
    options: [
      "μ₀ n I",
      "μ₀ I / n",
      "μ₀ n I / 2",
      "Zero"
    ],
    answer: "μ₀ n I",
    explanation: "B = μ₀nI inside, uniform and axial.",
    difficulty: "Easy"
  },
  {
    id: 12,
    topic: "Toroid",
    question: "Field inside the core of a toroid is:",
    options: [
      "μ₀ n I",
      "Zero",
      "μ₀ I / 2πr",
      "Infinite"
    ],
    answer: "μ₀ n I",
    explanation: "Similar to solenoid, B = μ₀nI.",
    difficulty: "Medium"
  },
  {
    id: 13,
    topic: "Parallel Wires",
    question: "Two parallel wires carrying current in SAME direction:",
    options: [
      "Attract each other",
      "Repel each other",
      "No force",
      "Rotate"
    ],
    answer: "Attract each other",
    explanation: "Currents in same direction attract.",
    difficulty: "Easy"
  },
  {
    id: 14,
    topic: "Force between Wires",
    question: "Force per unit length between two parallel wires (I1, I2, dist d) is:",
    options: [
      "μ₀ I1 I2 / 2πd",
      "μ₀ I1 I2 / 4πd",
      "μ₀ I1 I2 / d",
      "μ₀ / 2πd"
    ],
    answer: "μ₀ I1 I2 / 2πd",
    explanation: "Standard formula.",
    difficulty: "Medium"
  },
  {
    id: 15,
    topic: "Definition of Ampere",
    question: "The Ampere is defined based on force between:",
    options: [
      "Two parallel current carrying wires",
      "Charge and field",
      "Electron and proton",
      "Earth and Moon"
    ],
    answer: "Two parallel current carrying wires",
    explanation: "Definition of 1 Ampere uses force 2x10^-7 N/m.",
    difficulty: "Fact"
  },
  {
    id: 16,
    topic: "Torque on Loop",
    question: "Torque τ on a current loop (magnetic moment m) in field B is:",
    options: [
      "m × B",
      "m . B",
      "mB",
      "Zero"
    ],
    answer: "m × B",
    explanation: "τ = m × B = NIA × B.",
    difficulty: "Medium"
  },
  {
    id: 17,
    topic: "Magnetic Moment",
    question: "Magnetic moment m of a coil with N turns, current I, area A is:",
    options: [
      "NIA",
      "NI / A",
      "NA / I",
      "IA"
    ],
    answer: "NIA",
    explanation: "m = NIA (vector normal to area).",
    difficulty: "Easy"
  },
  {
    id: 18,
    topic: "Galvanometer",
    question: "In a moving coil galvanometer, deflection φ is proportional to:",
    options: [
      "Current I",
      "I²",
      "1/I",
      "√I"
    ],
    answer: "Current I",
    explanation: "φ = (NAB/k) I, so φ ∝ I.",
    difficulty: "Medium"
  },
  {
    id: 19,
    topic: "Conversion to Ammeter",
    question: "To convert galvanometer to ammeter, connect:",
    options: [
      "Low resistance in parallel (Shunt)",
      "High resistance in parallel",
      "High resistance in series",
      "Low resistance in series"
    ],
    answer: "Low resistance in parallel (Shunt)",
    explanation: "Shunt allows most current to bypass, reducing resistance.",
    difficulty: "Medium"
  },
  {
    id: 20,
    topic: "Conversion to Voltmeter",
    question: "To convert galvanometer to voltmeter, connect:",
    options: [
      "High resistance in series",
      "Low resistance in series",
      "High resistance in parallel",
      "Low resistance in parallel"
    ],
    answer: "High resistance in series",
    explanation: "High R in series drops voltage and limits current.",
    difficulty: "Medium"
  },
  {
    id: 21,
    topic: "Cyclotron",
    question: "Cyclotron is used to accelerate:",
    options: [
      "Charged particles (protons, ions)",
      "Neutrons",
      "Electrons (efficiently)",
      "Atoms"
    ],
    answer: "Charged particles (protons, ions)",
    explanation: "Accelerates heavy charged particles. Not suitable for electrons (relativistic mass) or neutrals.",
    difficulty: "Easy"
  },
  {
    id: 22,
    topic: "Radial Field",
    question: "Radial magnetic field in galvanometer is used to:",
    options: [
      "Make torque maximum and constant",
      "Increase resistance",
      "Decrease sensitivity",
      "Stop the coil"
    ],
    answer: "Make torque maximum and constant",
    explanation: "Keeps plane of coil always parallel to field lines (θ=90).",
    difficulty: "Medium"
  },
  {
    id: 23,
    topic: "Velocity Selector",
    question: "Condition for a charged particle to pass undeflected in crossed E and B fields is:",
    options: [
      "v = E/B",
      "v = B/E",
      "v = EB",
      "v = E²B"
    ],
    answer: "v = E/B",
    explanation: "qE = qvB => v = E/B.",
    difficulty: "Medium"
  },
  {
    id: 24,
    topic: "Force on Wire",
    question: "Force on a straight wire (length l) carrying current I in field B is:",
    options: [
      "I (l × B)",
      "I (l . B)",
      "IlB",
      "I B / l"
    ],
    answer: "I (l × B)",
    explanation: "F = I l × B.",
    difficulty: "Easy"
  },
  {
    id: 25,
    topic: "Numerical",
    question: "An electron enters B=1T with v=10^6 m/s perpendicular. Force is:",
    options: [
      "1.6 x 10^-13 N",
      "1.6 x 10^-19 N",
      "10^-6 N",
      "0"
    ],
    answer: "1.6 x 10^-13 N",
    explanation: "F = qvB = 1.6x10^-19 * 10^6 * 1 = 1.6x10^-13 N.",
    difficulty: "Medium"
  },
  {
    id: 26,
    topic: "Unit",
    question: "SI unit of Magnetic Field B is:",
    options: [
      "Tesla (T)",
      "Weber (Wb)",
      "Gauss (G)",
      "Henry (H)"
    ],
    answer: "Tesla (T)",
    explanation: "Tesla is the SI unit. Gauss is CGS.",
    difficulty: "Easy"
  },
  {
    id: 27,
    topic: "Conversion",
    question: "1 Gauss is equal to:",
    options: [
      "10^-4 Tesla",
      "10^4 Tesla",
      "100 Tesla",
      "0.1 Tesla"
    ],
    answer: "10^-4 Tesla",
    explanation: "1 G = 10^-4 T.",
    difficulty: "Fact"
  },
  {
    id: 28,
    topic: "Field Lines",
    question: "Magnetic field lines:",
    options: [
      "Form closed loops",
      "Start from N and end at S (open)",
      "Intersect each other",
      "Do not exist inside magnet"
    ],
    answer: "Form closed loops",
    explanation: "Unlike electric field lines, magnetic lines are continuous loops.",
    difficulty: "Concept"
  },
  {
    id: 29,
    topic: "Motion in B",
    question: "If v is parallel to B, the path of the particle is:",
    options: [
      "Straight line",
      "Circle",
      "Helix",
      "Parabola"
    ],
    answer: "Straight line",
    explanation: "F = qvB sin(0) = 0. No force, so straight line.",
    difficulty: "Concept"
  },
  {
    id: 30,
    topic: "Motion in B",
    question: "If v is at an angle (not 0, 90) to B, the path is:",
    options: [
      "Helix",
      "Circle",
      "Straight line",
      "Ellipse"
    ],
    answer: "Helix",
    explanation: "Parallel comp gives linear motion, perp comp gives circular, resulting in helix.",
    difficulty: "Concept"
  },
  {
    id: 31,
    topic: "Numerical",
    question: "Current of 10A flows in a circular coil of 100 turns, radius 10cm. Field at center is:",
    options: [
      "2π x 10^-3 T",
      "2 x 10^-3 T",
      "4π x 10^-7 T",
      "1 T"
    ],
    answer: "2π x 10^-3 T",
    explanation: "B = Nμ₀I/2R = 100 * 4πx10^-7 * 10 / (2*0.1) = 2π x 10^-3 T.",
    difficulty: "Hard"
  },
  {
    id: 32,
    topic: "Axis Field",
    question: "Field on axis of circular loop at distance x is proportional to:",
    options: [
      "1 / (R² + x²)^(3/2)",
      "1 / x²",
      "1 / x³",
      "x"
    ],
    answer: "1 / (R² + x²)^(3/2)",
    explanation: "Formula B = μ₀IR² / 2(R²+x²)^(3/2).",
    difficulty: "Medium"
  },
  {
    id: 33,
    topic: "Ampere Law",
    question: "Ampere's law is valid for:",
    options: [
      "Steady currents",
      "Time varying currents",
      "Static charges",
      "Only vacuum"
    ],
    answer: "Steady currents",
    explanation: "Original law is for steady currents (magnetostatics).",
    difficulty: "Concept"
  },
  {
    id: 34,
    topic: "Solenoid",
    question: "Field at the end of a long solenoid is approx:",
    options: [
      "1/2 B_center",
      "B_center",
      "Zero",
      "2 B_center"
    ],
    answer: "1/2 B_center",
    explanation: "B_end = 1/2 μ₀nI.",
    difficulty: "Fact"
  },
  {
    id: 35,
    topic: "Gyromagnetic Ratio",
    question: "Gyromagnetic ratio is ratio of:",
    options: [
      "Magnetic moment to Angular momentum",
      "Charge to Mass",
      "Field to Current",
      "Torque to Force"
    ],
    answer: "Magnetic moment to Angular momentum",
    explanation: "μ/L = q/2m.",
    difficulty: "Medium"
  },
  {
    id: 36,
    topic: "Bohr Magneton",
    question: "Value of Bohr Magneton is approx:",
    options: [
      "9.27 x 10^-24 J/T",
      "1.6 x 10^-19 J/T",
      "1 J/T",
      "10^-34 J/T"
    ],
    answer: "9.27 x 10^-24 J/T",
    explanation: "Smallest magnetic moment of electron.",
    difficulty: "Fact"
  },
  {
    id: 37,
    topic: "Current Sensitivity",
    question: "Current sensitivity of galvanometer is:",
    options: [
      "φ / I",
      "I / φ",
      "φ / V",
      "V / φ"
    ],
    answer: "φ / I",
    explanation: "Deflection per unit current.",
    difficulty: "Easy"
  },
  {
    id: 38,
    topic: "Voltage Sensitivity",
    question: "Voltage sensitivity is:",
    options: [
      "φ / V",
      "V / φ",
      "φ / I",
      "I R"
    ],
    answer: "φ / V",
    explanation: "Deflection per unit voltage.",
    difficulty: "Easy"
  },
  {
    id: 39,
    topic: "Numerical",
    question: "Resistance of Galv is 10Ω. Full scale 1mA. Shunt for 1A range?",
    options: [
      "Approx 0.01Ω",
      "10Ω",
      "1000Ω",
      "1Ω"
    ],
    answer: "Approx 0.01Ω",
    explanation: "S = Ig G / (I - Ig) ≈ 10^-3 * 10 / 1 = 0.01Ω.",
    difficulty: "Hard"
  },
  {
    id: 40,
    topic: "Work",
    question: "Does magnetic field change kinetic energy of a charged particle?",
    options: [
      "No, never",
      "Yes, always",
      "Only if field is non-uniform",
      "Only if v is parallel"
    ],
    answer: "No, never",
    explanation: "Magnetic force is perpendicular to v, so speed and KE are constant.",
    difficulty: "Concept"
  },
  {
    id: 41,
    topic: "Force",
    question: "Two protons moving parallel to each other with same velocity v will:",
    options: [
      "Repel (Electric force > Magnetic force)",
      "Attract (Magnetic > Electric)",
      "No force",
      "Attract (Electric > Magnetic)"
    ],
    answer: "Repel (Electric force > Magnetic force)",
    explanation: "They repel electrostatically and attract magnetically. At v << c, electric repulsion dominates.",
    difficulty: "Hard"
  },
  {
    id: 42,
    topic: "Origin of Magnetism",
    question: "Magnetism in matter is due to:",
    options: [
      "Motion of electrons (orbital and spin)",
      "Protons at rest",
      "Neutrons",
      "Static charges"
    ],
    answer: "Motion of electrons (orbital and spin)",
    explanation: "Moving charges constitute micro-currents causing magnetism.",
    difficulty: "Concept"
  },
  {
    id: 43,
    topic: "Direction",
    question: "Direction of magnetic field due to wire is given by:",
    options: [
      "Right Hand Thumb Rule",
      "Left Hand Rule",
      "Screw Rule",
      "A and C"
    ],
    answer: "A and C",
    explanation: "Right hand thumb rule or Maxwell's corkscrew rule.",
    difficulty: "Easy"
  },
  {
    id: 44,
    topic: "Field",
    question: "Magnetic field inside a copper wire carrying uniform current varies as:",
    options: [
      "Directly proportional to r",
      "Inversely proportional to r",
      "Constant",
      "Zero"
    ],
    answer: "Directly proportional to r",
    explanation: "B = (μ₀Ir)/(2πR²) for r < R.",
    difficulty: "Hard"
  },
  {
    id: 45,
    topic: "Force",
    question: "Force on a closed current loop in a UNIFORM magnetic field is:",
    options: [
      "Zero",
      "NIA B",
      "Infinite",
      "Oscillatory"
    ],
    answer: "Zero",
    explanation: "Vector sum of forces on a closed loop in uniform field is zero.",
    difficulty: "Medium"
  },
  {
    id: 46,
    topic: "Shunt",
    question: "A shunt resistance is always:",
    options: [
      "Very small",
      "Very large",
      "Equal to G",
      "Infinite"
    ],
    answer: "Very small",
    explanation: "To minimize overall resistance of ammeter.",
    difficulty: "Easy"
  },
  {
    id: 47,
    topic: "Lorentz Force",
    question: "Electric force can do work, Magnetic force cannot. True/False?",
    options: [
      "True",
      "False",
      "Depends on particle",
      "Depends on frame"
    ],
    answer: "True",
    explanation: "Electric force F=qE is along displacement (can do work). Magnetic is perp (no work).",
    difficulty: "Concept"
  },
  {
    id: 48,
    topic: "Biot Savart",
    question: "Biot Savart law is analogous to which electrostatic law?",
    options: [
      "Coulomb's Law",
      "Gauss's Law",
      "Ohm's Law",
      "Faraday's Law"
    ],
    answer: "Coulomb's Law",
    explanation: "Both are inverse square laws for fields from source elements.",
    difficulty: "Concept"
  },
  {
    id: 49,
    topic: "Numerical",
    question: "Force per unit length between wires carrying 1A each separated by 1m is:",
    options: [
      "2 x 10^-7 N",
      "10^-7 N",
      "4π x 10^-7 N",
      "1 N"
    ],
    answer: "2 x 10^-7 N",
    explanation: "F/l = 2x10^-7 * 1 * 1 / 1 = 2x10^-7 N.",
    difficulty: "Medium"
  },
  {
    id: 50,
    topic: "Unit",
    question: "Tesla is equivalent to:",
    options: [
      "N / (A m)",
      "N A m",
      "A / m",
      "Wb m²"
    ],
    answer: "N / (A m)",
    explanation: "F = IlB => B = F/Il => N/(A m).",
    difficulty: "Medium"
  }
];