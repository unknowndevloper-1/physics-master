// motion_straight_line.js
window.chapterQuestions = [
  {
    id: 1,
    topic: "Basic Concepts",
    question: "Which of the following statements distinguishes Path Length from Displacement?",
    options: [
      "Path length is a vector, Displacement is a scalar",
      "Path length is always positive, Displacement can be positive, negative, or zero",
      "Displacement is always greater than Path Length",
      "Path length is independent of the path taken"
    ],
    answer: "Path length is always positive, Displacement can be positive, negative, or zero",
    explanation: "Path length is the total distance covered and is always positive. Displacement is the change in position and has direction.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Instantaneous Velocity",
    question: "Instantaneous velocity (v) is defined as the limit of average velocity as the time interval approaches zero. Mathematically, this is:",
    options: [
      "v = Δx / Δt",
      "v = dx / dt",
      "v = ∫ x dt",
      "v = d²x / dt²"
    ],
    answer: "v = dx / dt",
    explanation: "Instantaneous velocity is the differential coefficient of x with respect to t.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Graphs",
    question: "The slope of the tangent drawn on a position-time (x-t) graph at any instant gives:",
    options: [
      "Acceleration",
      "Displacement",
      "Instantaneous Velocity",
      "Impulse"
    ],
    answer: "Instantaneous Velocity",
    explanation: "The velocity at an instant is the slope of the tangent to the x-t graph at that instant.",
    difficulty: "Easy"
  },
  {
    id: 4,
    topic: "Acceleration",
    question: "Average acceleration is defined as:",
    options: [
      "Δx / Δt",
      "Δv / Δt",
      "v * t",
      "dv / dx"
    ],
    answer: "Δv / Δt",
    explanation: "Average acceleration is defined as the change of velocity divided by the time interval.",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "Graphs",
    question: "The area under a velocity-time (v-t) curve between times t₁ and t₂ represents:",
    options: [
      "Average Acceleration",
      "Instantaneous Speed",
      "Displacement",
      "Force"
    ],
    answer: "Displacement",
    explanation: "The area under the velocity-time curve represents the displacement of the object over a given time interval.",
    difficulty: "Medium"
  },
  {
    id: 6,
    topic: "Kinematic Equations",
    question: "Which of the following is the correct First Equation of Motion for constant acceleration?",
    options: [
      "v = v₀ + at",
      "v = v₀ + (1/2)at",
      "v² = v₀² + 2ax",
      "x = v₀t + at²"
    ],
    answer: "v = v₀ + at",
    explanation: "This is the relation between final velocity, initial velocity, acceleration, and time.",
    difficulty: "Easy"
  },
  {
    id: 7,
    topic: "Kinematic Equations",
    question: "Identify the correct Second Equation of Motion for displacement (x).",
    options: [
      "x = v₀t + at",
      "x = v₀t + (1/2)at²",
      "x = (1/2)v₀t + at²",
      "x = v₀ + at²"
    ],
    answer: "x = v₀t + (1/2)at²",
    explanation: "This equation relates displacement, initial velocity, time, and acceleration.",
    difficulty: "Easy"
  },
  {
    id: 8,
    topic: "Kinematic Equations",
    question: "Which equation relates velocity and displacement (independent of time)?",
    options: [
      "v = v₀ + at",
      "x = v₀t + (1/2)at²",
      "v² = v₀² + 2ax",
      "v = (v + v₀) / 2"
    ],
    answer: "v² = v₀² + 2ax",
    explanation: "This is the Third Equation of Motion: v² = v₀² + 2ax.",
    difficulty: "Medium"
  },
  {
    id: 9,
    topic: "Kinematic Equations",
    question: "If a particle starts from a position x₀ (not the origin), the equation for position x is:",
    options: [
      "x = v₀t + (1/2)at²",
      "x = x₀ + v₀t + (1/2)at²",
      "x = x₀ + v₀t + at²",
      "x = x₀ - v₀t - (1/2)at²"
    ],
    answer: "x = x₀ + v₀t + (1/2)at²",
    explanation: "The general equation includes the initial position x₀.",
    difficulty: "Medium"
  },
  {
    id: 10,
    topic: "Calculus in Motion",
    question: "Instantaneous acceleration 'a' can be expressed in terms of x and v as:",
    options: [
      "a = v (dv/dx)",
      "a = x (dv/dt)",
      "a = (dx/dt)²",
      "a = v (dx/dv)"
    ],
    answer: "a = v (dv/dx)",
    explanation: "Using chain rule: a = dv/dt = (dv/dx)(dx/dt) = v(dv/dx).",
    difficulty: "Hard"
  },
  {
    id: 11,
    topic: "Free Fall",
    question: "For an object in free fall (upward direction positive), the acceleration 'a' is:",
    options: [
      "a = g",
      "a = -g",
      "a = 0",
      "a = 9.8 m/s"
    ],
    answer: "a = -g",
    explanation: "Since acceleration due to gravity is always downward and upward is chosen as positive, a = -g.",
    difficulty: "Easy"
  },
  {
    id: 12,
    topic: "Free Fall",
    question: "A ball is dropped from rest (v₀=0). The distance 'y' fallen in time 't' is given by:",
    options: [
      "y = -gt",
      "y = -(1/2)gt²",
      "y = gt²",
      "y = -2gt²"
    ],
    answer: "y = -(1/2)gt²",
    explanation: "Using x = v₀t + 0.5at², with v₀=0 and a=-g, we get y = -0.5gt².",
    difficulty: "Medium"
  },
  {
    id: 13,
    topic: "Galileo's Law",
    question: "According to Galileo's law of odd numbers, distances traversed by a falling body in equal time intervals are in the ratio:",
    options: [
      "1 : 2 : 3 : 4",
      "1 : 3 : 5 : 7",
      "1 : 4 : 9 : 16",
      "1 : 1 : 1 : 1"
    ],
    answer: "1 : 3 : 5 : 7",
    explanation: "Distances traversed during equal intervals of time stand to one another as odd numbers 1:3:5:7...",
    difficulty: "Concept"
  },
  {
    id: 14,
    topic: "Stopping Distance",
    question: "The stopping distance 'ds' of a vehicle moving with velocity v₀ and deceleration 'a' is:",
    options: [
      "ds = v₀² / a",
      "ds = -v₀² / 2a",
      "ds = v₀ / 2a",
      "ds = 2a / v₀²"
    ],
    answer: "ds = -v₀² / 2a",
    explanation: "Derived from v² = v₀² + 2ax where v=0. ds = -v₀² / 2a.",
    difficulty: "Medium"
  },
  {
    id: 15,
    topic: "Stopping Distance",
    question: "If you double the initial velocity of a car, the stopping distance increases by a factor of:",
    options: [
      "2",
      "3",
      "4",
      "8"
    ],
    answer: "4",
    explanation: "Stopping distance is proportional to the square of the initial velocity. (2v₀)² = 4v₀².",
    difficulty: "Medium"
  },
  {
    id: 16,
    topic: "Reaction Time",
    question: "If a ruler drops a distance 'd' during your reaction time, the reaction time 'tr' is calculated as:",
    options: [
      "tr = √(2d/g)",
      "tr = √(d/g)",
      "tr = 2d/g",
      "tr = d²/2g"
    ],
    answer: "tr = √(2d/g)",
    explanation: "From d = 0.5gt², t = sqrt(2d/g).",
    difficulty: "Medium"
  },
  {
    id: 17,
    topic: "Graphs",
    question: "For motion with constant positive acceleration, the position-time (x-t) graph is:",
    options: [
      "A straight line sloping up",
      "A straight line parallel to t-axis",
      "A parabola curving upward",
      "A parabola curving downward"
    ],
    answer: "A parabola curving upward",
    explanation: "The graph curves upward for positive acceleration (parabolic shape).",
    difficulty: "Concept"
  },
  {
    id: 18,
    topic: "Graphs",
    question: "For an object moving with zero acceleration (uniform motion), the velocity-time (v-t) graph is:",
    options: [
      "A straight line parallel to the time axis",
      "A straight line passing through origin",
      "A parabola",
      "A curve with negative slope"
    ],
    answer: "A straight line parallel to the time axis",
    explanation: "Zero acceleration means constant velocity, so the v-t graph is a horizontal line.",
    difficulty: "Easy"
  },
  {
    id: 19,
    topic: "Relative Velocity",
    question: "Two cars A and B are moving with velocities vA and vB. The relative velocity of A with respect to B is:",
    options: [
      "vAB = vA + vB",
      "vAB = vA - vB",
      "vAB = vB - vA",
      "vAB = vA * vB"
    ],
    answer: "vAB = vA - vB",
    explanation: "Relative velocity is defined as the difference: vAB = vA - vB.",
    difficulty: "Easy"
  },
  {
    id: 20,
    topic: "Numerical",
    question: "A car accelerates from 0 to 20 m/s in 10 seconds. What is its average acceleration?",
    options: [
      "0.5 m/s²",
      "2.0 m/s²",
      "5.0 m/s²",
      "10 m/s²"
    ],
    answer: "2.0 m/s²",
    explanation: "a = (v - v₀) / t = (20 - 0) / 10 = 2 m/s².",
    difficulty: "Easy"
  },
  {
    id: 21,
    topic: "Numerical",
    question: "A ball is thrown vertically up with v₀ = 20 m/s. (Take g = 10 m/s²). How high does it rise?",
    options: [
      "10 m",
      "20 m",
      "25 m",
      "40 m"
    ],
    answer: "20 m",
    explanation: "Using v² = v₀² + 2ay. At max height v=0. 0 = 20² + 2(-10)y. 400 = 20y. y = 20m.",
    difficulty: "Medium"
  },
  {
    id: 22,
    topic: "Numerical",
    question: "Using the same data (v₀ = 20 m/s up), what is the total time to return to the hands?",
    options: [
      "2 s",
      "3 s",
      "4 s",
      "5 s"
    ],
    answer: "4 s",
    explanation: "Time to max height: v = v₀ - gt => 0 = 20 - 10t => t=2s. Total time = 2 * 2 = 4s.",
    difficulty: "Medium"
  },
  {
    id: 23,
    topic: "Graphs",
    question: "If a velocity-time graph is a straight line sloping downward, the acceleration is:",
    options: [
      "Positive",
      "Negative",
      "Zero",
      "Infinite"
    ],
    answer: "Negative",
    explanation: "A negative slope on a v-t graph indicates negative acceleration (retardation).",
    difficulty: "Easy"
  },
  {
    id: 24,
    topic: "Concept",
    question: "Can an object have zero velocity but non-zero acceleration?",
    options: [
      "No, never.",
      "Yes, when moving at constant speed.",
      "Yes, momentarily at the top of a vertical throw.",
      "Yes, only in a vacuum."
    ],
    answer: "Yes, momentarily at the top of a vertical throw.",
    explanation: "A particle thrown up has zero velocity at its uppermost point but acceleration is 'g' downward.",
    difficulty: "Concept"
  },
  {
    id: 25,
    topic: "Concept",
    question: "If speed is increasing, the direction of acceleration is:",
    options: [
      "Opposite to velocity",
      "In the direction of velocity",
      "Perpendicular to velocity",
      "Zero"
    ],
    answer: "In the direction of velocity",
    explanation: "If a particle is speeding up, acceleration is in the direction of velocity.",
    difficulty: "Concept"
  },
  {
    id: 26,
    topic: "Concept",
    question: "If speed is decreasing (slowing down), the direction of acceleration is:",
    options: [
      "Opposite to velocity",
      "In the direction of velocity",
      "Positive always",
      "Negative always"
    ],
    answer: "Opposite to velocity",
    explanation: "If speed is decreasing, acceleration is in the direction opposite to that of the velocity.",
    difficulty: "Concept"
  },
  {
    id: 27,
    topic: "Concept",
    question: "Does the sign of acceleration (positive/negative) alone tell you if a particle is speeding up or slowing down?",
    options: [
      "Yes, positive means speeding up.",
      "Yes, negative means slowing down.",
      "No, it depends on the sign of velocity as well.",
      "Yes, always."
    ],
    answer: "No, it depends on the sign of velocity as well.",
    explanation: "The sign of acceleration does not tell us whether the particle's speed is increasing or decreasing; it depends on the choice of axis.",
    difficulty: "Concept"
  },
  {
    id: 28,
    topic: "Numerical",
    question: "A stone is dropped from a cliff. What is its velocity after 3 seconds? (Take g = 9.8 m/s²)",
    options: [
      "9.8 m/s",
      "19.6 m/s",
      "29.4 m/s",
      "44.1 m/s"
    ],
    answer: "29.4 m/s",
    explanation: "v = v₀ + at. v = 0 + (9.8)(3) = 29.4 m/s. (Magnitude).",
    difficulty: "Easy"
  },
  {
    id: 29,
    topic: "Numerical",
    question: "A stone is dropped from a cliff. How far has it fallen in 3 seconds? (Take g = 9.8 m/s²)",
    options: [
      "29.4 m",
      "44.1 m",
      "14.7 m",
      "88.2 m"
    ],
    answer: "44.1 m",
    explanation: "y = 0.5gt² = 0.5 * 9.8 * 3² = 4.9 * 9 = 44.1 m.",
    difficulty: "Medium"
  },
  {
    id: 30,
    topic: "Kinematics",
    question: "Under what condition is average velocity equal to instantaneous velocity?",
    options: [
      "Always",
      "Only in circular motion",
      "Only in uniform motion (constant velocity)",
      "Only in free fall"
    ],
    answer: "Only in uniform motion (constant velocity)",
    explanation: "For uniform motion, velocity is constant, so average velocity equals instantaneous velocity at all instants.",
    difficulty: "Concept"
  },
  {
    id: 31,
    topic: "Dimensions",
    question: "What are the dimensions of acceleration?",
    options: [
      "[LT]",
      "[LT⁻¹]",
      "[LT⁻²]",
      "[L²T⁻²]"
    ],
    answer: "[LT⁻²]",
    explanation: "Acceleration is velocity/time, giving dimensions [LT⁻²].",
    difficulty: "Easy"
  },
  {
    id: 32,
    topic: "Calculus",
    question: "Given x = 4t² + 2t. What is the velocity at t=2?",
    options: [
      "10 units",
      "18 units",
      "8 units",
      "16 units"
    ],
    answer: "18 units",
    explanation: "v = dx/dt = d(4t²+2t)/dt = 8t + 2. At t=2, v = 8(2)+2 = 18.",
    difficulty: "Medium"
  },
  {
    id: 33,
    topic: "Calculus",
    question: "Given v = 3t². What is the acceleration at t=3?",
    options: [
      "9 units",
      "18 units",
      "27 units",
      "6 units"
    ],
    answer: "18 units",
    explanation: "a = dv/dt = d(3t²)/dt = 6t. At t=3, a = 6(3) = 18.",
    difficulty: "Medium"
  },
  {
    id: 34,
    topic: "Graphs",
    question: "In a position-time graph, a straight line inclined to the time axis indicates:",
    options: [
      "Rest",
      "Uniform Motion",
      "Uniform Acceleration",
      "Variable Acceleration"
    ],
    answer: "Uniform Motion",
    explanation: "For uniform motion, the x-t graph is a straight line inclined to the time axis.",
    difficulty: "Easy"
  },
  {
    id: 35,
    topic: "Integration",
    question: "The displacement x can be found from velocity v by the integral:",
    options: [
      "∫ v dt",
      "∫ a dt",
      "∫ x dt",
      "d/dt (v)"
    ],
    answer: "∫ v dt",
    explanation: "Since v = dx/dt, x = ∫ v dt.",
    difficulty: "Medium"
  },
  {
    id: 36,
    topic: "Integration",
    question: "Velocity v can be found from acceleration a by the integral:",
    options: [
      "∫ x dt",
      "∫ a dt",
      "∫ v dt",
      "d/dt (a)"
    ],
    answer: "∫ a dt",
    explanation: "Since a = dv/dt, v = ∫ a dt.",
    difficulty: "Medium"
  },
  {
    id: 37,
    topic: "Equations",
    question: "Which equation is valid for Non-Uniform acceleration?",
    options: [
      "v = v₀ + at",
      "x = v₀t + 0.5at²",
      "v = dx/dt",
      "v² - v₀² = 2ax"
    ],
    answer: "v = dx/dt",
    explanation: "The kinematic equations (A, B, D) are only for constant acceleration. Definitions like v=dx/dt work always.",
    difficulty: "Concept"
  },
  {
    id: 38,
    topic: "Free Fall",
    question: "If you throw a ball up with speed 'u', the speed with which it hits the ground (ignoring air resistance) is:",
    options: [
      "u/2",
      "u",
      "2u",
      "0"
    ],
    answer: "u",
    explanation: "By conservation of energy or symmetry of kinematic equations, it returns with the same speed 'u'.",
    difficulty: "Concept"
  },
  {
    id: 39,
    topic: "Concept",
    question: "Average speed is defined as:",
    options: [
      "Displacement / Time",
      "Path Length / Time",
      "(Initial v + Final v) / 2",
      "Change in velocity / Time"
    ],
    answer: "Path Length / Time",
    explanation: "Average speed is total path length divided by total time interval.",
    difficulty: "Easy"
  },
  {
    id: 40,
    topic: "Concept",
    question: "Is it possible for average velocity to be zero, but average speed to be non-zero?",
    options: [
      "No",
      "Yes, if the object returns to its start point",
      "Yes, if the object moves in a straight line without turning",
      "Only in a vacuum"
    ],
    answer: "Yes, if the object returns to its start point",
    explanation: "If you return to start, displacement is 0 (so avg velocity=0), but path length is >0 (so avg speed > 0).",
    difficulty: "Concept"
  },
  {
    id: 41,
    topic: "Equations",
    question: "In the equation x = v₀t + (1/2)at², the dimension of (1/2)at² is:",
    options: [
      "[L]",
      "[LT]",
      "[LT²]",
      "[T]"
    ],
    answer: "[L]",
    explanation: "Since 'x' is length [L], every term added to it must be [L]. a=[LT⁻²], t²=[T²], so at² = [L].",
    difficulty: "Medium"
  },
  {
    id: 42,
    topic: "Relative Velocity",
    question: "Train A moves North at 60 km/h. Train B moves South at 40 km/h. What is the velocity of B with respect to A?",
    options: [
      "20 km/h North",
      "20 km/h South",
      "100 km/h North",
      "100 km/h South"
    ],
    answer: "100 km/h South",
    explanation: "vBA = vB - vA. Let North be +. vB = -40, vA = +60. vBA = -40 - 60 = -100 km/h (South).",
    difficulty: "Medium"
  },
  {
    id: 43,
    topic: "Numerical",
    question: "A car stops from 20 m/s in a distance of 40 m. What is the acceleration?",
    options: [
      "-5 m/s²",
      "-10 m/s²",
      "5 m/s²",
      "-2 m/s²"
    ],
    answer: "-5 m/s²",
    explanation: "v² = v₀² + 2ax. 0 = 400 + 2a(40). -400 = 80a. a = -5 m/s².",
    difficulty: "Medium"
  },
  {
    id: 44,
    topic: "Graphs",
    question: "Area under an acceleration-time (a-t) graph represents:",
    options: [
      "Displacement",
      "Change in Velocity",
      "Force",
      "Power"
    ],
    answer: "Change in Velocity",
    explanation: "Since a = dv/dt, ∫ a dt = Δv. The area represents change in velocity.",
    difficulty: "Medium"
  },
  {
    id: 45,
    topic: "Concept",
    question: "A particle moves with uniform velocity. Which statement is true?",
    options: [
      "Its speed is zero",
      "Its acceleration is zero",
      "Its acceleration is constant non-zero",
      "Its displacement is zero"
    ],
    answer: "Its acceleration is zero",
    explanation: "Uniform velocity implies no change in velocity, hence acceleration is zero.",
    difficulty: "Easy"
  },
  {
    id: 46,
    topic: "Conversions",
    question: "A speed of 36 km/h is equal to:",
    options: [
      "10 m/s",
      "20 m/s",
      "100 m/s",
      "3.6 m/s"
    ],
    answer: "10 m/s",
    explanation: "36 * (5/18) = 10 m/s.",
    difficulty: "Easy"
  },
  {
    id: 47,
    topic: "Definitions",
    question: "Retardation is another name for:",
    options: [
      "Positive acceleration",
      "Negative acceleration",
      "Zero acceleration",
      "Constant speed"
    ],
    answer: "Negative acceleration",
    explanation: "Retardation refers to negative acceleration (slowing down).",
    difficulty: "Easy"
  },
  {
    id: 48,
    topic: "Numerical",
    question: "An object falls for 2 seconds. What is its final velocity? (g=10 m/s²)",
    options: [
      "10 m/s",
      "20 m/s",
      "5 m/s",
      "40 m/s"
    ],
    answer: "20 m/s",
    explanation: "v = gt = 10 * 2 = 20 m/s.",
    difficulty: "Easy"
  },
  {
    id: 49,
    topic: "Advanced Concept",
    question: "Can x-t, v-t, and a-t graphs have sharp kinks?",
    options: [
      "Yes, always.",
      "No, in realistic situations, changes are continuous.",
      "Yes, but only for velocity.",
      "No, graphs must be straight lines."
    ],
    answer: "No, in realistic situations, changes are continuous.",
    explanation: "In realistic situations, functions are differentiable at all points and graphs are smooth; velocity/acceleration cannot change abruptly.",
    difficulty: "Concept"
  },
  {
    id: 50,
    topic: "Galileo",
    question: "Who was the first to make quantitative studies of free fall?",
    options: [
      "Isaac Newton",
      "Albert Einstein",
      "Galileo Galilei",
      "Aristotle"
    ],
    answer: "Galileo Galilei",
    explanation: "Galileo Galilei (1564-1642) was the first to make quantitative studies of free fall.",
    difficulty: "Fact"
  }
];