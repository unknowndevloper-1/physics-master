// rotational_motion.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Centre of Mass",
    question: "The position vector R of the centre of mass of a system of particles is given by:",
    options: [
      "R = Σ(mi ri) / Σmi",
      "R = Σ(mi) / Σ(ri)",
      "R = Σ(mi ri)",
      "R = Σ(mi ri²) / Σmi"
    ],
    answer: "R = Σ(mi ri) / Σmi",
    explanation: "The centre of mass is the weighted average of position vectors of the particles.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Motion of CM",
    question: "Which law governs the motion of the centre of mass of a system?",
    options: [
      "MA = F_ext",
      "MA = F_int",
      "MA = 0",
      "MV = Constant"
    ],
    answer: "MA = F_ext",
    explanation: "The centre of mass moves as if the entire mass of the system were concentrated at that point and all external forces were applied there.",
    difficulty: "Medium"
  },
  {
    id: 3,
    topic: "Vector Product",
    question: "The magnitude of the vector product of two vectors A and B is:",
    options: [
      "AB cosθ",
      "AB sinθ",
      "A + B",
      "A / B"
    ],
    answer: "AB sinθ",
    explanation: "|A × B| = AB sinθ.",
    difficulty: "Easy"
  },
  {
    id: 4,
    topic: "Vector Product",
    question: "The vector product is anti-commutative. This means:",
    options: [
      "A × B = B × A",
      "A × B = - (B × A)",
      "A × B = 0",
      "A × B = 1"
    ],
    answer: "A × B = - (B × A)",
    explanation: "Reversing the order of vectors in a cross product reverses the direction of the result.",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "Angular Velocity",
    question: "The relation between linear velocity v and angular velocity ω is:",
    options: [
      "v = ω × r",
      "v = r × ω",
      "v = ω / r",
      "v = ω . r"
    ],
    answer: "v = ω × r",
    explanation: "The vector relation is v = ω × r.",
    difficulty: "Medium"
  },
  {
    id: 6,
    topic: "Torque",
    question: "Torque (τ) of a force F acting at a point with position vector r is defined as:",
    options: [
      "τ = r . F",
      "τ = r × F",
      "τ = F × r",
      "τ = rF"
    ],
    answer: "τ = r × F",
    explanation: "Torque (moment of force) is defined as the cross product of position vector and force.",
    difficulty: "Easy"
  },
  {
    id: 7,
    topic: "Angular Momentum",
    question: "Angular momentum (l) of a particle is defined as:",
    options: [
      "l = r × p",
      "l = p × r",
      "l = r . p",
      "l = mv²"
    ],
    answer: "l = r × p",
    explanation: "Angular momentum is the moment of linear momentum: l = r × p.",
    difficulty: "Easy"
  },
  {
    id: 8,
    topic: "Conservation Laws",
    question: "The rate of change of angular momentum is equal to:",
    options: [
      "Force",
      "Torque",
      "Work",
      "Power"
    ],
    answer: "Torque",
    explanation: "dl/dt = τ_ext. This is the rotational analogue of Newton's second law.",
    difficulty: "Concept"
  },
  {
    id: 9,
    topic: "Equilibrium",
    question: "For a rigid body to be in mechanical equilibrium:",
    options: [
      "Net force must be zero",
      "Net torque must be zero",
      "Both net force and net torque must be zero",
      "It must be at rest"
    ],
    answer: "Both net force and net torque must be zero",
    explanation: "Translational equilibrium requires ΣF=0, and rotational equilibrium requires Στ=0.",
    difficulty: "Concept"
  },
  {
    id: 10,
    topic: "Centre of Gravity",
    question: "The Centre of Gravity (CG) coincides with the Centre of Mass (CM) if:",
    options: [
      "The body is symmetrical",
      "The body is massive",
      "The gravitational field is uniform",
      "The body is in vacuum"
    ],
    answer: "The gravitational field is uniform",
    explanation: "For small bodies where g is constant, CG and CM coincide.",
    difficulty: "Concept"
  },
  {
    id: 11,
    topic: "Moment of Inertia",
    question: "The analogue of mass in rotational motion is:",
    options: [
      "Torque",
      "Angular Momentum",
      "Moment of Inertia",
      "Angular Velocity"
    ],
    answer: "Moment of Inertia",
    explanation: "Moment of Inertia plays the same role in rotation as mass does in linear motion (resistance to change in state).",
    difficulty: "Easy"
  },
  {
    id: 12,
    topic: "Moment of Inertia",
    question: "Moment of Inertia (I) for a discrete system is given by:",
    options: [
      "Σ m r",
      "Σ m r²",
      "Σ m² r",
      "Σ m / r"
    ],
    answer: "Σ m r²",
    explanation: "I = Σ mi ri².",
    difficulty: "Easy"
  },
  {
    id: 13,
    topic: "Radius of Gyration",
    question: "If I is moment of inertia and M is mass, Radius of Gyration (k) is defined by:",
    options: [
      "I = Mk",
      "I = Mk²",
      "k = IM",
      "k = M/I"
    ],
    answer: "I = Mk²",
    explanation: "Radius of gyration k is the distance such that Mk² = I.",
    difficulty: "Medium"
  },
  {
    id: 14,
    topic: "Theorems",
    question: "The Theorem of Perpendicular Axes applies to:",
    options: [
      "3D bodies",
      "Planar (lamina) bodies",
      "Spherical bodies only",
      "Rods only"
    ],
    answer: "Planar (lamina) bodies",
    explanation: "The theorem Iz = Ix + Iy is applicable to planar bodies.",
    difficulty: "Concept"
  },
  {
    id: 15,
    topic: "Theorems",
    question: "The Theorem of Parallel Axes states (where I_cm is moment of inertia about CM):",
    options: [
      "I = I_cm + Ma",
      "I = I_cm + Ma²",
      "I = I_cm - Ma²",
      "I = 2 I_cm"
    ],
    answer: "I = I_cm + Ma²",
    explanation: "The moment of inertia about a parallel axis is I_cm plus the product of mass and square of distance between axes.",
    difficulty: "Medium"
  },
  {
    id: 16,
    topic: "Formulas: Ring",
    question: "Moment of Inertia of a thin ring of radius R about an axis passing through center and perpendicular to plane:",
    options: [
      "MR²",
      "1/2 MR²",
      "2/5 MR²",
      "2 MR²"
    ],
    answer: "MR²",
    explanation: "For a ring (hoop), I = MR².",
    difficulty: "Medium"
  },
  {
    id: 17,
    topic: "Formulas: Disc",
    question: "Moment of Inertia of a circular disc of radius R about perpendicular axis through center:",
    options: [
      "MR²",
      "1/2 MR²",
      "1/4 MR²",
      "2/5 MR²"
    ],
    answer: "1/2 MR²",
    explanation: "For a disc, I = MR²/2.",
    difficulty: "Medium"
  },
  {
    id: 18,
    topic: "Formulas: Sphere",
    question: "Moment of Inertia of a solid sphere about its diameter:",
    options: [
      "2/3 MR²",
      "2/5 MR²",
      "1/2 MR²",
      "MR²"
    ],
    answer: "2/5 MR²",
    explanation: "For a solid sphere, I = 2/5 MR².",
    difficulty: "Medium"
  },
  {
    id: 19,
    topic: "Formulas: Rod",
    question: "Moment of Inertia of a thin rod of length L about an axis through center perpendicular to length:",
    options: [
      "ML²/12",
      "ML²/3",
      "ML²/2",
      "ML²"
    ],
    answer: "ML²/12",
    explanation: "For a rod about center, I = ML²/12.",
    difficulty: "Medium"
  },
  {
    id: 20,
    topic: "Kinematics",
    question: "Which is the correct equation for rotational kinematics (constant acceleration α)?",
    options: [
      "ω = ω₀ + αt",
      "ω = ω₀t + 1/2 αt²",
      "θ = ωt",
      "v = u + at"
    ],
    answer: "ω = ω₀ + αt",
    explanation: "This is the rotational analogue of v = u + at.",
    difficulty: "Easy"
  },
  {
    id: 21,
    topic: "Kinematics",
    question: "Equation for angular displacement θ with constant angular acceleration α:",
    options: [
      "θ = ω₀t + αt",
      "θ = ω₀t + 1/2 αt²",
      "θ = 1/2 ω₀t²",
      "θ = ω₀ + αt"
    ],
    answer: "θ = ω₀t + 1/2 αt²",
    explanation: "Analogue of s = ut + 1/2 at².",
    difficulty: "Easy"
  },
  {
    id: 22,
    topic: "Dynamics",
    question: "The relation between Torque (τ), Moment of Inertia (I), and Angular Acceleration (α) is:",
    options: [
      "τ = I / α",
      "τ = I α",
      "τ = I + α",
      "τ = I ω"
    ],
    answer: "τ = I α",
    explanation: "This is Newton's second law for rotation: τ = Iα.",
    difficulty: "Easy"
  },
  {
    id: 23,
    topic: "Work Energy",
    question: "Work done by a torque τ in rotating a body by angle dθ is:",
    options: [
      "dW = τ dθ",
      "dW = τ / dθ",
      "dW = τ × dθ",
      "dW = 1/2 τ dθ"
    ],
    answer: "dW = τ dθ",
    explanation: "Analogue to W = F dx, in rotation dW = τ dθ.",
    difficulty: "Easy"
  },
  {
    id: 24,
    topic: "Kinetic Energy",
    question: "Rotational Kinetic Energy is given by:",
    options: [
      "1/2 m v²",
      "1/2 I ω²",
      "I ω",
      "1/2 I² ω"
    ],
    answer: "1/2 I ω²",
    explanation: "Rotational K.E. = 1/2 Iω².",
    difficulty: "Easy"
  },
  {
    id: 25,
    topic: "Power",
    question: "Instantaneous power in rotational motion is:",
    options: [
      "P = F v",
      "P = τ ω",
      "P = I α",
      "P = τ θ"
    ],
    answer: "P = τ ω",
    explanation: "Power is the product of Torque and Angular Velocity.",
    difficulty: "Easy"
  },
  {
    id: 26,
    topic: "Angular Momentum",
    question: "Angular momentum (L) of a rigid body rotating about a fixed axis is:",
    options: [
      "L = I α",
      "L = I ω",
      "L = I / ω",
      "L = τ t"
    ],
    answer: "L = I ω",
    explanation: "Angular momentum L = Iω.",
    difficulty: "Easy"
  },
  {
    id: 27,
    topic: "Conservation",
    question: "Angular momentum is conserved when:",
    options: [
      "External Force is zero",
      "External Torque is zero",
      "Kinetic Energy is constant",
      "Axis is fixed"
    ],
    answer: "External Torque is zero",
    explanation: "If τ_ext = 0, then dL/dt = 0, so L is constant.",
    difficulty: "Concept"
  },
  {
    id: 28,
    topic: "Rolling Motion",
    question: "For a body rolling without slipping, the velocity of the point of contact with the ground is:",
    options: [
      "v_cm",
      "2 v_cm",
      "Zero",
      "Rω"
    ],
    answer: "Zero",
    explanation: "In pure rolling, the point of contact is momentarily at rest.",
    difficulty: "Concept"
  },
  {
    id: 29,
    topic: "Rolling Motion",
    question: "Total Kinetic Energy of a rolling body is sum of:",
    options: [
      "Translational KE + Rotational KE",
      "Translational KE only",
      "Rotational KE only",
      "Potential Energy + Kinetic Energy"
    ],
    answer: "Translational KE + Rotational KE",
    explanation: "K_total = 1/2 Mv² + 1/2 Iω².",
    difficulty: "Medium"
  },
  {
    id: 30,
    topic: "Unit Vector",
    question: "i × i = ?",
    options: [
      "0",
      "1",
      "k",
      "-1"
    ],
    answer: "0",
    explanation: "Cross product of parallel vectors is zero (sin 0° = 0).",
    difficulty: "Easy"
  },
  {
    id: 31,
    topic: "Unit Vector",
    question: "i × j = ?",
    options: [
      "0",
      "k",
      "-k",
      "1"
    ],
    answer: "k",
    explanation: "Right hand rule: i cross j gives k.",
    difficulty: "Easy"
  },
  {
    id: 32,
    topic: "Vector Product",
    question: "j × i = ?",
    options: [
      "k",
      "-k",
      "0",
      "1"
    ],
    answer: "-k",
    explanation: "Anti-commutative property: j × i = -(i × j) = -k.",
    difficulty: "Easy"
  },
  {
    id: 33,
    topic: "Direction",
    question: "The direction of torque is:",
    options: [
      "Along the force",
      "Along the radius vector",
      "Perpendicular to both r and F",
      "Always vertical"
    ],
    answer: "Perpendicular to both r and F",
    explanation: "Torque is a cross product, so it is perpendicular to the plane containing r and F.",
    difficulty: "Concept"
  },
  {
    id: 34,
    topic: "Numerical",
    question: "A force F = 10N acts at distance r = 2m perpendicular to the axis. Torque is:",
    options: [
      "5 Nm",
      "20 Nm",
      "12 Nm",
      "8 Nm"
    ],
    answer: "20 Nm",
    explanation: "τ = rF sin(90) = 2 * 10 * 1 = 20 Nm.",
    difficulty: "Easy"
  },
  {
    id: 35,
    topic: "Concepts",
    question: "A couple consists of:",
    options: [
      "Two equal and opposite forces acting along same line",
      "Two equal and opposite forces acting along different lines",
      "Two perpendicular forces",
      "Single force"
    ],
    answer: "Two equal and opposite forces acting along different lines",
    explanation: "A couple is defined as two forces equal in magnitude, opposite in direction, and not collinear.",
    difficulty: "Concept"
  },
  {
    id: 36,
    topic: "Numerical",
    question: "If radius of gyration is 2m and mass is 10kg, Moment of Inertia is:",
    options: [
      "20 kg m²",
      "40 kg m²",
      "4 kg m²",
      "100 kg m²"
    ],
    answer: "40 kg m²",
    explanation: "I = Mk² = 10 * (2)² = 40.",
    difficulty: "Medium"
  },
  {
    id: 37,
    topic: "Relation",
    question: "In rolling motion without slipping, the relation between v and ω is:",
    options: [
      "v = R ω",
      "v = R / ω",
      "v = R + ω",
      "v = R² ω"
    ],
    answer: "v = R ω",
    explanation: "Condition for no slipping: v_cm = Rω.",
    difficulty: "Easy"
  },
  {
    id: 38,
    topic: "Conservation",
    question: "Why does a ballet dancer spin faster when she folds her arms?",
    options: [
      "Mass decreases",
      "Torque increases",
      "Moment of Inertia decreases, so Angular Velocity increases",
      "Friction decreases"
    ],
    answer: "Moment of Inertia decreases, so Angular Velocity increases",
    explanation: "Conservation of Angular Momentum: L = Iω. If I decreases, ω must increase.",
    difficulty: "Concept"
  },
  {
    id: 39,
    topic: "Comparison",
    question: "Which falls faster down an incline: A solid cylinder or a hollow cylinder (same mass/radius)?",
    options: [
      "Solid Cylinder",
      "Hollow Cylinder",
      "Both same",
      "Depends on friction"
    ],
    answer: "Solid Cylinder",
    explanation: "Solid cylinder has lower Moment of Inertia (MR²/2) compared to hollow (MR²), so it accelerates faster.",
    difficulty: "Medium"
  },
  {
    id: 40,
    topic: "Formula",
    question: "Work-Energy Theorem for rotation:",
    options: [
      "Work Done = Change in Rotational KE",
      "Work Done = Change in Angular Momentum",
      "Work Done = Torque",
      "Work Done = Iα"
    ],
    answer: "Work Done = Change in Rotational KE",
    explanation: "The work done by external torque equals the change in rotational kinetic energy.",
    difficulty: "Concept"
  },
  {
    id: 41,
    topic: "Vectors",
    question: "Is angle θ a vector?",
    options: [
      "Yes, always",
      "No, always scalar",
      "Finite rotation is scalar, infinitesimal rotation (dθ) is vector",
      "Yes, but only in 2D"
    ],
    answer: "Finite rotation is scalar, infinitesimal rotation (dθ) is vector",
    explanation: "Finite rotations do not obey commutative law of addition, but infinitesimal rotations do, so dθ is a vector.",
    difficulty: "Hard"
  },
  {
    id: 42,
    topic: "Dimensions",
    question: "Dimensions of Angular Momentum are:",
    options: [
      "[MLT⁻¹]",
      "[ML²T⁻¹]",
      "[ML²T⁻²]",
      "[MLT⁻²]"
    ],
    answer: "[ML²T⁻¹]",
    explanation: "L = r × p = [L] × [MLT⁻¹] = [ML²T⁻¹].",
    difficulty: "Medium"
  },
  {
    id: 43,
    topic: "Numerical",
    question: "A wheel accelerates from rest to 20 rad/s in 5 seconds. Angular acceleration is:",
    options: [
      "4 rad/s²",
      "100 rad/s²",
      "0.25 rad/s²",
      "25 rad/s²"
    ],
    answer: "4 rad/s²",
    explanation: "α = (ω - ω₀) / t = (20 - 0) / 5 = 4.",
    difficulty: "Easy"
  },
  {
    id: 44,
    topic: "CM Location",
    question: "The centre of mass of a uniform triangle lies at:",
    options: [
      "The circumcenter",
      "The centroid",
      "The orthocenter",
      "A vertex"
    ],
    answer: "The centroid",
    explanation: "For a uniform lamina, CM is at the geometric centroid.",
    difficulty: "Fact"
  },
  {
    id: 45,
    topic: "Components",
    question: "If A = Ax i + Ay j + Az k, then Ax is:",
    options: [
      "A . i",
      "A × i",
      "A . j",
      "A / i"
    ],
    answer: "A . i",
    explanation: "Scalar component is the dot product with the unit vector: Ax = A . i.",
    difficulty: "Medium"
  },
  {
    id: 46,
    topic: "Parallel Axis",
    question: "I_tangent for a ring (axis in plane of ring, tangent to edge) is:",
    options: [
      "MR²",
      "3/2 MR²",
      "2 MR²",
      "5/4 MR²"
    ],
    answer: "3/2 MR²",
    explanation: "I_diameter = MR²/2. Using Parallel Axis Theorem: I_tan = I_dia + MR² = 0.5MR² + MR² = 1.5MR².",
    difficulty: "Hard"
  },
  {
    id: 47,
    topic: "Numerical",
    question: "Torque required to produce unit angular acceleration in a body is equal to:",
    options: [
      "Mass",
      "Radius",
      "Moment of Inertia",
      "Angular Momentum"
    ],
    answer: "Moment of Inertia",
    explanation: "τ = Iα. If α=1, then τ = I.",
    difficulty: "Medium"
  },
  {
    id: 48,
    topic: "Units",
    question: "The SI unit of Torque is:",
    options: [
      "Newton",
      "Newton metre (Nm)",
      "Joule / second",
      "kg m/s"
    ],
    answer: "Newton metre (Nm)",
    explanation: "Torque is force times distance.",
    difficulty: "Easy"
  },
  {
    id: 49,
    topic: "Comparison",
    question: "Angular momentum is to rotation as _____ is to linear motion.",
    options: [
      "Force",
      "Inertia",
      "Linear Momentum",
      "Energy"
    ],
    answer: "Linear Momentum",
    explanation: "Angular momentum is the rotational analogue of linear momentum.",
    difficulty: "Easy"
  },
  {
    id: 50,
    topic: "Principle",
    question: "Which principle explains why a cat lands on its feet?",
    options: [
      "Conservation of Energy",
      "Conservation of Linear Momentum",
      "Conservation of Angular Momentum",
      "Newton's First Law"
    ],
    answer: "Conservation of Angular Momentum",
    explanation: "By changing its Moment of Inertia (extending/retracting legs), it rotates its body while net L remains zero.",
    difficulty: "Concept"
  }
];