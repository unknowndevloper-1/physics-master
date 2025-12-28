// laws_of_motion.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Newton's First Law",
    question: "Which property of a body resists a change in its state of rest or uniform motion?",
    options: [
      "Momentum",
      "Inertia",
      "Impulse",
      "Velocity"
    ],
    answer: "Inertia",
    explanation: "Inertia is the property of a body to resist changes to its state of rest or uniform motion.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Inertia",
    question: "Which of the following has the highest inertia?",
    options: [
      "A cricket ball",
      "A bicycle",
      "A truck",
      "A car"
    ],
    answer: "A truck",
    explanation: "Inertia is a measure of mass. The heaviest object (truck) has the highest inertia.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Momentum",
    question: "Momentum (p) is defined as the product of:",
    options: [
      "Mass and Acceleration",
      "Mass and Velocity",
      "Force and Time",
      "Mass and Time"
    ],
    answer: "Mass and Velocity",
    explanation: "Momentum p = mv.",
    difficulty: "Easy"
  },
  {
    id: 4,
    topic: "Newton's Second Law",
    question: "The rate of change of momentum is directly proportional to:",
    options: [
      "Displacement",
      "Applied Force",
      "Velocity",
      "Inertia"
    ],
    answer: "Applied Force",
    explanation: "Newton's Second Law states that F = dp/dt.",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "Formulas",
    question: "What is the mathematical expression for Newton's Second Law?",
    options: [
      "F = mv",
      "F = ma",
      "F = m/a",
      "F = 1/2 mv²"
    ],
    answer: "F = ma",
    explanation: "Force equals mass times acceleration (assuming constant mass).",
    difficulty: "Easy"
  },
  {
    id: 6,
    topic: "Impulse",
    question: "Impulse is defined as:",
    options: [
      "Force × Velocity",
      "Force × Displacement",
      "Force × Time",
      "Mass × Acceleration"
    ],
    answer: "Force × Time",
    explanation: "Impulse = Force × time duration = Change in momentum.",
    difficulty: "Easy"
  },
  {
    id: 7,
    topic: "Newton's Third Law",
    question: "Action and reaction forces:",
    options: [
      "Act on the same body",
      "Act on different bodies",
      "Cancel each other out always",
      "Are not simultaneous"
    ],
    answer: "Act on different bodies",
    explanation: "Action and reaction forces always act on different bodies and hence do not cancel each other out in a single-body free body diagram.",
    difficulty: "Concept"
  },
  {
    id: 8,
    topic: "Conservation of Momentum",
    question: "In an isolated system (no external force), the total momentum:",
    options: [
      "Increases",
      "Decreases",
      "Remains Conserved",
      "Becomes zero"
    ],
    answer: "Remains Conserved",
    explanation: "The law of conservation of momentum states that total momentum remains constant if no external force acts.",
    difficulty: "Concept"
  },
  {
    id: 9,
    topic: "Equilibrium",
    question: "A particle is in equilibrium if:",
    options: [
      "It is moving with constant acceleration",
      "The net external force on it is zero",
      "It is moving in a circle",
      "It is at rest only"
    ],
    answer: "The net external force on it is zero",
    explanation: "Equilibrium implies zero net external force, meaning it is either at rest or moving with uniform velocity.",
    difficulty: "Concept"
  },
  {
    id: 10,
    topic: "Friction",
    question: "The maximum value of static friction is given by:",
    options: [
      "fs_max = μk N",
      "fs_max = μs N",
      "fs_max = μs mg",
      "fs_max = N / μs"
    ],
    answer: "fs_max = μs N",
    explanation: "The limiting static friction is proportional to the normal force: fs_max = μs N.",
    difficulty: "Medium"
  },
  {
    id: 11,
    topic: "Friction",
    question: "Which coefficient is generally smaller?",
    options: [
      "Coefficient of static friction (μs)",
      "Coefficient of kinetic friction (μk)",
      "Both are equal",
      "Depends on area"
    ],
    answer: "Coefficient of kinetic friction (μk)",
    explanation: "Experiments show that kinetic friction is usually less than the maximum static friction, so μk < μs.",
    difficulty: "Concept"
  },
  {
    id: 12,
    topic: "Circular Motion",
    question: "The centripetal force required for a particle of mass m to move in a circle of radius R with speed v is:",
    options: [
      "mv/R",
      "mv²/R",
      "m²v/R",
      "mv/R²"
    ],
    answer: "mv²/R",
    explanation: "Centripetal force Fc = mv²/R.",
    difficulty: "Easy"
  },
  {
    id: 13,
    topic: "Circular Motion",
    question: "On a level road, the maximum safe speed for a car turning a radius R is:",
    options: [
      "v = μs R g",
      "v = √(μs R g)",
      "v = μs g / R",
      "v = (μs R g)²"
    ],
    answer: "v = √(μs R g)",
    explanation: "Derived from equating centripetal force to maximum static friction: mv²/R = μs mg.",
    difficulty: "Medium"
  },
  {
    id: 14,
    topic: "Banked Roads",
    question: "For a banked road with angle θ (ignoring friction), the optimum speed v is:",
    options: [
      "v = Rg tanθ",
      "v = √(Rg tanθ)",
      "v = Rg sinθ",
      "v = √(Rg cosθ)"
    ],
    answer: "v = √(Rg tanθ)",
    explanation: "For optimum speed (no friction required), v = √(Rg tanθ).",
    difficulty: "Medium"
  },
  {
    id: 15,
    topic: "Numerical",
    question: "A force of 10 N acts on a mass of 2 kg. What is the acceleration?",
    options: [
      "2 m/s²",
      "5 m/s²",
      "20 m/s²",
      "0.2 m/s²"
    ],
    answer: "5 m/s²",
    explanation: "a = F/m = 10/2 = 5 m/s².",
    difficulty: "Easy"
  },
  {
    id: 16,
    topic: "Numerical",
    question: "A body of mass 5 kg has a momentum of 10 kg·m/s. What is its velocity?",
    options: [
      "50 m/s",
      "2 m/s",
      "0.5 m/s",
      "10 m/s"
    ],
    answer: "2 m/s",
    explanation: "v = p/m = 10/5 = 2 m/s.",
    difficulty: "Easy"
  },
  {
    id: 17,
    topic: "Numerical",
    question: "A force acts for 0.1 s and changes momentum by 5 kg·m/s. What is the magnitude of the force?",
    options: [
      "0.5 N",
      "50 N",
      "5 N",
      "0.05 N"
    ],
    answer: "50 N",
    explanation: "F = Δp / Δt = 5 / 0.1 = 50 N.",
    difficulty: "Medium"
  },
  {
    id: 18,
    topic: "Newton's Third Law",
    question: "A book rests on a table. The reaction to the gravitational force of Earth pulling the book down is:",
    options: [
      "The normal force of the table pushing the book up",
      "The book pulling the Earth up",
      "The book pushing the table down",
      "Friction acting on the book"
    ],
    answer: "The book pulling the Earth up",
    explanation: "Action: Earth pulls book. Reaction: Book pulls Earth (Newton's 3rd Law pairs act on different bodies).",
    difficulty: "Hard"
  },
  {
    id: 19,
    topic: "Impulse",
    question: "A batsman hits a ball of mass 0.15 kg, changing its velocity from +12 m/s to -12 m/s. What is the impulse?",
    options: [
      "0",
      "1.8 N·s",
      "3.6 N·s",
      "7.2 N·s"
    ],
    answer: "3.6 N·s",
    explanation: "Impulse = Change in momentum = m(v_final - v_initial) = 0.15(-12 - 12) = 0.15(-24) = -3.6. Magnitude is 3.6.",
    difficulty: "Medium"
  },
  {
    id: 20,
    topic: "Conservation of Momentum",
    question: "A bullet of mass m is fired with velocity v from a gun of mass M. The recoil velocity of the gun is:",
    options: [
      "mv/M",
      "-mv/M",
      "Mv/m",
      "-Mv/m"
    ],
    answer: "-mv/M",
    explanation: "mv + MV = 0 => V = -mv/M.",
    difficulty: "Medium"
  },
  {
    id: 21,
    topic: "Friction",
    question: "Does static friction always equal μsN?",
    options: [
      "Yes, always.",
      "No, it is a self-adjusting force ≤ μsN.",
      "No, it is always zero.",
      "Yes, but only for moving bodies."
    ],
    answer: "No, it is a self-adjusting force ≤ μsN.",
    explanation: "Static friction matches the applied force up to the limiting value μsN.",
    difficulty: "Concept"
  },
  {
    id: 22,
    topic: "Rolling Friction",
    question: "Why are ball bearings used in machines?",
    options: [
      "To increase sliding friction",
      "To convert sliding friction into rolling friction",
      "To increase the weight",
      "To provide centripetal force"
    ],
    answer: "To convert sliding friction into rolling friction",
    explanation: "Rolling friction is much smaller than sliding friction.",
    difficulty: "Concept"
  },
  {
    id: 23,
    topic: "Circular Motion",
    question: "At the top of a vertical loop, the minimum speed required to stay in the loop (critical speed) is:",
    options: [
      "√(gR)",
      "√(2gR)",
      "√(5gR)",
      "gR"
    ],
    answer: "√(gR)",
    explanation: "At the top, mg provides centripetal force: mg = mv²/R => v = √(gR).",
    difficulty: "Medium"
  },
  {
    id: 24,
    topic: "Free Body Diagram",
    question: "In a lift accelerating upwards with acceleration 'a', the apparent weight (R) of a person of mass m is:",
    options: [
      "mg",
      "m(g - a)",
      "m(g + a)",
      "ma"
    ],
    answer: "m(g + a)",
    explanation: "Net force R - mg = ma => R = m(g + a).",
    difficulty: "Medium"
  },
  {
    id: 25,
    topic: "Free Body Diagram",
    question: "In a lift accelerating downwards with acceleration 'a' (a < g), the apparent weight (R) is:",
    options: [
      "mg",
      "m(g - a)",
      "m(g + a)",
      "ma"
    ],
    answer: "m(g - a)",
    explanation: "Net force mg - R = ma => R = m(g - a).",
    difficulty: "Medium"
  },
  {
    id: 26,
    topic: "Free Fall",
    question: "If the cable of a lift breaks and it falls freely (a = g), the apparent weight of a person inside is:",
    options: [
      "mg",
      "2mg",
      "0",
      "Infinite"
    ],
    answer: "0",
    explanation: "R = m(g - g) = 0. This is the condition of weightlessness.",
    difficulty: "Easy"
  },
  {
    id: 27,
    topic: "Forces",
    question: "Which of the following is a non-contact force?",
    options: [
      "Friction",
      "Tension",
      "Gravitational Force",
      "Normal Reaction"
    ],
    answer: "Gravitational Force",
    explanation: "Gravity acts at a distance without physical contact.",
    difficulty: "Easy"
  },
  {
    id: 28,
    topic: "Units",
    question: "1 Newton is equivalent to:",
    options: [
      "1 kg m/s",
      "1 kg m/s²",
      "1 g cm/s²",
      "1 kg m²"
    ],
    answer: "1 kg m/s²",
    explanation: "From F = ma, 1 N = 1 kg * 1 m/s².",
    difficulty: "Easy"
  },
  {
    id: 29,
    topic: "Solving Problems",
    question: "In mechanics problems, the 'system' refers to:",
    options: [
      "The whole universe",
      "The part of the assembly under consideration",
      "Only the moving parts",
      "The surroundings"
    ],
    answer: "The part of the assembly under consideration",
    explanation: "We choose a convenient part of the assembly as the 'system' to apply laws of motion.",
    difficulty: "Concept"
  },
  {
    id: 30,
    topic: "Banked Road",
    question: "The maximum safe speed on a banked road with friction involves which term in the numerator?",
    options: [
      "μs + tanθ",
      "1 - μs tanθ",
      "μs - tanθ",
      "1 + μs tanθ"
    ],
    answer: "μs + tanθ",
    explanation: "The formula is v_max = √[Rg(μs + tanθ)/(1 - μs tanθ)].",
    difficulty: "Hard"
  },
  {
    id: 31,
    topic: "Numerical",
    question: "A 5 kg block is pulled by a force of 20 N on a smooth surface. Acceleration is:",
    options: [
      "4 m/s²",
      "100 m/s²",
      "0.25 m/s²",
      "15 m/s²"
    ],
    answer: "4 m/s²",
    explanation: "a = F/m = 20/5 = 4 m/s².",
    difficulty: "Easy"
  },
  {
    id: 32,
    topic: "Numerical",
    question: "A cyclist speeds at 18 km/h (5 m/s) on a turn of radius 3 m. Coefficient of friction is 0.1. Will he slip? (g=10)",
    options: [
      "No, safe speed is higher",
      "Yes, v² > μRg",
      "Data insufficient",
      "He will stop"
    ],
    answer: "Yes, v² > μRg",
    explanation: "v² = 25. μRg = 0.1 * 3 * 10 = 3. Since 25 > 3, he will slip.",
    difficulty: "Medium"
  },
  {
    id: 33,
    topic: "Forces",
    question: "Tension in a massless string:",
    options: [
      "Varies along the length",
      "Is constant throughout the string",
      "Is zero",
      "Depends on gravity"
    ],
    answer: "Is constant throughout the string",
    explanation: "For a string of negligible mass, tension is constant throughout.",
    difficulty: "Concept"
  },
  {
    id: 34,
    topic: "Spring Force",
    question: "The force exerted by a spring compressed by distance x is:",
    options: [
      "F = kx",
      "F = -kx",
      "F = k/x",
      "F = -k/x"
    ],
    answer: "F = -kx",
    explanation: "Hooke's Law: Restoring force is opposite to displacement.",
    difficulty: "Medium"
  },
  {
    id: 35,
    topic: "Aristotle's Fallacy",
    question: "Aristotle incorrectly believed that:",
    options: [
      "An external force is required to keep a body in motion",
      "Rest is the natural state of an object",
      "Heavier objects fall faster",
      "All of the above"
    ],
    answer: "All of the above",
    explanation: "Aristotle held all these incorrect views, which Galileo and Newton corrected.",
    difficulty: "Fact"
  },
  {
    id: 36,
    topic: "Newton's First Law",
    question: "When a moving bus stops suddenly, passengers fall forward due to:",
    options: [
      "Inertia of Rest",
      "Inertia of Motion",
      "Centripetal Force",
      "Gravitational Force"
    ],
    answer: "Inertia of Motion",
    explanation: "The lower body stops with the bus, but the upper body continues moving forward due to inertia.",
    difficulty: "Easy"
  },
  {
    id: 37,
    topic: "Numerical",
    question: "A mass of 6 kg is suspended by a rope. A horizontal force of 50 N is applied at the midpoint. What is the tension in the upper part of the rope? (W=60N)",
    options: [
      "60 N",
      "50 N",
      "√6100 N",
      "10 N"
    ],
    answer: "√6100 N",
    explanation: "T1 cosθ = 60, T1 sinθ = 50. T1 = √(60² + 50²) = √(3600+2500) = √6100.",
    difficulty: "Hard"
  },
  {
    id: 38,
    topic: "Friction",
    question: "Friction always acts:",
    options: [
      "In the direction of motion",
      "Perpendicular to the surface",
      "Opposite to the relative motion between surfaces",
      "Downwards"
    ],
    answer: "Opposite to the relative motion between surfaces",
    explanation: "Friction opposes the relative motion (or impending relative motion) between contact surfaces.",
    difficulty: "Easy"
  },
  {
    id: 39,
    topic: "Numerical",
    question: "A 4 kg block rests on a plane inclined at 30°. What is the component of weight parallel to the plane? (g=10)",
    options: [
      "20 N",
      "20√3 N",
      "40 N",
      "34.6 N"
    ],
    answer: "20 N",
    explanation: "Parallel component = mg sinθ = 4 * 10 * sin(30) = 40 * 0.5 = 20 N.",
    difficulty: "Medium"
  },
  {
    id: 40,
    topic: "Common Forces",
    question: "The contact force normal to the surface is called:",
    options: [
      "Friction",
      "Tension",
      "Normal Reaction",
      "Buoyancy"
    ],
    answer: "Normal Reaction",
    explanation: "The component of contact force normal to the surfaces is the Normal Reaction.",
    difficulty: "Easy"
  },
  {
    id: 41,
    topic: "Rocket Propulsion",
    question: "Rocket propulsion is a direct application of:",
    options: [
      "Newton's First Law",
      "Conservation of Momentum / Newton's Third Law",
      "Circular Motion",
      "Law of Inertia"
    ],
    answer: "Conservation of Momentum / Newton's Third Law",
    explanation: "Ejection of gases backward creates a forward thrust (Third Law/Conservation of Momentum).",
    difficulty: "Medium"
  },
  {
    id: 42,
    topic: "Numerical",
    question: "A rocket of mass 20,000 kg blasts off with acceleration 5 m/s². Initial thrust is: (g=10)",
    options: [
      "100,000 N",
      "200,000 N",
      "300,000 N",
      "0 N"
    ],
    answer: "300,000 N",
    explanation: "Thrust - mg = ma => Thrust = m(g+a) = 20000(10+5) = 300,000 N.",
    difficulty: "Hard"
  },
  {
    id: 43,
    topic: "Vector Nature",
    question: "Is Newton's Second Law a vector equation?",
    options: [
      "No, scalar only",
      "Yes, applied component-wise",
      "Only for circular motion",
      "Only for gravity"
    ],
    answer: "Yes, applied component-wise",
    explanation: "F = ma is a vector equation: Fx = max, Fy = may, Fz = maz.",
    difficulty: "Concept"
  },
  {
    id: 44,
    topic: "Friction",
    question: "If angle of repose is 30°, the coefficient of static friction is:",
    options: [
      "sin 30",
      "cos 30",
      "tan 30",
      "cot 30"
    ],
    answer: "tan 30",
    explanation: "μs = tan(angle of repose).",
    difficulty: "Medium"
  },
  {
    id: 45,
    topic: "Impulsive Force",
    question: "An impulsive force is one that:",
    options: [
      "Is small and acts for long time",
      "Is large and acts for a short time",
      "Is constant forever",
      "Is zero"
    ],
    answer: "Is large and acts for a short time",
    explanation: "Impulsive forces (like a bat hitting a ball) are large forces acting for very short durations.",
    difficulty: "Easy"
  },
  {
    id: 46,
    topic: "Inertia",
    question: "Which law is also known as the Law of Inertia?",
    options: [
      "Newton's First Law",
      "Newton's Second Law",
      "Newton's Third Law",
      "Law of Gravitation"
    ],
    answer: "Newton's First Law",
    explanation: "Newton's First Law describes the property of inertia.",
    difficulty: "Easy"
  },
  {
    id: 47,
    topic: "Connected Bodies",
    question: "Two masses m1 and m2 are connected by a string over a pulley. If m2 > m1, the acceleration is:",
    options: [
      "g",
      "(m2 - m1)g / (m1 + m2)",
      "(m1 + m2)g / (m2 - m1)",
      "Zero"
    ],
    answer: "(m2 - m1)g / (m1 + m2)",
    explanation: "Derived from free body diagrams: a = (net driving force)/(total mass).",
    difficulty: "Hard"
  },
  {
    id: 48,
    topic: "Graph",
    question: "The area under a Force-Time graph gives:",
    options: [
      "Acceleration",
      "Impulse / Change in Momentum",
      "Displacement",
      "Power"
    ],
    answer: "Impulse / Change in Momentum",
    explanation: "Integral of F dt is Impulse.",
    difficulty: "Medium"
  },
  {
    id: 49,
    topic: "Unit",
    question: "What is the unit of the coefficient of friction (μ)?",
    options: [
      "Newton",
      "kg",
      "m/s",
      "Unitless"
    ],
    answer: "Unitless",
    explanation: "It is the ratio of two forces (Friction/Normal), so it has no units.",
    difficulty: "Easy"
  },
  {
    id: 50,
    topic: "Circular Motion",
    question: "A stone tied to a string is whirled in a circle. If the string breaks, the stone flies:",
    options: [
      "Radially outwards",
      "Radially inwards",
      "Tangentially",
      "In a parabola"
    ],
    answer: "Tangentially",
    explanation: "Due to inertia of direction, the velocity at that instant is tangential.",
    difficulty: "Concept"
  }
];