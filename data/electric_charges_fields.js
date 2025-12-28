// electric_charges_fields.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Electric Charge",
    question: "Quantization of charge implies that charge 'q' is given by:",
    options: [
      "q = ne",
      "q = n/e",
      "q = e/n",
      "q = n + e"
    ],
    answer: "q = ne",
    explanation: "Charge exists in discrete packets, integral multiples of the elementary charge e.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Coulomb's Law",
    question: "Coulomb's Law for force between two point charges is:",
    options: [
      "F = k q1 q2 / r",
      "F = k q1 q2 / r²",
      "F = k q1 / r²",
      "F = k (q1 + q2) / r²"
    ],
    answer: "F = k q1 q2 / r²",
    explanation: "The force is proportional to the product of charges and inversely proportional to the square of the distance.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Constants",
    question: "The value of k = 1/(4πε₀) in SI units is approx:",
    options: [
      "9 × 10⁹ N m²/C²",
      "8.85 × 10⁻¹² N m²/C²",
      "1.6 × 10⁻¹⁹ N m²/C²",
      "3 × 10⁸ N m²/C²"
    ],
    answer: "9 × 10⁹ N m²/C²",
    explanation: "Standard value of Coulomb constant.",
    difficulty: "Fact"
  },
  {
    id: 4,
    topic: "Electric Field",
    question: "Electric Field E at a distance r from a point charge q is:",
    options: [
      "E = k q / r",
      "E = k q / r²",
      "E = k q² / r",
      "E = k q / r³"
    ],
    answer: "E = k q / r²",
    explanation: "Electric field is Force per unit charge: E = F/q = kq/r².",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "Electric Dipole",
    question: "Electric Dipole Moment p is defined as:",
    options: [
      "p = q × 2a",
      "p = q / 2a",
      "p = q² × 2a",
      "p = 2q / a"
    ],
    answer: "p = q × 2a",
    explanation: "Dipole moment is the product of magnitude of one charge and the distance between them (2a).",
    difficulty: "Easy"
  },
  {
    id: 6,
    topic: "Dipole Field",
    question: "The electric field on the axial line of a short dipole falls off as:",
    options: [
      "1/r",
      "1/r²",
      "1/r³",
      "1/r⁴"
    ],
    answer: "1/r³",
    explanation: "For r >> a, E_axial = 2kp/r³.",
    difficulty: "Medium"
  },
  {
    id: 7,
    topic: "Dipole Field",
    question: "The electric field on the equatorial line of a short dipole falls off as:",
    options: [
      "1/r",
      "1/r²",
      "1/r³",
      "1/r⁴"
    ],
    answer: "1/r³",
    explanation: "For r >> a, E_equatorial = kp/r³.",
    difficulty: "Medium"
  },
  {
    id: 8,
    topic: "Torque on Dipole",
    question: "A dipole p in a uniform electric field E experiences a torque τ:",
    options: [
      "τ = p . E",
      "τ = p × E",
      "τ = pE",
      "τ = E / p"
    ],
    answer: "τ = p × E",
    explanation: "The torque tends to align the dipole with the field: τ = p × E = pE sinθ.",
    difficulty: "Medium"
  },
  {
    id: 9,
    topic: "Electric Flux",
    question: "Electric flux φ through a surface A is:",
    options: [
      "φ = E × A",
      "φ = E . A",
      "φ = E / A",
      "φ = q / A"
    ],
    answer: "φ = E . A",
    explanation: "Flux is the dot product of Electric field and Area vector: φ = EA cosθ.",
    difficulty: "Easy"
  },
  {
    id: 10,
    topic: "Gauss's Law",
    question: "Gauss's Law states that the total flux through a closed surface is:",
    options: [
      "q / ε₀",
      "q ε₀",
      "q / 4πε₀",
      "Zero"
    ],
    answer: "q / ε₀",
    explanation: "Total flux = (Enclosed Charge) / ε₀.",
    difficulty: "Easy"
  },
  {
    id: 11,
    topic: "Field of Wire",
    question: "Electric field due to an infinitely long straight wire of linear charge density λ is:",
    options: [
      "λ / (2πε₀r)",
      "λ / (4πε₀r)",
      "λ / (2πε₀r²)",
      "λ / (ε₀r)"
    ],
    answer: "λ / (2πε₀r)",
    explanation: "Using Gauss's law, E = λ/(2πε₀r).",
    difficulty: "Medium"
  },
  {
    id: 12,
    topic: "Field of Sheet",
    question: "Electric field due to an infinite plane sheet of charge density σ is:",
    options: [
      "σ / ε₀",
      "σ / 2ε₀",
      "σ / 4ε₀",
      "σ / r"
    ],
    answer: "σ / 2ε₀",
    explanation: "For a single sheet, E = σ / 2ε₀. It is independent of distance.",
    difficulty: "Medium"
  },
  {
    id: 13,
    topic: "Field of Shell",
    question: "Electric field inside a uniformly charged spherical shell is:",
    options: [
      "Zero",
      "kq / r²",
      "Infinite",
      "Proportional to r"
    ],
    answer: "Zero",
    explanation: "Inside a shell, no charge is enclosed, so by Gauss's law E = 0.",
    difficulty: "Easy"
  },
  {
    id: 14,
    topic: "Field of Shell",
    question: "Electric field outside a spherical shell behaves as if:",
    options: [
      "All charge is at the center",
      "Charge is zero",
      "Charge is distributed on a ring",
      "Field is uniform"
    ],
    answer: "All charge is at the center",
    explanation: "For r > R, E = kq/r², same as point charge at center.",
    difficulty: "Concept"
  },
  {
    id: 15,
    topic: "Unit",
    question: "The SI unit of Electric Field is:",
    options: [
      "Newton (N)",
      "Coulomb (C)",
      "Newton per Coulomb (N/C)",
      "Joule (J)"
    ],
    answer: "Newton per Coulomb (N/C)",
    explanation: "E = F/q, so units are N/C (or V/m).",
    difficulty: "Easy"
  },
  {
    id: 16,
    topic: "Unit",
    question: "The SI unit of Electric Flux is:",
    options: [
      "N C⁻¹ m²",
      "N C m",
      "V / m",
      "N / m"
    ],
    answer: "N C⁻¹ m²",
    explanation: "Flux = E A = (N/C) * m².",
    difficulty: "Medium"
  },
  {
    id: 17,
    topic: "Properties",
    question: "Electric field lines:",
    options: [
      "Form closed loops",
      "Never cross each other",
      "Start from negative and end on positive",
      "Are always parallel"
    ],
    answer: "Never cross each other",
    explanation: "If they crossed, there would be two directions of field at one point, which is impossible.",
    difficulty: "Concept"
  },
  {
    id: 18,
    topic: "Properties",
    question: "Electrostatic field lines start from:",
    options: [
      "Positive charge and end at Infinity/Negative charge",
      "Negative charge and end at Positive charge",
      "Infinity and end at Positive charge",
      "Anywhere"
    ],
    answer: "Positive charge and end at Infinity/Negative charge",
    explanation: "Lines originate from positive charges and terminate on negative charges.",
    difficulty: "Easy"
  },
  {
    id: 19,
    topic: "Numerical",
    question: "Force between two charges is F. If distance is doubled, force becomes:",
    options: [
      "F/2",
      "F/4",
      "2F",
      "4F"
    ],
    answer: "F/4",
    explanation: "F ∝ 1/r². If r -> 2r, F -> F/4.",
    difficulty: "Easy"
  },
  {
    id: 20,
    topic: "Numerical",
    question: "Charge q is placed at center of cube. Flux through one face is:",
    options: [
      "q / ε₀",
      "q / 6ε₀",
      "q / 4ε₀",
      "Zero"
    ],
    answer: "q / 6ε₀",
    explanation: "Total flux is q/ε₀. By symmetry, flux through one of 6 faces is 1/6th.",
    difficulty: "Medium"
  },
  {
    id: 21,
    topic: "Dipole",
    question: "The net force on a dipole in a uniform electric field is:",
    options: [
      "Zero",
      "pE",
      "Depends on orientation",
      "Infinite"
    ],
    answer: "Zero",
    explanation: "Forces +qE and -qE cancel out. Net force is zero (though torque exists).",
    difficulty: "Concept"
  },
  {
    id: 22,
    topic: "Dipole",
    question: "In a non-uniform electric field, a dipole experiences:",
    options: [
      "Only a force",
      "Only a torque",
      "Both a force and a torque",
      "Neither"
    ],
    answer: "Both a force and a torque",
    explanation: "Since E is different at +q and -q, forces don't cancel. Torque tries to align it.",
    difficulty: "Concept"
  },
  {
    id: 23,
    topic: "Numerical",
    question: "Calculate the force between 2C and 3C separated by 1m in vacuum. (k=9x10^9)",
    options: [
      "5.4 x 10¹⁰ N",
      "6 x 10⁹ N",
      "54 x 10⁹ N",
      "1.5 x 10⁹ N"
    ],
    answer: "5.4 x 10¹⁰ N",
    explanation: "F = 9x10^9 * 2 * 3 / 1² = 54x10^9 = 5.4 x 10¹⁰ N.",
    difficulty: "Medium"
  },
  {
    id: 24,
    topic: "Permittivity",
    question: "Relative permittivity (Dielectric constant) K is:",
    options: [
      "ε / ε₀",
      "ε₀ / ε",
      "ε * ε₀",
      "ε - ε₀"
    ],
    answer: "ε / ε₀",
    explanation: "K = εr = ε / ε₀. It is the ratio of permittivity of medium to free space.",
    difficulty: "Easy"
  },
  {
    id: 25,
    topic: "Force in Medium",
    question: "If force in vacuum is F₀, force in a medium of dielectric constant K is:",
    options: [
      "F₀ K",
      "F₀ / K",
      "F₀",
      "F₀ K²"
    ],
    answer: "F₀ / K",
    explanation: "The force decreases by a factor K in a medium.",
    difficulty: "Medium"
  },
  {
    id: 26,
    topic: "Induction",
    question: "Charging by induction involves:",
    options: [
      "Physical contact",
      "No physical contact",
      "Friction",
      "Heating"
    ],
    answer: "No physical contact",
    explanation: "Induction charges an object without touching it with the charged body.",
    difficulty: "Concept"
  },
  {
    id: 27,
    topic: "Conductors",
    question: "Inside a charged conductor in electrostatic equilibrium, the electric field is:",
    options: [
      "Maximum",
      "Zero",
      "Uniform non-zero",
      "Depends on shape"
    ],
    answer: "Zero",
    explanation: "Charges reside on surface; field inside is zero to prevent current flow.",
    difficulty: "Concept"
  },
  {
    id: 28,
    topic: "Surface Charge",
    question: "Electric field just outside a charged conductor is:",
    options: [
      "σ / ε₀",
      "σ / 2ε₀",
      "Zero",
      "σ / 4ε₀"
    ],
    answer: "σ / ε₀",
    explanation: "For a conductor, field is perpendicular to surface with magnitude σ/ε₀.",
    difficulty: "Medium"
  },
  {
    id: 29,
    topic: "Continuity",
    question: "Electric field lines are continuous curves without breaks except at:",
    options: [
      "Neutral points",
      "Charges",
      "Dipoles",
      "Infinity"
    ],
    answer: "Charges",
    explanation: "They start/end at charges. In charge-free regions, they are continuous.",
    difficulty: "Concept"
  },
  {
    id: 30,
    topic: "Numerical",
    question: "Flux through a surface of area 10m² in field E=20 N/C perpendicular to it is:",
    options: [
      "200 Nm²/C",
      "2 Nm²/C",
      "0.5 Nm²/C",
      "20 Nm²/C"
    ],
    answer: "200 Nm²/C",
    explanation: "φ = EA = 20 * 10 = 200.",
    difficulty: "Easy"
  },
  {
    id: 31,
    topic: "Vector Form",
    question: "Force on q2 due to q1 at position vectors r2 and r1 is proportional to:",
    options: [
      "(r2 - r1) / |r2 - r1|³",
      "(r2 - r1) / |r2 - r1|²",
      "|r2 - r1|",
      "r1 - r2"
    ],
    answer: "(r2 - r1) / |r2 - r1|³",
    explanation: "Vector form involves unit vector = vec(r)/r. So F ∝ vec(r)/r³.",
    difficulty: "Hard"
  },
  {
    id: 32,
    topic: "Equilibrium",
    question: "Three equal charges q at vertices of equilateral triangle. Force on centroid charge Q is:",
    options: [
      "Zero",
      "3F",
      "F",
      "Infinite"
    ],
    answer: "Zero",
    explanation: "By symmetry, forces cancel out.",
    difficulty: "Medium"
  },
  {
    id: 33,
    topic: "Dipole Field",
    question: "The angle between dipole moment p and equatorial field E is:",
    options: [
      "0°",
      "90°",
      "180°",
      "45°"
    ],
    answer: "180°",
    explanation: "Equatorial field is antiparallel to the dipole moment.",
    difficulty: "Medium"
  },
  {
    id: 34,
    topic: "Dipole Field",
    question: "The angle between dipole moment p and axial field E is:",
    options: [
      "0°",
      "90°",
      "180°",
      "360°"
    ],
    answer: "0°",
    explanation: "Axial field is parallel to the dipole moment.",
    difficulty: "Medium"
  },
  {
    id: 35,
    topic: "Superposition",
    question: "Electric field obeys superposition principle. This means net field is:",
    options: [
      "Vector sum of individual fields",
      "Scalar sum",
      "Product of fields",
      "Maximum of fields"
    ],
    answer: "Vector sum of individual fields",
    explanation: "E_net = E1 + E2 + ... (vectorially).",
    difficulty: "Easy"
  },
  {
    id: 36,
    topic: "Gold Leaf Electroscope",
    question: "A Gold Leaf Electroscope is used to:",
    options: [
      "Measure current",
      "Detect presence of charge",
      "Measure potential",
      "Measure resistance"
    ],
    answer: "Detect presence of charge",
    explanation: "Divergence of leaves indicates charge.",
    difficulty: "Easy"
  },
  {
    id: 37,
    topic: "Quantization",
    question: "The minimum possible charge on an object is:",
    options: [
      "1 C",
      "1.6 × 10⁻¹⁹ C",
      "1.6 × 10⁻¹⁹ C (magnitude)",
      "Zero"
    ],
    answer: "1.6 × 10⁻¹⁹ C (magnitude)",
    explanation: "Charge of an electron/proton (e) is the fundamental unit.",
    difficulty: "Easy"
  },
  {
    id: 38,
    topic: "Charge Density",
    question: "Surface charge density σ is defined as:",
    options: [
      "Charge / Length",
      "Charge / Area",
      "Charge / Volume",
      "Charge × Area"
    ],
    answer: "Charge / Area",
    explanation: "σ = q/A. Units C/m².",
    difficulty: "Easy"
  },
  {
    id: 39,
    topic: "Charge Density",
    question: "Linear charge density λ is:",
    options: [
      "q/L",
      "q/A",
      "q/V",
      "qL"
    ],
    answer: "q/L",
    explanation: "λ = charge per unit length.",
    difficulty: "Easy"
  },
  {
    id: 40,
    topic: "Charge Density",
    question: "Volume charge density ρ is:",
    options: [
      "q/L",
      "q/A",
      "q/V",
      "qV"
    ],
    answer: "q/V",
    explanation: "ρ = charge per unit volume.",
    difficulty: "Easy"
  },
  {
    id: 41,
    topic: "Gauss Law",
    question: "Gaussian surface for a point charge is usually:",
    options: [
      "Cube",
      "Sphere",
      "Cylinder",
      "Plane"
    ],
    answer: "Sphere",
    explanation: "Spherical symmetry matches the field of a point charge.",
    difficulty: "Easy"
  },
  {
    id: 42,
    topic: "Gauss Law",
    question: "Gaussian surface for an infinite line charge is:",
    options: [
      "Sphere",
      "Cylinder",
      "Cube",
      "Disk"
    ],
    answer: "Cylinder",
    explanation: "Cylindrical symmetry matches the field of a line charge.",
    difficulty: "Easy"
  },
  {
    id: 43,
    topic: "Numerical",
    question: "An electric dipole of moment 4 Cm is at 30° to a field 2 N/C. Torque is:",
    options: [
      "4 Nm",
      "8 Nm",
      "2 Nm",
      "4√3 Nm"
    ],
    answer: "4 Nm",
    explanation: "τ = pE sinθ = 4 * 2 * sin(30) = 8 * 0.5 = 4 Nm.",
    difficulty: "Medium"
  },
  {
    id: 44,
    topic: "Conservative Field",
    question: "Electrostatic field is conservative. This means work done in moving a charge:",
    options: [
      "Depends on path",
      "Is independent of path",
      "Is always zero",
      "Is infinite"
    ],
    answer: "Is independent of path",
    explanation: "Work done depends only on initial and final positions.",
    difficulty: "Concept"
  },
  {
    id: 45,
    topic: "Stable Equilibrium",
    question: "A dipole is in stable equilibrium when:",
    options: [
      "p is parallel to E (θ=0)",
      "p is antiparallel to E (θ=180)",
      "p is perpendicular to E",
      "Never"
    ],
    answer: "p is parallel to E (θ=0)",
    explanation: "At θ=0, torque is zero and PE is minimum (-pE).",
    difficulty: "Concept"
  },
  {
    id: 46,
    topic: "Unstable Equilibrium",
    question: "A dipole is in unstable equilibrium when:",
    options: [
      "θ = 0",
      "θ = 180°",
      "θ = 90°",
      "θ = 45°"
    ],
    answer: "θ = 180°",
    explanation: "At θ=180, torque is zero but PE is maximum (+pE).",
    difficulty: "Concept"
  },
  {
    id: 47,
    topic: "Conservation",
    question: "Law of conservation of charge means:",
    options: [
      "Charge can be created",
      "Charge can be destroyed",
      "Total charge of an isolated system remains constant",
      "Charges are always positive"
    ],
    answer: "Total charge of an isolated system remains constant",
    explanation: "Charge cannot be created or destroyed, only transferred.",
    difficulty: "Easy"
  },
  {
    id: 48,
    topic: "Field Lines",
    question: "Electric field lines are closer together where:",
    options: [
      "Field is strong",
      "Field is weak",
      "Field is zero",
      "Potential is zero"
    ],
    answer: "Field is strong",
    explanation: "Density of field lines represents the magnitude of the field.",
    difficulty: "Easy"
  },
  {
    id: 49,
    topic: "Comparison",
    question: "Ratio of electric force to gravitational force between two electrons is approx:",
    options: [
      "10^42",
      "1",
      "10^-39",
      "10^9"
    ],
    answer: "10^42",
    explanation: "Electric force is vastly stronger than gravity at atomic scales.",
    difficulty: "Fact"
  },
  {
    id: 50,
    topic: "Gauss Law",
    question: "If net flux through a closed surface is zero, it implies:",
    options: [
      "No charge inside",
      "Net charge inside is zero",
      "Field is zero everywhere",
      "Surface is flat"
    ],
    answer: "Net charge inside is zero",
    explanation: "Flux = q_net/ε₀. If Flux=0, then q_net=0. (Could be no charge or equal + and -).",
    difficulty: "Medium"
  }
];