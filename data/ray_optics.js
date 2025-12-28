// ray_optics.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Reflection",
    question: "The relation between focal length (f) and radius of curvature (R) for a spherical mirror is:",
    options: ["f = R", "f = 2R", "f = R/2", "f = R/4"],
    answer: "f = R/2",
    explanation: "For paraxial rays, the focal length is half the radius of curvature.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Mirror Formula",
    question: "The mirror formula relating object distance (u), image distance (v), and focal length (f) is:",
    options: ["1/v - 1/u = 1/f", "1/v + 1/u = 1/f", "v + u = f", "1/f = v/u"],
    answer: "1/v + 1/u = 1/f",
    explanation: "This is the fundamental mirror equation.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Magnification",
    question: "Linear magnification (m) for a spherical mirror is given by:",
    options: ["-v/u", "v/u", "-u/v", "u/v"],
    answer: "-v/u",
    explanation: "Magnification m = h'/h = -v/u.",
    difficulty: "Easy"
  },
  {
    id: 4,
    topic: "Refraction",
    question: "Snell's Law of refraction states:",
    options: ["n1 sin i = n2 sin r", "n1/sin i = n2/sin r", "n1 cos i = n2 cos r", "n1 tan i = n2 tan r"],
    answer: "n1 sin i = n2 sin r",
    explanation: "The ratio of sine of angle of incidence to sine of angle of refraction is constant.",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "Refractive Index",
    question: "If speed of light in vacuum is c and in medium is v, refractive index n is:",
    options: [ "v/c", "c/v", "cv", "c-v"],
    answer: "c/v",
    explanation: "Refractive index is defined as n = c/v.",
    difficulty: "Easy"
  },
  {
    id: 6,
    topic: "TIR",
    question: "The critical angle ic for total internal reflection is given by:",
    options: ["sin ic = n2/n1 (n1>n2)", "sin ic = n1/n2 (n1>n2)", "tan ic = n2/n1", "cos ic = n1/n2"],
    answer: "sin ic = n2/n1 (n1>n2)",
    explanation: "Total internal reflection occurs when traveling from denser (n1) to rarer (n2) medium. sin ic = n2/n1.",
    difficulty: "Medium"
  },
  {
    id: 7,
    topic: "Lens Maker's Formula",
    question: "The Lens Maker's Formula is:",
    options: [
      "1/f = (n-1)(1/R1 - 1/R2)",
      "1/f = (n-1)(1/R1 + 1/R2)",
      "1/f = n(1/R1 - 1/R2)",
      "1/f = (n+1)(1/R1 - 1/R2)"
    ],
    answer: "1/f = (n-1)(1/R1 - 1/R2)",
    explanation: "Relates focal length to refractive index and radii of curvature.",
    difficulty: "Medium"
  },
  {
    id: 8,
    topic: "Lens Formula",
    question: "The thin lens formula is:",
    options: ["1/v + 1/u = 1/f", "1/v - 1/u = 1/f", "1/u - 1/v = 1/f", "v - u = f"],
    answer: "1/v - 1/u = 1/f",
    explanation: "Standard lens formula with sign convention.",
    difficulty: "Easy"
  },
  {
    id: 9,
    topic: "Power of Lens",
    question: "Power (P) of a lens of focal length f (in meters) is:",
    options: ["P = f", "P = 1/f", "P = 1/f²", "P = 100/f"],
    answer: "P = 1/f",
    explanation: "Power is the reciprocal of focal length in meters. Unit is Diopter (D).",
    difficulty: "Easy"
  },
  {
    id: 10,
    topic: "Combination of Lenses",
    question: "Two thin lenses of powers P1 and P2 are in contact. Net power is:",
    options: ["P1 + P2", "P1P2", "P1 - P2", "P1/P2"],
    answer: "P1 + P2",
    explanation: "Powers add algebraically for lenses in contact.",
    difficulty: "Easy"
  },
  {
    id: 11,
    topic: "Prism",
    question: "For a prism of angle A and minimum deviation Dm, the refractive index n is:",
    options: [
      "sin((A+Dm)/2) / sin(A/2)",
      "sin(A/2) / sin((A+Dm)/2)",
      "sin(A+Dm) / sin(A)",
      "cos(A/2)"
    ],
    answer: "sin((A+Dm)/2) / sin(A/2)",
    explanation: "This is the Prism Formula.",
    difficulty: "Medium"
  },
  {
    id: 12,
    topic: "Scattering",
    question: "Rayleigh scattering intensity I is proportional to:",
    options: ["1/λ", "1/λ²", "1/λ³", "1/λ⁴"],
    answer: "1/λ⁴",
    explanation: "Shorter wavelengths scatter much more (Blue sky).",
    difficulty: "Fact"
  },
  {
    id: 13,
    topic: "Microscope",
    question: "Magnifying power of a simple microscope (image at D) is:",
    options: ["1 + D/f", "D/f", "1 - D/f", "f/D"],
    answer: "1 + D/f",
    explanation: "When image forms at near point D.",
    difficulty: "Medium"
  },
  {
    id: 14,
    topic: "Telescope",
    question: "Magnifying power of an astronomical telescope in normal adjustment is:",
    options: ["fo/fe", "-fo/fe", "fe/fo", "fo + fe"],
    answer: "fo/fe",
    explanation: "Ratio of objective focal length to eyepiece focal length.",
    difficulty: "Medium"
  },
  {
    id: 15,
    topic: "Refraction",
    question: "Apparent depth of an object in a denser medium (index n) viewed from air is:",
    options: ["Real Depth * n", "Real Depth / n", "Real Depth + n", "Real Depth"],
    answer: "Real Depth / n",
    explanation: "Objects appear raised in a denser medium.",
    difficulty: "Easy"
  },
  {
    id: 16,
    topic: "Numerical",
    question: "A convex lens of focal length 20 cm is in contact with a concave lens of 40 cm. Net focal length is:",
    options: ["40 cm", "-40 cm", "20 cm", "60 cm"],
    answer: "40 cm",
    explanation: "1/F = 1/20 - 1/40 = 1/40. So F = +40 cm.",
    difficulty: "Medium"
  },
  {
    id: 17,
    topic: "TIR",
    question: "Mirage is an optical illusion caused by:",
    options: ["Reflection", "Total Internal Reflection", "Diffraction", "Polarization"],
    answer: "Total Internal Reflection",
    explanation: "Caused by variation in air density/refractive index near hot ground.",
    difficulty: "Concept"
  },
  {
    id: 18,
    topic: "Lens",
    question: "If a lens is immersed in water (n=1.33), its focal length:",
    options: ["Increases", "Decreases", "Remains same", "Becomes zero"],
    answer: "Increases",
    explanation: "The relative refractive index decreases, so power decreases and focal length increases.",
    difficulty: "Concept"
  },
  {
    id: 19,
    topic: "Dispersion",
    question: "Splitting of white light into constituent colors is called:",
    options: ["Diffraction", "Dispersion", "Interference", "Scattering"],
    answer: "Dispersion",
    explanation: "Caused by wavelength dependence of refractive index.",
    difficulty: "Easy"
  },
  {
    id: 20,
    topic: "Numerical",
    question: "Refractive index of glass is 1.5. Speed of light in glass is:",
    options: ["2 x 10^8 m/s", "3 x 10^8 m/s", "1.5 x 10^8 m/s", "4.5 x 10^8 m/s"],
    answer: "2 x 10^8 m/s",
    explanation: "v = c/n = 3x10^8 / 1.5 = 2x10^8.",
    difficulty: "Easy"
  },
  {
    id: 21,
    topic: "Mirror",
    question: "Image formed by a convex mirror is always:",
    options: ["Real and inverted", "Virtual, erect and diminished", "Virtual and magnified", "Real and magnified"],
    answer: "Virtual, erect and diminished",
    explanation: "Convex mirrors always form virtual, diminished images.",
    difficulty: "Easy"
  },
  {
    id: 22,
    topic: "Lens",
    question: "A convex lens behaves as a converging lens when placed in a medium with refractive index:",
    options: ["Less than lens material", "Greater than lens material", "Equal to lens material", "Any index"],
    answer: "Less than lens material",
    explanation: "If medium index is higher, it behaves as diverging.",
    difficulty: "Concept"
  },
  {
    id: 23,
    topic: "Eye",
    question: "The defect Myopia (Nearsightedness) is corrected using:",
    options: ["Convex lens", "Concave lens", "Cylindrical lens", "Bifocal lens"],
    answer: "Concave lens",
    explanation: "Concave lens diverges rays to push focus back to retina.",
    difficulty: "Application"
  },
  {
    id: 24,
    topic: "Eye",
    question: "Hypermetropia (Farsightedness) is corrected using:",
    options: [ "Concave lens", "Convex lens", "Plane mirror", "Prism"],
    answer: "Convex lens",
    explanation: "Convex lens adds convergence.",
    difficulty: "Application"
  },
  {
    id: 25,
    topic: "Numerical",
    question: "Power of a lens is -2.5 D. Its focal length is:",
    options: ["-40 cm", "40 cm", "-25 cm", "-2.5 m"],
    answer: "-40 cm",
    explanation: "f = 1/P = 1/(-2.5) = -0.4 m = -40 cm.",
    difficulty: "Easy"
  },
  {
    id: 26,
    topic: "Sign Convention",
    question: "For a real object, u is always:",
    options: ["Positive", "Negative", "Depends on lens", "Zero"],
    answer: "Negative",
    explanation: "Object is placed to the left, against incident light direction.",
    difficulty: "Easy"
  },
  {
    id: 27,
    topic: "Telescope",
    question: "Length of an astronomical telescope in normal adjustment is:",
    options: ["fo - fe", "fo + fe", "fo x fe", "fo / fe"],
    answer: "fo + fe",
    explanation: "Distance between objective and eyepiece is sum of focal lengths.",
    difficulty: "Medium"
  },
  {
    id: 28,
    topic: "Resolving Power",
    question: "Resolving power of a telescope depends on:",
    options: ["Focal length of objective", "Diameter of objective (Aperture)", "Length of tube", "Eyepiece"],
    answer: "Diameter of objective (Aperture)",
    explanation: "RP = D / 1.22λ. Larger D gives better resolution.",
    difficulty: "Concept"
  },
  {
    id: 29,
    topic: "Atmosphere",
    question: "Stars twinkle due to:",
    options: ["Reflection", "Atmospheric Refraction", "Diffraction", "Polarization"],
    answer: "Atmospheric Refraction",
    explanation: "Turbulence in atmosphere changes refractive index causing twinkling.",
    difficulty: "Concept"
  },
  {
    id: 30,
    topic: "Prism",
    question: "Violet light deviates _____ than Red light in a glass prism.",
    options: ["More", "Less", "Same", "Randomly"],
    answer: "More",
    explanation: "Refractive index for violet is higher, so it bends more.",
    difficulty: "Easy"
  },
  {
    id: 31,
    topic: "Numerical",
    question: "Critical angle for glass-air is 42°. If angle of incidence in glass is 45°, the ray will:",
    options: ["Refract into air", "Reflect back into glass (TIR)", "Absorb", "Go along surface"],
    answer: "Reflect back into glass (TIR)",
    explanation: "i > ic (45 > 42), so Total Internal Reflection occurs.",
    difficulty: "Medium"
  },
  {
    id: 32,
    topic: "Mirror",
    question: "Rear view mirrors in vehicles are:",
    options: ["Plane", "Concave", "Convex", "Parabolic"],
    answer: "Convex",
    explanation: "They give a wider field of view and erect images.",
    difficulty: "Easy"
  },
  {
    id: 33,
    topic: "Optical Fibre",
    question: "Optical fibres work on the principle of:",
    options: ["Refraction", "Dispersion", "Total Internal Reflection", "Scattering"],
    answer: "Total Internal Reflection",
    explanation: "Light is guided through the core via multiple TIRs.",
    difficulty: "Easy"
  },
  {
    id: 34,
    topic: "Formula",
    question: "Relation between n21, u, v, R for spherical refracting surface is:",
    options: [
      "n2/v - n1/u = (n2-n1)/R",
      "n1/v - n2/u = (n2-n1)/R",
      "n2/v + n1/u = (n2+n1)/R",
      "1/v - 1/u = 1/R"
    ],
    answer: "n2/v - n1/u = (n2-n1)/R",
    explanation: "Standard refraction formula for spherical surface.",
    difficulty: "Hard"
  },
  {
    id: 35,
    topic: "Magnification",
    question: "For a convex lens, if m = -2, the image is:",
    options: ["Virtual and double size", "Real and double size", "Real and half size", "Virtual and half size"],
    answer: "Real and double size",
    explanation: "Negative m implies Real/Inverted. Magnitude 2 implies magnified.",
    difficulty: "Medium"
  },
  {
    id: 36,
    topic: "Sun",
    question: "The Sun appears reddish at sunset due to:",
    options: ["Scattering of blue light", "Dispersion", "Refraction", "Reflection"],
    answer: "Scattering of blue light",
    explanation: "Blue light scatters away, leaving red which travels longer distance.",
    difficulty: "Concept"
  },
  {
    id: 37,
    topic: "Prism",
    question: "Angle of deviation δ depends on:",
    options: ["Angle of incidence", "Angle of prism", "Material refractive index", "All of the above"],
    answer: "All of the above",
    explanation: "δ = i + e - A. Depends on i, A and n.",
    difficulty: "Medium"
  },
  {
    id: 38,
    topic: "Rainbow",
    question: "Primary rainbow involves:",
    options: ["1 TIR and 2 Refractions", "2 TIRs and 2 Refractions", "No TIR", "Only Reflection"],
    answer: "1 TIR and 2 Refractions",
    explanation: "Light enters drop (refract), reflects internally (TIR), and leaves (refract).",
    difficulty: "Fact"
  },
  {
    id: 39,
    topic: "Numerical",
    question: "An object is at infinity. A convex lens forms image at:",
    options: ["Focus", "2F", "Infinity", "Optical Center"],
    answer: "Focus",
    explanation: "Parallel rays converge at the focus.",
    difficulty: "Easy"
  },
  {
    id: 40,
    topic: "Power",
    question: "SI unit of Power of a lens is:",
    options: ["Watt", "Diopter", "Meter", "Joule"],
    answer: "Diopter",
    explanation: "1 D = 1 m⁻¹.",
    difficulty: "Easy"
  },
  {
    id: 41,
    topic: "Combination",
    question: "When two lenses are separated by distance d, effective focal length is:",
    options: [
      "1/F = 1/f1 + 1/f2 - d/f1f2",
      "1/F = 1/f1 + 1/f2 + d/f1f2",
      "F = f1 + f2 - d",
      "F = f1f2"
    ],
    answer: "1/F = 1/f1 + 1/f2 - d/f1f2",
    explanation: "Formula for separated lenses.",
    difficulty: "Hard"
  },
  {
    id: 42,
    topic: "Refraction",
    question: "When light travels from air to glass, its wavelength:",
    options: ["Increases", "Decreases", "Remains same", "Becomes zero"],
    answer: "Decreases",
    explanation: "λ_med = λ_air / n. Since n > 1, wavelength decreases.",
    difficulty: "Medium"
  },
  {
    id: 43,
    topic: "Frequency",
    question: "When light enters glass from air, its frequency:",
    options: ["Increases", "Decreases", "Remains constant", "Changes randomly"],
    answer: "Remains constant",
    explanation: "Frequency is a source property and does not change with medium.",
    difficulty: "Easy"
  },
  {
    id: 44,
    topic: "Mirror",
    question: "Dentists use _____ mirror to examine teeth.",
    options: ["Concave", "Convex", "Plane", "Cylindrical"],
    answer: "Concave",
    explanation: "To see an enlarged image of the tooth.",
    difficulty: "Application"
  },
  {
    id: 45,
    topic: "Lens",
    question: "Air bubble in water behaves as:",
    options: ["Convex lens", "Concave lens", "Plane slab", "Mirror"],
    answer: "Concave lens",
    explanation: "Air (n=1) is rarer than water (n=1.33). Convex shape of rarer medium acts as diverging lens.",
    difficulty: "Medium"
  },
  {
    id: 46,
    topic: "Telescope",
    question: "To increase magnification of telescope:",
    options: ["Increase fo", "Decrease fe", "Both A and B", "Decrease fo"],
    answer: "Both A and B",
    explanation: "m = fo/fe. Increase fo or decrease fe.",
    difficulty: "Medium"
  },
  {
    id: 47,
    topic: "Microscope",
    question: "To increase magnification of microscope:",
    options: ["Increase fo", "Decrease fo", "Increase fe", "Decrease tube length"],
    answer: "Decrease fo",
    explanation: "m approx L/fo * D/fe. Decreasing fo increases m.",
    difficulty: "Medium"
  },
  {
    id: 48,
    topic: "Numerical",
    question: "Radius of curvature of a plane mirror is:",
    options: ["Zero", "Infinity", "1 m", "Undefined"],
    answer: "Infinity",
    explanation: "A plane surface has infinite radius of curvature.",
    difficulty: "Concept"
  },
  {
    id: 49,
    topic: "Reflection",
    question: "If a plane mirror is rotated by θ, the reflected ray rotates by:",
    options: ["θ", "2θ", "0", "θ/2"],
    answer: "2θ",
    explanation: "Rotation of mirror doubles the rotation of reflected ray.",
    difficulty: "Medium"
  },
  {
    id: 50,
    topic: "Lens",
    question: "Image formed by a concave lens is always:",
    options: ["Real and Inverted", "Virtual, Erect and Diminished", "Virtual and Magnified", "Real and Magnified"],
    answer: "Virtual, Erect and Diminished",
    explanation: "Concave lens always diverges rays, forming virtual diminished image.",
    difficulty: "Easy"
  }
];