// gravitation.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Universal Law of Gravitation",
    question: "Newton's Universal Law of Gravitation states that the force between two point masses is proportional to:",
    options: [
      "Product of their masses",
      "Sum of their masses",
      "Difference of their masses",
      "Square of their masses"
    ],
    answer: "Product of their masses",
    explanation: "F is directly proportional to the product of the masses (m1 * m2).",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Universal Law of Gravitation",
    question: "The gravitational force is inversely proportional to:",
    options: [
      "The distance r",
      "The square of the distance r²",
      "The cube of the distance r³",
      "The square root of distance √r"
    ],
    answer: "The square of the distance r²",
    explanation: "F is inversely proportional to the square of the distance between them (1/r²).",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Gravitational Constant",
    question: "The value of the Universal Gravitational Constant G is approximately:",
    options: [
      "9.8 m/s²",
      "6.67 × 10⁻¹¹ N m²/kg²",
      "3 × 10⁸ m/s",
      "1.6 × 10⁻¹⁹ C"
    ],
    answer: "6.67 × 10⁻¹¹ N m²/kg²",
    explanation: "G = 6.67 × 10⁻¹¹ N m²/kg².",
    difficulty: "Fact"
  },
  {
    id: 4,
    topic: "Dimensions",
    question: "The dimensional formula for G is:",
    options: [
      "[M⁻¹ L³ T⁻²]",
      "[M L³ T⁻²]",
      "[M L² T⁻²]",
      "[M⁰ L⁰ T⁰]"
    ],
    answer: "[M⁻¹ L³ T⁻²]",
    explanation: "From F = GmM/r², G = Fr²/mM. Dimensions = [MLT⁻²][L²]/[M²] = [M⁻¹ L³ T⁻²].",
    difficulty: "Medium"
  },
  {
    id: 5,
    topic: "Kepler's First Law",
    question: "Kepler's First Law (Law of Orbits) states that planets move in:",
    options: [
      "Circular orbits",
      "Elliptical orbits with the Sun at the center",
      "Elliptical orbits with the Sun at one focus",
      "Parabolic paths"
    ],
    answer: "Elliptical orbits with the Sun at one focus",
    explanation: "All planets move in elliptical orbits with the Sun situated at one of the foci.",
    difficulty: "Easy"
  },
  {
    id: 6,
    topic: "Kepler's Second Law",
    question: "Kepler's Second Law (Law of Areas) implies conservation of:",
    options: [
      "Linear Momentum",
      "Angular Momentum",
      "Kinetic Energy",
      "Potential Energy"
    ],
    answer: "Angular Momentum",
    explanation: "The areal velocity is constant, which is a consequence of the law of conservation of angular momentum.",
    difficulty: "Concept"
  },
  {
    id: 7,
    topic: "Kepler's Third Law",
    question: "Kepler's Third Law states the relationship between time period T and semi-major axis a is:",
    options: [
      "T ∝ a",
      "T² ∝ a³",
      "T³ ∝ a²",
      "T ∝ a²"
    ],
    answer: "T² ∝ a³",
    explanation: "The square of the time period is proportional to the cube of the semi-major axis.",
    difficulty: "Easy"
  },
  {
    id: 8,
    topic: "Acceleration due to Gravity",
    question: "Acceleration due to gravity (g) on the surface of Earth is given by:",
    options: [
      "GM/R",
      "GM/R²",
      "GMR",
      "GM²/R"
    ],
    answer: "GM/R²",
    explanation: "g = GM/R² where M is mass of Earth and R is radius.",
    difficulty: "Easy"
  },
  {
    id: 9,
    topic: "Variation of g",
    question: "At a height h above the surface (where h << R), the value of g is approximately:",
    options: [
      "g(1 - h/R)",
      "g(1 - 2h/R)",
      "g(1 + h/R)",
      "g(1 + 2h/R)"
    ],
    answer: "g(1 - 2h/R)",
    explanation: "For small heights, g decreases by factor (1 - 2h/R).",
    difficulty: "Medium"
  },
  {
    id: 10,
    topic: "Variation of g",
    question: "At a depth d below the surface, the value of g is:",
    options: [
      "g(1 - d/R)",
      "g(1 - 2d/R)",
      "g(1 + d/R)",
      "g(1 - d²/R²)"
    ],
    answer: "g(1 - d/R)",
    explanation: "Inside the Earth, gravity decreases linearly with depth: g(d) = g(1 - d/R).",
    difficulty: "Medium"
  },
  {
    id: 11,
    topic: "Variation of g",
    question: "The value of g is maximum at:",
    options: [
      "Equator",
      "Poles",
      "Centre of Earth",
      "It is constant everywhere"
    ],
    answer: "Poles",
    explanation: "g is maximum at the poles because the polar radius is smaller and centrifugal force is zero.",
    difficulty: "Concept"
  },
  {
    id: 12,
    topic: "Centre of Earth",
    question: "The value of acceleration due to gravity at the centre of the Earth is:",
    options: [
      "9.8 m/s²",
      "Infinite",
      "Zero",
      "Minimum but non-zero"
    ],
    answer: "Zero",
    explanation: "At the centre, d=R, so g(1 - R/R) = 0.",
    difficulty: "Concept"
  },
  {
    id: 13,
    topic: "Gravitational Potential Energy",
    question: "The gravitational potential energy V of a mass m at distance r from Earth's centre is:",
    options: [
      "-GMm/r",
      "GMm/r",
      "-GMm/r²",
      "GMm/r²"
    ],
    answer: "-GMm/r",
    explanation: "Potential energy is negative and inversely proportional to distance: V = -GMm/r.",
    difficulty: "Medium"
  },
  {
    id: 14,
    topic: "Potential",
    question: "Gravitational Potential is a:",
    options: [
      "Vector Quantity",
      "Scalar Quantity",
      "Tensor",
      "Force"
    ],
    answer: "Scalar Quantity",
    explanation: "Potential is work done per unit mass, which is a scalar quantity.",
    difficulty: "Easy"
  },
  {
    id: 15,
    topic: "Escape Speed",
    question: "The formula for escape speed from the surface of Earth is:",
    options: [
      "√(gR)",
      "√(2gR)",
      "√(GM/R)",
      "2√(gR)"
    ],
    answer: "√(2gR)",
    explanation: "Escape speed ve = √(2GM/R) = √(2gR).",
    difficulty: "Medium"
  },
  {
    id: 16,
    topic: "Escape Speed",
    question: "The value of escape speed for Earth is approximately:",
    options: [
      "11.2 km/s",
      "8 km/s",
      "11.2 m/s",
      "3 x 10⁸ m/s"
    ],
    answer: "11.2 km/s",
    explanation: "Calculating √(2 * 9.8 * 6.4x10⁶) gives approx 11.2 km/s.",
    difficulty: "Fact"
  },
  {
    id: 17,
    topic: "Escape Speed",
    question: "Does escape speed depend on the mass of the body being projected?",
    options: [
      "Yes",
      "No",
      "Only for heavy bodies",
      "Only for light bodies"
    ],
    answer: "No",
    explanation: "The formula √(2GM/R) depends on the mass of the planet (M), not the object (m).",
    difficulty: "Concept"
  },
  {
    id: 18,
    topic: "Orbital Speed",
    question: "The orbital speed of a satellite very close to Earth's surface is:",
    options: [
      "√(gR)",
      "√(2gR)",
      "GM/R",
      "√(GM/2R)"
    ],
    answer: "√(gR)",
    explanation: "Orbital speed vo = √(GM/R) = √(gR).",
    difficulty: "Medium"
  },
  {
    id: 19,
    topic: "Orbital Speed",
    question: "The relationship between escape speed (ve) and orbital speed (vo) near surface is:",
    options: [
      "ve = vo",
      "ve = √2 vo",
      "ve = 2 vo",
      "vo = √2 ve"
    ],
    answer: "ve = √2 vo",
    explanation: "Since ve = √(2gR) and vo = √(gR), then ve = √2 * vo.",
    difficulty: "Medium"
  },
  {
    id: 20,
    topic: "Period of Satellite",
    question: "The time period of a satellite orbiting close to Earth is approximately:",
    options: [
      "24 hours",
      "84 minutes",
      "365 days",
      "27.3 days"
    ],
    answer: "84 minutes",
    explanation: "T = 2π√(R/g) ≈ 84.6 minutes.",
    difficulty: "Fact"
  },
  {
    id: 21,
    topic: "Geostationary Satellite",
    question: "What is the time period of a geostationary satellite?",
    options: [
      "12 hours",
      "24 hours",
      "48 hours",
      "84 minutes"
    ],
    answer: "24 hours",
    explanation: "A geostationary satellite must have the same period as Earth's rotation, i.e., 24 hours.",
    difficulty: "Easy"
  },
  {
    id: 22,
    topic: "Geostationary Satellite",
    question: "The height of a geostationary satellite from Earth's surface is approx:",
    options: [
      "3600 km",
      "36,000 km",
      "6400 km",
      "Infinity"
    ],
    answer: "36,000 km",
    explanation: "Calculated using Kepler's law for T=24h, h ≈ 35,800 km.",
    difficulty: "Fact"
  },
  {
    id: 23,
    topic: "Total Energy",
    question: "The total mechanical energy of an orbiting satellite is:",
    options: [
      "Positive",
      "Negative",
      "Zero",
      "Undefined"
    ],
    answer: "Negative",
    explanation: "Total Energy = KE + PE. Since PE is larger in magnitude and negative, total energy is negative (bound state).",
    difficulty: "Concept"
  },
  {
    id: 24,
    topic: "Total Energy",
    question: "If E is total energy, K is kinetic, and V is potential, the relation for a circular orbit is:",
    options: [
      "E = -K = V/2",
      "E = K = -V/2",
      "E = 2K = V",
      "E = K + V = 0"
    ],
    answer: "E = -K = V/2",
    explanation: "K = GMm/2r, V = -GMm/r, E = -GMm/2r. Thus E = -K and E = V/2.",
    difficulty: "Hard"
  },
  {
    id: 25,
    topic: "Weightlessness",
    question: "An astronaut in a satellite feels weightless because:",
    options: [
      "There is no gravity in space",
      "The normal reaction force is zero",
      "The satellite is falling freely towards Earth",
      "Both B and C"
    ],
    answer: "Both B and C",
    explanation: "The satellite and astronaut are in a state of free fall, so the normal force between them is zero.",
    difficulty: "Concept"
  },
  {
    id: 26,
    topic: "Gravitational Shielding",
    question: "Is it possible to shield a body from gravitational force?",
    options: [
      "Yes, using lead",
      "Yes, using vacuum",
      "No",
      "Yes, using magnetic fields"
    ],
    answer: "No",
    explanation: "Gravitational force is independent of the intervening medium and cannot be shielded.",
    difficulty: "Concept"
  },
  {
    id: 27,
    topic: "Numerical",
    question: "If the mass of Earth is doubled and radius is halved, g becomes:",
    options: [
      "2 times",
      "4 times",
      "8 times",
      "Same"
    ],
    answer: "8 times",
    explanation: "g' = G(2M)/(R/2)² = 2GM / (R²/4) = 8 (GM/R²) = 8g.",
    difficulty: "Medium"
  },
  {
    id: 28,
    topic: "Numerical",
    question: "Calculate the force between two 1 kg masses separated by 1 m.",
    options: [
      "1 N",
      "9.8 N",
      "6.67 x 10⁻¹¹ N",
      "Zero"
    ],
    answer: "6.67 x 10⁻¹¹ N",
    explanation: "F = G(1)(1)/1² = G = 6.67 x 10⁻¹¹ N.",
    difficulty: "Easy"
  },
  {
    id: 29,
    topic: "Polar Satellite",
    question: "Polar satellites are mainly used for:",
    options: [
      "Telecommunication",
      "Remote Sensing and Spywork",
      "GPS only",
      "Weather forecasting only"
    ],
    answer: "Remote Sensing and Spywork",
    explanation: "Polar satellites orbit at lower altitudes and cover the entire globe, making them ideal for remote sensing.",
    difficulty: "Fact"
  },
  {
    id: 30,
    topic: "Kepler's Law",
    question: "The areal velocity of a planet around the Sun is:",
    options: [
      "Constant",
      "Increasing",
      "Decreasing",
      "Zero"
    ],
    answer: "Constant",
    explanation: "Kepler's Second Law states that the areal velocity dA/dt is constant.",
    difficulty: "Easy"
  },
  {
    id: 31,
    topic: "Formula",
    question: "The formula for areal velocity is:",
    options: [
      "dA/dt = L / 2m",
      "dA/dt = L / m",
      "dA/dt = Lm",
      "dA/dt = 2L / m"
    ],
    answer: "dA/dt = L / 2m",
    explanation: "Areal velocity is related to angular momentum L by dA/dt = L/2m.",
    difficulty: "Medium"
  },
  {
    id: 32,
    topic: "Inertial Mass",
    question: "Mass measured by F = ma is called:",
    options: [
      "Gravitational Mass",
      "Inertial Mass",
      "Weight",
      "Relative Mass"
    ],
    answer: "Inertial Mass",
    explanation: "Inertial mass is the measure of resistance to acceleration.",
    difficulty: "Concept"
  },
  {
    id: 33,
    topic: "Gravitational Mass",
    question: "Mass measured by W = mg is called:",
    options: [
      "Inertial Mass",
      "Gravitational Mass",
      "Atomic Mass",
      "Reduced Mass"
    ],
    answer: "Gravitational Mass",
    explanation: "Gravitational mass is determined by the gravitational force experienced.",
    difficulty: "Concept"
  },
  {
    id: 34,
    topic: "Equivalence Principle",
    question: "The principle that Inertial Mass and Gravitational Mass are equivalent is known as:",
    options: [
      "Principle of Relativity",
      "Principle of Equivalence",
      "Newton's Law",
      "Kepler's Principle"
    ],
    answer: "Principle of Equivalence",
    explanation: "Experiments show that inertial and gravitational masses are identical.",
    difficulty: "Fact"
  },
  {
    id: 35,
    topic: "Shell Theorem",
    question: "The gravitational force exerted by a spherical shell on a particle inside it is:",
    options: [
      "Zero",
      "Infinite",
      "Proportional to r",
      "Proportional to 1/r²"
    ],
    answer: "Zero",
    explanation: "The net gravitational force inside a uniform spherical shell is zero.",
    difficulty: "Concept"
  },
  {
    id: 36,
    topic: "Shell Theorem",
    question: "For a point outside a uniform spherical shell, the shell behaves as if:",
    options: [
      "Its mass is zero",
      "Its mass is concentrated at the center",
      "Its mass is distributed on the surface",
      "It is a ring"
    ],
    answer: "Its mass is concentrated at the center",
    explanation: "For outside points, a shell acts like a point mass at its center.",
    difficulty: "Concept"
  },
  {
    id: 37,
    topic: "Numerical",
    question: "At what height is g reduced to g/4?",
    options: [
      "R",
      "R/2",
      "2R",
      "4R"
    ],
    answer: "R",
    explanation: "g' = g / (1 + h/R)². For g/4, (1 + h/R)² = 4 => 1 + h/R = 2 => h = R.",
    difficulty: "Medium"
  },
  {
    id: 38,
    topic: "Numerical",
    question: "At what depth is g reduced to g/2?",
    options: [
      "R/2",
      "R/4",
      "R",
      "2R"
    ],
    answer: "R/2",
    explanation: "g' = g(1 - d/R). For g/2, 1/2 = 1 - d/R => d/R = 1/2 => d = R/2.",
    difficulty: "Medium"
  },
  {
    id: 39,
    topic: "Force",
    question: "Gravitational force is:",
    options: [
      "Repulsive only",
      "Attractive only",
      "Both attractive and repulsive",
      "Short range"
    ],
    answer: "Attractive only",
    explanation: "Gravity is always an attractive force.",
    difficulty: "Easy"
  },
  {
    id: 40,
    topic: "Force",
    question: "Gravitational force is a:",
    options: [
      "Conservative force",
      "Non-conservative force",
      "Contact force",
      "Frictional force"
    ],
    answer: "Conservative force",
    explanation: "Work done by gravity depends only on initial and final positions, so it is conservative.",
    difficulty: "Concept"
  },
  {
    id: 41,
    topic: "Kepler's Laws",
    question: "Planets move faster when they are:",
    options: [
      "Closer to the Sun (Perihelion)",
      "Farther from the Sun (Aphelion)",
      "At uniform speed everywhere",
      "Stationary"
    ],
    answer: "Closer to the Sun (Perihelion)",
    explanation: "To conserve angular momentum (L=mvr), if r decreases, v must increase.",
    difficulty: "Concept"
  },
  {
    id: 42,
    topic: "Numerical",
    question: "Two spheres of mass m and M are separated by distance d. The gravitational potential energy is:",
    options: [
      "-GmM/d",
      "-GmM/d²",
      "GmM/d",
      "Zero"
    ],
    answer: "-GmM/d",
    explanation: "Formula for Potential Energy U = -GmM/r.",
    difficulty: "Easy"
  },
  {
    id: 43,
    topic: "Binding Energy",
    question: "The energy required to remove a satellite from its orbit to infinity is called:",
    options: [
      "Kinetic Energy",
      "Binding Energy",
      "Potential Energy",
      "Thermal Energy"
    ],
    answer: "Binding Energy",
    explanation: "Binding energy is the negative of the total energy (-E).",
    difficulty: "Easy"
  },
  {
    id: 44,
    topic: "Superposition",
    question: "The principle of superposition is valid for:",
    options: [
      "Gravitational forces",
      "Gravitational potentials",
      "Both",
      "Neither"
    ],
    answer: "Both",
    explanation: "Gravitational forces and potentials add vectorially and algebraically respectively.",
    difficulty: "Concept"
  },
  {
    id: 45,
    topic: "Satellite",
    question: "A geostationary satellite orbits in the:",
    options: [
      "Equatorial plane",
      "Polar plane",
      "Any plane passing through center",
      "Inclined plane 45 deg"
    ],
    answer: "Equatorial plane",
    explanation: "It must be in the equatorial plane to remain stationary relative to Earth.",
    difficulty: "Fact"
  },
  {
    id: 46,
    topic: "Constant",
    question: "Which quantity remains constant for a planet orbiting the Sun?",
    options: [
      "Kinetic Energy",
      "Potential Energy",
      "Angular Momentum",
      "Linear Velocity"
    ],
    answer: "Angular Momentum",
    explanation: "Torque by central force (gravity) is zero, so Angular Momentum is conserved.",
    difficulty: "Concept"
  },
  {
    id: 47,
    topic: "Black Hole",
    question: "A body whose escape velocity exceeds the speed of light is called a:",
    options: [
      "Neutron Star",
      "White Dwarf",
      "Black Hole",
      "Supernova"
    ],
    answer: "Black Hole",
    explanation: "If ve > c, nothing, not even light, can escape.",
    difficulty: "Fact"
  },
  {
    id: 48,
    topic: "Potential",
    question: "The gravitational potential at infinity is taken as:",
    options: [
      "Zero",
      "Infinite",
      "100 J",
      "-1"
    ],
    answer: "Zero",
    explanation: "By convention, potential at infinity is zero.",
    difficulty: "Fact"
  },
  {
    id: 49,
    topic: "Gravity",
    question: "Weakest of the four fundamental forces is:",
    options: [
      "Electromagnetic Force",
      "Strong Nuclear Force",
      "Weak Nuclear Force",
      "Gravitational Force"
    ],
    answer: "Gravitational Force",
    explanation: "Gravity is the weakest force but dominates at large scales.",
    difficulty: "Fact"
  },
  {
    id: 50,
    topic: "Numerical",
    question: "If the distance between Earth and Sun were doubled, the year would be:",
    options: [
      "2 times longer",
      "4 times longer",
      "√8 (approx 2.8) times longer",
      "Same"
    ],
    answer: "√8 (approx 2.8) times longer",
    explanation: "T² ∝ R³. If R becomes 2R, T² becomes 8T². T becomes √8 times.",
    difficulty: "Medium"
  }
];