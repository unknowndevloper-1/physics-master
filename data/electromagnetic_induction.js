// electromagnetic_induction.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Magnetic Flux",
    question: "Magnetic flux φ through a surface A is defined as:",
    options: [
      "B . A",
      "B × A",
      "B / A",
      "B + A"
    ],
    answer: "B . A",
    explanation: "φ = BA cosθ.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Faraday's Law",
    question: "Faraday's Law states that induced emf ε is equal to:",
    options: [
      "-dφ/dt",
      "dφ/dt",
      "φt",
      "φ/t"
    ],
    answer: "-dφ/dt",
    explanation: "The magnitude of induced emf is equal to the time rate of change of magnetic flux.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Lenz's Law",
    question: "Lenz's Law is a consequence of conservation of:",
    options: [
      "Charge",
      "Energy",
      "Momentum",
      "Mass"
    ],
    answer: "Energy",
    explanation: "The polarity of induced emf opposes the change in flux, consistent with energy conservation.",
    difficulty: "Concept"
  },
  {
    id: 4,
    topic: "Motional EMF",
    question: "EMF induced in a rod of length l moving with velocity v perpendicular to field B is:",
    options: [
      "Bvl",
      "Bv/l",
      "Bl/v",
      "v/Bl"
    ],
    answer: "Bvl",
    explanation: "ε = Bvl (Motional EMF).",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "Unit",
    question: "SI unit of magnetic flux is:",
    options: [
      "Tesla",
      "Weber (Wb)",
      "Henry",
      "Gauss"
    ],
    answer: "Weber (Wb)",
    explanation: "1 Wb = 1 Tesla meter².",
    difficulty: "Easy"
  },
  {
    id: 6,
    topic: "Self Inductance",
    question: "Self-induced emf in a coil is given by:",
    options: [
      "ε = -L dI/dt",
      "ε = -L I",
      "ε = -I dL/dt",
      "ε = L/I"
    ],
    answer: "ε = -L dI/dt",
    explanation: "ε is proportional to rate of change of current. Constant is Self Inductance L.",
    difficulty: "Easy"
  },
  {
    id: 7,
    topic: "Mutual Inductance",
    question: "Mutual inductance M depends on:",
    options: [
      "Geometry and orientation of coils",
      "Current only",
      "Time only",
      "Velocity only"
    ],
    answer: "Geometry and orientation of coils",
    explanation: "M depends on size, shape, number of turns, and separation of coils.",
    difficulty: "Concept"
  },
  {
    id: 8,
    topic: "Energy",
    question: "Energy stored in an inductor L carrying current I is:",
    options: [
      "1/2 LI²",
      "LI²",
      "1/2 L²I",
      "1/2 LI"
    ],
    answer: "1/2 LI²",
    explanation: "Analogous to kinetic energy 1/2 mv².",
    difficulty: "Easy"
  },
  {
    id: 9,
    topic: "Unit",
    question: "SI unit of Inductance (L or M) is:",
    options: [
      "Weber",
      "Henry (H)",
      "Tesla",
      "Farad"
    ],
    answer: "Henry (H)",
    explanation: "1 H = 1 V s / A.",
    difficulty: "Easy"
  },
  {
    id: 10,
    topic: "Eddy Currents",
    question: "Eddy currents are produced when:",
    options: [
      "A metal is kept in a steady magnetic field",
      "A metal is kept in a changing magnetic field",
      "A steady current flows in a wire",
      "A capacitor discharges"
    ],
    answer: "A metal is kept in a changing magnetic field",
    explanation: "Circulating currents induced in bulk conductors due to changing flux.",
    difficulty: "Concept"
  },
  {
    id: 11,
    topic: "Application",
    question: "Eddy currents are undesirable in:",
    options: [
      "Induction Furnace",
      "Magnetic Braking",
      "Transformer Cores",
      "Speedometers"
    ],
    answer: "Transformer Cores",
    explanation: "They cause heating loss in transformers (minimized by lamination).",
    difficulty: "Application"
  },
  {
    id: 12,
    topic: "Lenz's Law",
    question: "Direction of induced current is such that it:",
    options: [
      "Supports the cause",
      "Opposes the cause producing it",
      "Is always clockwise",
      "Is always anti-clockwise"
    ],
    answer: "Opposes the cause producing it",
    explanation: "Statement of Lenz's Law.",
    difficulty: "Easy"
  },
  {
    id: 13,
    topic: "Solenoid",
    question: "Self inductance of a long solenoid (N turns, length l, area A) is:",
    options: [
      "μ₀ N² A / l",
      "μ₀ N A / l",
      "μ₀ N² l / A",
      "μ₀ N A l"
    ],
    answer: "μ₀ N² A / l",
    explanation: "Standard formula L = μ₀n²Al = μ₀N²A/l.",
    difficulty: "Medium"
  },
  {
    id: 14,
    topic: "AC Generator",
    question: "The principle of an AC generator is:",
    options: [
      "Electromagnetic Induction",
      "Peltier Effect",
      "Photoelectric Effect",
      "Torque on a coil"
    ],
    answer: "Electromagnetic Induction",
    explanation: "Rotating a coil in B field induces varying emf.",
    difficulty: "Easy"
  },
  {
    id: 15,
    topic: "AC Generator",
    question: "The emf induced in an AC generator varies as:",
    options: [
      "sin(ωt)",
      "t",
      "t²",
      "e^t"
    ],
    answer: "sin(ωt)",
    explanation: "ε = NBAω sin(ωt).",
    difficulty: "Medium"
  },
  {
    id: 16,
    topic: "Numerical",
    question: "Flux changes from 10 Wb to 20 Wb in 2 sec. Induced emf is:",
    options: [
      "5 V",
      "10 V",
      "2 V",
      "20 V"
    ],
    answer: "5 V",
    explanation: "|ε| = dφ/dt = (20-10)/2 = 5 V.",
    difficulty: "Easy"
  },
  {
    id: 17,
    topic: "Rotating Rod",
    question: "A rod of length R rotates with angular frequency ω in field B. Induced emf is:",
    options: [
      "1/2 B ω R²",
      "B ω R",
      "B ω R²",
      "Zero"
    ],
    answer: "1/2 B ω R²",
    explanation: "Integration of Bv dr from 0 to R gives 1/2 BωR².",
    difficulty: "Medium"
  },
  {
    id: 18,
    topic: "Mutual Inductance",
    question: "For two coils with N1 and N2 turns, M is proportional to:",
    options: [
      "N1 N2",
      "N1 + N2",
      "N1 / N2",
      "N1²"
    ],
    answer: "N1 N2",
    explanation: "M ∝ N1 N2.",
    difficulty: "Medium"
  },
  {
    id: 19,
    topic: "Coupling",
    question: "If coefficient of coupling k=1, then relation between M, L1, L2 is:",
    options: [
      "M = √(L1 L2)",
      "M = L1 L2",
      "M = L1 + L2",
      "M = L1/L2"
    ],
    answer: "M = √(L1 L2)",
    explanation: "M = k√(L1 L2). For perfect coupling k=1.",
    difficulty: "Medium"
  },
  {
    id: 20,
    topic: "Eddy Currents",
    question: "To reduce eddy currents, the core is:",
    options: [
      "Laminated",
      "Made solid",
      "Made of copper",
      "Heated"
    ],
    answer: "Laminated",
    explanation: "Laminations break the path of eddy currents, increasing resistance.",
    difficulty: "Application"
  },
  {
    id: 21,
    topic: "Dimensions",
    question: "Dimensions of Magnetic Flux are:",
    options: [
      "[ML²T⁻²A⁻¹]",
      "[MLT⁻²A⁻¹]",
      "[ML²T⁻¹A]",
      "[M⁰L⁰T⁰]"
    ],
    answer: "[ML²T⁻²A⁻¹]",
    explanation: "φ = Energy / Current.",
    difficulty: "Hard"
  },
  {
    id: 22,
    topic: "Experiment",
    question: "Magnet falling through a copper ring falls with acceleration:",
    options: [
      "Less than g",
      "Equal to g",
      "More than g",
      "Zero"
    ],
    answer: "Less than g",
    explanation: "Induced eddy currents oppose the motion (Lenz's Law).",
    difficulty: "Concept"
  },
  {
    id: 23,
    topic: "Experiment",
    question: "Magnet falling through a cut (broken) copper ring falls with acceleration:",
    options: [
      "Equal to g",
      "Less than g",
      "More than g",
      "Zero"
    ],
    answer: "Equal to g",
    explanation: "No closed path for eddy currents, so no opposing force.",
    difficulty: "Concept"
  },
  {
    id: 24,
    topic: "Inductance",
    question: "Inductance plays the role of _____ in electrical circuits.",
    options: [
      "Inertia (Mass)",
      "Friction",
      "Elasticity",
      "Source"
    ],
    answer: "Inertia (Mass)",
    explanation: "It opposes change in current, similar to mass opposing change in velocity.",
    difficulty: "Concept"
  },
  {
    id: 25,
    topic: "Numerical",
    question: "Current changes from 5A to 0 in 0.1s. Induced emf is 200V. Self inductance is:",
    options: [
      "4 H",
      "2 H",
      "10 H",
      "0.4 H"
    ],
    answer: "4 H",
    explanation: "L = |ε| / |dI/dt| = 200 / (5/0.1) = 200/50 = 4 H.",
    difficulty: "Medium"
  },
  {
    id: 26,
    topic: "Application",
    question: "Magnetic braking in trains uses:",
    options: [
      "Eddy currents",
      "Self inductance",
      "Capacitors",
      "Resistors"
    ],
    answer: "Eddy currents",
    explanation: "Strong electromagnets induce eddy currents in rails/wheels to retard motion.",
    difficulty: "Application"
  },
  {
    id: 27,
    topic: "Orientation",
    question: "Flux is maximum when angle between B and Area vector A is:",
    options: [
      "0°",
      "90°",
      "45°",
      "180°"
    ],
    answer: "0°",
    explanation: "φ = BA cos θ. Max at θ=0.",
    difficulty: "Easy"
  },
  {
    id: 28,
    topic: "Orientation",
    question: "Flux is zero when angle between B and Plane of coil is:",
    options: [
      "0°",
      "90°",
      "45°",
      "180°"
    ],
    answer: "0°",
    explanation: "If B is parallel to plane, angle with Area vector is 90°, cos 90 = 0.",
    difficulty: "Medium"
  },
  {
    id: 29,
    topic: "Current",
    question: "Back emf in a motor is due to:",
    options: [
      "Electromagnetic Induction",
      "Self Induction",
      "Heating effect",
      "Chemical effect"
    ],
    answer: "Electromagnetic Induction",
    explanation: "Rotation of coil in B field induces an opposing emf.",
    difficulty: "Medium"
  },
  {
    id: 30,
    topic: "Flux",
    question: "A coil of area A rotates in field B from perpendicular to parallel position in t sec. Induced emf is:",
    options: [
      "NBA / t",
      "Zero",
      "NBA",
      "NBA t"
    ],
    answer: "NBA / t",
    explanation: "dφ = NBA - 0 = NBA. ε = dφ/dt = NBA/t.",
    difficulty: "Medium"
  },
  {
    id: 31,
    topic: "Relation",
    question: "1 Henry is equal to:",
    options: [
      "1 Wb/A",
      "1 V/A",
      "1 J/A",
      "1 T/A"
    ],
    answer: "1 Wb/A",
    explanation: "φ = LI => L = φ/I.",
    difficulty: "Easy"
  },
  {
    id: 32,
    topic: "Solenoid",
    question: "If number of turns N is doubled, self inductance becomes:",
    options: [
      "4 times",
      "2 times",
      "Half",
      "Same"
    ],
    answer: "4 times",
    explanation: "L ∝ N². If N doubles, L quadruples.",
    difficulty: "Easy"
  },
  {
    id: 33,
    topic: "Unit",
    question: "Weber is also:",
    options: [
      "Volt second",
      "Volt/second",
      "Ampere second",
      "Joule second"
    ],
    answer: "Volt second",
    explanation: "ε = dφ/dt => φ = εt => V s.",
    difficulty: "Easy"
  },
  {
    id: 34,
    topic: "Motional EMF",
    question: "An aeroplane flies horizontally. Potential difference is developed across wings due to:",
    options: [
      "Vertical component of Earth's magnetic field",
      "Horizontal component of Earth's magnetic field",
      "Electric field",
      "Air friction"
    ],
    answer: "Vertical component of Earth's magnetic field",
    explanation: "Wings cut the vertical component B_v. ε = B_v v l.",
    difficulty: "Application"
  },
  {
    id: 35,
    topic: "Spark",
    question: "Sparking in switches when switched off is due to:",
    options: [
      "Large induced emf (Self Induction)",
      "Heating",
      "Chemical reaction",
      "Static charge"
    ],
    answer: "Large induced emf (Self Induction)",
    explanation: "Rapid drop in current induces high emf trying to maintain current.",
    difficulty: "Application"
  },
  {
    id: 36,
    topic: "Numerical",
    question: "Coil of 100 turns, area 0.1 m² is perp to B=0.2T. If it turns by 180° in 0.1s, induced emf is:",
    options: [
      "40 V",
      "20 V",
      "0 V",
      "4 V"
    ],
    answer: "40 V",
    explanation: "φ1 = NBA = 100*0.2*0.1 = 2. φ2 = -2. dφ = 4. ε = 4/0.1 = 40V.",
    difficulty: "Hard"
  },
  {
    id: 37,
    topic: "Direction",
    question: "Fleming's Right Hand Rule is used to find direction of:",
    options: [
      "Induced Current",
      "Magnetic Force",
      "Electric Field",
      "Motion"
    ],
    answer: "Induced Current",
    explanation: "Right hand rule is for generators (induced current).",
    difficulty: "Easy"
  },
  {
    id: 38,
    topic: "Generator",
    question: "To convert AC generator to DC generator, we use:",
    options: [
      "Split ring commutator",
      "Slip rings",
      "Rectifier",
      "Transistor"
    ],
    answer: "Split ring commutator",
    explanation: "Commutator reverses connection every half cycle.",
    difficulty: "Medium"
  },
  {
    id: 39,
    topic: "Energy Density",
    question: "Energy density in magnetic field B is:",
    options: [
      "B² / 2μ₀",
      "B² / μ₀",
      "1/2 μ₀ B²",
      "B / 2μ₀"
    ],
    answer: "B² / 2μ₀",
    explanation: "Analogous to 1/2 ε₀ E².",
    difficulty: "Medium"
  },
  {
    id: 40,
    topic: "Concept",
    question: "Is induced charge dependent on time rate of change of flux?",
    options: [
      "No, depends only on change in flux",
      "Yes",
      "Depends on resistance only",
      "None"
    ],
    answer: "No, depends only on change in flux",
    explanation: "q = ∫ I dt = ∫ (1/R) (dφ/dt) dt = Δφ / R.",
    difficulty: "Concept"
  },
  {
    id: 41,
    topic: "Motional EMF",
    question: "A wire moves parallel to B field. Induced emf is:",
    options: [
      "Zero",
      "Bvl",
      "Infinite",
      "Variable"
    ],
    answer: "Zero",
    explanation: "No flux lines are cut (v parallel to B).",
    difficulty: "Easy"
  },
  {
    id: 42,
    topic: "Inductor",
    question: "Inductor acts as a short circuit for:",
    options: [
      "DC",
      "AC",
      "High frequency",
      "None"
    ],
    answer: "DC",
    explanation: "For DC, frequency is 0, reactance X_L = 0 (short circuit).",
    difficulty: "Concept"
  },
  {
    id: 43,
    topic: "Mutual Induction",
    question: "Transformer works on the principle of:",
    options: [
      "Mutual Induction",
      "Self Induction",
      "Eddy currents",
      "Capacitance"
    ],
    answer: "Mutual Induction",
    explanation: "Energy transfer between coils via changing flux.",
    difficulty: "Easy"
  },
  {
    id: 44,
    topic: "Coils",
    question: "If iron core is inserted in a solenoid, its inductance:",
    options: [
      "Increases",
      "Decreases",
      "Remains same",
      "Becomes zero"
    ],
    answer: "Increases",
    explanation: "L = μr L₀. Since μr >> 1 for iron, L increases.",
    difficulty: "Easy"
  },
  {
    id: 45,
    topic: "Numerical",
    question: "Mutual inductance is 2H. Current in primary changes by 10A in 1s. Emf in secondary is:",
    options: [
      "20 V",
      "10 V",
      "2 V",
      "5 V"
    ],
    answer: "20 V",
    explanation: "ε = M dI/dt = 2 * 10/1 = 20 V.",
    difficulty: "Easy"
  },
  {
    id: 46,
    topic: "Power",
    question: "Power consumed by an ideal inductor is:",
    options: [
      "Zero",
      "Infinite",
      "I²L",
      "LI"
    ],
    answer: "Zero",
    explanation: "Voltage leads current by 90°. Power factor cos 90 = 0.",
    difficulty: "Concept"
  },
  {
    id: 47,
    topic: "Current",
    question: "At t=0, when switch is closed in LR circuit, inductor behaves as:",
    options: [
      "Open circuit",
      "Short circuit",
      "Resistor",
      "Capacitor"
    ],
    answer: "Open circuit",
    explanation: "It opposes the rise of current completely initially.",
    difficulty: "Medium"
  },
  {
    id: 48,
    topic: "Coupling",
    question: "For loose coupling (coils far apart), k is:",
    options: [
      "Close to 0",
      "Close to 1",
      "Negative",
      "Infinite"
    ],
    answer: "Close to 0",
    explanation: "Very little flux linkage.",
    difficulty: "Easy"
  },
  {
    id: 49,
    topic: "Direction",
    question: "North pole of magnet moved towards a coil. The near face of coil becomes:",
    options: [
      "North Pole",
      "South Pole",
      "Neutral",
      "Positive"
    ],
    answer: "North Pole",
    explanation: "To repel the approaching North pole (Lenz's Law).",
    difficulty: "Easy"
  },
  {
    id: 50,
    topic: "History",
    question: "Electromagnetic induction was discovered by:",
    options: [
      "Faraday and Henry",
      "Maxwell",
      "Ampere",
      "Oersted"
    ],
    answer: "Faraday and Henry",
    explanation: "Independently discovered around 1830.",
    difficulty: "Fact"
  }
];