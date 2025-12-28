// motion_in_a_plane.js
window.chapterQuestions = [
  {
    id: 1,
    topic: "Scalars and Vectors",
    question: "Which of the following quantities is a vector?",
    options: [
      "Mass",
      "Temperature",
      "Displacement",
      "Time"
    ],
    answer: "Displacement",
    explanation: "Displacement has both magnitude and direction, whereas mass, temperature, and time are scalars.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Vector Properties",
    question: "What is the magnitude of a null vector (zero vector)?",
    options: [
      "1",
      "0",
      "Infinite",
      "Undefined"
    ],
    answer: "0",
    explanation: "A null or zero vector is defined as a vector with zero magnitude.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Vector Addition",
    question: "Vector addition is commutative. This means:",
    options: [
      "A + B = A - B",
      "A + B = B + A",
      "(A + B) + C = A + (B + C)",
      "A + 0 = A"
    ],
    answer: "A + B = B + A",
    explanation: "The commutative law states that the order of addition does not matter: A + B = B + A.",
    difficulty: "Easy"
  },
  {
    id: 4,
    topic: "Vector Resolution",
    question: "If a vector A makes an angle θ with the x-axis, its x-component Ax is given by:",
    options: [
      "A sin θ",
      "A cos θ",
      "A tan θ",
      "A / cos θ"
    ],
    answer: "A cos θ",
    explanation: "The component adjacent to the angle is given by cosine: Ax = A cos θ.",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "Resultant Magnitude",
    question: "The magnitude of the resultant R of two vectors A and B with angle θ between them is:",
    options: [
      "R = A + B",
      "R = √(A² + B²)",
      "R = √(A² + B² + 2AB cos θ)",
      "R = √(A² + B² - 2AB cos θ)"
    ],
    answer: "R = √(A² + B² + 2AB cos θ)",
    explanation: "This is the Law of Cosines for the resultant of two vectors.",
    difficulty: "Medium"
  },
  {
    id: 6,
    topic: "Unit Vectors",
    question: "What is the magnitude of the unit vector î?",
    options: [
      "0",
      "1",
      "10",
      "Variable"
    ],
    answer: "1",
    explanation: "A unit vector is defined as a vector of unit (1) magnitude.",
    difficulty: "Easy"
  },
  {
    id: 7,
    topic: "Projectile Motion",
    question: "In projectile motion (neglecting air resistance), which component of velocity remains constant?",
    options: [
      "Vertical component",
      "Horizontal component",
      "Total velocity",
      "None"
    ],
    answer: "Horizontal component",
    explanation: "There is no acceleration in the horizontal direction, so the horizontal velocity remains constant.",
    difficulty: "Concept"
  },
  {
    id: 8,
    topic: "Projectile Motion",
    question: "The trajectory (path) of a projectile is a:",
    options: [
      "Circle",
      "Straight Line",
      "Parabola",
      "Hyperbola"
    ],
    answer: "Parabola",
    explanation: "The equation of the path is of the form y = ax + bx², which represents a parabola.",
    difficulty: "Easy"
  },
  {
    id: 9,
    topic: "Projectile Motion",
    question: "The time of flight Tf of a projectile is given by:",
    options: [
      "v₀ sin θ₀ / g",
      "2v₀ sin θ₀ / g",
      "v₀ cos θ₀ / g",
      "v₀² sin 2θ₀ / g"
    ],
    answer: "2v₀ sin θ₀ / g",
    explanation: "Total time of flight is Tf = 2v₀ sin θ₀ / g.",
    difficulty: "Medium"
  },
  {
    id: 10,
    topic: "Projectile Motion",
    question: "The maximum height Hm reached by a projectile is:",
    options: [
      "(v₀ sin θ₀)² / g",
      "(v₀ sin θ₀)² / 2g",
      "v₀² sin 2θ₀ / g",
      "v₀ cos θ₀ / 2g"
    ],
    answer: "(v₀ sin θ₀)² / 2g",
    explanation: "Maximum height Hm = (v₀ sin θ₀)² / 2g.",
    difficulty: "Medium"
  },
  {
    id: 11,
    topic: "Projectile Motion",
    question: "The horizontal range R of a projectile is given by:",
    options: [
      "v₀² sin θ₀ / g",
      "v₀² sin 2θ₀ / g",
      "v₀² cos θ₀ / g",
      "v₀ sin 2θ₀ / 2g"
    ],
    answer: "v₀² sin 2θ₀ / g",
    explanation: "Horizontal Range R = (v₀² sin 2θ₀) / g.",
    difficulty: "Medium"
  },
  {
    id: 12,
    topic: "Projectile Motion",
    question: "For a given velocity, the horizontal range is maximum when the angle of projection is:",
    options: [
      "30°",
      "45°",
      "60°",
      "90°"
    ],
    answer: "45°",
    explanation: "Range depends on sin(2θ). Max value of sin(2θ) is 1, occurring when 2θ = 90°, so θ = 45°.",
    difficulty: "Easy"
  },
  {
    id: 13,
    topic: "Circular Motion",
    question: "In uniform circular motion, the acceleration is directed:",
    options: [
      "Along the tangent",
      "Away from the centre",
      "Towards the centre",
      "Zero"
    ],
    answer: "Towards the centre",
    explanation: "The acceleration is always directed towards the centre of the circle (centripetal).",
    difficulty: "Concept"
  },
  {
    id: 14,
    topic: "Circular Motion",
    question: "The magnitude of centripetal acceleration ac is:",
    options: [
      "v / R",
      "v² / R",
      "vR",
      "v²R"
    ],
    answer: "v² / R",
    explanation: "Centripetal acceleration is given by ac = v² / R.",
    difficulty: "Medium"
  },
  {
    id: 15,
    topic: "Circular Motion",
    question: "The relationship between linear velocity v and angular speed ω is:",
    options: [
      "v = ω / R",
      "v = ωR",
      "ω = vR",
      "v = ω²R"
    ],
    answer: "v = ωR",
    explanation: "Linear speed v is related to angular speed ω by v = Rω or v = ωR.",
    difficulty: "Easy"
  },
  {
    id: 16,
    topic: "Vector Subtraction",
    question: "A - B is defined as:",
    options: [
      "A + B",
      "A + (-B)",
      "B - A",
      "-(A + B)"
    ],
    answer: "A + (-B)",
    explanation: "Subtraction of B from A is defined as the addition of -B to A.",
    difficulty: "Easy"
  },
  {
    id: 17,
    topic: "Circular Motion",
    question: "Is the acceleration vector in uniform circular motion a constant vector?",
    options: [
      "Yes",
      "No, only magnitude is constant",
      "No, only direction is constant",
      "It is zero"
    ],
    answer: "No, only magnitude is constant",
    explanation: "The magnitude (v²/R) is constant, but the direction changes continuously (always pointing to center), so it is NOT a constant vector.",
    difficulty: "Concept"
  },
  {
    id: 18,
    topic: "Numerical: Vector Addition",
    question: "If A = 3i + 4j and B = 1i + 2j, what is the vector R = A + B?",
    options: [
      "2i + 2j",
      "4i + 6j",
      "3i + 8j",
      "4i + 2j"
    ],
    answer: "4i + 6j",
    explanation: "Add components: (3+1)i + (4+2)j = 4i + 6j.",
    difficulty: "Easy"
  },
  {
    id: 19,
    topic: "Numerical: Magnitude",
    question: "What is the magnitude of the vector A = 3i + 4j?",
    options: [
      "5",
      "7",
      "25",
      "1"
    ],
    answer: "5",
    explanation: "Magnitude = √(3² + 4²) = √(9 + 16) = √25 = 5.",
    difficulty: "Easy"
  },
  {
    id: 20,
    topic: "Projectile Motion",
    question: "At the highest point of a projectile's path, the vertical velocity is:",
    options: [
      "Maximum",
      "Minimum",
      "Zero",
      "Equal to initial velocity"
    ],
    answer: "Zero",
    explanation: "At the maximum height, the vertical component of velocity (vy) is zero.",
    difficulty: "Concept"
  },
  {
    id: 21,
    topic: "Projectile Motion",
    question: "Two projectiles are fired at angles of 30° and 60° with the same speed. Their horizontal ranges are:",
    options: [
      "Different",
      "Equal",
      "Infinite",
      "Zero"
    ],
    answer: "Equal",
    explanation: "Ranges are equal for projection angles that exceed or fall short of 45° by equal amounts (i.e., complementary angles 30° and 60°).",
    difficulty: "Concept"
  },
  {
    id: 22,
    topic: "Circular Motion",
    question: "Angular speed ω is measured in:",
    options: [
      "m/s",
      "rad/s",
      "deg/s",
      "m/s²"
    ],
    answer: "rad/s",
    explanation: "The unit of angular speed is radians per second.",
    difficulty: "Easy"
  },
  {
    id: 23,
    topic: "Circular Motion",
    question: "The frequency ν is related to time period T as:",
    options: [
      "ν = T",
      "ν = 1 / T",
      "ν = 2πT",
      "ν = T²"
    ],
    answer: "ν = 1 / T",
    explanation: "Frequency is the reciprocal of the time period.",
    difficulty: "Easy"
  },
  {
    id: 24,
    topic: "Circular Motion",
    question: "Centripetal acceleration in terms of angular speed ω is:",
    options: [
      "ωR",
      "ω²R",
      "ω/R",
      "ω²R²"
    ],
    answer: "ω²R",
    explanation: "Substituting v = ωR into ac = v²/R gives ac = ω²R.",
    difficulty: "Medium"
  },
  {
    id: 25,
    topic: "Position Vector",
    question: "The position vector r is given by r = xi + yj. The displacement Δr is:",
    options: [
      "Δxi - Δyj",
      "Δxi + Δyj",
      "xi + yj",
      "xΔi + yΔj"
    ],
    answer: "Δxi + Δyj",
    explanation: "Δr = (x' - x)i + (y' - y)j = Δxi + Δyj.",
    difficulty: "Medium"
  },
  {
    id: 26,
    topic: "Average Velocity",
    question: "Average velocity vector is directed along:",
    options: [
      "The tangent to the path",
      "The displacement vector Δr",
      "The x-axis",
      "The acceleration vector"
    ],
    answer: "The displacement vector Δr",
    explanation: "Since v_avg = Δr/Δt, the direction is the same as that of Δr.",
    difficulty: "Concept"
  },
  {
    id: 27,
    topic: "Instantaneous Velocity",
    question: "The direction of instantaneous velocity at any point on a path is:",
    options: [
      "Along the displacement",
      "Tangential to the path",
      "Perpendicular to the path",
      "Towards the origin"
    ],
    answer: "Tangential to the path",
    explanation: "The direction of velocity at any point is tangential to the path at that point.",
    difficulty: "Concept"
  },
  {
    id: 28,
    topic: "Numerical: Projectile",
    question: "A ball is thrown at 45°. If v₀ = 20 m/s and g = 10 m/s², what is the max range?",
    options: [
      "20 m",
      "40 m",
      "80 m",
      "100 m"
    ],
    answer: "40 m",
    explanation: "R_max = v₀² / g = (20*20) / 10 = 400 / 10 = 40 m.",
    difficulty: "Medium"
  },
  {
    id: 29,
    topic: "Vector Direction",
    question: "If A = Ax i + Ay j, the angle θ with the x-axis is given by:",
    options: [
      "tan⁻¹(Ax/Ay)",
      "tan⁻¹(Ay/Ax)",
      "sin⁻¹(Ay/A)",
      "cos⁻¹(Ax/A)"
    ],
    answer: "tan⁻¹(Ay/Ax)",
    explanation: "tan θ = Ay / Ax, so θ = tan⁻¹(Ay/Ax).",
    difficulty: "Easy"
  },
  {
    id: 30,
    topic: "Motion in a Plane",
    question: "Motion in a plane with constant acceleration can be treated as:",
    options: [
      "One 2D motion",
      "Two separate simultaneous 1D motions",
      "Circular motion",
      "Scalar addition"
    ],
    answer: "Two separate simultaneous 1D motions",
    explanation: "Motion in two dimensions can be treated as two separate simultaneous one-dimensional motions with constant acceleration along perpendicular directions.",
    difficulty: "Concept"
  },
  {
    id: 31,
    topic: "Projectile Motion",
    question: "In the equation of path y = (tan θ₀)x - (g/2(v₀cosθ₀)²)x², the path represents a:",
    options: [
      "Circle",
      "Ellipse",
      "Parabola",
      "Straight Line"
    ],
    answer: "Parabola",
    explanation: "The equation relates y to x² (quadratic), which describes a parabola.",
    difficulty: "Easy"
  },
  {
    id: 32,
    topic: "Circular Motion",
    question: "The frequency of an object making 7 revolutions in 100 seconds is:",
    options: [
      "0.07 Hz",
      "7 Hz",
      "100 Hz",
      "0.7 Hz"
    ],
    answer: "0.07 Hz",
    explanation: "Frequency = Revolutions / Time = 7 / 100 = 0.07 Hz.",
    difficulty: "Medium"
  },
  {
    id: 33,
    topic: "Vector Equality",
    question: "Two vectors are equal if:",
    options: [
      "They have same magnitude",
      "They have same direction",
      "They have same magnitude AND direction",
      "They have same starting point"
    ],
    answer: "They have same magnitude AND direction",
    explanation: "Two vectors are equal if and only if they have the same magnitude and the same direction.",
    difficulty: "Easy"
  },
  {
    id: 34,
    topic: "Scalar Multiplication",
    question: "Multiplying a vector A by a negative number λ gives a vector in the direction:",
    options: [
      "Same as A",
      "Opposite to A",
      "Perpendicular to A",
      "Null"
    ],
    answer: "Opposite to A",
    explanation: "Multiplying by a negative number gives a vector whose direction is opposite to A.",
    difficulty: "Easy"
  },
  {
    id: 35,
    topic: "Law of Cosines",
    question: "For resultant R of vectors A and B, the formula R² = A² + B² + 2AB cos θ is known as:",
    options: [
      "Law of Sines",
      "Law of Cosines",
      "Pythagoras Theorem",
      "Triangle Law"
    ],
    answer: "Law of Cosines",
    explanation: "This formula is explicitly called the Law of Cosines.",
    difficulty: "Fact"
  },
  {
    id: 36,
    topic: "Law of Sines",
    question: "The relation R / sin θ = A / sin β = B / sin α is known as:",
    options: [
      "Law of Cosines",
      "Law of Sines",
      "Vector Law",
      "Newton's Law"
    ],
    answer: "Law of Sines",
    explanation: "This relation relating sides to sines of angles is the Law of Sines.",
    difficulty: "Fact"
  },
  {
    id: 37,
    topic: "Relative Velocity",
    question: "If rain falls vertically (vr) and wind blows horizontally (vw), the resultant velocity R angle θ with vertical is given by:",
    options: [
      "tan θ = vw / vr",
      "tan θ = vr / vw",
      "tan θ = vr * vw",
      "tan θ = vw - vr"
    ],
    answer: "tan θ = vw / vr",
    explanation: "From the vector diagram, tan θ = Opposite/Adjacent = vw / vr.",
    difficulty: "Medium"
  },
  {
    id: 38,
    topic: "Position Vector 3D",
    question: "A position vector in 3 dimensions is written as:",
    options: [
      "x i + y j",
      "x i + y j + z k",
      "x i + z k",
      "y j + z k"
    ],
    answer: "x i + y j + z k",
    explanation: "In 3D, r = xi + yj + zk.",
    difficulty: "Easy"
  },
  {
    id: 39,
    topic: "Numerical: Unit Vector",
    question: "What is the unit vector in the direction of A = 3i + 4j?",
    options: [
      "0.6i + 0.8j",
      "3i + 4j",
      "0.3i + 0.4j",
      "5i + 5j"
    ],
    answer: "0.6i + 0.8j",
    explanation: "Magnitude = 5. Unit vector = A / |A| = (3/5)i + (4/5)j = 0.6i + 0.8j.",
    difficulty: "Medium"
  },
  {
    id: 40,
    topic: "Vector Components",
    question: "Can a component of a vector be greater than the magnitude of the vector itself?",
    options: [
      "Yes",
      "No",
      "Only if negative",
      "Sometimes"
    ],
    answer: "No",
    explanation: "Components are A cos θ or A sin θ. Since cos and sin are ≤ 1, components cannot exceed the vector's magnitude (triangle inequality).",
    difficulty: "Concept"
  },
  {
    id: 41,
    topic: "Numerical: Projectile Height",
    question: "Calculate max height if v₀ = 28 m/s and angle = 30° (g=9.8).",
    options: [
      "10.0 m",
      "20.0 m",
      "14.0 m",
      "5.0 m"
    ],
    answer: "10.0 m",
    explanation: "Hm = (28 sin 30)² / (2*9.8) = (14)² / 19.6 = 196 / 19.6 = 10.0 m.",
    difficulty: "Medium"
  },
  {
    id: 42,
    topic: "Numerical: Circular Motion",
    question: "If an object moves in a circle of radius 12 cm with angular speed 0.44 rad/s, what is its linear speed?",
    options: [
      "5.3 cm/s",
      "12 cm/s",
      "0.44 cm/s",
      "2.3 cm/s"
    ],
    answer: "5.3 cm/s",
    explanation: "v = ωR = 0.44 * 12 = 5.28 ≈ 5.3 cm/s.",
    difficulty: "Medium"
  },
  {
    id: 43,
    topic: "Circular Motion",
    question: "Centripetal acceleration term 'Centripetal' means:",
    options: [
      "Centre-fleeing",
      "Centre-seeking",
      "Constant speed",
      "Variable velocity"
    ],
    answer: "Centre-seeking",
    explanation: "'Centripetal' comes from Greek, meaning 'centre-seeking'.",
    difficulty: "Fact"
  },
  {
    id: 44,
    topic: "Associative Law",
    question: "Vector addition obeys the associative law, which is:",
    options: [
      "(A + B) + C = A + (B + C)",
      "A + B = B + A",
      "A + 0 = A",
      "A - A = 0"
    ],
    answer: "(A + B) + C = A + (B + C)",
    explanation: "This equation represents the associative law of vector addition.",
    difficulty: "Easy"
  },
  {
    id: 45,
    topic: "Projectile Motion",
    question: "At the point of maximum height, the angle between velocity and acceleration is:",
    options: [
      "0°",
      "45°",
      "90°",
      "180°"
    ],
    answer: "90°",
    explanation: "At max height, velocity is purely horizontal, and acceleration (gravity) is vertical. Angle is 90°.",
    difficulty: "Concept"
  },
  {
    id: 46,
    topic: "Vector Components",
    question: "If Ax and Ay are given, the angle θ is found by:",
    options: [
      "tan θ = Ax / Ay",
      "tan θ = Ay / Ax",
      "sin θ = Ay / Ax",
      "cos θ = Ax / Ay"
    ],
    answer: "tan θ = Ay / Ax",
    explanation: "tan θ = Ay / Ax.",
    difficulty: "Easy"
  },
  {
    id: 47,
    topic: "Vector Addition",
    question: "In the parallelogram method, the resultant is represented by:",
    options: [
      "One side",
      "The diagonal passing through the common origin",
      "The other diagonal",
      "Height of parallelogram"
    ],
    answer: "The diagonal passing through the common origin",
    explanation: "The resultant vector R is directed from the common origin O along the diagonal.",
    difficulty: "Medium"
  },
  {
    id: 48,
    topic: "Instantaneous Acceleration",
    question: "Instantaneous acceleration is the limiting value of average acceleration as:",
    options: [
      "Δt → 0",
      "Δv → 0",
      "Δr → 0",
      "Δx → 0"
    ],
    answer: "Δt → 0",
    explanation: "Acceleration is the limit of Δv/Δt as Δt approaches zero.",
    difficulty: "Easy"
  },
  {
    id: 49,
    topic: "Projectile Motion",
    question: "For a projectile, vertical acceleration ay is:",
    options: [
      "0",
      "g",
      "-g",
      "Variable"
    ],
    answer: "-g",
    explanation: "Acceleration due to gravity is directed vertically downward, so ay = -g.",
    difficulty: "Easy"
  },
  {
    id: 50,
    topic: "Unit Vectors",
    question: "The unit vectors i, j, k are:",
    options: [
      "Parallel to each other",
      "Perpendicular to each other",
      "At 45 degrees to each other",
      "Randomly oriented"
    ],
    answer: "Perpendicular to each other",
    explanation: "Unit vectors along x, y, z axes are mutually perpendicular.",
    difficulty: "Easy"
  }
];