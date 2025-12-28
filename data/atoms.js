// atoms.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Rutherford Model",
    question: "Rutherford's alpha scattering experiment proved the existence of:",
    options: ["Nucleus", "Electrons", "Neutrons", "Protons"],
    answer: "Nucleus",
    explanation: "Large angle scattering showed positive charge is concentrated in a tiny central core.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Distance of Closest Approach",
    question: "The distance of closest approach r₀ of an alpha particle (charge 2e) to a nucleus (charge Ze) is proportional to:",
    options: ["1/K", "K", "√K", "K²"],
    answer: "1/K",
    explanation: "At closest approach, Kinetic Energy K = Potential Energy (k * 2e * Ze / r₀), so r₀ ∝ 1/K.",
    difficulty: "Medium"
  },
  {
    id: 3,
    topic: "Bohr Model",
    question: "Bohr's quantization condition for angular momentum L is:",
    options: ["L = nh/2π", "L = n h", "L = nh/π", "L = h/2πn"],
    answer: "L = nh/2π",
    explanation: "Angular momentum is an integral multiple of h/2π.",
    difficulty: "Easy"
  },
  {
    id: 4,
    topic: "Radius",
    question: "The radius of the nth orbit in hydrogen atom is proportional to:",
    options: ["n²", "n", "1/n", "1/n²"],
    answer: "n²",
    explanation: "r_n = (n²h²ε₀) / (πme²). Radius is proportional to n².",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "Velocity",
    question: "The velocity of electron in nth orbit is proportional to:",
    options: ["1/n", "n", "n²", "1/n²"],
    answer: "1/n",
    explanation: "v_n = e² / (2nhε₀). Velocity is inversely proportional to n.",
    difficulty: "Medium"
  },
  {
    id: 6,
    topic: "Energy",
    question: "Total energy E of electron in nth orbit is:",
    options: ["-13.6/n² eV", "-13.6/n eV", "13.6/n² eV", "-13.6 n² eV"],
    answer: "-13.6/n² eV",
    explanation: "Standard energy level formula for Hydrogen.",
    difficulty: "Easy"
  },
  {
    id: 7,
    topic: "Energy Relation",
    question: "Relation between Kinetic Energy (K) and Total Energy (E) in Bohr atom is:",
    options: ["K = -E", "K = E", "K = -2E", "K = E/2"],
    answer: "K = -E",
    explanation: "Total Energy E is negative, K is positive. Magnitude of E equals K.",
    difficulty: "Medium"
  },
  {
    id: 8,
    topic: "Energy Relation",
    question: "Relation between Potential Energy (U) and Total Energy (E) is:",
    options: ["U = 2E", "U = -E", "U = E", "U = -2E"],
    answer: "U = 2E",
    explanation: "Potential energy is twice the total energy (and negative).",
    difficulty: "Medium"
  },
  {
    id: 9,
    topic: "Spectral Series",
    question: "Which spectral series of Hydrogen lies in the visible region?",
    options: ["Lyman", "Balmer", "Paschen", "Brackett"],
    answer: "Balmer",
    explanation: "Balmer series (transitions to n=2) corresponds to visible light.",
    difficulty: "Easy"
  },
  {
    id: 10,
    topic: "Spectral Series",
    question: "Which series lies in the UV region?",
    options: ["Lyman", "Balmer", "Paschen", "Pfund"],
    answer: "Lyman",
    explanation: "Lyman series (transitions to n=1) involves highest energy changes (UV).",
    difficulty: "Easy"
  },
  {
    id: 11,
    topic: "Numerical",
    question: "The ground state energy of H-atom is -13.6 eV. Energy of the first excited state (n=2) is:",
    options: ["-3.4 eV", "-1.51 eV", "-6.8 eV", "+3.4 eV"],
    answer: "-3.4 eV",
    explanation: "E2 = -13.6 / 2² = -13.6 / 4 = -3.4 eV.",
    difficulty: "Medium"
  },
  {
    id: 12,
    topic: "Ionization Energy",
    question: "The ionization energy of Hydrogen atom is:",
    options: ["13.6 eV", "-13.6 eV", "0 eV", "3.4 eV"],
    answer: "13.6 eV",
    explanation: "Energy required to remove electron from ground state (n=1) to infinity (0).",
    difficulty: "Easy"
  },
  {
    id: 13,
    topic: "Numerical",
    question: "Wavelength of the first line of Lyman series is approx:",
    options: ["1216 Å", "912 Å", "6563 Å", "4861 Å"],
    answer: "1216 Å",
    explanation: "1/λ = R(1 - 1/4) = 3R/4. λ = 4/3R ≈ 1216 Å.",
    difficulty: "Medium"
  },
  {
    id: 14,
    topic: "Rydberg Constant",
    question: "Value of Rydberg constant R is approx:",
    options: ["1.097 x 10^7 m⁻¹", "6.63 x 10^-34", "3 x 10^8", "1.6 x 10^-19"],
    answer: "1.097 x 10^7 m⁻¹",
    explanation: "Standard constant for Hydrogen spectrum.",
    difficulty: "Fact"
  },
  {
    id: 15,
    topic: "Bohr Radius",
    question: "The radius of the first orbit of Hydrogen (Bohr radius a₀) is:",
    options: ["0.529 Å", "1 Å", "0.1 nm", "5.29 Å"],
    answer: "0.529 Å",
    explanation: "a₀ = 0.529 x 10^-10 m.",
    difficulty: "Fact"
  },
  {
    id: 16,
    topic: "Limitations",
    question: "Bohr's model applies only to:",
    options: ["Hydrogen-like (single electron) atoms", "All atoms", "Alkali metals", "Multi-electron atoms"],
    answer: "Hydrogen-like (single electron) atoms",
    explanation: "It fails for multi-electron systems due to e-e repulsion.",
    difficulty: "Concept"
  },
  {
    id: 17,
    topic: "Transitions",
    question: "When electron jumps from n=3 to n=1, the number of spectral lines possible is:",
    options: ["1", "2", "3", "6"],
    answer: "3",
    explanation: "Transitions: 3->1, 3->2, 2->1. Total 3 lines.",
    difficulty: "Medium"
  },
  {
    id: 18,
    topic: "De Broglie",
    question: "Bohr's quantization condition was explained by de Broglie as:",
    options: ["Stationary waves along the orbit", "Particle nature of electron", "Relativity", "Uncertainty"],
    answer: "Stationary waves along the orbit",
    explanation: "Circumference 2πr must equal integral number of wavelengths nλ.",
    difficulty: "Concept"
  },
  {
    id: 19,
    topic: "Impact Parameter",
    question: "In alpha scattering, if impact parameter is zero, scattering angle is:",
    options: ["0°", "90°", "180°", "45°"],
    answer: "180°",
    explanation: "Head-on collision results in backscattering (rebound).",
    difficulty: "Medium"
  },
  {
    id: 20,
    topic: "Excitation",
    question: "Excitation energy of first excited state of Hydrogen is:",
    options: ["10.2 eV", "3.4 eV", "13.6 eV", "0 eV"],
    answer: "10.2 eV",
    explanation: "E2 - E1 = -3.4 - (-13.6) = 10.2 eV.",
    difficulty: "Medium"
  },
  {
    id: 21,
    topic: "Spectrum",
    question: "Hydrogen spectrum is:",
    options: ["Line spectrum", "Continuous spectrum", "Band spectrum", "Absorption only"],
    answer: "Line spectrum",
    explanation: "Discrete energy levels produce discrete spectral lines.",
    difficulty: "Easy"
  },
  {
    id: 22,
    topic: "Alpha Particle",
    question: "An alpha particle is:",
    options: ["Helium nucleus (He++)", "Hydrogen nucleus", "Lithium nucleus", "Electron"],
    answer: "Helium nucleus (He++)",
    explanation: "It consists of 2 protons and 2 neutrons.",
    difficulty: "Easy"
  },
  {
    id: 23,
    topic: "Numerical",
    question: "Ratio of radii of 1st and 2nd orbits of H-atom is:",
    options: ["1:2", "1:4", "2:1", "4:1"],
    answer: "1:4",
    explanation: "r ∝ n². Ratio is 1² : 2² = 1:4.",
    difficulty: "Easy"
  },
  {
    id: 24,
    topic: "Frequency",
    question: "Frequency of revolution in nth orbit is proportional to:",
    options: ["1/n³", "1/n²", "n²", "n³"],
    answer: "1/n³",
    explanation: "f = v / 2πr ∝ (1/n) / n² = 1/n³.",
    difficulty: "Hard"
  },
  {
    id: 25,
    topic: "Series Limit",
    question: "The shortest wavelength in Balmer series corresponds to transition:",
    options: ["n=3 to n=2", "n=∞ to n=2", "n=2 to n=1", "n=∞ to n=1"],
    answer: "n=∞ to n=2",
    explanation: "Max energy (shortest λ) is from infinity to the series ground state.",
    difficulty: "Medium"
  },
  {
    id: 26,
    topic: "Numerical",
    question: "If electron in H-atom jumps from n=3 to n=2, it emits photon of wavelength approx:",
    options: ["656 nm (H-alpha)", "486 nm", "121 nm", "91 nm"],
    answer: "656 nm (H-alpha)",
    explanation: "1/λ = R(1/4 - 1/9) = 5R/36. λ = 36/5R ≈ 656 nm.",
    difficulty: "Medium"
  },
  {
    id: 27,
    topic: "Stability",
    question: "Rutherford's model failed to explain:",
    options: ["Stability of atom", "Large angle scattering", "Net charge", "Existence of nucleus"],
    answer: "Stability of atom",
    explanation: "Accelerated electrons should radiate energy and spiral into nucleus.",
    difficulty: "Easy"
  },
  {
    id: 28,
    topic: "Absorption",
    question: "At room temperature, Hydrogen gas absorbs lines of:",
    options: ["Lyman series only", "Balmer series only", "Both", "Paschen series"],
    answer: "Lyman series only",
    explanation: "At room temp, all atoms are in ground state (n=1), so absorption starts from n=1.",
    difficulty: "Concept"
  },
  {
    id: 29,
    topic: "Isotope Effect",
    question: "Deuterium spectrum is slightly shifted from Hydrogen spectrum due to:",
    options: ["Difference in nuclear mass", "Difference in charge", "Difference in size", "No shift exists"],
    answer: "Difference in nuclear mass",
    explanation: "Reduced mass of electron depends on nuclear mass.",
    difficulty: "Hard"
  },
  {
    id: 30,
    topic: "Magnetic Field",
    question: "The magnetic field produced by electron in ground state at the nucleus is:",
    options: ["Zero", "Very large (~13 Tesla)", "Small", "Infinite"],
    answer: "Very large (~13 Tesla)",
    explanation: "Electron orbiting at high speed in small loop creates strong field.",
    difficulty: "Fact"
  },
  {
    id: 31,
    topic: "Constants",
    question: "Fine structure constant α is approximately:",
    options: ["1/137", "137", "1", "0.01"],
    answer: "1/137",
    explanation: "α = e² / (2ε₀hc) ≈ 1/137.",
    difficulty: "Fact"
  },
  {
    id: 32,
    topic: "Transition",
    question: "Which transition emits photon of maximum energy?",
    options: ["n=2 to n=1", "n=6 to n=2", "n=10 to n=3", "n=∞ to n=10"],
    answer: "n=2 to n=1",
    explanation: "Energy gap is largest between n=1 and n=2 (10.2 eV) compared to others.",
    difficulty: "Medium"
  },
  {
    id: 33,
    topic: "Laser",
    question: "Laser action is based on:",
    options: ["Stimulated Emission", "Spontaneous Emission", "Absorption", "Reflection"],
    answer: "Stimulated Emission",
    explanation: "Light Amplification by Stimulated Emission of Radiation.",
    difficulty: "Easy"
  },
  {
    id: 34,
    topic: "Ground State",
    question: "In ground state, the electron is:",
    options: ["Closest to nucleus", "Farthest from nucleus", "Stationary", "Unbound"],
    answer: "Closest to nucleus",
    explanation: "n=1 corresponds to minimum radius.",
    difficulty: "Easy"
  },
  {
    id: 35,
    topic: "Quantum Number",
    question: "Principal quantum number n determines:",
    options: ["Size and Energy of orbit", "Shape of orbit", "Orientation of orbit", "Spin"],
    answer: "Size and Energy of orbit",
    explanation: "Radius and Energy depend primarily on n.",
    difficulty: "Easy"
  },
  {
    id: 36,
    topic: "Wave Number",
    question: "Wave number is defined as:",
    options: ["1/λ", "λ", "c/λ", "hλ"],
    answer: "1/λ",
    explanation: "Number of waves per unit length.",
    difficulty: "Easy"
  },
  {
    id: 37,
    topic: "Paschen Series",
    question: "Paschen series lies in:",
    options: ["Infrared region", "Visible region", "UV region", "X-ray region"],
    answer: "Infrared region",
    explanation: "Transitions to n=3 produce IR.",
    difficulty: "Easy"
  },
  {
    id: 38,
    topic: "Pfund Series",
    question: "Series limit of Pfund series is obtained for transition:",
    options: ["∞ to 5", "6 to 5", "∞ to 1", "5 to 1"],
    answer: "∞ to 5",
    explanation: "Pfund series corresponds to nf = 5.",
    difficulty: "Medium"
  },
  {
    id: 39,
    topic: "Angular Momentum",
    question: "Angular momentum in 2nd orbit is:",
    options: ["h/π", "h/2π", "2h/π", "1.5 h/π"],
    answer: "h/π",
    explanation: "L = 2(h/2π) = h/π.",
    difficulty: "Medium"
  },
  {
    id: 40,
    topic: "Radius",
    question: "For a given n, radius is proportional to Z as:",
    options: ["1/Z", "Z", "Z²", "1/Z²"],
    answer: "1/Z",
    explanation: "r ∝ n²/Z. For same n, r ∝ 1/Z.",
    difficulty: "Medium"
  },
  {
    id: 41,
    topic: "Numerical",
    question: "How many revolutions does an electron make in the first orbit of H-atom in 1 second?",
    options: ["6.6 x 10^15", "10^12", "10^18", "100"],
    answer: "6.6 x 10^15",
    explanation: "f = v/2πr. High speed small radius leads to high frequency.",
    difficulty: "Hard"
  },
  {
    id: 42,
    topic: "Potential Energy",
    question: "Potential Energy of electron in n=1 is:",
    options: ["-27.2 eV", "-13.6 eV", "+13.6 eV", "+27.2 eV"],
    answer: "-27.2 eV",
    explanation: "U = 2E = 2(-13.6) = -27.2 eV.",
    difficulty: "Medium"
  },
  {
    id: 43,
    topic: "Scattering",
    question: "Gold foil was used in Rutherford experiment because:",
    options: ["It can be made extremely thin", "It is cheap", "It is transparent", "It is light"],
    answer: "It can be made extremely thin",
    explanation: "To ensure single scattering events (~100 nm thick).",
    difficulty: "Easy"
  },
  {
    id: 44,
    topic: "Scattering",
    question: "Most alpha particles passed through gold foil:",
    options: ["Undeflected", "Deflected by 90°", "Rebounded", "Absorbed"],
    answer: "Undeflected",
    explanation: "Most of the atom is empty space.",
    difficulty: "Easy"
  },
  {
    id: 45,
    topic: "Nucleus",
    question: "Size of nucleus is of order:",
    options: ["10^-15 m (Fermi)", "10^-10 m (Angstrom)", "10^-6 m", "10^-9 m"],
    answer: "10^-15 m (Fermi)",
    explanation: "Nucleus is ~10^-15 m, Atom is ~10^-10 m.",
    difficulty: "Fact"
  },
  {
    id: 46,
    topic: "Model",
    question: "Who proposed the 'Plum Pudding' model?",
    options: ["J.J. Thomson", "Rutherford", "Bohr", "Dalton"],
    answer: "J.J. Thomson",
    explanation: "Early model before discovery of nucleus.",
    difficulty: "Fact"
  },
  {
    id: 47,
    topic: "Numerical",
    question: "Shortest wavelength of Lyman series (R=10^7 m⁻¹):",
    options: ["100 nm", "91 nm", "121 nm", "10 nm"],
    answer: "91 nm",
    explanation: "1/λ = R(1 - 0) = R. λ = 1/10^7 = 10^-7 m = 100 nm (Approx, exact is 91.2 nm).",
    difficulty: "Medium"
  },
  {
    id: 48,
    topic: "Mass",
    question: "The mass of nucleus is:",
    options: ["99.9% of atom's mass", "50% of atom's mass", "Negligible", "1%"],
    answer: "99.9% of atom's mass",
    explanation: "Electrons have negligible mass compared to protons/neutrons.",
    difficulty: "Easy"
  },
  {
    id: 49,
    topic: "Spectrum",
    question: "Continuous spectrum is produced by:",
    options: ["Hot solids (Black body)", "Gases", "Atoms", "Molecules"],
    answer: "Hot solids (Black body)",
    explanation: "Dense matter emits continuous spectrum.",
    difficulty: "Concept"
  },
  {
    id: 50,
    topic: "Structure",
    question: "An atom is electrically:",
    options: ["Neutral", "Positive", "Negative", "Variable"],
    answer: "Neutral",
    explanation: "Number of protons equals number of electrons.",
    difficulty: "Easy"
  }
];