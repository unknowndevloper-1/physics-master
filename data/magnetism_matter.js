// magnetism_matter.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Bar Magnet",
    question: "A freely suspended bar magnet always aligns itself in:",
    options: [
      "East-West direction",
      "North-South direction",
      "Vertically downwards",
      "Any random direction"
    ],
    answer: "North-South direction",
    explanation: "It aligns with the Earth's magnetic field.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Field Lines",
    question: "Magnetic field lines outside a bar magnet run from:",
    options: [
      "South to North",
      "North to South",
      "Positive to Negative",
      "Infinity to Center"
    ],
    answer: "North to South",
    explanation: "By convention, they emerge from North pole and enter South pole.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Field Lines",
    question: "Inside a bar magnet, magnetic field lines run from:",
    options: [
      "North to South",
      "South to North",
      "There are no lines",
      "Perpendicular to axis"
    ],
    answer: "South to North",
    explanation: "Magnetic field lines form continuous closed loops.",
    difficulty: "Easy"
  },
  {
    id: 4,
    topic: "Torque",
    question: "Torque on a magnetic dipole m in uniform field B is:",
    options: [
      "m . B",
      "m × B",
      "mB",
      "m/B"
    ],
    answer: "m × B",
    explanation: "τ = m × B = mB sinθ.",
    difficulty: "Medium"
  },
  {
    id: 5,
    topic: "Potential Energy",
    question: "Potential energy of a magnetic dipole in field B is:",
    options: [
      "m . B",
      "-m . B",
      "m × B",
      "mB"
    ],
    answer: "-m . B",
    explanation: "U = -mB cosθ = -m . B.",
    difficulty: "Medium"
  },
  {
    id: 6,
    topic: "Gauss's Law",
    question: "Gauss's Law for magnetism states that net magnetic flux through any closed surface is:",
    options: [
      "μ₀ I",
      "Zero",
      "Infinite",
      "μ₀ / 4π"
    ],
    answer: "Zero",
    explanation: "Since isolated magnetic poles (monopoles) do not exist, net flux is always zero.",
    difficulty: "Concept"
  },
  {
    id: 7,
    topic: "Axial Field",
    question: "Magnetic field on the axis of a short bar magnet at distance r is:",
    options: [
      "μ₀m / 4πr³",
      "μ₀2m / 4πr³",
      "μ₀m / 2πr²",
      "μ₀m / 4πr²"
    ],
    answer: "μ₀2m / 4πr³",
    explanation: "Standard formula for axial field of a dipole: B = (μ₀/4π)(2m/r³).",
    difficulty: "Medium"
  },
  {
    id: 8,
    topic: "Equatorial Field",
    question: "Magnetic field on the equatorial line of a short bar magnet is:",
    options: [
      "μ₀m / 4πr³",
      "μ₀2m / 4πr³",
      "μ₀m / 4πr²",
      "Zero"
    ],
    answer: "μ₀m / 4πr³",
    explanation: "B_eq = (μ₀/4π)(m/r³).",
    difficulty: "Medium"
  },
  {
    id: 9,
    topic: "Relation",
    question: "For a short magnet, ratio of Axial field to Equatorial field at same distance is:",
    options: [
      "1:1",
      "1:2",
      "2:1",
      "4:1"
    ],
    answer: "2:1",
    explanation: "B_axial = 2 B_equatorial.",
    difficulty: "Easy"
  },
  {
    id: 10,
    topic: "Earth's Magnetism",
    question: "The angle between geographic meridian and magnetic meridian is called:",
    options: [
      "Angle of Dip (Inclination)",
      "Magnetic Declination",
      "Latitude",
      "Longitude"
    ],
    answer: "Magnetic Declination",
    explanation: "Declination is the angle between true north and magnetic north.",
    difficulty: "Easy"
  },
  {
    id: 11,
    topic: "Earth's Magnetism",
    question: "The angle that the total magnetic field of Earth makes with the horizontal is:",
    options: [
      "Declination",
      "Angle of Dip (Inclination)",
      "Polar angle",
      "Azimuth"
    ],
    answer: "Angle of Dip (Inclination)",
    explanation: "Dip angle I is the angle with the horizontal.",
    difficulty: "Easy"
  },
  {
    id: 12,
    topic: "Components",
    question: "The horizontal component of Earth's magnetic field (He) is related to total field (Be) and dip (I) by:",
    options: [
      "He = Be sin I",
      "He = Be cos I",
      "He = Be tan I",
      "He = Be"
    ],
    answer: "He = Be cos I",
    explanation: "Horizontal component involves cosine of the dip angle.",
    difficulty: "Easy"
  },
  {
    id: 13,
    topic: "Components",
    question: "The vertical component of Earth's magnetic field (Ze) is:",
    options: [
      "Ze = Be cos I",
      "Ze = Be sin I",
      "Ze = Be / sin I",
      "Ze = He"
    ],
    answer: "Ze = Be sin I",
    explanation: "Vertical component involves sine of the dip angle.",
    difficulty: "Easy"
  },
  {
    id: 14,
    topic: "At Poles",
    question: "At the magnetic poles, the angle of dip is:",
    options: [
      "0°",
      "45°",
      "90°",
      "180°"
    ],
    answer: "90°",
    explanation: "Field lines are vertical at the poles.",
    difficulty: "Medium"
  },
  {
    id: 15,
    topic: "At Equator",
    question: "At the magnetic equator, the angle of dip is:",
    options: [
      "0°",
      "90°",
      "45°",
      "60°"
    ],
    answer: "0°",
    explanation: "Field lines are horizontal at the equator.",
    difficulty: "Medium"
  },
  {
    id: 16,
    topic: "Magnetization",
    question: "Magnetization M is defined as:",
    options: [
      "Magnetic moment per unit volume",
      "Total magnetic moment",
      "Magnetic field per unit area",
      "Force per unit pole"
    ],
    answer: "Magnetic moment per unit volume",
    explanation: "M = m_net / V.",
    difficulty: "Easy"
  },
  {
    id: 17,
    topic: "Intensity",
    question: "Magnetic Intensity H is related to B and M by (in vacuum):",
    options: [
      "H = B/μ₀ - M",
      "H = B/μ₀ + M",
      "H = B μ₀",
      "H = M/B"
    ],
    answer: "H = B/μ₀ - M",
    explanation: "B = μ₀(H + M) => H = B/μ₀ - M.",
    difficulty: "Hard"
  },
  {
    id: 18,
    topic: "Susceptibility",
    question: "Magnetic Susceptibility χ is defined as:",
    options: [
      "χ = M/H",
      "χ = H/M",
      "χ = B/H",
      "χ = M/B"
    ],
    answer: "χ = M/H",
    explanation: "Ratio of magnetization to magnetic intensity: M = χH.",
    difficulty: "Medium"
  },
  {
    id: 19,
    topic: "Permeability",
    question: "Relative magnetic permeability μr is related to susceptibility χ by:",
    options: [
      "μr = 1 + χ",
      "μr = 1 - χ",
      "μr = χ",
      "μr = 1/χ"
    ],
    answer: "μr = 1 + χ",
    explanation: "μr = 1 + χ.",
    difficulty: "Medium"
  },
  {
    id: 20,
    topic: "Diamagnetism",
    question: "Diamagnetic materials have susceptibility χ which is:",
    options: [
      "Small and positive",
      "Small and negative",
      "Large and positive",
      "Large and negative"
    ],
    answer: "Small and negative",
    explanation: "Diamagnetism creates a weak opposing field, so χ is negative.",
    difficulty: "Medium"
  },
  {
    id: 21,
    topic: "Paramagnetism",
    question: "Paramagnetic materials have susceptibility χ which is:",
    options: [
      "Small and positive",
      "Small and negative",
      "Large and positive",
      "Zero"
    ],
    answer: "Small and positive",
    explanation: "Paramagnetic materials are weakly attracted, so χ is small positive.",
    difficulty: "Medium"
  },
  {
    id: 22,
    topic: "Ferromagnetism",
    question: "Ferromagnetic materials have susceptibility χ which is:",
    options: [
      "Small and positive",
      "Very large and positive",
      "Negative",
      "Constant"
    ],
    answer: "Very large and positive",
    explanation: "Ferromagnets are strongly attracted, so χ is large and positive.",
    difficulty: "Easy"
  },
  {
    id: 23,
    topic: "Curie's Law",
    question: "For paramagnetic materials, susceptibility χ depends on temperature T as:",
    options: [
      "χ ∝ T",
      "χ ∝ 1/T",
      "χ ∝ T²",
      "Independent of T"
    ],
    answer: "χ ∝ 1/T",
    explanation: "Curie's Law: χ = C/T. Magnetization decreases with temperature.",
    difficulty: "Medium"
  },
  {
    id: 24,
    topic: "Superconductor",
    question: "A superconductor exhibits perfect diamagnetism with χ equal to:",
    options: [
      "0",
      "-1",
      "1",
      "Infinity"
    ],
    answer: "-1",
    explanation: "Meissner effect: B=0 inside => μr=0 => 1+χ=0 => χ=-1.",
    difficulty: "Hard"
  },
  {
    id: 25,
    topic: "Hysteresis",
    question: "The area of the B-H hysteresis loop represents:",
    options: [
      "Energy dissipated per unit volume per cycle",
      "Magnetic flux",
      "Permeability",
      "Susceptibility"
    ],
    answer: "Energy dissipated per unit volume per cycle",
    explanation: "Hysteresis loss appears as heat.",
    difficulty: "Concept"
  },
  {
    id: 26,
    topic: "Retentivity",
    question: "Retentivity is the value of B when:",
    options: [
      "H is zero",
      "H is maximum",
      "B is zero",
      "M is zero"
    ],
    answer: "H is zero",
    explanation: "Retentivity is the magnetic field remaining after external field is removed.",
    difficulty: "Medium"
  },
  {
    id: 27,
    topic: "Coercivity",
    question: "Coercivity is the value of reverse H required to reduce:",
    options: [
      "B to zero",
      "H to zero",
      "Current to zero",
      "Flux to max"
    ],
    answer: "B to zero",
    explanation: "Coercivity is the reverse field needed to demagnetize the material.",
    difficulty: "Medium"
  },
  {
    id: 28,
    topic: "Permanent Magnets",
    question: "Materials for permanent magnets should have:",
    options: [
      "High retentivity and high coercivity",
      "Low retentivity and low coercivity",
      "High retentivity and low coercivity",
      "Low retentivity and high coercivity"
    ],
    answer: "High retentivity and high coercivity",
    explanation: "To retain strong magnetism and resist demagnetization (e.g., Steel, Alnico).",
    difficulty: "Application"
  },
  {
    id: 29,
    topic: "Electromagnets",
    question: "Materials for electromagnets (like soft iron) should have:",
    options: [
      "High permeability and low retentivity",
      "Low permeability and high retentivity",
      "Low permeability and low retentivity",
      "High coercivity"
    ],
    answer: "High permeability and low retentivity",
    explanation: "They need to magnetize easily and lose magnetism quickly when current stops.",
    difficulty: "Application"
  },
  {
    id: 30,
    topic: "Curie Temperature",
    question: "Above the Curie temperature, a ferromagnetic material becomes:",
    options: [
      "Diamagnetic",
      "Paramagnetic",
      "Superconducting",
      "Insulator"
    ],
    answer: "Paramagnetic",
    explanation: "Thermal agitation destroys the domain structure.",
    difficulty: "Concept"
  },
  {
    id: 31,
    topic: "Numerical",
    question: "Angle of dip at a place is 60° and horizontal component is 0.2 G. Vertical component is:",
    options: [
      "0.2√3 G",
      "0.2/√3 G",
      "0.4 G",
      "0.1 G"
    ],
    answer: "0.2√3 G",
    explanation: "Ze = He tan I = 0.2 * tan 60 = 0.2√3 G.",
    difficulty: "Medium"
  },
  {
    id: 32,
    topic: "Monopoles",
    question: "Magnetic monopoles:",
    options: [
      "Exist in pairs",
      "Do not exist",
      "Are common",
      "Are equivalent to protons"
    ],
    answer: "Do not exist",
    explanation: "Fundamental property of magnetism; poles always come in N-S pairs.",
    difficulty: "Easy"
  },
  {
    id: 33,
    topic: "Unit",
    question: "SI unit of Magnetic Moment is:",
    options: [
      "A m²",
      "A m",
      "T m",
      "J T"
    ],
    answer: "A m²",
    explanation: "m = I A => Ampere meter².",
    difficulty: "Easy"
  },
  {
    id: 34,
    topic: "Unit",
    question: "SI unit of Magnetization M is:",
    options: [
      "A/m",
      "A m",
      "T",
      "Wb"
    ],
    answer: "A/m",
    explanation: "M = m/V = (A m²) / m³ = A/m.",
    difficulty: "Medium"
  },
  {
    id: 35,
    topic: "Solenoid",
    question: "A solenoid behaves like a:",
    options: [
      "Bar magnet",
      "Point charge",
      "Capacitor",
      "Resistor"
    ],
    answer: "Bar magnet",
    explanation: "It has N and S poles and similar field pattern.",
    difficulty: "Easy"
  },
  {
    id: 36,
    topic: "Work",
    question: "Work done in rotating a magnet from 0° to 180° in field B is:",
    options: [
      "mB",
      "2mB",
      "0",
      "-mB"
    ],
    answer: "2mB",
    explanation: "W = mB(cos 0 - cos 180) = mB(1 - (-1)) = 2mB.",
    difficulty: "Medium"
  },
  {
    id: 37,
    topic: "Oscillation",
    question: "Time period of a compass needle in field B is:",
    options: [
      "2π√(I/mB)",
      "2π√(mB/I)",
      "2π√(I B / m)",
      "2π(mB)"
    ],
    answer: "2π√(I/mB)",
    explanation: "Analogy to pendulum: T = 2π√(Moment of Inertia / mB).",
    difficulty: "Hard"
  },
  {
    id: 38,
    topic: "Compass",
    question: "A compass needle is a:",
    options: [
      "Small bar magnet",
      "Charged rod",
      "Soft iron piece",
      "Copper wire"
    ],
    answer: "Small bar magnet",
    explanation: "It aligns with the magnetic field.",
    difficulty: "Easy"
  },
  {
    id: 39,
    topic: "Neutral Point",
    question: "At a neutral point:",
    options: [
      "Earth's field balances Magnet's field",
      "Field is maximum",
      "Potential is maximum",
      "Dip is 90°"
    ],
    answer: "Earth's field balances Magnet's field",
    explanation: "Net magnetic field is zero at a neutral point.",
    difficulty: "Concept"
  },
  {
    id: 40,
    topic: "Electro-Magnetism Analogy",
    question: "In the analogy between electricity and magnetism, 1/ε₀ corresponds to:",
    options: [
      "μ₀",
      "1/μ₀",
      "ε₀",
      "B"
    ],
    answer: "μ₀",
    explanation: "Electrostatics formulas use 1/ε₀, Magnetism uses μ₀.",
    difficulty: "Concept"
  },
  {
    id: 41,
    topic: "Materials",
    question: "Water is:",
    options: [
      "Diamagnetic",
      "Paramagnetic",
      "Ferromagnetic",
      "Non-magnetic"
    ],
    answer: "Diamagnetic",
    explanation: "Water is weakly repelled by magnets (diamagnetic).",
    difficulty: "Fact"
  },
  {
    id: 42,
    topic: "Materials",
    question: "Oxygen (O2) is:",
    options: [
      "Diamagnetic",
      "Paramagnetic",
      "Ferromagnetic",
      "Superconductor"
    ],
    answer: "Paramagnetic",
    explanation: "Liquid oxygen is attracted to magnets.",
    difficulty: "Fact"
  },
  {
    id: 43,
    topic: "Materials",
    question: "Iron, Cobalt, Nickel are:",
    options: [
      "Diamagnetic",
      "Paramagnetic",
      "Ferromagnetic",
      "Dielectrics"
    ],
    answer: "Ferromagnetic",
    explanation: "Standard examples of ferromagnets.",
    difficulty: "Fact"
  },
  {
    id: 44,
    topic: "Hard Magnetic Material",
    question: "Alnico is used for:",
    options: [
      "Permanent magnets",
      "Transformers",
      "Electromagnets",
      "Wires"
    ],
    answer: "Permanent magnets",
    explanation: "Alnico is a hard ferromagnetic material.",
    difficulty: "Application"
  },
  {
    id: 45,
    topic: "Soft Iron",
    question: "Core of transformers is made of:",
    options: [
      "Steel",
      "Soft Iron",
      "Copper",
      "Aluminum"
    ],
    answer: "Soft Iron",
    explanation: "To minimize hysteresis loss (low retentivity/coercivity).",
    difficulty: "Application"
  },
  {
    id: 46,
    topic: "Field Strength",
    question: "Near the poles of a magnet, field lines are:",
    options: [
      "Crowded",
      "Widely separated",
      "Parallel",
      "Absent"
    ],
    answer: "Crowded",
    explanation: "Field is strongest near the poles.",
    difficulty: "Easy"
  },
  {
    id: 47,
    topic: "Dipole Moment",
    question: "Direction of magnetic dipole moment of a current loop is determined by:",
    options: [
      "Right Hand Rule",
      "Left Hand Rule",
      "Coulomb's Law",
      "Lenz's Law"
    ],
    answer: "Right Hand Rule",
    explanation: "Curl fingers in current direction, thumb points to m.",
    difficulty: "Easy"
  },
  {
    id: 48,
    topic: "Torque",
    question: "Torque is maximum when angle between m and B is:",
    options: [
      "0°",
      "90°",
      "180°",
      "45°"
    ],
    answer: "90°",
    explanation: "τ = mB sinθ. Sin 90 = 1 (max).",
    difficulty: "Easy"
  },
  {
    id: 49,
    topic: "Susceptibility",
    question: "Susceptibility of vacuum is:",
    options: [
      "0",
      "1",
      "-1",
      "Infinity"
    ],
    answer: "0",
    explanation: "Vacuum has no magnetization, so χ = 0.",
    difficulty: "Concept"
  },
  {
    id: 50,
    topic: "Meissner Effect",
    question: "The expulsion of magnetic flux from a superconductor is called:",
    options: [
      "Meissner Effect",
      "Curie Effect",
      "Hysteresis",
      "Faraday Effect"
    ],
    answer: "Meissner Effect",
    explanation: "Phenomenon of perfect diamagnetism in superconductors.",
    difficulty: "Fact"
  }
];