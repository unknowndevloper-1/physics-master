// data/units_measurements.js

// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "SI Units",
    question: "Which of the following is the correct definition for the solid angle (dΩ)?",
    options: [
      "dΩ = dA / r",
      "dΩ = dA / r^2",
      "dΩ = ds / r",
      "dΩ = ds / r^2"
    ],
    answer: "dΩ = dA / r^2",
    explanation: "The solid angle dΩ is defined as the ratio of the intercepted area dA of the spherical surface to the square of its radius r.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "SI Units",
    question: "What is the relationship between plane angle (dθ), arc length (ds), and radius (r)?",
    options: [
      "dθ = ds * r",
      "dθ = r / ds",
      "dθ = ds / r",
      "dθ = ds / r^2"
    ],
    answer: "dθ = ds / r",
    explanation: "Plane angle dθ is defined as the ratio of the length of arc ds to the radius r.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Unit Conversions",
    question: "How many seconds are in one mean solar day?",
    options: [
      "3600 s",
      "86400 s",
      "1440 s",
      "3.156 x 10^7 s"
    ],
    answer: "86400 s",
    explanation: "1 day = 24 hours = 24 * 60 * 60 s = 86400 s.",
    difficulty: "Easy"
  },
  {
    id: 4,
    topic: "Unit Conversions",
    question: "Which formula correctly converts degrees to radians?",
    options: [
      "1° = (180/π) rad",
      "1° = (π/180) rad",
      "1° = (360/π) rad",
      "1° = (π/360) rad"
    ],
    answer: "1° = (π/180) rad",
    explanation: "1 degree is equal to (π/180) radians.",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "Unit Conversions",
    question: "1 Light Year (ly) is approximately equal to:",
    options: [
      "9.46 x 10^11 m",
      "1.496 x 10^11 m",
      "9.46 x 10^15 m",
      "3.08 x 10^16 m"
    ],
    answer: "9.46 x 10^15 m",
    explanation: "Calculating speed of light (3x10^8) multiplied by seconds in a year yields approx 9.47 x 10^15 m.",
    difficulty: "Medium"
  },
  {
    id: 6,
    topic: "Significant Figures",
    question: "How many significant figures are in the value 0.002308?",
    options: [
      "4",
      "5",
      "6",
      "7"
    ],
    answer: "4",
    explanation: "Zeros on the left of the first non-zero digit are not significant. The digits 2, 3, 0, 8 are significant.",
    difficulty: "Easy"
  },
  {
    id: 7,
    topic: "Significant Figures",
    question: "How many significant figures are in 4.700 m?",
    options: [
      "2",
      "3",
      "4",
      "Infinite"
    ],
    answer: "4",
    explanation: "Trailing zeros in a number with a decimal point are significant.",
    difficulty: "Easy"
  },
  {
    id: 8,
    topic: "Significant Figures",
    question: "In the equation s = 2πr, what is the number of significant figures in the factor '2'?",
    options: [
      "1",
      "2",
      "3",
      "Infinite"
    ],
    answer: "Infinite",
    explanation: "Exact numbers appearing in formulas have an infinite number of significant figures.",
    difficulty: "Medium"
  },
  {
    id: 9,
    topic: "Arithmetic with Sig Figs",
    question: "When multiplying 4.237 g by 2.51 cm³, how many significant figures should the density have?",
    options: [
      "2",
      "3",
      "4",
      "5"
    ],
    answer: "3",
    explanation: "In multiplication, the final result should retain as many significant figures as the original number with the LEAST significant figures (2.51 has 3).",
    difficulty: "Medium"
  },
  {
    id: 10,
    topic: "Arithmetic with Sig Figs",
    question: "When adding 436.32 g, 227.2 g, and 0.301 g, the result should be rounded to which decimal place?",
    options: [
      "Three decimal places",
      "Two decimal places",
      "One decimal place",
      "No decimal places"
    ],
    answer: "One decimal place",
    explanation: "In addition, the result should retain as many decimal places as the number with the least decimal places (227.2 has 1).",
    difficulty: "Medium"
  },
  {
    id: 11,
    topic: "Rounding Off",
    question: "Round off the number 2.745 to 3 significant figures.",
    options: [
      "2.74",
      "2.75",
      "2.76",
      "2.73"
    ],
    answer: "2.74",
    explanation: "If the digit to be dropped is 5 and the preceding digit is even (4), it is left unchanged.",
    difficulty: "Hard"
  },
  {
    id: 12,
    topic: "Rounding Off",
    question: "Round off the number 2.735 to 3 significant figures.",
    options: [
      "2.73",
      "2.74",
      "2.72",
      "2.75"
    ],
    answer: "2.74",
    explanation: "If the digit to be dropped is 5 and the preceding digit is odd (3), it is raised by 1.",
    difficulty: "Hard"
  },
  {
    id: 13,
    topic: "Scientific Notation",
    question: "Express 4700 m in scientific notation such that it clearly shows 4 significant figures.",
    options: [
      "4.7 x 10^3 m",
      "4.70 x 10^3 m",
      "4.700 x 10^3 m",
      "0.47 x 10^4 m"
    ],
    answer: "4.700 x 10^3 m",
    explanation: "In scientific notation, all zeros appearing in the base number are significant. 4.700 indicates 4 significant figures.",
    difficulty: "Medium"
  },
  {
    id: 14,
    topic: "Error Analysis",
    question: "If relative error is ∆a/a, how is percentage error expressed?",
    options: [
      "∆a/a",
      "(∆a/a) * 100",
      "∆a * 100",
      "a/∆a * 100"
    ],
    answer: "(∆a/a) * 100",
    explanation: "Percentage error is the relative error multiplied by 100.",
    difficulty: "Easy"
  },
  {
    id: 15,
    topic: "Error Analysis",
    question: "If Z = A * B, and the relative errors are ∆A/A and ∆B/B, what is the relative error in Z?",
    options: [
      "∆Z/Z = ∆A/A - ∆B/B",
      "∆Z/Z = ∆A/A + ∆B/B",
      "∆Z/Z = (∆A/A) * (∆B/B)",
      "∆Z/Z = ∆A/A"
    ],
    answer: "∆Z/Z = ∆A/A + ∆B/B",
    explanation: "When two quantities are multiplied, their relative errors add up.",
    difficulty: "Medium"
  },
  {
    id: 16,
    topic: "Dimensions",
    question: "What is the dimensional formula for Volume?",
    options: [
      "[L^2]",
      "[L^3]",
      "[ML^3]",
      "[LT^-1]"
    ],
    answer: "[L^3]",
    explanation: "Volume is length x breadth x height, so [L]x[L]x[L] = [L^3].",
    difficulty: "Easy"
  },
  {
    id: 17,
    topic: "Dimensions",
    question: "What is the dimensional formula for Force?",
    options: [
      "[MLT^-1]",
      "[ML^2T^-2]",
      "[MLT^-2]",
      "[M^0LT^-2]"
    ],
    answer: "[MLT^-2]",
    explanation: "Force = mass x acceleration = [M] x [LT^-2] = [MLT^-2].",
    difficulty: "Medium"
  },
  {
    id: 18,
    topic: "Dimensions",
    question: "What is the dimensional formula for Velocity/Speed?",
    options: [
      "[LT]",
      "[LT^-1]",
      "[L^2T^-2]",
      "[MLT^-1]"
    ],
    answer: "[LT^-1]",
    explanation: "Velocity is length divided by time, so [L]/[T] = [LT^-1].",
    difficulty: "Easy"
  },
  {
    id: 19,
    topic: "Dimensions",
    question: "Which physical quantity has the dimensional formula [ML^-3T^0]?",
    options: [
      "Force",
      "Density",
      "Acceleration",
      "Energy"
    ],
    answer: "Density",
    explanation: "Mass density is Mass/Volume = [M]/[L^3] = [ML^-3].",
    difficulty: "Medium"
  },
  {
    id: 20,
    topic: "Dimensions",
    question: "What is the dimensional formula for Acceleration?",
    options: [
      "[LT^-1]",
      "[LT^-2]",
      "[L^2T]",
      "[MLT^-2]"
    ],
    answer: "[LT^-2]",
    explanation: "Acceleration is velocity/time = [LT^-1]/[T] = [LT^-2].",
    difficulty: "Easy"
  },
  {
    id: 21,
    topic: "Dimensional Analysis",
    question: "According to the principle of homogeneity, which operation is valid?",
    options: [
      "Adding Force to Velocity",
      "Subtracting Current from Temperature",
      "Adding Velocity to Speed",
      "Adding Mass to Length"
    ],
    answer: "Adding Velocity to Speed",
    explanation: "Magnitudes of physical quantities can only be added or subtracted if they have the same dimensions.",
    difficulty: "Concept"
  },
  {
    id: 22,
    topic: "Dimensional Analysis",
    question: "In the equation x = x0 + v0t + (1/2)at^2, what must be the dimensions of the term (1/2)at^2?",
    options: [
      "[L]",
      "[LT^-1]",
      "[LT^-2]",
      "[T]"
    ],
    answer: "[L]",
    explanation: "For the equation to be consistent, every term must have the same dimension as 'x', which is Length [L].",
    difficulty: "Medium"
  },
  {
    id: 23,
    topic: "Dimensional Analysis",
    question: "Which of the following functions must be dimensionless?",
    options: [
      "Exponential functions",
      "Trigonometric functions",
      "Logarithmic functions",
      "All of the above"
    ],
    answer: "All of the above",
    explanation: "The arguments of special functions such as trigonometric, logarithmic, and exponential functions must be dimensionless.",
    difficulty: "Concept"
  },
  {
    id: 24,
    topic: "Dimensional Analysis",
    question: "The period of oscillation T is given by T = 2π√(l/g). What are the dimensions of √(l/g)?",
    options: [
      "[T^-1]",
      "[T]",
      "[T^2]",
      "[L]"
    ],
    answer: "[T]",
    explanation: "LHS is Time [T]. For consistency, RHS must also be [T]. sqrt(L/LT^-2) = sqrt(T^2) = [T].",
    difficulty: "Medium"
  },
  {
    id: 25,
    topic: "Dimensional Analysis",
    question: "Which of the following formulas for Kinetic Energy (K) is dimensionally consistent?",
    options: [
      "K = m^2 v^3",
      "K = (1/2) m v^2",
      "K = ma",
      "K = (1/2) m v^2 + ma"
    ],
    answer: "K = (1/2) m v^2",
    explanation: "Energy has dimensions [ML^2T^-2]. Only mv^2 matches this. Option D adds terms with different dimensions, which is invalid.",
    difficulty: "Medium"
  },
  {
    id: 26,
    topic: "SI Base Units",
    question: "What is the SI unit of Thermodynamic Temperature?",
    options: [
      "Celsius",
      "Fahrenheit",
      "Kelvin",
      "Rankine"
    ],
    answer: "Kelvin",
    explanation: "The kelvin, symbol K, is the SI unit of thermodynamic temperature.",
    difficulty: "Easy"
  },
  {
    id: 27,
    topic: "SI Base Units",
    question: "What is the SI unit of Luminous Intensity?",
    options: [
      "Lumen",
      "Candela",
      "Lux",
      "Watt"
    ],
    answer: "Candela",
    explanation: "The candela, symbol cd, is the SI unit of luminous intensity.",
    difficulty: "Easy"
  },
  {
    id: 28,
    topic: "SI Base Units",
    question: "The mole is defined based on the fixed numerical value of which constant?",
    options: [
      "Planck constant",
      "Boltzmann constant",
      "Avogadro constant",
      "Speed of light"
    ],
    answer: "Avogadro constant",
    explanation: "The mole is defined by taking the fixed numerical value of the Avogadro constant.",
    difficulty: "Medium"
  },
  {
    id: 29,
    topic: "Dimensional Analysis",
    question: "Identify the pair of quantities that have the same dimensions.",
    options: [
      "Force and Energy",
      "Energy and Work",
      "Force and Power",
      "Power and Energy"
    ],
    answer: "Energy and Work",
    explanation: "Both Energy and Work have the dimensional formula [ML^2T^-2] (Force x Displacement).",
    difficulty: "Medium"
  },
  {
    id: 30,
    topic: "Significant Figures",
    question: "The length 2.308 cm converted to micrometers is 23080 µm. How many significant figures does 23080 have in this context?",
    options: [
      "3",
      "4",
      "5",
      "Ambiguous"
    ],
    answer: "4",
    explanation: "A change of units does not change the number of significant figures. 2.308 has 4, so 23080 µm (derived from it) must also represent 4.",
    difficulty: "Hard"
  },
  {
    id: 31,
    topic: "Combinations of Errors",
    question: "If R = R1 + R2, and errors are ∆R1 and ∆R2, what is the error ∆R?",
    options: [
      "∆R1 - ∆R2",
      "∆R1 + ∆R2",
      "sqrt(∆R1^2 + ∆R2^2)",
      "(∆R1 + ∆R2)/2"
    ],
    answer: "∆R1 + ∆R2",
    explanation: "For addition, the absolute errors add up.",
    difficulty: "Medium"
  },
  {
    id: 32,
    topic: "Dimensional Analysis",
    question: "If force F, length L, and time T are fundamental units, what is the dimension of Mass?",
    options: [
      "[FLT^-2]",
      "[FL^-1T^2]",
      "[FL^-1T^-2]",
      "[F^-1LT^-2]"
    ],
    answer: "[FL^-1T^2]",
    explanation: "F = ma = m(L/T^2). Rearranging for m: m = F * T^2 / L = [FL^-1T^2].",
    difficulty: "Hard"
  },
  {
    id: 33,
    topic: "Unit Conversions",
    question: "1 parsec is defined as the distance at which an arc of length 1 AU subtends an angle of:",
    options: [
      "1 degree",
      "1 minute",
      "1 second",
      "1 radian"
    ],
    answer: "1 second",
    explanation: "Parsec is related to parallax of 1 arc second (Common physics knowledge derived from 'par-sec').",
    difficulty: "Medium"
  },
  {
    id: 34,
    topic: "Dimensions",
    question: "Which of the following is a dimensionless quantity?",
    options: [
      "Angle",
      "Force",
      "Time",
      "Mass"
    ],
    answer: "Angle",
    explanation: "Plane angle is ratio of length/length (ds/r), making it dimensionless.",
    difficulty: "Easy"
  },
  {
    id: 35,
    topic: "Dimensional Analysis",
    question: "The dimensional formula [ML^2T^-3] represents which quantity?",
    options: [
      "Work",
      "Power",
      "Pressure",
      "Momentum"
    ],
    answer: "Power",
    explanation: "Power = Work/Time = [ML^2T^-2] / [T] = [ML^2T^-3].",
    difficulty: "Hard"
  },
  {
    id: 36,
    topic: "Measurement",
    question: "The precision of a measurement depends on:",
    options: [
      "The measured value",
      "The least count of the measuring instrument",
      "The temperature",
      "The observer"
    ],
    answer: "The least count of the measuring instrument",
    explanation: "Significant figures indicate precision which depends on the least count of the measuring instrument.",
    difficulty: "Easy"
  },
  {
    id: 37,
    topic: "Significant Figures",
    question: "Solve 0.307 m - 0.304 m and express the result with correct precision.",
    options: [
      "0.003 m",
      "3 x 10^-3 m",
      "0.0030 m",
      "3.0 x 10^-3 m"
    ],
    answer: "3 x 10^-3 m",
    explanation: "0.003 m has only 1 significant figure. It is better expressed as 3x10^-3 m. We do not write 3.00x10^-3 because subtraction reduces precision here.",
    difficulty: "Hard"
  },
  {
    id: 38,
    topic: "Dimensional Analysis",
    question: "In the formula T = k g^x l^y, if dimensions equate to [T], what are x and y?",
    options: [
      "x = 1/2, y = 1/2",
      "x = -1/2, y = 1/2",
      "x = 1/2, y = -1/2",
      "x = 1, y = 1"
    ],
    answer: "x = -1/2, y = 1/2",
    explanation: "T = k * (LT^-2)^x * (L)^y. Powers of T: -2x = 1 -> x = -1/2. Powers of L: x + y = 0 -> y = 1/2.",
    difficulty: "Hard"
  },
  {
    id: 39,
    topic: "Conversions",
    question: "1 degree is equal to how many minutes?",
    options: [
      "100 min",
      "60 min",
      "3600 min",
      "30 min"
    ],
    answer: "60 min",
    explanation: "1 degree = 60 minutes.",
    difficulty: "Easy"
  },
  {
    id: 40,
    topic: "Conversions",
    question: "1 hectare is equal to how many square meters?",
    options: [
      "100 m^2",
      "1000 m^2",
      "10^4 m^2",
      "10^6 m^2"
    ],
    answer: "10^4 m^2",
    explanation: "1 hectare (ha) = 1 hm^2 = 10^4 m^2.",
    difficulty: "Medium"
  },
  {
    id: 41,
    topic: "Error Analysis",
    question: "If x = a^n, and relative error in a is ∆a/a, what is the relative error in x?",
    options: [
      "∆a/a",
      "n(∆a/a)",
      "(∆a/a)^n",
      "n + ∆a/a"
    ],
    answer: "n(∆a/a)",
    explanation: "For a quantity raised to a power n, the relative error is n times the relative error of the individual quantity (Derived from error combination rules).",
    difficulty: "Medium"
  },
  {
    id: 42,
    topic: "Dimensional Consistency",
    question: "Why is the equation y = a sin(vt) dimensionally incorrect if y is displacement, v is velocity, and t is time?",
    options: [
      "Sine function cannot have units",
      "vt has dimensions [L], but arguments of sine must be dimensionless",
      "y has dimensions [L]",
      "Amplitude 'a' is not defined"
    ],
    answer: "vt has dimensions [L], but arguments of sine must be dimensionless",
    explanation: "Arguments of trigonometric functions must be dimensionless. v*t = [LT^-1][T] = [L], which is not dimensionless.",
    difficulty: "Hard"
  },
  {
    id: 43,
    topic: "SI Units",
    question: "Which of the following is NOT an SI base unit?",
    options: [
      "Ampere",
      "Kelvin",
      "Joule",
      "Mole"
    ],
    answer: "Joule",
    explanation: "Joule is a derived unit (for energy). Ampere, Kelvin, and Mole are base units.",
    difficulty: "Easy"
  },
  {
    id: 44,
    topic: "Conversions",
    question: "One Unified Atomic Mass Unit (u) is approximately:",
    options: [
      "1.66 x 10^-27 kg",
      "9.11 x 10^-31 kg",
      "1.67 x 10^-24 kg",
      "6.02 x 10^23 kg"
    ],
    answer: "1.66 x 10^-27 kg",
    explanation: "Standard constant value for 1 amu (u).",
    difficulty: "Medium"
  },
  {
    id: 45,
    topic: "Dimensions",
    question: "Check the consistency: Distance = velocity / time. Is this correct?",
    options: [
      "Yes",
      "No, dimensions are [L] = [L T^-2]",
      "No, dimensions are [L] = [L]",
      "No, dimensions are [L] = [T]"
    ],
    answer: "No, dimensions are [L] = [L T^-2]",
    explanation: "Distance is [L]. Velocity/Time = [LT^-1]/[T] = [LT^-2]. [L] != [LT^-2], so it is incorrect.",
    difficulty: "Medium"
  },
  {
    id: 46,
    topic: "Unit Systems",
    question: "In the CGS system, the unit for force is:",
    options: [
      "Newton",
      "Dyne",
      "Poundal",
      "Watt"
    ],
    answer: "Dyne",
    explanation: "The CGS unit of force is the dyne (Derived from cm, gram, second).",
    difficulty: "Medium"
  },
  {
    id: 47,
    topic: "Significant Figures",
    question: "How many significant figures are in the number 0.06900?",
    options: [
      "2",
      "3",
      "4",
      "5"
    ],
    answer: "4",
    explanation: "Leading zeros are not significant. Trailing zeros after a decimal point are significant. 6, 9, 0, 0 are significant.",
    difficulty: "Medium"
  },
  {
    id: 48,
    topic: "Error Analysis",
    question: "If a measurement is 16.2 ± 0.1 cm, what is the percentage error?",
    options: [
      "~0.1%",
      "~0.6%",
      "~1.0%",
      "~6.0%"
    ],
    answer: "~0.6%",
    explanation: "(0.1 / 16.2) * 100 ≈ 0.617%.",
    difficulty: "Medium"
  },
  {
    id: 49,
    topic: "Dimensional Analysis",
    question: "Does dimensional consistency guarantee that an equation is physically correct?",
    options: [
      "Yes, always.",
      "No, dimensionless constants may be wrong.",
      "Yes, if units are SI.",
      "No, only if units are CGS."
    ],
    answer: "No, dimensionless constants may be wrong.",
    explanation: "A dimensionally correct equation need not be an exact correct equation (e.g., missing 1/2 in kinetic energy).",
    difficulty: "Concept"
  },
  {
    id: 50,
    topic: "Conversions",
    question: "What is the value of 1 bar in Pascals?",
    options: [
      "10^3 Pa",
      "10^4 Pa",
      "10^5 Pa",
      "10^6 Pa"
    ],
    answer: "10^5 Pa",
    explanation: "1 bar = 0.1 MPa = 10^5 Pa.",
    difficulty: "Medium"
  }
];