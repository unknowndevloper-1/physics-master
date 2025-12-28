// nuclei.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Constituents",
    question: "Nuclei consist of:",
    options: ["Protons and Neutrons", "Protons and Electrons", "Neutrons only", "Electrons and Neutrons"],
    answer: "Protons and Neutrons",
    explanation: "Collectively called nucleons.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Isotopes",
    question: "Isotopes have:",
    options: ["Same Z, different A", "Same A, different Z", "Same A and Z", "Same neutron number"],
    answer: "Same Z, different A",
    explanation: "Same number of protons (element), different neutrons.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Isobars",
    question: "Isobars have:",
    options: ["Same A, different Z", "Same Z, different A", "Same neutron number", "Same proton number"],
    answer: "Same A, different Z",
    explanation: "Same mass number (total nucleons), different element.",
    difficulty: "Easy"
  },
  {
    id: 4,
    topic: "Isotones",
    question: "Isotones have same number of:",
    options: ["Neutrons", "Protons", "Electrons", "Nucleons"],
    answer: "Neutrons",
    explanation: "Definition of isotones.",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "Nuclear Radius",
    question: "Nuclear radius R is related to mass number A as:",
    options: ["R = R₀ A^(1/3)", "R = R₀ A", "R = R₀ A^(1/2)", "R = R₀ A²"],
    answer: "R = R₀ A^(1/3)",
    explanation: "Standard formula R = R₀ A^(1/3), where R₀ ≈ 1.2 fm.",
    difficulty: "Medium"
  },
  {
    id: 6,
    topic: "Density",
    question: "Nuclear density is:",
    options: [
      "Independent of Mass number A (Constant)",
      "Proportional to A",
      "Inversely proportional to A",
      "Proportional to A²"
    ],
    answer: "Independent of Mass number A (Constant)",
    explanation: "Since V ∝ A and Mass ∝ A, density is constant (~2.3 x 10^17 kg/m³).",
    difficulty: "Concept"
  },
  {
    id: 7,
    topic: "Einstein Relation",
    question: "Mass-Energy equivalence is given by:",
    options: ["E = mc²", "E = mc", "E = m/c²", "E = 1/2 mc²"],
    answer: "E = mc²",
    explanation: "Einstein's famous equation.",
    difficulty: "Easy"
  },
  {
    id: 8,
    topic: "Unit",
    question: "1 Atomic Mass Unit (u) is equivalent to energy:",
    options: ["931.5 MeV", "1 eV", "1 J", "931.5 J"],
    answer: "931.5 MeV",
    explanation: "Energy equivalent of 1u mass.",
    difficulty: "Fact"
  },
  {
    id: 9,
    topic: "Binding Energy",
    question: "Mass defect Δm is converted into:",
    options: ["Binding Energy", "Kinetic Energy", "Potential Energy", "Charge"],
    answer: "Binding Energy",
    explanation: "The energy holding the nucleus together.",
    difficulty: "Easy"
  },
  {
    id: 10,
    topic: "Stability",
    question: "Nuclear stability is best determined by:",
    options: ["Binding Energy per Nucleon (E_bn)", "Total Binding Energy", "Mass Number", "Proton Number"],
    answer: "Binding Energy per Nucleon (E_bn)",
    explanation: "Higher E_bn implies greater stability.",
    difficulty: "Medium"
  },
  {
    id: 11,
    topic: "Curve",
    question: "The peak of the Binding Energy per nucleon curve corresponds to:",
    options: ["Iron (Fe-56)", "Uranium", "Hydrogen", "Helium"],
    answer: "Iron (Fe-56)",
    explanation: "Fe-56 is the most stable nucleus (8.75 MeV/nucleon).",
    difficulty: "Fact"
  },
  {
    id: 12,
    topic: "Force",
    question: "Nuclear force is:",
    options: [
      "Strong, short-ranged, charge-independent",
      "Weak, long-ranged",
      "Charge dependent",
      "Gravitational"
    ],
    answer: "Strong, short-ranged, charge-independent",
    explanation: "Properties of strong nuclear force.",
    difficulty: "Medium"
  },
  {
    id: 13,
    topic: "Radioactivity",
    question: "Radioactivity was discovered by:",
    options: ["Becquerel", "Curie", "Rutherford", "Einstein"],
    answer: "Becquerel",
    explanation: "Henri Becquerel discovered it accidentally in uranium.",
    difficulty: "Fact"
  },
  {
    id: 14,
    topic: "Alpha Decay",
    question: "In alpha decay, the nucleus emits:",
    options: ["Helium nucleus", "Electron", "Proton", "Photon"],
    answer: "Helium nucleus",
    explanation: "He-4 nucleus (2 protons, 2 neutrons).",
    difficulty: "Easy"
  },
  {
    id: 15,
    topic: "Beta Decay",
    question: "In beta-minus decay, the nucleus emits:",
    options: ["Electron and Antineutrino", "Positron", "Neutron", "Alpha particle"],
    answer: "Electron and Antineutrino",
    explanation: "Neutron converts to proton, electron and antineutrino.",
    difficulty: "Medium"
  },
  {
    id: 16,
    topic: "Beta Decay",
    question: "In beta-plus decay, the nucleus emits:",
    options: ["Positron and Neutrino", "Electron", "Proton", "Alpha particle"],
    answer: "Positron and Neutrino",
    explanation: "Proton converts to neutron, positron and neutrino.",
    difficulty: "Medium"
  },
  {
    id: 17,
    topic: "Gamma Decay",
    question: "In gamma decay:",
    options: ["Only energy changes (excited to ground state)", "Z changes", "A changes", "Both Z and A change"],
    answer: "Only energy changes (excited to ground state)",
    explanation: "Nucleus transitions to lower energy state emitting photon.",
    difficulty: "Easy"
  },
  {
    id: 18,
    topic: "Law",
    question: "The law of radioactive decay is:",
    options: ["N = N₀ e^(-λt)", "N = N₀ e^(λt)", "N = N₀ - λt", "N = N₀ / t"],
    answer: "N = N₀ e^(-λt)",
    explanation: "Exponential decay law.",
    difficulty: "Medium"
  },
  {
    id: 19,
    topic: "Half Life",
    question: "Half life T_1/2 is related to decay constant λ by:",
    options: ["ln 2 / λ (0.693/λ)", "1/λ", "λ/0.693", "λ²"],
    answer: "ln 2 / λ (0.693/λ)",
    explanation: "Standard relation derived from decay law.",
    difficulty: "Easy"
  },
  {
    id: 20,
    topic: "Mean Life",
    question: "Mean life τ is related to λ by:",
    options: ["τ = 1/λ", "τ = λ", "τ = 0.693/λ", "τ = λ²"],
    answer: "τ = 1/λ",
    explanation: "Average life of a nucleus is 1/λ.",
    difficulty: "Easy"
  },
  {
    id: 21,
    topic: "Relation",
    question: "Relation between Half life and Mean life is:",
    options: ["T_1/2 = 0.693 τ", "τ = 0.693 T_1/2", "T_1/2 = τ", "T_1/2 = 2τ"],
    answer: "T_1/2 = 0.693 τ",
    explanation: "T_1/2 = τ ln 2.",
    difficulty: "Medium"
  },
  {
    id: 22,
    topic: "Activity",
    question: "SI unit of Activity is:",
    options: ["Becquerel (Bq)", "Curie (Ci)", "Rutherford", "Decays/min"],
    answer: "Becquerel (Bq)",
    explanation: "1 Bq = 1 decay per second.",
    difficulty: "Easy"
  },
  {
    id: 23,
    topic: "Conversion",
    question: "1 Curie is equal to:",
    options: ["3.7 x 10^10 Bq", "10^6 Bq", "1 Bq", "3.7 x 10^7 Bq"],
    answer: "3.7 x 10^10 Bq",
    explanation: "Historical unit based on Radium.",
    difficulty: "Fact"
  },
  {
    id: 24,
    topic: "Fission",
    question: "Splitting of a heavy nucleus into two lighter nuclei is:",
    options: ["Nuclear Fission", "Nuclear Fusion", "Radioactivity", "Alpha decay"],
    answer: "Nuclear Fission",
    explanation: "Releases energy because BE/nucleon of fragments is higher.",
    difficulty: "Easy"
  },
  {
    id: 25,
    topic: "Fusion",
    question: "Combining two light nuclei to form a heavier one is:",
    options: ["Nuclear Fusion", "Nuclear Fission", "Ionization", "Scattering"],
    answer: "Nuclear Fusion",
    explanation: "Source of energy in stars.",
    difficulty: "Easy"
  },
  {
    id: 26,
    topic: "Fission",
    question: "Energy released in fission of one Uranium-235 nucleus is approx:",
    options: ["200 MeV", "10 eV", "931 MeV", "1 MeV"],
    answer: "200 MeV",
    explanation: "Standard energy release per fission event.",
    difficulty: "Fact"
  },
  {
    id: 27,
    topic: "Reactor",
    question: "Moderator in a nuclear reactor is used to:",
    options: ["Slow down neutrons", "Absorb neutrons", "Cool the reactor", "Shield radiation"],
    answer: "Slow down neutrons",
    explanation: "Slow neutrons (thermal) are more effective for fission of U-235.",
    difficulty: "Medium"
  },
  {
    id: 28,
    topic: "Reactor",
    question: "Control rods (e.g., Cadmium) are used to:",
    options: ["Absorb neutrons", "Produce neutrons", "Slow down neutrons", "Heat the water"],
    answer: "Absorb neutrons",
    explanation: "Control the reaction rate by absorbing excess neutrons.",
    difficulty: "Medium"
  },
  {
    id: 29,
    topic: "Sun",
    question: "The source of energy in the Sun is:",
    options: ["Fusion of Hydrogen into Helium", "Fission of Uranium", "Chemical burning", "Gravitational collapse"],
    answer: "Fusion of Hydrogen into Helium",
    explanation: "p-p cycle fusion.",
    difficulty: "Easy"
  },
  {
    id: 30,
    topic: "Neutrino",
    question: "Neutrinos are hard to detect because:",
    options: ["They interact very weakly with matter", "They are charged", "They are large", "They are slow"],
    answer: "They interact very weakly with matter",
    explanation: "They can pass through Earth without interaction.",
    difficulty: "Concept"
  },
  {
    id: 31,
    topic: "Force",
    question: "Nuclear force is effective up to distance:",
    options: ["2-3 femtometers", "1 nanometer", "1 meter", "Infinite"],
    answer: "2-3 femtometers",
    explanation: "Short range force.",
    difficulty: "Fact"
  },
  {
    id: 32,
    topic: "Numerical",
    question: "Mass defect is 0.03 u. Binding energy is:",
    options: ["28 MeV", "0.03 MeV", "931 MeV", "300 J"],
    answer: "28 MeV",
    explanation: "BE = 0.03 * 931.5 ≈ 28 MeV.",
    difficulty: "Medium"
  },
  {
    id: 33,
    topic: "Numerical",
    question: "Half life is 10 days. Fraction remaining after 30 days is:",
    options: ["1/8", "1/4", "1/2", "1/16"],
    answer: "1/8",
    explanation: "30 days = 3 half lives. (1/2)^3 = 1/8.",
    difficulty: "Easy"
  },
  {
    id: 34,
    topic: "Graph",
    question: "In N vs t graph, the curve is:",
    options: ["Exponential decay", "Straight line", "Parabola", "Sine wave"],
    answer: "Exponential decay",
    explanation: "Radioactive decay follows exponential law.",
    difficulty: "Easy"
  },
  {
    id: 35,
    topic: "Structure",
    question: "Nucleus radius is R. Volume is proportional to:",
    options: ["A", "A^2", "A^1/3", "A^3"],
    answer: "A",
    explanation: "V ∝ R³ ∝ (A^1/3)³ ∝ A.",
    difficulty: "Medium"
  },
  {
    id: 36,
    topic: "Interaction",
    question: "Which radiation has highest penetrating power?",
    options: ["Gamma rays", "Beta particles", "Alpha particles", "Visible light"],
    answer: "Gamma rays",
    explanation: "High energy photons penetrate most.",
    difficulty: "Easy"
  },
  {
    id: 37,
    topic: "Interaction",
    question: "Which radiation has highest ionizing power?",
    options: ["Alpha particles", "Beta particles", "Gamma rays", "Neutrinos"],
    answer: "Alpha particles",
    explanation: "Heavier and double charged, causing immense ionization.",
    difficulty: "Medium"
  },
  {
    id: 38,
    topic: "Isotope",
    question: "Carbon-14 is used for:",
    options: ["Carbon dating (age determination)", "Fuel", "Bomb", "Cooking"],
    answer: "Carbon dating (age determination)",
    explanation: "Used to date biological remains.",
    difficulty: "Application"
  },
  {
    id: 39,
    topic: "Fusion",
    question: "Fusion requires high temperature to:",
    options: ["Overcome Coulomb repulsion", "Break nucleus", "Melt atoms", "Burn fuel"],
    answer: "Overcome Coulomb repulsion",
    explanation: "Nuclei must get close enough for strong force to act.",
    difficulty: "Concept"
  },
  {
    id: 40,
    topic: "Numerical",
    question: "If 1g of matter is converted to energy, energy released is:",
    options: ["9 x 10^13 J", "1 J", "9 x 10^16 J", "3 x 10^8 J"],
    answer: "9 x 10^13 J",
    explanation: "E = mc² = 10^-3 * (3x10^8)² = 9 x 10^13 J.",
    difficulty: "Medium"
  },
  {
    id: 41,
    topic: "Force",
    question: "Nuclear force is:",
    options: ["Attractive (mostly)", "Repulsive", "Always attractive", "Zero"],
    answer: "Attractive (mostly)",
    explanation: "It binds nucleons. Becomes repulsive only at extremely short distances (<0.8 fm).",
    difficulty: "Concept"
  },
  {
    id: 42,
    topic: "Neutron",
    question: "Neutron was discovered by:",
    options: ["Chadwick", "Rutherford", "Bohr", "Curie"],
    answer: "Chadwick",
    explanation: "James Chadwick in 1932.",
    difficulty: "Fact"
  },
  {
    id: 43,
    topic: "Decay",
    question: "In alpha decay, A and Z change by:",
    options: ["A-4, Z-2", "A-2, Z-4", "A-1, Z-1", "No change"],
    answer: "A-4, Z-2",
    explanation: "Alpha particle is 4-He-2.",
    difficulty: "Easy"
  },
  {
    id: 44,
    topic: "Decay",
    question: "In beta-minus decay, Z becomes:",
    options: ["Z+1", "Z-1", "Z-2", "Z"],
    answer: "Z+1",
    explanation: "Neutron -> Proton, so atomic number increases.",
    difficulty: "Medium"
  },
  {
    id: 45,
    topic: "Binding Energy",
    question: "Heavy nuclei are unstable because:",
    options: ["Coulomb repulsion dominates over nuclear force", "Nuclear force is weak", "Neutrons escape", "Protons decay"],
    answer: "Coulomb repulsion dominates over nuclear force",
    explanation: "Long range repulsion of many protons destabilizes large nuclei.",
    difficulty: "Concept"
  },
  {
    id: 46,
    topic: "Reaction",
    question: "Critical mass is required for:",
    options: ["Chain reaction", "Fusion", "Alpha decay", "Chemical reaction"],
    answer: "Chain reaction",
    explanation: "Minimum mass to sustain fission chain reaction.",
    difficulty: "Medium"
  },
  {
    id: 47,
    topic: "Unit",
    question: "1 barn (unit of nuclear cross section) is:",
    options: ["10^-28 m²", "10^-15 m", "1 m²", "10^-24 cm²"],
    answer: "10^-28 m²",
    explanation: "Standard unit for cross section.",
    difficulty: "Fact"
  },
  {
    id: 48,
    topic: "Properties",
    question: "Radioactivity is affected by:",
    options: ["Nothing (it's a nuclear property)", "Temperature", "Pressure", "Chemical combination"],
    answer: "Nothing (it's a nuclear property)",
    explanation: "Rate is independent of external conditions.",
    difficulty: "Concept"
  },
  {
    id: 49,
    topic: "Numerical",
    question: "Number of neutrons in U-238 (Z=92):",
    options: ["146", "92", "238", "330"],
    answer: "146",
    explanation: "N = A - Z = 238 - 92 = 146.",
    difficulty: "Easy"
  },
  {
    id: 50,
    topic: "Fusion",
    question: "Hydrogen bomb is based on:",
    options: ["Nuclear Fusion", "Nuclear Fission", "Chemical explosion", "Dynamite"],
    answer: "Nuclear Fusion",
    explanation: "Uncontrolled fusion reaction.",
    difficulty: "Easy"
  }
];