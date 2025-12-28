// kinetic_theory.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Ideal Gas",
    question: "The Ideal Gas Equation is given by:",
    options: [
      "PV = nRT",
      "PV = kT",
      "P/V = RT",
      "PV = n/RT"
    ],
    answer: "PV = nRT",
    explanation: "This describes the relationship between Pressure, Volume, Temperature and number of moles.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Constants",
    question: "Boltzmann Constant (kB) is related to Gas Constant (R) and Avogadro's Number (NA) by:",
    options: [
      "kB = R / NA",
      "kB = R * NA",
      "kB = NA / R",
      "kB = R + NA"
    ],
    answer: "kB = R / NA",
    explanation: "Boltzmann constant is the gas constant per molecule: kB = R/NA.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Avogadro's Hypothesis",
    question: "Avogadro's hypothesis states that equal volumes of all gases at the same temperature and pressure contain:",
    options: [
      "Equal masses",
      "Equal number of molecules",
      "Equal densities",
      "Different number of molecules"
    ],
    answer: "Equal number of molecules",
    explanation: "This is a fundamental law consistent with the kinetic theory.",
    difficulty: "Easy"
  },
  {
    id: 4,
    topic: "Pressure",
    question: "According to Kinetic Theory, the pressure P exerted by an ideal gas is:",
    options: [
      "P = (1/3) nm v²(mean)",
      "P = (1/3) nm v",
      "P = nm v²",
      "P = (1/2) nm v²"
    ],
    answer: "P = (1/3) nm v²(mean)",
    explanation: "Pressure is related to the mean square speed of molecules: P = 1/3 nm <v²>.",
    difficulty: "Medium"
  },
  {
    id: 5,
    topic: "Kinetic Energy",
    question: "The average kinetic energy of a molecule is proportional to:",
    options: [
      "Pressure",
      "Volume",
      "Absolute Temperature",
      "Mass"
    ],
    answer: "Absolute Temperature",
    explanation: "E = (3/2)kBT. Kinetic energy depends only on the absolute temperature T.",
    difficulty: "Concept"
  },
  {
    id: 6,
    topic: "RMS Speed",
    question: "The Root Mean Square (rms) speed, v_rms, is given by:",
    options: [
      "√(3kBT/m)",
      "√(2kBT/m)",
      "√(8kBT/πm)",
      "3kBT/m"
    ],
    answer: "√(3kBT/m)",
    explanation: "v_rms = √(3kBT/m) where m is mass of one molecule.",
    difficulty: "Medium"
  },
  {
    id: 7,
    topic: "RMS Speed",
    question: "In terms of molar mass M, v_rms is:",
    options: [
      "√(3RT/M)",
      "√(RT/M)",
      "√(3RM/T)",
      "√(8RT/M)"
    ],
    answer: "√(3RT/M)",
    explanation: "Using molar mass M and gas constant R, v_rms = √(3RT/M).",
    difficulty: "Medium"
  },
  {
    id: 8,
    topic: "Energy",
    question: "The mean translational kinetic energy per molecule is:",
    options: [
      "(1/2) kBT",
      "kBT",
      "(3/2) kBT",
      "(5/2) kBT"
    ],
    answer: "(3/2) kBT",
    explanation: "For 3 degrees of freedom (translation), energy is 3 * (1/2)kBT.",
    difficulty: "Medium"
  },
  {
    id: 9,
    topic: "Relation",
    question: "The relation between Pressure (P) and Kinetic Energy per unit volume (E) is:",
    options: [
      "P = E",
      "P = (2/3) E",
      "P = (1/3) E",
      "P = (3/2) E"
    ],
    answer: "P = (2/3) E",
    explanation: "P = (1/3)nm<v²> and E = (1/2)nm<v²>. Thus P = (2/3)E.",
    difficulty: "Medium"
  },
  {
    id: 10,
    topic: "Gas Laws",
    question: "Boyle's Law states that at constant temperature:",
    options: [
      "P ∝ V",
      "P ∝ 1/V",
      "P ∝ T",
      "V ∝ T"
    ],
    answer: "P ∝ 1/V",
    explanation: "PV = constant at constant T, so P is inversely proportional to V.",
    difficulty: "Easy"
  },
  {
    id: 11,
    topic: "Gas Laws",
    question: "Charles' Law relates Volume and Temperature as (at constant Pressure):",
    options: [
      "V ∝ T",
      "V ∝ 1/T",
      "V ∝ T²",
      "V = constant"
    ],
    answer: "V ∝ T",
    explanation: "V/T = constant at constant P.",
    difficulty: "Easy"
  },
  {
    id: 12,
    topic: "Dalton's Law",
    question: "The total pressure of a mixture of non-interacting gases is:",
    options: [
      "Product of partial pressures",
      "Sum of partial pressures",
      "Difference of partial pressures",
      "Mean of partial pressures"
    ],
    answer: "Sum of partial pressures",
    explanation: "Dalton's Law of Partial Pressures: P_total = P1 + P2 + ....",
    difficulty: "Easy"
  },
  {
    id: 13,
    topic: "Degrees of Freedom",
    question: "A monatomic gas molecule (like Helium) has how many degrees of freedom?",
    options: [
      "1",
      "2",
      "3",
      "5"
    ],
    answer: "3",
    explanation: "It has only 3 translational degrees of freedom.",
    difficulty: "Easy"
  },
  {
    id: 14,
    topic: "Degrees of Freedom",
    question: "A rigid diatomic molecule (like O2 at room temp) has how many degrees of freedom?",
    options: [
      "3",
      "5",
      "6",
      "7"
    ],
    answer: "5",
    explanation: "3 translational + 2 rotational = 5 degrees of freedom.",
    difficulty: "Medium"
  },
  {
    id: 15,
    topic: "Degrees of Freedom",
    question: "At high temperatures, a diatomic molecule acquires vibrational modes, making total dof:",
    options: [
      "5",
      "6",
      "7",
      "9"
    ],
    answer: "7",
    explanation: "3 translational + 2 rotational + 2 vibrational (KE+PE) = 7.",
    difficulty: "Medium"
  },
  {
    id: 16,
    topic: "Equipartition of Energy",
    question: "The Law of Equipartition of Energy states that energy associated with each degree of freedom is:",
    options: [
      "kBT",
      "(1/2) kBT",
      "(3/2) kBT",
      "RT"
    ],
    answer: "(1/2) kBT",
    explanation: "In equilibrium, energy is shared equally: (1/2)kBT per degree of freedom.",
    difficulty: "Concept"
  },
  {
    id: 17,
    topic: "Specific Heat",
    question: "For a monatomic gas, molar specific heat at constant volume Cv is:",
    options: [
      "(3/2) R",
      "(5/2) R",
      "(7/2) R",
      "R"
    ],
    answer: "(3/2) R",
    explanation: "U = (3/2)RT, so Cv = dU/dT = (3/2)R.",
    difficulty: "Medium"
  },
  {
    id: 18,
    topic: "Specific Heat",
    question: "For a rigid diatomic gas, Cv is:",
    options: [
      "(3/2) R",
      "(5/2) R",
      "(7/2) R",
      "(9/2) R"
    ],
    answer: "(5/2) R",
    explanation: "U = (5/2)RT (5 dof), so Cv = (5/2)R.",
    difficulty: "Medium"
  },
  {
    id: 19,
    topic: "Specific Heat Ratio",
    question: "The ratio γ = Cp/Cv for a monatomic gas is:",
    options: [
      "1.40",
      "1.67",
      "1.33",
      "1.29"
    ],
    answer: "1.67",
    explanation: "γ = (5/2 R) / (3/2 R) = 5/3 ≈ 1.67.",
    difficulty: "Medium"
  },
  {
    id: 20,
    topic: "Specific Heat Ratio",
    question: "The ratio γ = Cp/Cv for a diatomic gas (rigid) is:",
    options: [
      "1.67",
      "1.40",
      "1.33",
      "1.29"
    ],
    answer: "1.40",
    explanation: "γ = (7/2 R) / (5/2 R) = 7/5 = 1.4.",
    difficulty: "Medium"
  },
  {
    id: 21,
    topic: "Solids",
    question: "According to the Law of Equipartition, the specific heat capacity of solids (at high T) approaches:",
    options: [
      "R",
      "2R",
      "3R",
      "4R"
    ],
    answer: "3R",
    explanation: "Atoms in solids vibrate in 3D (3 KE + 3 PE terms = 6 dof terms). Energy = 6 * (1/2)kT = 3kT. Cv = 3R.",
    difficulty: "Medium"
  },
  {
    id: 22,
    topic: "Water",
    question: "The specific heat capacity of water molecules (treated as 3 atoms) is approx:",
    options: [
      "3R",
      "6R",
      "9R",
      "12R"
    ],
    answer: "9R",
    explanation: "Water has 3 atoms -> 9 dof? Actually, rotational/vibrational modes give C ~ 9R theoretically.",
    difficulty: "Hard"
  },
  {
    id: 23,
    topic: "Mean Free Path",
    question: "Mean Free Path (l) is defined as:",
    options: [
      "Total distance traveled by a molecule",
      "Average distance between successive collisions",
      "Distance between two molecules",
      "Size of a molecule"
    ],
    answer: "Average distance between successive collisions",
    explanation: "Definition of mean free path.",
    difficulty: "Easy"
  },
  {
    id: 24,
    topic: "Mean Free Path Formula",
    question: "The formula for mean free path l is (n = number density, d = diameter):",
    options: [
      "l = 1 / (n π d²)",
      "l = 1 / (√2 n π d²)",
      "l = n π d²",
      "l = √2 n π d²"
    ],
    answer: "l = 1 / (√2 n π d²)",
    explanation: "Standard formula deriving from collision probability: l = 1/(√2 n π d²).",
    difficulty: "Hard"
  },
  {
    id: 25,
    topic: "Mean Free Path",
    question: "How does mean free path depend on pressure P (at const T)?",
    options: [
      "l ∝ P",
      "l ∝ 1/P",
      "l ∝ P²",
      "Independent of P"
    ],
    answer: "l ∝ 1/P",
    explanation: "Since n = P/kT, l is inversely proportional to n, thus l ∝ 1/P.",
    difficulty: "Concept"
  },
  {
    id: 26,
    topic: "Numerical",
    question: "What is the average kinetic energy of a molecule at 300 K? (kB = 1.38 x 10⁻²³ J/K)",
    options: [
      "6.21 x 10⁻²¹ J",
      "4.14 x 10⁻²¹ J",
      "2.07 x 10⁻²¹ J",
      "1.38 x 10⁻²¹ J"
    ],
    answer: "6.21 x 10⁻²¹ J",
    explanation: "E = 3/2 kB T = 1.5 * 1.38e-23 * 300 = 6.21e-21 J.",
    difficulty: "Medium"
  },
  {
    id: 27,
    topic: "Numerical",
    question: "Compare v_rms of Hydrogen (M=2) and Oxygen (M=32) at same T.",
    options: [
      "v_H2 = v_O2",
      "v_H2 = 4 v_O2",
      "v_H2 = 16 v_O2",
      "v_O2 = 4 v_H2"
    ],
    answer: "v_H2 = 4 v_O2",
    explanation: "v_rms ∝ 1/√M. Ratio = √(32/2) = √16 = 4. Hydrogen moves 4 times faster.",
    difficulty: "Medium"
  },
  {
    id: 28,
    topic: "Assumptions",
    question: "Which is NOT an assumption of Kinetic Theory of Gases?",
    options: [
      "Collisions are elastic",
      "Molecules are point masses",
      "Inter-molecular forces are strong",
      "Molecules move in straight lines between collisions"
    ],
    answer: "Inter-molecular forces are strong",
    explanation: "Kinetic theory assumes inter-molecular forces are negligible (ideal gas).",
    difficulty: "Easy"
  },
  {
    id: 29,
    topic: "Concept",
    question: "The pressure of a gas is the result of:",
    options: [
      "Weight of gas molecules",
      "Potential energy of molecules",
      "Collisions of molecules with vessel walls",
      "Collisions between molecules"
    ],
    answer: "Collisions of molecules with vessel walls",
    explanation: "Change in momentum upon wall impact creates force/pressure.",
    difficulty: "Concept"
  },
  {
    id: 30,
    topic: "Concept",
    question: "If the temperature of a gas is doubled, the rms speed increases by a factor of:",
    options: [
      "2",
      "4",
      "√2",
      "1/2"
    ],
    answer: "√2",
    explanation: "v_rms ∝ √T. If T doubles, v becomes √2 times.",
    difficulty: "Easy"
  },
  {
    id: 31,
    topic: "Numerical",
    question: "Calculate rms speed of Nitrogen (M=28g/mol) at 300K. (R=8.31)",
    options: [
      "517 m/s",
      "290 m/s",
      "100 m/s",
      "1000 m/s"
    ],
    answer: "517 m/s",
    explanation: "v = √(3 * 8.31 * 300 / 0.028) ≈ 517 m/s.",
    difficulty: "Hard"
  },
  {
    id: 32,
    topic: "Polyatomic Gas",
    question: "A polyatomic gas with 3 translational and 3 rotational degrees of freedom has Cp/Cv equal to:",
    options: [
      "1.33 (4/3)",
      "1.40",
      "1.67",
      "1.5"
    ],
    answer: "1.33 (4/3)",
    explanation: "f = 6. Cv = 3R, Cp = 4R. γ = 4/3 = 1.33.",
    difficulty: "Hard"
  },
  {
    id: 33,
    topic: "Concept",
    question: "Internal energy of an ideal gas is purely:",
    options: [
      "Potential Energy",
      "Kinetic Energy",
      "Chemical Energy",
      "Nuclear Energy"
    ],
    answer: "Kinetic Energy",
    explanation: "Since there are no intermolecular forces (PE=0), U is sum of KE only.",
    difficulty: "Concept"
  },
  {
    id: 34,
    topic: "Relation",
    question: "Relation between mean speed (v_avg), rms speed (v_rms) and most probable speed (v_mp) is:",
    options: [
      "v_mp < v_avg < v_rms",
      "v_rms < v_avg < v_mp",
      "v_avg = v_rms = v_mp",
      "v_mp > v_avg > v_rms"
    ],
    answer: "v_mp < v_avg < v_rms",
    explanation: "Maxwell-Boltzmann distribution: v_mp < v_avg < v_rms (Ratio 1 : 1.128 : 1.224).",
    difficulty: "Medium"
  },
  {
    id: 35,
    topic: "Mean Free Path",
    question: "If the diameter of a molecule is doubled, the mean free path:",
    options: [
      "Doubles",
      "Halves",
      "Becomes 1/4th",
      "Remains same"
    ],
    answer: "Becomes 1/4th",
    explanation: "l ∝ 1/d². If d doubles, l becomes 1/4.",
    difficulty: "Medium"
  },
  {
    id: 36,
    topic: "Concept",
    question: "Brownian motion provides evidence for:",
    options: [
      "Wave nature of light",
      "Particle nature of matter (atoms/molecules)",
      "Relativity",
      "Gravity"
    ],
    answer: "Particle nature of matter (atoms/molecules)",
    explanation: "Random motion of pollen grains is due to collisions with fluid molecules.",
    difficulty: "Fact"
  },
  {
    id: 37,
    topic: "Ideal Gas",
    question: "A real gas behaves as an ideal gas at:",
    options: [
      "High Pressure and Low Temperature",
      "Low Pressure and High Temperature",
      "High Pressure and High Temperature",
      "Low Pressure and Low Temperature"
    ],
    answer: "Low Pressure and High Temperature",
    explanation: "Under these conditions, potential energy of interaction is negligible.",
    difficulty: "Concept"
  },
  {
    id: 38,
    topic: "Numerical",
    question: "Number of degrees of freedom for CO2 (linear triatomic) at moderate T:",
    options: [
      "3",
      "5",
      "6",
      "7"
    ],
    answer: "5",
    explanation: "Linear polyatomic molecules behave like diatomic molecules (3 trans + 2 rot) = 5 dof ignoring vibration.",
    difficulty: "Medium"
  },
  {
    id: 39,
    topic: "Specific Heat",
    question: "Why is Cp > Cv?",
    options: [
      "Gas expands at constant pressure doing work",
      "Gas cools down",
      "Heat is lost",
      "Pressure increases"
    ],
    answer: "Gas expands at constant pressure doing work",
    explanation: "At const P, heat supplied increases U AND does external work. At const V, all heat goes to U.",
    difficulty: "Concept"
  },
  {
    id: 40,
    topic: "RMS Speed",
    question: "Escape velocity on Earth is 11.2 km/s. For Hydrogen to escape, T must be very high. Which speed matters?",
    options: [
      "Average Speed",
      "RMS Speed",
      "Most Probable Speed",
      "Instantaneous Speed"
    ],
    answer: "RMS Speed",
    explanation: "RMS speed determines the average energy available to escape gravity.",
    difficulty: "Application"
  },
  {
    id: 41,
    topic: "Mean Free Path",
    question: "If density (n) is doubled, mean free path:",
    options: [
      "Doubles",
      "Halves",
      "Remains same",
      "Quadruples"
    ],
    answer: "Halves",
    explanation: "l ∝ 1/n. Higher density means more frequent collisions, shorter path.",
    difficulty: "Easy"
  },
  {
    id: 42,
    topic: "Constant",
    question: "The value of NA (Avogadro number) is:",
    options: [
      "6.02 x 10²³",
      "1.38 x 10²³",
      "8.31 x 10²³",
      "9.8 x 10²³"
    ],
    answer: "6.02 x 10²³",
    explanation: "Standard constant value.",
    difficulty: "Easy"
  },
  {
    id: 43,
    topic: "Law",
    question: "Which law explains why tires burst in summer?",
    options: [
      "Boyle's Law",
      "Charles' / Gay-Lussac's Law",
      "Avogadro's Law",
      "Newton's Law"
    ],
    answer: "Charles' / Gay-Lussac's Law",
    explanation: "P ∝ T at constant V. High T leads to high P, bursting the tire.",
    difficulty: "Application"
  },
  {
    id: 44,
    topic: "Degrees of Freedom",
    question: "Rotational degrees of freedom for a monatomic gas is:",
    options: [
      "0",
      "1",
      "2",
      "3"
    ],
    answer: "0",
    explanation: "Point masses have negligible moment of inertia, so no rotational energy.",
    difficulty: "Medium"
  },
  {
    id: 45,
    topic: "Numerical",
    question: "Find internal energy of 1 mole of Argon at 300K (R=8.3).",
    options: [
      "3735 J",
      "2000 J",
      "5000 J",
      "1200 J"
    ],
    answer: "3735 J",
    explanation: "U = 3/2 RT = 1.5 * 8.3 * 300 ≈ 3735 J.",
    difficulty: "Medium"
  },
  {
    id: 46,
    topic: "Mixture",
    question: "If 1 mole of monoatomic gas is mixed with 1 mole of diatomic gas, the mixture's specific heat ratio γ is:",
    options: [
      "1.5",
      "1.33",
      "1.67",
      "1.40"
    ],
    answer: "1.5",
    explanation: "Cv_mix = (1*1.5R + 1*2.5R)/2 = 2R. Cp_mix = 3R. γ = 3/2 = 1.5.",
    difficulty: "Hard"
  },
  {
    id: 47,
    topic: "Concept",
    question: "The total energy of an ideal gas depends on:",
    options: [
      "Temperature only",
      "Volume only",
      "Pressure only",
      "Container shape"
    ],
    answer: "Temperature only",
    explanation: "U is a function of T.",
    difficulty: "Easy"
  },
  {
    id: 48,
    topic: "Graph",
    question: "Isotherms for ideal gas are:",
    options: [
      "Straight lines parallel to axes",
      "Hyperbolas",
      "Parabolas",
      "Ellipses"
    ],
    answer: "Hyperbolas",
    explanation: "PV = constant represents a rectangular hyperbola on P-V graph.",
    difficulty: "Easy"
  },
  {
    id: 49,
    topic: "Pressure",
    question: "If mass of each molecule is halved and speed is doubled, pressure becomes:",
    options: [
      "Same",
      "Double",
      "Half",
      "4 times"
    ],
    answer: "Double",
    explanation: "P ∝ m v². P' ∝ (m/2)(2v)² = (m/2)(4v²) = 2 m v². Pressure doubles.",
    difficulty: "Medium"
  },
  {
    id: 50,
    topic: "Specific Heat",
    question: "Dulong and Petit's Law for solids states molar heat capacity is approx:",
    options: [
      "3R",
      "R",
      "5R",
      "Variable"
    ],
    answer: "3R",
    explanation: "At room temperature, C for many solids is approx 3R (24.9 J/mol K).",
    difficulty: "Fact"
  }
];