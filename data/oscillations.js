// oscillations.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Periodic Motion",
    question: "Motion that repeats itself at regular intervals of time is called:",
    options: [
      "Rectilinear Motion",
      "Periodic Motion",
      "Rotational Motion",
      "Random Motion"
    ],
    answer: "Periodic Motion",
    explanation: "Periodic motion is motion that repeats itself at regular intervals of time.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Time Period",
    question: "The smallest interval of time after which the motion is repeated is called:",
    options: [
      "Frequency",
      "Angular Velocity",
      "Period (T)",
      "Phase"
    ],
    answer: "Period (T)",
    explanation: "The period T is the smallest time interval for repetition.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Frequency",
    question: "The reciprocal of time period T is called:",
    options: [
      "Wavelength",
      "Frequency (ν)",
      "Amplitude",
      "Speed"
    ],
    answer: "Frequency (ν)",
    explanation: "Frequency ν = 1/T. It is the number of repetitions per unit time.",
    difficulty: "Easy"
  },
  {
    id: 4,
    topic: "Units",
    question: "The SI unit of frequency is:",
    options: [
      "Second",
      "Hertz (Hz)",
      "Meter",
      "Radian"
    ],
    answer: "Hertz (Hz)",
    explanation: "The unit of frequency is Hertz (Hz), where 1 Hz = 1 oscillation per second.",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "SHM Equation",
    question: "The displacement x(t) of a particle in Simple Harmonic Motion (SHM) is given by:",
    options: [
      "x(t) = A cos(ωt + φ)",
      "x(t) = A tan(ωt)",
      "x(t) = A exp(-ωt)",
      "x(t) = A t²"
    ],
    answer: "x(t) = A cos(ωt + φ)",
    explanation: "This is the standard equation for SHM displacement.",
    difficulty: "Easy"
  },
  {
    id: 6,
    topic: "SHM Parameters",
    question: "In the equation x(t) = A cos(ωt + φ), 'A' represents:",
    options: [
      "Frequency",
      "Phase constant",
      "Amplitude",
      "Velocity"
    ],
    answer: "Amplitude",
    explanation: "A represents the amplitude, the maximum displacement from the mean position.",
    difficulty: "Easy"
  },
  {
    id: 7,
    topic: "Angular Frequency",
    question: "Angular frequency ω is related to period T by:",
    options: [
      "ω = 2πT",
      "ω = 2π/T",
      "ω = T/2π",
      "ω = 1/T"
    ],
    answer: "ω = 2π/T",
    explanation: "Angular frequency ω = 2πν = 2π/T.",
    difficulty: "Easy"
  },
  {
    id: 8,
    topic: "Phase",
    question: "The quantity (ωt + φ) is called the:",
    options: [
      "Amplitude",
      "Phase of the motion",
      "Time period",
      "Initial position"
    ],
    answer: "Phase of the motion",
    explanation: "The argument of the cosine function (ωt + φ) is called the phase.",
    difficulty: "Concept"
  },
  {
    id: 9,
    topic: "Velocity in SHM",
    question: "Velocity v(t) in SHM is given by:",
    options: [
      "v(t) = -ωA sin(ωt + φ)",
      "v(t) = ωA cos(ωt + φ)",
      "v(t) = -ω²A cos(ωt + φ)",
      "v(t) = A sin(ωt + φ)"
    ],
    answer: "v(t) = -ωA sin(ωt + φ)",
    explanation: "Velocity is the derivative of displacement: dx/dt = -ωA sin(ωt + φ).",
    difficulty: "Medium"
  },
  {
    id: 10,
    topic: "Acceleration in SHM",
    question: "Acceleration a(t) in SHM is given by:",
    options: [
      "a(t) = -ωv(t)",
      "a(t) = -ω²x(t)",
      "a(t) = ω²x(t)",
      "a(t) = ωx(t)"
    ],
    answer: "a(t) = -ω²x(t)",
    explanation: "Acceleration is the derivative of velocity: a(t) = -ω²A cos(ωt + φ) = -ω²x(t).",
    difficulty: "Medium"
  },
  {
    id: 11,
    topic: "Maximum Velocity",
    question: "The maximum velocity (v_max) of a particle in SHM is:",
    options: [
      "ωA",
      "ω²A",
      "A/ω",
      "Zero"
    ],
    answer: "ωA",
    explanation: "Max velocity occurs when sin(ωt+φ) = 1, so magnitude is ωA.",
    difficulty: "Medium"
  },
  {
    id: 12,
    topic: "Maximum Acceleration",
    question: "The maximum acceleration (a_max) of a particle in SHM is:",
    options: [
      "ωA",
      "ω²A",
      "A/ω²",
      "Zero"
    ],
    answer: "ω²A",
    explanation: "Max acceleration occurs at extreme positions (x=A), magnitude is ω²A.",
    difficulty: "Medium"
  },
  {
    id: 13,
    topic: "Force Law",
    question: "The restoring force F in SHM is proportional to:",
    options: [
      "Velocity v",
      "Displacement x",
      "Time t",
      "Mass m"
    ],
    answer: "Displacement x",
    explanation: "F = ma = -mω²x = -kx. Force is proportional to displacement and opposite in direction.",
    difficulty: "Easy"
  },
  {
    id: 14,
    topic: "Force Constant",
    question: "The force constant k is related to angular frequency ω and mass m by:",
    options: [
      "k = mω",
      "k = mω²",
      "ω = mk",
      "k = m/ω²"
    ],
    answer: "k = mω²",
    explanation: "k = mω² or ω = √(k/m).",
    difficulty: "Medium"
  },
  {
    id: 15,
    topic: "Potential Energy",
    question: "Potential energy U(x) in SHM is:",
    options: [
      "U = (1/2)kx²",
      "U = kx",
      "U = (1/2)mv²",
      "U = -kx"
    ],
    answer: "U = (1/2)kx²",
    explanation: "Potential energy of a spring/oscillator is U = 1/2 kx².",
    difficulty: "Easy"
  },
  {
    id: 16,
    topic: "Kinetic Energy",
    question: "Kinetic energy K in SHM is:",
    options: [
      "K = (1/2)kA² sin²(ωt + φ)",
      "K = (1/2)kA² cos²(ωt + φ)",
      "K = (1/2)kx²",
      "K = constant"
    ],
    answer: "K = (1/2)kA² sin²(ωt + φ)",
    explanation: "K = 1/2 mv² = 1/2 m(ωA sin...)² = 1/2 kA² sin²....",
    difficulty: "Medium"
  },
  {
    id: 17,
    topic: "Total Energy",
    question: "The total mechanical energy E in SHM is:",
    options: [
      "E = (1/2)kA²",
      "E = kA",
      "E = (1/2)kA² cos²(ωt)",
      "E = 0"
    ],
    answer: "E = (1/2)kA²",
    explanation: "Total Energy E = K + U = 1/2 kA² (sin² + cos²) = 1/2 kA². It is constant.",
    difficulty: "Medium"
  },
  {
    id: 18,
    topic: "Energy Variation",
    question: "In SHM, does the total energy vary with time?",
    options: [
      "Yes, varies sinusoidally",
      "No, it is conserved",
      "Yes, varies linearly",
      "Yes, varies exponentially"
    ],
    answer: "No, it is conserved",
    explanation: "For an ideal SHM (no damping), total mechanical energy is conserved.",
    difficulty: "Concept"
  },
  {
    id: 19,
    topic: "Simple Pendulum",
    question: "The time period T of a simple pendulum of length L is:",
    options: [
      "T = 2π√(g/L)",
      "T = 2π√(L/g)",
      "T = 2π(L/g)",
      "T = √(L/g)"
    ],
    answer: "T = 2π√(L/g)",
    explanation: "Formula for simple pendulum period: T = 2π√(L/g).",
    difficulty: "Easy"
  },
  {
    id: 20,
    topic: "Simple Pendulum",
    question: "The period of a simple pendulum is independent of:",
    options: [
      "Length L",
      "Acceleration due to gravity g",
      "Mass of the bob m",
      "None of the above"
    ],
    answer: "Mass of the bob m",
    explanation: "The formula T = 2π√(L/g) does not contain mass m.",
    difficulty: "Concept"
  },
  {
    id: 21,
    topic: "Condition for SHM",
    question: "For small oscillations of a simple pendulum, the restoring force is proportional to:",
    options: [
      "sin θ ≈ θ",
      "cos θ",
      "tan θ",
      "θ²"
    ],
    answer: "sin θ ≈ θ",
    explanation: "Approximation sin θ ≈ θ is necessary for the motion to be SHM.",
    difficulty: "Medium"
  },
  {
    id: 22,
    topic: "Spring System",
    question: "The period of a block of mass m attached to a spring of constant k is:",
    options: [
      "T = 2π√(m/k)",
      "T = 2π√(k/m)",
      "T = 2π(mk)",
      "T = √(m/k)"
    ],
    answer: "T = 2π√(m/k)",
    explanation: "Period of spring-mass system T = 2π/ω = 2π√(m/k).",
    difficulty: "Easy"
  },
  {
    id: 23,
    topic: "Phase Difference",
    question: "The phase difference between displacement and velocity in SHM is:",
    options: [
      "0",
      "π/2",
      "π",
      "2π"
    ],
    answer: "π/2",
    explanation: "Displacement is cosine, Velocity is sine (shifted by π/2).",
    difficulty: "Medium"
  },
  {
    id: 24,
    topic: "Phase Difference",
    question: "The phase difference between displacement and acceleration in SHM is:",
    options: [
      "0",
      "π/2",
      "π",
      "3π/2"
    ],
    answer: "π",
    explanation: "Acceleration is -x, which corresponds to a phase shift of π (180 degrees).",
    difficulty: "Medium"
  },
  {
    id: 25,
    topic: "Numerical",
    question: "A particle executes SHM with period 2 s. What is its angular frequency?",
    options: [
      "π rad/s",
      "2π rad/s",
      "1 rad/s",
      "4π rad/s"
    ],
    answer: "π rad/s",
    explanation: "ω = 2π/T = 2π/2 = π rad/s.",
    difficulty: "Easy"
  },
  {
    id: 26,
    topic: "Numerical",
    question: "If amplitude A = 0.5 m and ω = 10 rad/s, maximum velocity is:",
    options: [
      "0.5 m/s",
      "5 m/s",
      "50 m/s",
      "0.05 m/s"
    ],
    answer: "5 m/s",
    explanation: "v_max = ωA = 10 * 0.5 = 5 m/s.",
    difficulty: "Medium"
  },
  {
    id: 27,
    topic: "Damped Oscillations",
    question: "In damped oscillations, the amplitude:",
    options: [
      "Remains constant",
      "Decreases exponentially with time",
      "Increases with time",
      "Decreases linearly"
    ],
    answer: "Decreases exponentially with time",
    explanation: "Amplitude A(t) = A₀ e^(-bt/2m). It decays exponentially due to damping forces.",
    difficulty: "Medium"
  },
  {
    id: 28,
    topic: "Resonance",
    question: "Resonance occurs when the driving frequency is equal to:",
    options: [
      "Zero",
      "The natural frequency of the system",
      "Twice the natural frequency",
      "Half the natural frequency"
    ],
    answer: "The natural frequency of the system",
    explanation: "Resonance is the phenomenon of large amplitude oscillations when driving frequency matches natural frequency.",
    difficulty: "Concept"
  },
  {
    id: 29,
    topic: "Forced Oscillations",
    question: "In forced oscillations, the system eventually oscillates with the frequency of:",
    options: [
      "Its natural frequency",
      "The external driving force",
      "The mean of the two",
      "Zero"
    ],
    answer: "The external driving force",
    explanation: "After transients die out, the system oscillates at the frequency of the external driver.",
    difficulty: "Concept"
  },
  {
    id: 30,
    topic: "Energy Graph",
    question: "In the Energy vs Position graph for SHM, the Potential Energy curve is:",
    options: [
      "A straight line",
      "A parabola opening upwards",
      "A parabola opening downwards",
      "A circle"
    ],
    answer: "A parabola opening upwards",
    explanation: "U = 1/2 kx². This is the equation of a parabola opening upwards.",
    difficulty: "Concept"
  },
  {
    id: 31,
    topic: "Graph",
    question: "The Kinetic Energy curve is:",
    options: [
      "Parabola opening upwards",
      "Parabola opening downwards (inverted)",
      "Straight line",
      "Ellipse"
    ],
    answer: "Parabola opening downwards (inverted)",
    explanation: "K = E - U = E - 1/2 kx². This is an inverted parabola.",
    difficulty: "Concept"
  },
  {
    id: 32,
    topic: "Seconds Pendulum",
    question: "A seconds pendulum is a pendulum with a time period of:",
    options: [
      "1 s",
      "2 s",
      "0.5 s",
      "60 s"
    ],
    answer: "2 s",
    explanation: "A seconds pendulum takes 1 second for a swing in one direction and 1 second back, so T=2s.",
    difficulty: "Fact"
  },
  {
    id: 33,
    topic: "Acceleration",
    question: "At the mean position (x=0), the acceleration in SHM is:",
    options: [
      "Maximum",
      "Minimum (Zero)",
      "Constant",
      "g"
    ],
    answer: "Minimum (Zero)",
    explanation: "a = -ω²x. If x=0, a=0.",
    difficulty: "Easy"
  },
  {
    id: 34,
    topic: "Velocity",
    question: "At the mean position (x=0), the velocity in SHM is:",
    options: [
      "Maximum",
      "Minimum",
      "Zero",
      "g"
    ],
    answer: "Maximum",
    explanation: "At x=0, all energy is kinetic, so velocity is maximum.",
    difficulty: "Easy"
  },
  {
    id: 35,
    topic: "Acceleration",
    question: "At the extreme position (x=±A), the acceleration is:",
    options: [
      "Maximum",
      "Minimum",
      "Zero",
      "Undefined"
    ],
    answer: "Maximum",
    explanation: "At x=A, force (and acceleration) is maximum.",
    difficulty: "Easy"
  },
  {
    id: 36,
    topic: "Numerical",
    question: "Length of a simple pendulum is quadrupled. Its period becomes:",
    options: [
      "2 times",
      "4 times",
      "1/2 times",
      "Same"
    ],
    answer: "2 times",
    explanation: "T ∝ √L. If L -> 4L, T -> √4 T = 2T.",
    difficulty: "Medium"
  },
  {
    id: 37,
    topic: "Springs",
    question: "Two springs of constants k1 and k2 are connected in series. Effective k is:",
    options: [
      "k1 + k2",
      "k1k2 / (k1 + k2)",
      "k1 - k2",
      "√(k1k2)"
    ],
    answer: "k1k2 / (k1 + k2)",
    explanation: "For series combination, 1/k_eff = 1/k1 + 1/k2.",
    difficulty: "Medium"
  },
  {
    id: 38,
    topic: "Springs",
    question: "Two springs of constants k1 and k2 are connected in parallel. Effective k is:",
    options: [
      "k1 + k2",
      "k1k2 / (k1 + k2)",
      "k1 / k2",
      "(k1+k2)/2"
    ],
    answer: "k1 + k2",
    explanation: "For parallel combination, k_eff = k1 + k2.",
    difficulty: "Medium"
  },
  {
    id: 39,
    topic: "SHM",
    question: "Which of the following functions represents SHM?",
    options: [
      "sin ωt - cos ωt",
      "sin³ ωt",
      "e^(-ωt)",
      "log(ωt)"
    ],
    answer: "sin ωt - cos ωt",
    explanation: "Linear combination of sine and cosine of same frequency represents SHM.",
    difficulty: "Medium"
  },
  {
    id: 40,
    topic: "Non-SHM",
    question: "Motion represented by e^(-ωt) is:",
    options: [
      "Periodic",
      "Non-periodic",
      "Oscillatory",
      "SHM"
    ],
    answer: "Non-periodic",
    explanation: "Exponential functions do not repeat, so it is non-periodic.",
    difficulty: "Concept"
  },
  {
    id: 41,
    topic: "Numerical",
    question: "Total energy of a harmonic oscillator of mass 2kg is 9 J. If PE at mean position is 0, what is max KE?",
    options: [
      "9 J",
      "4.5 J",
      "18 J",
      "0 J"
    ],
    answer: "9 J",
    explanation: "Total Energy is constant. At mean pos, PE=0, so E = Max KE = 9 J.",
    difficulty: "Easy"
  },
  {
    id: 42,
    topic: "Concept",
    question: "The direction of acceleration in SHM is always:",
    options: [
      "Towards the mean position",
      "Away from mean position",
      "In direction of velocity",
      "Perpendicular to velocity"
    ],
    answer: "Towards the mean position",
    explanation: "Restoring force (and acceleration) is always directed towards the equilibrium (mean) position.",
    difficulty: "Concept"
  },
  {
    id: 43,
    topic: "Potential Energy",
    question: "At x = A/2, the Potential Energy is what fraction of Total Energy?",
    options: [
      "1/2",
      "1/4",
      "1/8",
      "3/4"
    ],
    answer: "1/4",
    explanation: "U ∝ x². At x=A/2, U ∝ (A/2)² = A²/4. So U is 1/4 of Total Energy.",
    difficulty: "Medium"
  },
  {
    id: 44,
    topic: "Kinetic Energy",
    question: "At x = A/2, the Kinetic Energy is what fraction of Total Energy?",
    options: [
      "1/2",
      "1/4",
      "3/4",
      "1/8"
    ],
    answer: "3/4",
    explanation: "K = E - U = E - E/4 = 3E/4.",
    difficulty: "Medium"
  },
  {
    id: 45,
    topic: "Phase",
    question: "Two particles executing SHM of same amplitude and frequency pass each other at mean position moving in opposite directions. Phase difference is:",
    options: [
      "0",
      "π",
      "π/2",
      "2π"
    ],
    answer: "π",
    explanation: "One has phase 0 (velocity +), other has phase π (velocity -).",
    difficulty: "Hard"
  },
  {
    id: 46,
    topic: "Damping",
    question: "The damping force is generally proportional to:",
    options: [
      "Displacement",
      "Velocity",
      "Acceleration",
      "Mass"
    ],
    answer: "Velocity",
    explanation: "Fd = -bv. Damping force is proportional to velocity.",
    difficulty: "Medium"
  },
  {
    id: 47,
    topic: "Numerical",
    question: "A spring stretches 10 cm when loaded with 1 kg. What is T? (g=10)",
    options: [
      "0.628 s",
      "0.314 s",
      "1 s",
      "2 s"
    ],
    answer: "0.628 s",
    explanation: "k = F/x = mg/x = 10/0.1 = 100. T = 2π√(m/k) = 2π√(1/100) = 2π/10 = 0.628 s.",
    difficulty: "Hard"
  },
  {
    id: 48,
    topic: "Frequency",
    question: "If Kinetic Energy oscillates with frequency 2ν, the frequency of displacement is:",
    options: [
      "ν",
      "2ν",
      "ν/2",
      "4ν"
    ],
    answer: "ν",
    explanation: "Energy oscillates at twice the frequency of the particle.",
    difficulty: "Concept"
  },
  {
    id: 49,
    topic: "U-Tube",
    question: "Liquid in a U-tube executes SHM. The period depends on:",
    options: [
      "Density of liquid",
      "Height of liquid column",
      "Viscosity",
      "Atmospheric pressure"
    ],
    answer: "Height of liquid column",
    explanation: "T = 2π√(h/g). It depends on height h.",
    difficulty: "Medium"
  },
  {
    id: 50,
    topic: "Pendulum",
    question: "If a hole is drilled through the earth and a ball is dropped, it executes:",
    options: [
      "Free fall",
      "SHM",
      "Circular motion",
      "Constant velocity motion"
    ],
    answer: "SHM",
    explanation: "Inside Earth, F ∝ r, which is the condition for SHM.",
    difficulty: "Concept"
  }
];