// electrostatic_potential.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Potential",
    question: "Electrostatic potential V at a distance r from a point charge q is:",
    options: [
      "V = kq / r",
      "V = kq / r²",
      "V = kq² / r",
      "V = -kq / r"
    ],
    answer: "V = kq / r",
    explanation: "Potential is work done per unit charge. V = kq/r.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Potential Difference",
    question: "Work done W in moving a charge q through a potential difference ΔV is:",
    options: [
      "W = q ΔV",
      "W = q / ΔV",
      "W = ΔV / q",
      "W = q² ΔV"
    ],
    answer: "W = q ΔV",
    explanation: "By definition of potential difference, W = q(V2 - V1).",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Equipotential Surface",
    question: "Electric field lines are always _____ to equipotential surfaces.",
    options: [
      "Parallel",
      "Perpendicular",
      "At 45 degrees",
      "Tangent"
    ],
    answer: "Perpendicular",
    explanation: "No work is done moving along an equipotential surface, so E must be perpendicular to displacement.",
    difficulty: "Easy"
  },
  {
    id: 4,
    topic: "Relation E and V",
    question: "The relation between electric field E and potential V is:",
    options: [
      "E = -dV/dr",
      "E = dV/dr",
      "E = V / r",
      "E = ∫ V dr"
    ],
    answer: "E = -dV/dr",
    explanation: "Electric field is the negative gradient of potential.",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "Dipole Potential",
    question: "The potential due to a dipole falls off as:",
    options: [
      "1/r",
      "1/r²",
      "1/r³",
      "1/r⁴"
    ],
    answer: "1/r²",
    explanation: "V = kp cosθ / r². It falls off as 1/r².",
    difficulty: "Medium"
  },
  {
    id: 6,
    topic: "Potential Energy",
    question: "Potential energy U of a system of two charges q1 and q2 separated by r is:",
    options: [
      "k q1 q2 / r",
      "k q1 q2 / r²",
      "k (q1 + q2) / r",
      "Zero"
    ],
    answer: "k q1 q2 / r",
    explanation: "U = W = q2 * V1 = q2 * (kq1/r).",
    difficulty: "Easy"
  },
  {
    id: 7,
    topic: "PE in Field",
    question: "Potential energy of a dipole p in an external field E is:",
    options: [
      "U = -p . E",
      "U = p . E",
      "U = p × E",
      "U = pE"
    ],
    answer: "U = -p . E",
    explanation: "U = -pE cosθ = -p.E.",
    difficulty: "Medium"
  },
  {
    id: 8,
    topic: "Conductor",
    question: "The electrostatic potential inside a charged conductor is:",
    options: [
      "Zero",
      "Infinite",
      "Constant and equal to potential on surface",
      "Variable"
    ],
    answer: "Constant and equal to potential on surface",
    explanation: "Since E=0 inside, dV/dr=0, so V is constant throughout the volume.",
    difficulty: "Concept"
  },
  {
    id: 9,
    topic: "Capacitance",
    question: "Capacitance C is defined as:",
    options: [
      "C = Q / V",
      "C = V / Q",
      "C = QV",
      "C = Q² / V"
    ],
    answer: "C = Q / V",
    explanation: "Capacitance is the ratio of charge Q to potential difference V.",
    difficulty: "Easy"
  },
  {
    id: 10,
    topic: "Parallel Plate",
    question: "Capacitance of a parallel plate capacitor (area A, distance d) is:",
    options: [
      "ε₀ A / d",
      "ε₀ d / A",
      "A / (ε₀ d)",
      "d / (ε₀ A)"
    ],
    answer: "ε₀ A / d",
    explanation: "Standard formula C = ε₀A/d.",
    difficulty: "Easy"
  },
  {
    id: 11,
    topic: "Dielectric",
    question: "If a dielectric of constant K is inserted, capacitance becomes:",
    options: [
      "K C₀",
      "C₀ / K",
      "C₀ + K",
      "C₀"
    ],
    answer: "K C₀",
    explanation: "Dielectric increases capacitance by factor K.",
    difficulty: "Medium"
  },
  {
    id: 12,
    topic: "Series Combination",
    question: "For two capacitors C1 and C2 in series, equivalent capacitance is:",
    options: [
      "C1 + C2",
      "C1C2 / (C1 + C2)",
      "C1 - C2",
      "(C1 + C2)/2"
    ],
    answer: "C1C2 / (C1 + C2)",
    explanation: "In series, 1/C = 1/C1 + 1/C2.",
    difficulty: "Medium"
  },
  {
    id: 13,
    topic: "Parallel Combination",
    question: "For two capacitors C1 and C2 in parallel, equivalent capacitance is:",
    options: [
      "C1 + C2",
      "C1C2 / (C1 + C2)",
      "1/C1 + 1/C2",
      "C1C2"
    ],
    answer: "C1 + C2",
    explanation: "In parallel, C = C1 + C2.",
    difficulty: "Easy"
  },
  {
    id: 14,
    topic: "Energy Stored",
    question: "Energy U stored in a capacitor is:",
    options: [
      "1/2 CV²",
      "1/2 QV",
      "Q² / 2C",
      "All of the above"
    ],
    answer: "All of the above",
    explanation: "U = 1/2 CV² = 1/2 QV = Q²/2C.",
    difficulty: "Easy"
  },
  {
    id: 15,
    topic: "Energy Density",
    question: "Energy density (energy per unit volume) in electric field E is:",
    options: [
      "1/2 ε₀ E²",
      "ε₀ E²",
      "1/2 ε₀ E",
      "E² / 2ε₀"
    ],
    answer: "1/2 ε₀ E²",
    explanation: "Energy density u = (1/2)ε₀E².",
    difficulty: "Medium"
  },
  {
    id: 16,
    topic: "Van de Graaff",
    question: "The Van de Graaff generator is used to generate:",
    options: [
      "High Current",
      "High Voltage",
      "Magnetic Field",
      "Gravitational Field"
    ],
    answer: "High Voltage",
    explanation: "It builds up very high potential differences (millions of volts).",
    difficulty: "Fact"
  },
  {
    id: 17,
    topic: "Unit",
    question: "The SI unit of Capacitance is:",
    options: [
      "Farad (F)",
      "Coulomb (C)",
      "Volt (V)",
      "Henry (H)"
    ],
    answer: "Farad (F)",
    explanation: "1 Farad = 1 Coulomb/Volt.",
    difficulty: "Easy"
  },
  {
    id: 18,
    topic: "Numerical",
    question: "Potentials at x=0 and x=2m are 10V and 20V. If E is uniform along -x, what is E?",
    options: [
      "5 V/m",
      "10 V/m",
      "-5 V/m",
      "2 V/m"
    ],
    answer: "5 V/m",
    explanation: "E = -dV/dx. V changes by 10V in 2m. Magnitude |E| = 10/2 = 5 V/m.",
    difficulty: "Medium"
  },
  {
    id: 19,
    topic: "Polarization",
    question: "For a linear isotropic dielectric, Polarization P is related to E by:",
    options: [
      "P = χe E",
      "P = ε₀ χe E",
      "P = E / χe",
      "P = E"
    ],
    answer: "P = ε₀ χe E",
    explanation: "P = ε₀ χe E, where χe is electric susceptibility.",
    difficulty: "Hard"
  },
  {
    id: 20,
    topic: "Numerical",
    question: "Three capacitors 2µF, 3µF, 6µF are in series. Net C is:",
    options: [
      "11 µF",
      "1 µF",
      "6 µF",
      "3 µF"
    ],
    answer: "1 µF",
    explanation: "1/C = 1/2 + 1/3 + 1/6 = (3+2+1)/6 = 6/6 = 1. So C = 1 µF.",
    difficulty: "Medium"
  },
  {
    id: 21,
    topic: "Potential",
    question: "Potential is a scalar or vector?",
    options: [
      "Scalar",
      "Vector",
      "Tensor",
      "None"
    ],
    answer: "Scalar",
    explanation: "Electric potential is a scalar quantity.",
    difficulty: "Easy"
  },
  {
    id: 22,
    topic: "Work",
    question: "Work done to move a charge on an equipotential surface is:",
    options: [
      "Maximum",
      "Zero",
      "Infinite",
      "qV"
    ],
    answer: "Zero",
    explanation: "Potential difference is zero, so Work = q(0) = 0.",
    difficulty: "Easy"
  },
  {
    id: 23,
    topic: "Dielectric Strength",
    question: "The maximum electric field a dielectric can withstand without breakdown is called:",
    options: [
      "Dielectric constant",
      "Dielectric strength",
      "Capacitance",
      "Permittivity"
    ],
    answer: "Dielectric strength",
    explanation: "Definition of dielectric strength.",
    difficulty: "Easy"
  },
  {
    id: 24,
    topic: "Sharing Charges",
    question: "When two charged conductors are connected, charge flows until:",
    options: [
      "Charges are equal",
      "Potentials are equal",
      "Energies are equal",
      "Capacitances are equal"
    ],
    answer: "Potentials are equal",
    explanation: "Flow stops when potential difference is zero.",
    difficulty: "Concept"
  },
  {
    id: 25,
    topic: "Spherical Capacitor",
    question: "Capacitance of an isolated sphere of radius R is:",
    options: [
      "4πε₀R",
      "4πε₀/R",
      "R/4πε₀",
      "4πε₀R²"
    ],
    answer: "4πε₀R",
    explanation: "V = Q/(4πε₀R). C = Q/V = 4πε₀R.",
    difficulty: "Medium"
  },
  {
    id: 26,
    topic: "Numerical",
    question: "Energy stored in a 10µF capacitor charged to 100V is:",
    options: [
      "0.05 J",
      "0.1 J",
      "0.5 J",
      "1 J"
    ],
    answer: "0.05 J",
    explanation: "U = 0.5 * C * V² = 0.5 * 10x10⁻⁶ * 10000 = 0.05 J.",
    difficulty: "Medium"
  },
  {
    id: 27,
    topic: "Effect of Battery",
    question: "If battery is disconnected and dielectric inserted, what happens to Energy?",
    options: [
      "Increases K times",
      "Decreases by 1/K",
      "Remains same",
      "Becomes zero"
    ],
    answer: "Decreases by 1/K",
    explanation: "Q is constant. C becomes KC. U = Q²/2C -> Q²/2KC = U₀/K.",
    difficulty: "Hard"
  },
  {
    id: 28,
    topic: "Effect of Battery",
    question: "If battery remains connected and dielectric inserted, what happens to Energy?",
    options: [
      "Increases K times",
      "Decreases by 1/K",
      "Remains same",
      "Becomes zero"
    ],
    answer: "Increases K times",
    explanation: "V is constant. C becomes KC. U = 1/2 CV² -> 1/2 (KC)V² = K U₀.",
    difficulty: "Hard"
  },
  {
    id: 29,
    topic: "Equipotential",
    question: "For a point charge, equipotential surfaces are:",
    options: [
      "Planes",
      "Concentric spheres",
      "Cylinders",
      "Ellipses"
    ],
    answer: "Concentric spheres",
    explanation: "V is constant for constant r, forming spheres.",
    difficulty: "Easy"
  },
  {
    id: 30,
    topic: "Relation",
    question: "1 Volt is equivalent to:",
    options: [
      "1 J/C",
      "1 N/C",
      "1 C/J",
      "1 J C"
    ],
    answer: "1 J/C",
    explanation: "V = W/q. Volt = Joule / Coulomb.",
    difficulty: "Easy"
  },
  {
    id: 31,
    topic: "Numerical",
    question: "Two plates are 1 cm apart with potential difference 10 V. Electric field is:",
    options: [
      "10 V/m",
      "1000 V/m",
      "100 V/m",
      "0.1 V/m"
    ],
    answer: "1000 V/m",
    explanation: "E = V/d = 10 / 0.01 = 1000 V/m.",
    difficulty: "Medium"
  },
  {
    id: 32,
    topic: "Dipole Energy",
    question: "Work done to rotate a dipole from stable (0°) to unstable equilibrium (180°) is:",
    options: [
      "pE",
      "2pE",
      "0",
      "-pE"
    ],
    answer: "2pE",
    explanation: "W = U_final - U_initial = (+pE) - (-pE) = 2pE.",
    difficulty: "Medium"
  },
  {
    id: 33,
    topic: "Conductor",
    question: "Electric field at the surface of a charged conductor is:",
    options: [
      "Normal to surface",
      "Tangential to surface",
      "Zero",
      "45 degrees"
    ],
    answer: "Normal to surface",
    explanation: "If there were a tangential component, surface charges would move. In static, it must be normal.",
    difficulty: "Concept"
  },
  {
    id: 34,
    topic: "Common Potential",
    question: "Two capacitors C1,V1 and C2,V2 connected in parallel. Common potential V is:",
    options: [
      "(C1V1 + C2V2) / (C1 + C2)",
      "V1 + V2",
      "(V1 + V2)/2",
      "C1V1C2V2"
    ],
    answer: "(C1V1 + C2V2) / (C1 + C2)",
    explanation: "Conservation of charge: Q_total / C_total.",
    difficulty: "Medium"
  },
  {
    id: 35,
    topic: "Loss of Energy",
    question: "When capacitors share charge, is energy conserved?",
    options: [
      "Yes",
      "No, some is lost as heat",
      "Energy increases",
      "Depends on wire"
    ],
    answer: "No, some is lost as heat",
    explanation: "There is always a loss of energy during sharing of charges.",
    difficulty: "Concept"
  },
  {
    id: 36,
    topic: "Dielectric",
    question: "Polar molecules are those which:",
    options: [
      "Have permanent dipole moment",
      "Have zero dipole moment",
      "Are charged",
      "Are conducting"
    ],
    answer: "Have permanent dipole moment",
    explanation: "Examples like HCl, H2O have permanent separation of charge centers.",
    difficulty: "Easy"
  },
  {
    id: 37,
    topic: "Numerical",
    question: "Capacitance of earth (R=6400km) is approx:",
    options: [
      "711 µF",
      "1 F",
      "1 µF",
      "6400 F"
    ],
    answer: "711 µF",
    explanation: "C = 4πε₀R = R/(9x10^9) ≈ 711 x 10^-6 F.",
    difficulty: "Hard"
  },
  {
    id: 38,
    topic: "Potential",
    question: "Potential at center of a charged ring of radius R and charge Q is:",
    options: [
      "kQ/R",
      "0",
      "kQ/R²",
      "Infinite"
    ],
    answer: "kQ/R",
    explanation: "All charge is at distance R. V = ∫kdq/R = kQ/R.",
    difficulty: "Medium"
  },
  {
    id: 39,
    topic: "Effect of Distance",
    question: "If distance between plates of capacitor is doubled, Capacitance:",
    options: [
      "Doubles",
      "Halves",
      "Quadruples",
      "Remains same"
    ],
    answer: "Halves",
    explanation: "C ∝ 1/d. If d doubles, C halves.",
    difficulty: "Easy"
  },
  {
    id: 40,
    topic: "Concept",
    question: "Does potential difference depend on reference point?",
    options: [
      "Yes",
      "No",
      "Only for infinity",
      "Only for ground"
    ],
    answer: "No",
    explanation: "Potential V depends on reference, but Potential Difference ΔV is absolute.",
    difficulty: "Concept"
  },
  {
    id: 41,
    topic: "Unit",
    question: "eV (electron volt) is a unit of:",
    options: [
      "Potential",
      "Charge",
      "Energy",
      "Force"
    ],
    answer: "Energy",
    explanation: "1 eV is energy gained by electron in 1V potential.",
    difficulty: "Easy"
  },
  {
    id: 42,
    topic: "Value",
    question: "1 eV in Joules is:",
    options: [
      "1.6 x 10^-19 J",
      "9.1 x 10^-31 J",
      "1 J",
      "6.25 x 10^18 J"
    ],
    answer: "1.6 x 10^-19 J",
    explanation: "Charge of electron x 1 Volt.",
    difficulty: "Fact"
  },
  {
    id: 43,
    topic: "Field",
    question: "If V = constant in a region, then E is:",
    options: [
      "Constant",
      "Zero",
      "Proportional to x",
      "Infinite"
    ],
    answer: "Zero",
    explanation: "E = -dV/dr. If V is constant, derivative is zero.",
    difficulty: "Concept"
  },
  {
    id: 44,
    topic: "Non-polar",
    question: "In non-polar molecules, the centers of positive and negative charge:",
    options: [
      "Coincide",
      "Are separated",
      "Are infinite",
      "Do not exist"
    ],
    answer: "Coincide",
    explanation: "In absence of E field, they coincide (e.g. O2, N2).",
    difficulty: "Concept"
  },
  {
    id: 45,
    topic: "Susceptibility",
    question: "Relation between K and electric susceptibility χ is:",
    options: [
      "K = 1 + χ",
      "K = 1 - χ",
      "K = χ",
      "K = 1/χ"
    ],
    answer: "K = 1 + χ",
    explanation: "Standard relation K = 1 + χe.",
    difficulty: "Medium"
  },
  {
    id: 46,
    topic: "Numerical",
    question: "Work done to move 2C charge from 10V to 15V is:",
    options: [
      "10 J",
      "5 J",
      "2.5 J",
      "30 J"
    ],
    answer: "10 J",
    explanation: "W = qΔV = 2 * (15 - 10) = 10 J.",
    difficulty: "Easy"
  },
  {
    id: 47,
    topic: "Flux",
    question: "Flux through a cube of side a with charge q at center is q/ε₀. Flux through one face is:",
    options: [
      "q/6ε₀",
      "q/ε₀",
      "q/4ε₀",
      "0"
    ],
    answer: "q/6ε₀",
    explanation: "Symmetry divides total flux by 6 faces.",
    difficulty: "Medium"
  },
  {
    id: 48,
    topic: "Potential",
    question: "Zero potential due to a dipole is found on:",
    options: [
      "Axial line",
      "Equatorial line",
      "Everywhere",
      "Nowhere"
    ],
    answer: "Equatorial line",
    explanation: "At any point on equatorial plane, distance from +q and -q is same, potentials cancel.",
    difficulty: "Medium"
  },
  {
    id: 49,
    topic: "Energy",
    question: "Which stores more energy: Capacitor with dielectric or without (at same V)?",
    options: [
      "With Dielectric",
      "Without Dielectric",
      "Same",
      "Depends on Q"
    ],
    answer: "With Dielectric",
    explanation: "U = 1/2 CV². With dielectric C is larger, so U is larger.",
    difficulty: "Medium"
  },
  {
    id: 50,
    topic: "Concept",
    question: "Electrostatic shielding works because:",
    options: [
      "Field inside a cavity in a conductor is zero",
      "Conductors reflect field lines",
      "Charges are absorbed",
      "Potential is zero"
    ],
    answer: "Field inside a cavity in a conductor is zero",
    explanation: "Cavity inside a conductor is shielded from external fields.",
    difficulty: "Concept"
  }
];