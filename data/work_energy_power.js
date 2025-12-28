// work_energy_power.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Scalar Product",
    question: "The scalar product (dot product) of two vectors A and B is given by:",
    options: [
      "A · B = AB sin θ",
      "A · B = AB cos θ",
      "A · B = A + B",
      "A · B = A x B"
    ],
    answer: "A · B = AB cos θ",
    explanation: "The scalar product is defined as the product of magnitudes of the two vectors and the cosine of the angle between them.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Work",
    question: "Work done by a constant force F producing a displacement d is defined as:",
    options: [
      "W = F × d",
      "W = F · d",
      "W = F / d",
      "W = F + d"
    ],
    answer: "W = F · d",
    explanation: "Work is the scalar product of force and displacement vectors: W = F · d = Fd cos θ.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Work",
    question: "If the force and displacement are perpendicular to each other, the work done is:",
    options: [
      "Maximum",
      "Minimum",
      "Zero",
      "Negative"
    ],
    answer: "Zero",
    explanation: "Since cos(90°) = 0, the work done W = Fd cos(90°) is zero.",
    difficulty: "Concept"
  },
  {
    id: 4,
    topic: "Dimensions",
    question: "The dimensional formula of Work is:",
    options: [
      "[MLT⁻¹]",
      "[ML²T⁻²]",
      "[MLT⁻²]",
      "[ML²T⁻¹]"
    ],
    answer: "[ML²T⁻²]",
    explanation: "Work = Force × Displacement = [MLT⁻²] × [L] = [ML²T⁻²].",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "Kinetic Energy",
    question: "The kinetic energy (K) of a body of mass m moving with velocity v is:",
    options: [
      "K = mv",
      "K = mv²",
      "K = (1/2)mv²",
      "K = (1/2)m²v"
    ],
    answer: "K = (1/2)mv²",
    explanation: "Kinetic energy is defined as half the product of mass and the square of velocity.",
    difficulty: "Easy"
  },
  {
    id: 6,
    topic: "Work-Energy Theorem",
    question: "The Work-Energy Theorem states that:",
    options: [
      "Work done = Change in Potential Energy",
      "Work done = Change in Kinetic Energy",
      "Work done = Total Energy",
      "Work done = Power × Time"
    ],
    answer: "Work done = Change in Kinetic Energy",
    explanation: "The change in kinetic energy of a particle is equal to the work done on it by the net force.",
    difficulty: "Concept"
  },
  {
    id: 7,
    topic: "Units",
    question: "Which of the following is NOT a unit of energy?",
    options: [
      "Joule",
      "Erg",
      "Electron volt",
      "Watt"
    ],
    answer: "Watt",
    explanation: "Watt is the unit of Power. Joule, Erg, and Electron volt are units of Energy.",
    difficulty: "Easy"
  },
  {
    id: 8,
    topic: "Variable Force",
    question: "Work done by a variable force F(x) from position x₁ to x₂ is given by:",
    options: [
      "W = F(x₂ - x₁)",
      "W = ∫ F(x) dx from x₁ to x₂",
      "W = dF/dx",
      "W = F(x) × x"
    ],
    answer: "W = ∫ F(x) dx from x₁ to x₂",
    explanation: "For a variable force, work is the integral of force with respect to displacement.",
    difficulty: "Medium"
  },
  {
    id: 9,
    topic: "Potential Energy",
    question: "Gravitational potential energy V(h) of a mass m at height h is:",
    options: [
      "mgh",
      "mg/h",
      "(1/2)mgh",
      "mg²h"
    ],
    answer: "mgh",
    explanation: "Gravitational potential energy is the product of weight (mg) and height (h).",
    difficulty: "Easy"
  },
  {
    id: 10,
    topic: "Potential Energy",
    question: "Potential energy is defined only for:",
    options: [
      "Frictional forces",
      "Conservative forces",
      "Non-conservative forces",
      "All forces"
    ],
    answer: "Conservative forces",
    explanation: "The concept of potential energy is valid only for conservative forces like gravity and spring force.",
    difficulty: "Concept"
  },
  {
    id: 11,
    topic: "Conservation of Energy",
    question: "The principle of conservation of mechanical energy applies when:",
    options: [
      "Only conservative forces act",
      "Friction is present",
      "External forces do work",
      "Energy is dissipated as heat"
    ],
    answer: "Only conservative forces act",
    explanation: "The total mechanical energy is conserved if the forces doing work on the system are conservative.",
    difficulty: "Concept"
  },
  {
    id: 12,
    topic: "Spring Force",
    question: "The potential energy stored in a spring of constant k compressed by x is:",
    options: [
      "U = kx",
      "U = (1/2)kx²",
      "U = kx²",
      "U = (1/2)k²x"
    ],
    answer: "U = (1/2)kx²",
    explanation: "The elastic potential energy of a spring is 1/2 kx².",
    difficulty: "Easy"
  },
  {
    id: 13,
    topic: "Power",
    question: "Power is defined as:",
    options: [
      "Work × Time",
      "Force × Velocity",
      "Work / Time",
      "Force / Velocity"
    ],
    answer: "Work / Time",
    explanation: "Power is the rate at which work is done: P = dW/dt.",
    difficulty: "Easy"
  },
  {
    id: 14,
    topic: "Power Formula",
    question: "Instantaneous power can also be expressed as:",
    options: [
      "P = F · v",
      "P = F × v",
      "P = F / v",
      "P = (1/2)Fv"
    ],
    answer: "P = F · v",
    explanation: "Since W = F·dr, P = dW/dt = F·(dr/dt) = F·v.",
    difficulty: "Medium"
  },
  {
    id: 15,
    topic: "Units",
    question: "1 Horsepower (hp) is approximately equal to:",
    options: [
      "100 W",
      "500 W",
      "746 W",
      "1000 W"
    ],
    answer: "746 W",
    explanation: "1 hp = 746 Watts.",
    difficulty: "Fact"
  },
  {
    id: 16,
    topic: "Collisions",
    question: "In an elastic collision:",
    options: [
      "Only momentum is conserved",
      "Only kinetic energy is conserved",
      "Both momentum and kinetic energy are conserved",
      "Neither is conserved"
    ],
    answer: "Both momentum and kinetic energy are conserved",
    explanation: "In elastic collisions, both momentum and kinetic energy are conserved.",
    difficulty: "Concept"
  },
  {
    id: 17,
    topic: "Collisions",
    question: "In a completely inelastic collision:",
    options: [
      "Objects stick together after collision",
      "Kinetic energy is conserved",
      "Objects bounce back with same speed",
      "Total energy increases"
    ],
    answer: "Objects stick together after collision",
    explanation: "In a completely inelastic collision, the two bodies stick together and move with a common velocity.",
    difficulty: "Concept"
  },
  {
    id: 18,
    topic: "Coefficient of Restitution",
    question: "For a perfectly elastic collision, the coefficient of restitution e is:",
    options: [
      "0",
      "1",
      "0.5",
      "-1"
    ],
    answer: "1",
    explanation: "For elastic collisions, e = 1.",
    difficulty: "Fact"
  },
  {
    id: 19,
    topic: "Work Calculation",
    question: "A force F = (3i + 4j) N acts on a body and displaces it by d = (3i + 4j) m. The work done is:",
    options: [
      "7 J",
      "12 J",
      "25 J",
      "0 J"
    ],
    answer: "25 J",
    explanation: "W = F·d = (3)(3) + (4)(4) = 9 + 16 = 25 J.",
    difficulty: "Medium"
  },
  {
    id: 20,
    topic: "Kinetic Energy",
    question: "Which of the following relations connects kinetic energy (K) and momentum (p)?",
    options: [
      "K = p²/2m",
      "K = p/2m",
      "K = p²m",
      "K = 2p/m"
    ],
    answer: "K = p²/2m",
    explanation: "Since p = mv, K = (1/2)mv² = (mv)²/2m = p²/2m.",
    difficulty: "Medium"
  },
  {
    id: 21,
    topic: "Conservative Force",
    question: "The relation between conservative force F(x) and potential energy V(x) is:",
    options: [
      "F = dV/dx",
      "F = -dV/dx",
      "F = ∫ V dx",
      "F = V × x"
    ],
    answer: "F = -dV/dx",
    explanation: "Force is the negative gradient of potential energy: F = -dV/dx.",
    difficulty: "Medium"
  },
  {
    id: 22,
    topic: "Units",
    question: "1 electron volt (eV) is equal to:",
    options: [
      "1.6 × 10⁻¹⁹ J",
      "3.6 × 10⁶ J",
      "10⁻⁷ J",
      "9.8 J"
    ],
    answer: "1.6 × 10⁻¹⁹ J",
    explanation: "1 eV = 1.6 × 10⁻¹⁹ J.",
    difficulty: "Fact"
  },
  {
    id: 23,
    topic: "Numerical",
    question: "A car of mass 1000 kg is moving at 20 m/s. Its kinetic energy is:",
    options: [
      "20 kJ",
      "200 kJ",
      "400 kJ",
      "100 kJ"
    ],
    answer: "200 kJ",
    explanation: "K = (1/2)mv² = 0.5 * 1000 * 400 = 200,000 J = 200 kJ.",
    difficulty: "Medium"
  },
  {
    id: 24,
    topic: "Concept",
    question: "Does the work done by friction depend on the path?",
    options: [
      "No, it is a conservative force",
      "Yes, it is a non-conservative force",
      "Only for static friction",
      "Only in vacuum"
    ],
    answer: "Yes, it is a non-conservative force",
    explanation: "Work done by friction depends on the path length, making it a non-conservative force.",
    difficulty: "Concept"
  },
  {
    id: 25,
    topic: "Collision",
    question: "In a 1D elastic collision between two identical masses, if one is stationary:",
    options: [
      "They both stop",
      "They stick together",
      "Velocities are exchanged",
      "Both move with half speed"
    ],
    answer: "Velocities are exchanged",
    explanation: "When identical masses collide elastically, they exchange velocities. The moving one stops, the stationary one moves.",
    difficulty: "Concept"
  },
  {
    id: 26,
    topic: "Graph",
    question: "The area under a Force-Displacement graph represents:",
    options: [
      "Power",
      "Work Done",
      "Acceleration",
      "Impulse"
    ],
    answer: "Work Done",
    explanation: "Integral of F dx represents Work.",
    difficulty: "Easy"
  },
  {
    id: 27,
    topic: "Spring",
    question: "If a spring is stretched by x, the restoring force is F = -kx. The 'k' is called:",
    options: [
      "Spring Constant",
      "Force Constant",
      "Stiffness Constant",
      "All of the above"
    ],
    answer: "All of the above",
    explanation: "k is known as the spring constant or force constant.",
    difficulty: "Fact"
  },
  {
    id: 28,
    topic: "Work",
    question: "Work done by centripetal force in circular motion is:",
    options: [
      "Positive",
      "Negative",
      "Zero",
      "Infinite"
    ],
    answer: "Zero",
    explanation: "Force is perpendicular to displacement (velocity vector) at every instant, so Work = 0.",
    difficulty: "Concept"
  },
  {
    id: 29,
    topic: "Units",
    question: "1 kWh (kilowatt-hour) is a unit of:",
    options: [
      "Power",
      "Energy",
      "Force",
      "Time"
    ],
    answer: "Energy",
    explanation: "kWh is a commercial unit of electrical energy. 1 kWh = 3.6 × 10⁶ J.",
    difficulty: "Easy"
  },
  {
    id: 30,
    topic: "Numerical",
    question: "If momentum of a body is doubled, its kinetic energy increases by:",
    options: [
      "2 times",
      "4 times",
      "8 times",
      "Remain same"
    ],
    answer: "4 times",
    explanation: "K = p²/2m. If p becomes 2p, K becomes (2p)²/2m = 4(p²/2m) = 4K.",
    difficulty: "Medium"
  },
  {
    id: 31,
    topic: "Vector",
    question: "Which law is valid for scalar products? A · B = ?",
    options: [
      "B · A",
      "- (B · A)",
      "A × B",
      "0"
    ],
    answer: "B · A",
    explanation: "The scalar product is commutative: A · B = B · A.",
    difficulty: "Easy"
  },
  {
    id: 32,
    topic: "Work Energy",
    question: "A raindrop falls with terminal velocity. The work done by gravity is:",
    options: [
      "Positive",
      "Negative",
      "Zero",
      "Undefined"
    ],
    answer: "Positive",
    explanation: "Gravity acts downwards and displacement is downwards, so angle is 0° and work is positive.",
    difficulty: "Concept"
  },
  {
    id: 33,
    topic: "Work Energy",
    question: "A raindrop falls with terminal velocity. The work done by resistive force is:",
    options: [
      "Positive",
      "Negative",
      "Zero",
      "Undefined"
    ],
    answer: "Negative",
    explanation: "Resistive force acts upwards (opposite to motion), so work is negative.",
    difficulty: "Concept"
  },
  {
    id: 34,
    topic: "Numerical",
    question: "A cyclist comes to a skidding stop in 10 m. If the force of friction is 200 N, work done by the road on the cycle is:",
    options: [
      "2000 J",
      "-2000 J",
      "200 J",
      "-200 J"
    ],
    answer: "-2000 J",
    explanation: "W = Fd cos(180°) = 200 * 10 * (-1) = -2000 J.",
    difficulty: "Medium"
  },
  {
    id: 35,
    topic: "Scalar Product",
    question: "The dot product of two mutually perpendicular vectors is:",
    options: [
      "1",
      "0",
      "-1",
      "Product of magnitudes"
    ],
    answer: "0",
    explanation: "cos(90°) = 0, so A·B = 0.",
    difficulty: "Easy"
  },
  {
    id: 36,
    topic: "Unit Vector",
    question: "i · i = ?",
    options: [
      "0",
      "1",
      "i",
      "i²"
    ],
    answer: "1",
    explanation: "Angle is 0°, cos 0 = 1. Magnitude is 1. So 1*1*1 = 1.",
    difficulty: "Easy"
  },
  {
    id: 37,
    topic: "Unit Vector",
    question: "i · j = ?",
    options: [
      "0",
      "1",
      "k",
      "-1"
    ],
    answer: "0",
    explanation: "They are perpendicular, so dot product is 0.",
    difficulty: "Easy"
  },
  {
    id: 38,
    topic: "Power",
    question: "An elevator carries a load of mass m upwards with velocity v. Power required is:",
    options: [
      "mgv",
      "mg/v",
      "mv²/2",
      "mgv²"
    ],
    answer: "mgv",
    explanation: "Force F = mg. Power P = Fv = mgv.",
    difficulty: "Medium"
  },
  {
    id: 39,
    topic: "Numerical",
    question: "How much work is done in holding a 15 kg suitcase for 15 minutes waiting for a bus?",
    options: [
      "225 J",
      "0 J",
      "2250 J",
      "15 J"
    ],
    answer: "0 J",
    explanation: "Displacement is zero, so Work done = 0.",
    difficulty: "Concept"
  },
  {
    id: 40,
    topic: "Conservation",
    question: "Mechanical energy is the sum of:",
    options: [
      "Kinetic + Potential Energy",
      "Kinetic + Heat Energy",
      "Potential + Chemical Energy",
      "Kinetic + Electric Energy"
    ],
    answer: "Kinetic + Potential Energy",
    explanation: "E = K + V.",
    difficulty: "Easy"
  },
  {
    id: 41,
    topic: "Potential Energy",
    question: "The zero of potential energy:",
    options: [
      "Is fixed at the center of Earth",
      "Is fixed at infinity",
      "Is arbitrary and can be chosen conveniently",
      "Is always at ground level"
    ],
    answer: "Is arbitrary and can be chosen conveniently",
    explanation: "We can choose the reference point where V=0 arbitrarily.",
    difficulty: "Concept"
  },
  {
    id: 42,
    topic: "Equilibrium",
    question: "For stable equilibrium, the potential energy is:",
    options: [
      "Maximum",
      "Minimum",
      "Zero",
      "Constant"
    ],
    answer: "Minimum",
    explanation: "At stable equilibrium, Potential Energy is minimum.",
    difficulty: "Concept"
  },
  {
    id: 43,
    topic: "Equilibrium",
    question: "For unstable equilibrium, the potential energy is:",
    options: [
      "Maximum",
      "Minimum",
      "Zero",
      "Constant"
    ],
    answer: "Maximum",
    explanation: "At unstable equilibrium, Potential Energy is at a local maximum.",
    difficulty: "Concept"
  },
  {
    id: 44,
    topic: "Collisions",
    question: "In inelastic collisions, the energy is dissipated mainly as:",
    options: [
      "Heat and Sound",
      "Light",
      "Potential Energy",
      "Nuclear Energy"
    ],
    answer: "Heat and Sound",
    explanation: "Loss of kinetic energy appears as heat, sound, etc..",
    difficulty: "Easy"
  },
  {
    id: 45,
    topic: "Numerical",
    question: "A spring with k = 500 N/m is compressed by 5 cm. Energy stored is:",
    options: [
      "0.625 J",
      "6.25 J",
      "625 J",
      "12.5 J"
    ],
    answer: "0.625 J",
    explanation: "U = 0.5 * k * x² = 0.5 * 500 * (0.05)² = 250 * 0.0025 = 0.625 J.",
    difficulty: "Medium"
  },
  {
    id: 46,
    topic: "Work Energy Theorem",
    question: "If speed is doubled, work required to stop the object increases by:",
    options: [
      "2 times",
      "4 times",
      "8 times",
      "Remains same"
    ],
    answer: "4 times",
    explanation: "K is proportional to v². If v doubles, K quadruples. So work to stop it (equal to K) quadruples.",
    difficulty: "Medium"
  },
  {
    id: 47,
    topic: "Potential Energy",
    question: "The area under a Force-Extension graph for a spring gives:",
    options: [
      "Work done / Potential Energy",
      "Spring Constant",
      "Power",
      "Impulse"
    ],
    answer: "Work done / Potential Energy",
    explanation: "Area = ∫ F dx = Work done = Potential Energy stored.",
    difficulty: "Easy"
  },
  {
    id: 48,
    topic: "Power",
    question: "A machine gun fires n bullets per second, each of mass m with velocity v. The power delivered is:",
    options: [
      "n m v",
      "n m v²",
      "0.5 n m v²",
      "n² m v"
    ],
    answer: "0.5 n m v²",
    explanation: "Energy per second = n * (1/2)mv² = 0.5nmv².",
    difficulty: "Hard"
  },
  {
    id: 49,
    topic: "Collision",
    question: "Coefficient of restitution 'e' is defined as:",
    options: [
      "Relative velocity of separation / Relative velocity of approach",
      "Relative velocity of approach / Relative velocity of separation",
      "Final Velocity / Initial Velocity",
      "1"
    ],
    answer: "Relative velocity of separation / Relative velocity of approach",
    explanation: "e = |v_sep| / |v_app|.",
    difficulty: "Concept"
  },
  {
    id: 50,
    topic: "Conservation",
    question: "Energy cannot be created or destroyed, only transformed. This is:",
    options: [
      "Newton's First Law",
      "Law of Conservation of Energy",
      "Work Energy Theorem",
      "Hooke's Law"
    ],
    answer: "Law of Conservation of Energy",
    explanation: "Definition of the Law of Conservation of Energy.",
    difficulty: "Easy"
  }
];