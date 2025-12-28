// mechanical_properties_solids.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Elasticity",
    question: "The property of a body to regain its original configuration after removal of deforming force is called:",
    options: [
      "Plasticity",
      "Elasticity",
      "Viscosity",
      "Ductility"
    ],
    answer: "Elasticity",
    explanation: "Elasticity is the property by virtue of which a body tends to regain its original size and shape when the applied force is removed.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Stress",
    question: "Stress is defined as:",
    options: [
      "Force × Area",
      "Restoring Force per unit Area",
      "Change in Length / Original Length",
      "Force × Length"
    ],
    answer: "Restoring Force per unit Area",
    explanation: "Stress is the restoring force per unit area. In equilibrium, it equals the external deforming force per unit area.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Unit of Stress",
    question: "The SI unit of stress is:",
    options: [
      "Newton (N)",
      "Pascal (Pa) or N/m²",
      "Joule (J)",
      "Watt (W)"
    ],
    answer: "Pascal (Pa) or N/m²",
    explanation: "The unit is Newton per square meter (N/m²), which is called Pascal.",
    difficulty: "Easy"
  },
  {
    id: 4,
    topic: "Strain",
    question: "Strain is defined as:",
    options: [
      "Force / Area",
      "Change in dimension / Original dimension",
      "Original dimension / Change in dimension",
      "Force × Displacement"
    ],
    answer: "Change in dimension / Original dimension",
    explanation: "Strain is the ratio of change in dimension to the original dimension.",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "Unit of Strain",
    question: "The unit of strain is:",
    options: [
      "Meter",
      "Pascal",
      "Dimensionless (No unit)",
      "Newton"
    ],
    answer: "Dimensionless (No unit)",
    explanation: "Since strain is a ratio of two like quantities, it has no units and no dimensions.",
    difficulty: "Easy"
  },
  {
    id: 6,
    topic: "Hooke's Law",
    question: "Hooke's Law states that for small deformations:",
    options: [
      "Stress ∝ 1/Strain",
      "Stress ∝ Strain",
      "Stress = Strain",
      "Stress ∝ Strain²"
    ],
    answer: "Stress ∝ Strain",
    explanation: "For small deformations, stress is directly proportional to strain.",
    difficulty: "Easy"
  },
  {
    id: 7,
    topic: "Young's Modulus",
    question: "Young's Modulus (Y) is the ratio of:",
    options: [
      "Shearing Stress to Shearing Strain",
      "Hydraulic Stress to Volume Strain",
      "Longitudinal Stress to Longitudinal Strain",
      "Tensile Stress to Shearing Strain"
    ],
    answer: "Longitudinal Stress to Longitudinal Strain",
    explanation: "Young's Modulus Y is defined as the ratio of tensile (or compressive) stress to longitudinal strain.",
    difficulty: "Easy"
  },
  {
    id: 8,
    topic: "Formula",
    question: "The formula for Young's Modulus Y is:",
    options: [
      "Y = (F/A) / (ΔL/L)",
      "Y = (F/A) × (ΔL/L)",
      "Y = (ΔL/L) / (F/A)",
      "Y = FL / A"
    ],
    answer: "Y = (F/A) / (ΔL/L)",
    explanation: "Y = Stress/Strain = (F/A) / (ΔL/L) = FL / (AΔL).",
    difficulty: "Medium"
  },
  {
    id: 9,
    topic: "Shear Modulus",
    question: "Shear Modulus (or Modulus of Rigidity) G is the ratio of:",
    options: [
      "Shearing Stress to Shearing Strain",
      "Hydraulic Stress to Volume Strain",
      "Longitudinal Stress to Longitudinal Strain",
      "Force to Area"
    ],
    answer: "Shearing Stress to Shearing Strain",
    explanation: "The ratio of shearing stress to the corresponding shearing strain is called the shear modulus G.",
    difficulty: "Easy"
  },
  {
    id: 10,
    topic: "Bulk Modulus",
    question: "Bulk Modulus (B) is defined as:",
    options: [
      "B = -P / (ΔV/V)",
      "B = P / (ΔV/V)",
      "B = (ΔV/V) / P",
      "B = P × (ΔV/V)"
    ],
    answer: "B = -P / (ΔV/V)",
    explanation: "B = Hydraulic Stress / Volume Strain = -P / (ΔV/V). The negative sign indicates volume decreases as pressure increases.",
    difficulty: "Medium"
  },
  {
    id: 11,
    topic: "Compressibility",
    question: "Compressibility (k) is the reciprocal of:",
    options: [
      "Young's Modulus",
      "Shear Modulus",
      "Bulk Modulus",
      "Poisson's Ratio"
    ],
    answer: "Bulk Modulus",
    explanation: "Compressibility is defined as the reciprocal of the bulk modulus (k = 1/B).",
    difficulty: "Easy"
  },
  {
    id: 12,
    topic: "Poisson's Ratio",
    question: "Poisson's ratio (σ) is the ratio of:",
    options: [
      "Longitudinal strain to lateral strain",
      "Lateral strain to longitudinal strain",
      "Shear strain to longitudinal strain",
      "Volume strain to lateral strain"
    ],
    answer: "Lateral strain to longitudinal strain",
    explanation: "Poisson's ratio is the ratio of lateral strain to longitudinal strain.",
    difficulty: "Medium"
  },
  {
    id: 13,
    topic: "Elastic Potential Energy",
    question: "The elastic potential energy (U) stored in a stretched wire is:",
    options: [
      "U = (1/2) × Stress × Strain × Volume",
      "U = Stress × Strain × Volume",
      "U = (1/2) × Stress × Strain",
      "U = (1/2) × F × L"
    ],
    answer: "U = (1/2) × Stress × Strain × Volume",
    explanation: "Energy density is 1/2 × Stress × Strain. Total energy is Density × Volume.",
    difficulty: "Medium"
  },
  {
    id: 14,
    topic: "Stress-Strain Curve",
    question: "The point on the stress-strain curve up to which Hooke's law is obeyed is called:",
    options: [
      "Yield Point",
      "Proportional Limit",
      "Fracture Point",
      "Elastic Limit"
    ],
    answer: "Proportional Limit",
    explanation: "The initial part of the curve is a straight line, ending at the proportional limit.",
    difficulty: "Medium"
  },
  {
    id: 15,
    topic: "Stress-Strain Curve",
    question: "The stress corresponding to the yield point is known as:",
    options: [
      "Ultimate strength",
      "Breaking stress",
      "Yield strength",
      "Tensile strength"
    ],
    answer: "Yield strength",
    explanation: "The stress at the yield point is called the yield strength (Sy) of the material.",
    difficulty: "Easy"
  },
  {
    id: 16,
    topic: "Material Property",
    question: "Materials that stretch a lot before breaking (large plastic deformation) are called:",
    options: [
      "Brittle",
      "Ductile",
      "Elastomers",
      "Fluids"
    ],
    answer: "Ductile",
    explanation: "If the plastic region is large, the material is ductile.",
    difficulty: "Easy"
  },
  {
    id: 17,
    topic: "Material Property",
    question: "Materials that break soon after the elastic limit are called:",
    options: [
      "Ductile",
      "Brittle",
      "Malleable",
      "Plastic"
    ],
    answer: "Brittle",
    explanation: "If the plastic region is small, the material is brittle.",
    difficulty: "Easy"
  },
  {
    id: 18,
    topic: "Elastomers",
    question: "Substances like rubber which can be stretched to large strains are called:",
    options: [
      "Plastics",
      "Elastomers",
      "Metals",
      "Ceramics"
    ],
    answer: "Elastomers",
    explanation: "Materials like rubber or tissue of aorta that can be stretched to large strains are called elastomers.",
    difficulty: "Easy"
  },
  {
    id: 19,
    topic: "Numerical",
    question: "A steel wire of length 2m is stretched by 1mm. The strain is:",
    options: [
      "0.0005",
      "0.002",
      "0.5",
      "2000"
    ],
    answer: "0.0005",
    explanation: "Strain = ΔL/L = 0.001 m / 2 m = 0.0005.",
    difficulty: "Easy"
  },
  {
    id: 20,
    topic: "Modulus comparison",
    question: "Which modulus involves change in shape without change in volume?",
    options: [
      "Young's Modulus",
      "Bulk Modulus",
      "Shear Modulus",
      "None"
    ],
    answer: "Shear Modulus",
    explanation: "Shear modulus relates to shearing strain, which involves change in shape (relative displacement of planes) without volume change.",
    difficulty: "Concept"
  },
  {
    id: 21,
    topic: "Stress",
    question: "Hydraulic stress is:",
    options: [
      "Tangential stress",
      "Longitudinal stress",
      "Pressure at a point (equal in all directions)",
      "Zero"
    ],
    answer: "Pressure at a point (equal in all directions)",
    explanation: "Fluids exert equal pressure in all directions; this internal restoring force per unit area is hydraulic stress.",
    difficulty: "Concept"
  },
  {
    id: 22,
    topic: "Numerical",
    question: "If a wire is stretched by a force F, the energy stored per unit volume is:",
    options: [
      "1/2 × Stress × Strain",
      "Stress × Strain",
      "1/2 × Force × Extension",
      "Y × Strain"
    ],
    answer: "1/2 × Stress × Strain",
    explanation: "Energy density u = (1/2)σε (Stress × Strain).",
    difficulty: "Medium"
  },
  {
    id: 23,
    topic: "Material Property",
    question: "Steel is more elastic than rubber because:",
    options: [
      "It deforms easily",
      "It requires larger force for same strain",
      "It breaks easily",
      "It is shiny"
    ],
    answer: "It requires larger force for same strain",
    explanation: "Young's modulus of steel is larger than that of rubber. For same strain, steel requires more force.",
    difficulty: "Concept"
  },
  {
    id: 24,
    topic: "Relation",
    question: "Relation between Y, G, B and σ is derived from:",
    options: [
      "Hooke's Law",
      "Theory of Elasticity",
      "Newton's Laws",
      "Thermodynamics"
    ],
    answer: "Theory of Elasticity",
    explanation: "Relations like Y = 3B(1-2σ) are derived in theory of elasticity.",
    difficulty: "Hard"
  },
  {
    id: 25,
    topic: "Poisson's Ratio",
    question: "The theoretical range of Poisson's ratio (σ) is:",
    options: [
      "0 to 1",
      "-1 to 0.5",
      "0 to 0.5",
      "1 to infinity"
    ],
    answer: "-1 to 0.5",
    explanation: "The theoretical range is -1 to 0.5, though practical values are positive.",
    difficulty: "Fact"
  },
  {
    id: 26,
    topic: "Shear Strain",
    question: "Shear strain is defined by angle θ (in radians) equal to:",
    options: [
      "Δx / L",
      "L / Δx",
      "Δx × L",
      "Force / Area"
    ],
    answer: "Δx / L",
    explanation: "Shear strain = tan θ ≈ θ = relative displacement (Δx) / length (L).",
    difficulty: "Medium"
  },
  {
    id: 27,
    topic: "Bulk Modulus",
    question: "For solids and liquids, Bulk Modulus is:",
    options: [
      "Much larger than for gases",
      "Much smaller than for gases",
      "Zero",
      "Infinite"
    ],
    answer: "Much larger than for gases",
    explanation: "Gases are very compressible (small B), while solids and liquids are largely incompressible (large B).",
    difficulty: "Concept"
  },
  {
    id: 28,
    topic: "Force Constant",
    question: "For a wire behaving as a spring, the force constant k is:",
    options: [
      "YA / L",
      "YL / A",
      "Y / AL",
      "YAL"
    ],
    answer: "YA / L",
    explanation: "F = (YA/L)ΔL. Comparing with F=kx, k = YA/L.",
    difficulty: "Medium"
  },
  {
    id: 29,
    topic: "Volume Strain",
    question: "Volume strain is:",
    options: [
      "ΔV",
      "ΔV / V",
      "V / ΔV",
      "3 × ΔL / L"
    ],
    answer: "ΔV / V",
    explanation: "Volume strain is the ratio of change in volume to original volume.",
    difficulty: "Easy"
  },
  {
    id: 30,
    topic: "Breaking Stress",
    question: "The breaking force of a wire depends on:",
    options: [
      "Material and Area of cross-section",
      "Length only",
      "Shape of cross-section",
      "None"
    ],
    answer: "Material and Area of cross-section",
    explanation: "Breaking Force = Breaking Stress × Area. Breaking stress is a material property.",
    difficulty: "Medium"
  },
  {
    id: 31,
    topic: "Effect of Temperature",
    question: "Generally, elasticity of materials _____ with increase in temperature.",
    options: [
      "Increases",
      "Decreases",
      "Remains constant",
      "Becomes zero"
    ],
    answer: "Decreases",
    explanation: "As temperature increases, intermolecular forces weaken, decreasing the moduli of elasticity.",
    difficulty: "Concept"
  },
  {
    id: 32,
    topic: "Elastic Fatigue",
    question: "Loss of strength of a material caused by repeated alternating strains is called:",
    options: [
      "Elastic After-effect",
      "Elastic Fatigue",
      "Plasticity",
      "Creep"
    ],
    answer: "Elastic Fatigue",
    explanation: "Repeated stress cycles lead to elastic fatigue.",
    difficulty: "Fact"
  },
  {
    id: 33,
    topic: "Application",
    question: "Why are girders given an I-shape?",
    options: [
      "To increase volume",
      "To reduce weight and cost while maintaining strength against bending",
      "To look good",
      "To decrease elasticity"
    ],
    answer: "To reduce weight and cost while maintaining strength against bending",
    explanation: "I-beams provide high moment of inertia to resist bending while saving material.",
    difficulty: "Application"
  },
  {
    id: 34,
    topic: "Bending",
    question: "The depression δ of a beam of length L, breadth b, depth d, loaded with W at center is proportional to:",
    options: [
      "1/d",
      "1/d²",
      "1/d³",
      "d"
    ],
    answer: "1/d³",
    explanation: "Depression δ = WL³ / (4Ybd³). It is inversely proportional to d³.",
    difficulty: "Hard"
  },
  {
    id: 35,
    topic: "Numerical",
    question: "Determine volume contraction of a solid copper cube (10cm edge) under 7MPa pressure. (B=140 GPa)",
    options: [
      "0.05 cm³",
      "0.5 cm³",
      "5 cm³",
      "0.005 cm³"
    ],
    answer: "0.05 cm³",
    explanation: "ΔV/V = P/B. ΔV = V(P/B) = 1000 cm³ * (7x10⁶ / 140x10⁹) = 1000 * 5x10⁻⁵ = 0.05 cm³.",
    difficulty: "Medium"
  },
  {
    id: 36,
    topic: "Units",
    question: "Which of the following has the same dimensions as Pressure?",
    options: [
      "Force",
      "Energy",
      "Stress",
      "Strain"
    ],
    answer: "Stress",
    explanation: "Both Pressure and Stress are Force/Area [ML⁻¹T⁻²].",
    difficulty: "Easy"
  },
  {
    id: 37,
    topic: "Application",
    question: "Why is the maximum height of a mountain on Earth limited to ~10 km?",
    options: [
      "Due to wind",
      "Due to elastic properties of rocks (shear strength)",
      "Due to lack of oxygen",
      "Due to temperature"
    ],
    answer: "Due to elastic properties of rocks (shear strength)",
    explanation: "The base of the mountain would yield (flow) under its own weight if height exceeds a limit set by the rock's shear strength.",
    difficulty: "Application"
  },
  {
    id: 38,
    topic: "Numerical",
    question: "A rod of length 1m and area 1cm² is pulled by 1000N. If Y=2x10¹¹ N/m², find elongation.",
    options: [
      "0.5 mm",
      "0.05 mm",
      "5 mm",
      "1 mm"
    ],
    answer: "0.05 mm",
    explanation: "ΔL = FL/AY = (1000 * 1) / (10⁻⁴ * 2x10¹¹) = 1000 / 2x10⁷ = 0.5x10⁻⁴ m = 0.05 mm.",
    difficulty: "Medium"
  },
  {
    id: 39,
    topic: "Hooke's Law",
    question: "Hooke's law is valid:",
    options: [
      "For all deformations",
      "Only for plastic deformations",
      "Within the proportional limit",
      "Only at high temperatures"
    ],
    answer: "Within the proportional limit",
    explanation: "Hooke's law holds true only in the linear portion of the stress-strain curve (up to proportional limit).",
    difficulty: "Concept"
  },
  {
    id: 40,
    topic: "Moduli",
    question: "For a perfectly rigid body, Young's modulus would be:",
    options: [
      "Zero",
      "Infinite",
      "1",
      "100 GPa"
    ],
    answer: "Infinite",
    explanation: "A rigid body has zero strain for any stress. Y = Stress/0 = Infinite.",
    difficulty: "Concept"
  },
  {
    id: 41,
    topic: "Curve",
    question: "Area under the stress-strain curve represents:",
    options: [
      "Energy density (Energy per unit volume)",
      "Total Energy",
      "Power",
      "Force"
    ],
    answer: "Energy density (Energy per unit volume)",
    explanation: "∫ Stress d(Strain) = Energy density.",
    difficulty: "Concept"
  },
  {
    id: 42,
    topic: "Shear",
    question: "When a spiral spring is stretched by a force, the strain produced in the wire is mostly:",
    options: [
      "Longitudinal",
      "Shear",
      "Volume",
      "None"
    ],
    answer: "Shear",
    explanation: "Stretching a spring involves twisting of the wire, which is shear strain.",
    difficulty: "Concept"
  },
  {
    id: 43,
    topic: "Poisson's Ratio",
    question: "If there is no change in volume of a wire upon stretching, Poisson's ratio is:",
    options: [
      "0.5",
      "0.25",
      "0",
      "1"
    ],
    answer: "0.5",
    explanation: "For incompressible material (ΔV=0), σ = 0.5.",
    difficulty: "Medium"
  },
  {
    id: 44,
    topic: "Application",
    question: "Cranes use thick ropes made of many thin wires twisted together to:",
    options: [
      "Increase flexibility and strength",
      "Increase weight",
      "Decrease cost",
      "Look better"
    ],
    answer: "Increase flexibility and strength",
    explanation: "Stranded ropes are more flexible and stronger than a single solid rod of same area.",
    difficulty: "Application"
  },
  {
    id: 45,
    topic: "Strain Energy",
    question: "A wire of length L and area A is stretched by load W and extension is l. Work done is:",
    options: [
      "Wl",
      "Wl/2",
      "Wl/3",
      "2Wl"
    ],
    answer: "Wl/2",
    explanation: "Work done = Average Force × Displacement = (0+W)/2 × l = Wl/2.",
    difficulty: "Medium"
  },
  {
    id: 46,
    topic: "Thermal Stress",
    question: "Thermal stress produced in a rod fixed at both ends and heated depends on:",
    options: [
      "Y, coefficient of linear expansion (α), and ΔT",
      "Length L",
      "Area A",
      "None"
    ],
    answer: "Y, coefficient of linear expansion (α), and ΔT",
    explanation: "Thermal Stress = Y × Thermal Strain = Y(αΔT). It is independent of length.",
    difficulty: "Medium"
  },
  {
    id: 47,
    topic: "Elastic Hysteresis",
    question: "The fact that strain persists even when stress is removed (in plastic region) is called:",
    options: [
      "Permanent Set",
      "Elastic Limit",
      "Fracture",
      "Yielding"
    ],
    answer: "Permanent Set",
    explanation: "If load is removed from plastic region, the material does not retrace the curve and has a permanent deformation.",
    difficulty: "Easy"
  },
  {
    id: 48,
    topic: "Moduli",
    question: "Solids have:",
    options: [
      "Young's Modulus only",
      "Bulk Modulus only",
      "Shear Modulus only",
      "All three moduli"
    ],
    answer: "All three moduli",
    explanation: "Solids resist length change, volume change, and shape change, so they have Y, B, and G.",
    difficulty: "Concept"
  },
  {
    id: 49,
    topic: "Liquids",
    question: "Liquids have:",
    options: [
      "Young's Modulus",
      "Shear Modulus",
      "Bulk Modulus",
      "All three"
    ],
    answer: "Bulk Modulus",
    explanation: "Liquids can only resist volume change (pressure), so they possess only Bulk Modulus.",
    difficulty: "Concept"
  },
  {
    id: 50,
    topic: "Tensile Strength",
    question: "The ratio of maximum load to original cross-sectional area is called:",
    options: [
      "Yield strength",
      "Tensile strength",
      "Breaking stress",
      "Elastic limit"
    ],
    answer: "Tensile strength",
    explanation: "This corresponds to the highest point on the stress-strain curve.",
    difficulty: "Easy"
  }
];