// wave_optics.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Wavefront",
    question: "The locus of all particles vibrating in the same phase is called:",
    options: ["Ray", "Wavefront", "Half period zone", "Photon"],
    answer: "Wavefront",
    explanation: "Definition of wavefront.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Huygens Principle",
    question: "According to Huygens' principle, every point on a wavefront acts as:",
    options: ["A sink of energy", "A source of secondary wavelets", "A particle", "A ray"],
    answer: "A source of secondary wavelets",
    explanation: "Each point emits spherical secondary wavelets spreading in all directions.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Wavefront Shape",
    question: "Wavefront from a point source at finite distance is:",
    options: ["Planar", "Spherical", "Cylindrical", "Elliptical"],
    answer: "Spherical",
    explanation: "Waves spread out in spheres from a point source.",
    difficulty: "Easy"
  },
  {
    id: 4,
    topic: "Wavefront Shape",
    question: "Wavefront from a distant source (at infinity) is:",
    options: ["Spherical", "Plane", "Cylindrical", "Conical"],
    answer: "Plane",
    explanation: "Small portion of a large sphere appears plane.",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "Interference",
    question: "Two sources are coherent if they maintain:",
    options: ["Same amplitude", "Constant phase difference", "Same intensity", "Zero amplitude"],
    answer: "Constant phase difference",
    explanation: "Coherence requires fixed phase relationship.",
    difficulty: "Easy"
  },
  {
    id: 6,
    topic: "YDSE",
    question: "In Young's Double Slit Experiment (YDSE), the condition for constructive interference (Bright fringe) is path difference Δx =",
    options: ["nλ", "(n + 1/2)λ", "nλ/2", "λ/4"],
    answer: "nλ",
    explanation: "Path difference must be integral multiple of wavelength.",
    difficulty: "Medium"
  },
  {
    id: 7,
    topic: "YDSE",
    question: "Condition for destructive interference (Dark fringe) is Δx =",
    options: ["nλ", "(n + 1/2)λ", "2nλ", "n²λ"],
    answer: "(n + 1/2)λ",
    explanation: "Odd integral multiple of half-wavelength.",
    difficulty: "Medium"
  },
  {
    id: 8,
    topic: "Fringe Width",
    question: "Fringe width β in YDSE is given by:",
    options: ["λD/d", "d/λD", "λd/D", "D/λd"],
    answer: "λD/d",
    explanation: "β depends on wavelength λ, screen distance D, and slit separation d.",
    difficulty: "Easy"
  },
  {
    id: 9,
    topic: "Resultant Amplitude",
    question: "Resultant amplitude A of two waves with amplitudes a1, a2 and phase difference φ is:",
    options: [
      "√(a1² + a2² + 2a1a2 cosφ)",
      "a1 + a2",
      "√(a1² + a2²)",
      "a1 - a2"
    ],
    answer: "√(a1² + a2² + 2a1a2 cosφ)",
    explanation: "Vector addition of phasors.",
    difficulty: "Medium"
  },
  {
    id: 10,
    topic: "Intensity",
    question: "Maximum intensity I_max in interference (if I1=I2=I0) is:",
    options: ["I0", "2I0", "4I0", "Zero"],
    answer: "4I0",
    explanation: "A_max = 2a, so I_max ∝ (2a)² = 4a² ∝ 4I0.",
    difficulty: "Medium"
  },
  {
    id: 11,
    topic: "Intensity",
    question: "Minimum intensity I_min in interference (if I1=I2=I0) is:",
    options: ["I0", "2I0", "Zero", "4I0"],
    answer: "Zero",
    explanation: "Destructive interference cancels out amplitudes completely.",
    difficulty: "Medium"
  },
  {
    id: 12,
    topic: "Conservation",
    question: "Interference is based on conservation of:",
    options: ["Charge", "Momentum", "Energy", "Mass"],
    answer: "Energy",
    explanation: "Energy is redistributed from dark to bright regions.",
    difficulty: "Concept"
  },
  {
    id: 13,
    topic: "Diffraction",
    question: "Bending of light around corners of obstacles is called:",
    options: ["Refraction", "Reflection", "Diffraction", "Polarization"],
    answer: "Diffraction",
    explanation: "Definition of diffraction.",
    difficulty: "Easy"
  },
  {
    id: 14,
    topic: "Single Slit",
    question: "Condition for minima in single slit diffraction (slit width a) is:",
    options: ["a sin θ = nλ", "a sin θ = (n + 1/2)λ", "d sin θ = nλ", "a cos θ = nλ"],
    answer: "a sin θ = nλ",
    explanation: "For diffraction minima, path difference a sin θ = nλ (Note: opposite to interference maxima condition).",
    difficulty: "Hard"
  },
  {
    id: 15,
    topic: "Central Maxima",
    question: "Width of central maximum in single slit diffraction is:",
    options: ["2λD/a", "λD/a", "λD/d", "a/λD"],
    answer: "2λD/a",
    explanation: "It spans from first minimum on one side to first minimum on other. 2 * (λD/a).",
    difficulty: "Medium"
  },
  {
    id: 16,
    topic: "Polarization",
    question: "Phenomenon restricted to transverse waves only is:",
    options: ["Interference", "Diffraction", "Polarization", "Refraction"],
    answer: "Polarization",
    explanation: "Longitudinal waves cannot be polarized.",
    difficulty: "Easy"
  },
  {
    id: 17,
    topic: "Malus Law",
    question: "Law of Malus states intensity I passed through analyser is:",
    options: ["I0 cos²θ", "I0 cos θ", "I0 sin²θ", "I0/2"],
    answer: "I0 cos²θ",
    explanation: "Intensity varies as square of cosine of angle between polarizer and analyzer.",
    difficulty: "Medium"
  },
  {
    id: 18,
    topic: "Brewster's Law",
    question: "Reflected light is completely polarized when angle of incidence is:",
    options: ["Brewster's angle (ip)", "Critical angle (ic)", "45°", "90°"],
    answer: "Brewster's angle (ip)",
    explanation: "At polarizing angle, reflected ray is linearly polarized.",
    difficulty: "Medium"
  },
  {
    id: 19,
    topic: "Brewster's Formula",
    question: "Relation between refractive index µ and Brewster's angle ip is:",
    options: ["µ = tan ip", "µ = sin ip", "µ = cos ip", "µ = 1/tan ip"],
    answer: "µ = tan ip",
    explanation: "Brewster's Law formula.",
    difficulty: "Medium"
  },
  {
    id: 20,
    topic: "Numerical",
    question: "In YDSE, if D is doubled and d is halved, fringe width β becomes:",
    options: ["4 times", "2 times", "Half", "Same"],
    answer: "4 times",
    explanation: "β = λD/d. New β = λ(2D)/(d/2) = 4 (λD/d) = 4β.",
    difficulty: "Medium"
  },
  {
    id: 21,
    topic: "Numerical",
    question: "Two waves with Intensity ratio 9:1 interfere. Ratio of Imax to Imin is:",
    options: ["4:1", "9:1", "10:8", "3:1"],
    answer: "4:1",
    explanation: "A1/A2 = √9/√1 = 3/1. (Amax/Amin)² = (3+1)²/(3-1)² = 16/4 = 4:1.",
    difficulty: "Hard"
  },
  {
    id: 22,
    topic: "Shift",
    question: "If YDSE setup is immersed in water, fringe width:",
    options: ["Increases", "Decreases", "Remains same", "Vanishes"],
    answer: "Decreases",
    explanation: "λ decreases in water (λ' = λ/n), so β decreases.",
    difficulty: "Medium"
  },
  {
    id: 23,
    topic: "Resolution",
    question: "Resolving power of telescope is increased by:",
    options: ["Increasing aperture", "Decreasing aperture", "Increasing wavelength", "Decreasing focal length"],
    answer: "Increasing aperture",
    explanation: "RP = D/1.22λ. Larger D gives higher RP.",
    difficulty: "Medium"
  },
  {
    id: 24,
    topic: "Fresnel Distance",
    question: "Distance up to which ray optics is valid (Fresnel distance Zf) is:",
    options: ["a²/λ", "a/λ", "λ/a", "a²/2λ"],
    answer: "a²/λ",
    explanation: "Zf = a²/λ.",
    difficulty: "Hard"
  },
  {
    id: 25,
    topic: "Doppler",
    question: "Red shift implies the source is:",
    options: ["Moving away", "Moving closer", "Stationary", "Hot"],
    answer: "Moving away",
    explanation: "Wavelength increases (shifts to red) when source recedes.",
    difficulty: "Easy"
  },
  {
    id: 26,
    topic: "Coherent Sources",
    question: "Can two independent bulbs act as coherent sources?",
    options: ["No, never", "Yes, if same power", "Yes, if same color", "Yes, always"],
    answer: "No, never",
    explanation: "Phase difference varies randomly with time.",
    difficulty: "Concept"
  },
  {
    id: 27,
    topic: "Diffraction",
    question: "For diffraction to be noticeable, obstacle size must be:",
    options: ["Comparable to wavelength", "Much larger than wavelength", "Much smaller than wavelength", "Any size"],
    answer: "Comparable to wavelength",
    explanation: "Condition for significant diffraction.",
    difficulty: "Concept"
  },
  {
    id: 28,
    topic: "Polaroids",
    question: "Polaroids are used to:",
    options: ["Produce polarized light", "Increase intensity", "Produce diffraction", "Focus light"],
    answer: "Produce polarized light",
    explanation: "They absorb one component of vibration.",
    difficulty: "Easy"
  },
  {
    id: 29,
    topic: "Numerical",
    question: "Unpolarized light of intensity I0 passes through a polaroid. Emergent intensity is:",
    options: ["I0/2", "I0", "I0/4", "0"],
    answer: "I0/2",
    explanation: "Average of cos²θ over all angles is 1/2.",
    difficulty: "Medium"
  },
  {
    id: 30,
    topic: "Refraction",
    question: "Wave speed decreases in denser medium. Does frequency change?",
    options: ["No", "Yes", "Increases", "Decreases"],
    answer: "No",
    explanation: "Frequency depends on source.",
    difficulty: "Easy"
  },
  {
    id: 31,
    topic: "Shape",
    question: "Wavefront of light from a line source is:",
    options: ["Cylindrical", "Spherical", "Plane", "Conical"],
    answer: "Cylindrical",
    explanation: "Symmetry of a line source.",
    difficulty: "Easy"
  },
  {
    id: 32,
    topic: "Interference",
    question: "Shape of interference fringes on screen in YDSE is:",
    options: ["Hyperbolic (straight near center)", "Circular", "Elliptical", "Parabolic"],
    answer: "Hyperbolic (straight near center)",
    explanation: "Locus of constant path difference from two points is a hyperbola.",
    difficulty: "Hard"
  },
  {
    id: 33,
    topic: "Phase",
    question: "A path difference of λ corresponds to phase difference:",
    options: ["2π", "π", "π/2", "4π"],
    answer: "2π",
    explanation: "Relation between path and phase.",
    difficulty: "Easy"
  },
  {
    id: 34,
    topic: "Diffraction",
    question: "In single slit diffraction, the central maximum is:",
    options: ["Twice as wide as secondary maxima", "Same width as secondary", "Half width", "Infinite width"],
    answer: "Twice as wide as secondary maxima",
    explanation: "Central width = 2λD/a, Secondary = λD/a.",
    difficulty: "Medium"
  },
  {
    id: 35,
    topic: "Resolving Power",
    question: "Resolving power of microscope is proportional to:",
    options: ["1/λ", "λ", "focal length", "Diameter"],
    answer: "1/λ",
    explanation: "RP = 2n sinθ / 1.22λ. Proportional to 1/λ.",
    difficulty: "Medium"
  },
  {
    id: 36,
    topic: "Concept",
    question: "Sound waves show diffraction more easily than light because:",
    options: ["Wavelength of sound is large", "Sound is longitudinal", "Sound needs medium", "Light is fast"],
    answer: "Wavelength of sound is large",
    explanation: "Sound λ is ~meters, comparable to everyday obstacles. Light λ is ~nm.",
    difficulty: "Concept"
  },
  {
    id: 37,
    topic: "Colors",
    question: "Which color has the largest fringe width in YDSE?",
    options: ["Red", "Violet", "Green", "Blue"],
    answer: "Red",
    explanation: "β ∝ λ. Red has longest wavelength.",
    difficulty: "Easy"
  },
  {
    id: 38,
    topic: "Huygens",
    question: "Laws of reflection and refraction can be derived using:",
    options: ["Huygens' Principle", "Newton's Laws", "Ohm's Law", "Boyle's Law"],
    answer: "Huygens' Principle",
    explanation: "Wave theory explains reflection/refraction geometry.",
    difficulty: "Easy"
  },
  {
    id: 39,
    topic: "Brewster",
    question: "At Brewster's angle, reflected and refracted rays are:",
    options: ["Perpendicular to each other", "Parallel", "At 45 degrees", "Collinear"],
    answer: "Perpendicular to each other",
    explanation: "Property of polarization by reflection.",
    difficulty: "Medium"
  },
  {
    id: 40,
    topic: "Numerical",
    question: "Calculate Brewster angle for glass (n=1.5).",
    options: ["56.3°", "45°", "30°", "60°"],
    answer: "56.3°",
    explanation: "tan ip = 1.5 => ip = tan⁻¹(1.5) ≈ 56.3°.",
    difficulty: "Medium"
  },
  {
    id: 41,
    topic: "Contrast",
    question: "Good contrast in interference pattern is obtained if:",
    options: ["Amplitudes of sources are equal", "Amplitudes are very different", "Sources are incoherent", "Slits are wide"],
    answer: "Amplitudes of sources are equal",
    explanation: "If a1=a2, Imin = 0, giving best contrast.",
    difficulty: "Medium"
  },
  {
    id: 42,
    topic: "White Light",
    question: "If white light is used in YDSE, the central fringe is:",
    options: ["White", "Red", "Violet", "Dark"],
    answer: "White",
    explanation: "Path difference is zero for all colors at center.",
    difficulty: "Medium"
  },
  {
    id: 43,
    topic: "Shift",
    question: "Introducing a thin glass plate in one path of YDSE causes:",
    options: ["Shift of fringe pattern", "Disappearance of fringes", "No change", "Decrease in width"],
    answer: "Shift of fringe pattern",
    explanation: "Path length changes by (n-1)t, shifting the pattern.",
    difficulty: "Medium"
  },
  {
    id: 44,
    topic: "Phase Change",
    question: "Reflection from a denser medium introduces phase change of:",
    options: ["π", "0", "π/2", "2π"],
    answer: "π",
    explanation: "Stokes' relation: reflection at denser boundary flips phase.",
    difficulty: "Hard"
  },
  {
    id: 45,
    topic: "Oil Film",
    question: "Colors in thin oil films are due to:",
    options: ["Interference", "Diffraction", "Dispersion", "Polarization"],
    answer: "Interference",
    explanation: "Interference between light reflected from top and bottom surfaces.",
    difficulty: "Application"
  },
  {
    id: 46,
    topic: "Diffraction",
    question: "Limit of resolution of eye is approx:",
    options: ["1 minute of arc", "1 degree", "1 second", "0.1 degree"],
    answer: "1 minute of arc",
    explanation: "Standard value for human eye.",
    difficulty: "Fact"
  },
  {
    id: 47,
    topic: "Coherence",
    question: "Laser light is unique because it is:",
    options: ["Highly Coherent", "Polychromatic", "Divergent", "Low intensity"],
    answer: "Highly Coherent",
    explanation: "Lasers produce temporally and spatially coherent light.",
    difficulty: "Easy"
  },
  {
    id: 48,
    topic: "Polaroid",
    question: "Sunglasses use polaroids to:",
    options: ["Reduce glare", "Increase brightness", "Change color", "Correct vision"],
    answer: "Reduce glare",
    explanation: "They block horizontally polarized light reflected from roads/water.",
    difficulty: "Application"
  },
  {
    id: 49,
    topic: "Doppler",
    question: "Blue shift indicates:",
    options: ["Star approaching Earth", "Star receding", "Star cooling", "Star expanding"],
    answer: "Star approaching Earth",
    explanation: "Frequency increases (wavelength shortens to blue).",
    difficulty: "Easy"
  },
  {
    id: 50,
    topic: "Superposition",
    question: "If two waves y1 = A sin wt and y2 = A cos wt superpose, amplitude is:",
    options: ["A√2", "2A", "A", "0"],
    answer: "A√2",
    explanation: "Phase diff is 90°. Resultant = √(A² + A²) = A√2.",
    difficulty: "Medium"
  }
];