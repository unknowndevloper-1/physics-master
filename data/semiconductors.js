// semiconductors.js
// CRITICAL FIX: The variable name must be 'window.chapterQuestions'
window.chapterQuestions = [
  {
    id: 1,
    topic: "Band Theory",
    question: "In insulators, the energy gap Eg between valence and conduction band is:",
    options: ["Large (> 3 eV)", "Small (< 3 eV)", "Zero", "Negative"],
    answer: "Large (> 3 eV)",
    explanation: "Large gap prevents electrons from jumping to conduction band.",
    difficulty: "Easy"
  },
  {
    id: 2,
    topic: "Band Theory",
    question: "In conductors (metals), the valence and conduction bands:",
    options: ["Overlap", "Are separated by large gap", "Are separated by small gap", "Do not exist"],
    answer: "Overlap",
    explanation: "No gap, so electrons are free to move.",
    difficulty: "Easy"
  },
  {
    id: 3,
    topic: "Semiconductors",
    question: "In intrinsic semiconductors at 0 K, the conduction band is:",
    options: ["Completely empty", "Completely filled", "Partially filled", "Half filled"],
    answer: "Completely empty",
    explanation: "At 0K, it behaves as a perfect insulator.",
    difficulty: "Medium"
  },
  {
    id: 4,
    topic: "Doping",
    question: "Doping is the process of:",
    options: ["Adding impurities to increase conductivity", "Heating", "Purifying", "Adding electrons"],
    answer: "Adding impurities to increase conductivity",
    explanation: "Controlled addition of impurity atoms (ppm level).",
    difficulty: "Easy"
  },
  {
    id: 5,
    topic: "n-type",
    question: "To get n-type semiconductor, Silicon is doped with:",
    options: ["Pentavalent impurity (e.g. As, P)", "Trivalent impurity (e.g. In, B)", "Divalent impurity", "Tetravalent impurity"],
    answer: "Pentavalent impurity (e.g. As, P)",
    explanation: "Extra electron from pentavalent atom provides free electron.",
    difficulty: "Easy"
  },
  {
    id: 6,
    topic: "p-type",
    question: "To get p-type semiconductor, Silicon is doped with:",
    options: ["Trivalent impurity (e.g. B, Al)", "Pentavalent impurity", "Hexavalent impurity", "Carbon"],
    answer: "Trivalent impurity (e.g. B, Al)",
    explanation: "Deficiency of electron creates a Hole.",
    difficulty: "Easy"
  },
  {
    id: 7,
    topic: "Majority Carriers",
    question: "In n-type semiconductor, majority charge carriers are:",
    options: ["Electrons", "Holes", "Protons", "Neutrons"],
    answer: "Electrons",
    explanation: "n-type has excess electrons.",
    difficulty: "Easy"
  },
  {
    id: 8,
    topic: "Majority Carriers",
    question: "In p-type semiconductor, majority charge carriers are:",
    options: ["Holes", "Electrons", "Ions", "Positrons"],
    answer: "Holes",
    explanation: "p-type has excess holes.",
    difficulty: "Easy"
  },
  {
    id: 9,
    topic: "Relation",
    question: "Mass action law for semiconductors is:",
    options: ["ne * nh = ni²", "ne + nh = ni", "ne / nh = ni", "ne = nh"],
    answer: "ne * nh = ni²",
    explanation: "Product of electron and hole concentrations is constant squared.",
    difficulty: "Medium"
  },
  {
    id: 10,
    topic: "p-n Junction",
    question: "When p-n junction is formed, the region with no mobile carriers is called:",
    options: ["Depletion region", "Neutral region", "Active region", "Doped region"],
    answer: "Depletion region",
    explanation: "Mobile carriers diffuse and recombine, depleting the region near junction.",
    difficulty: "Easy"
  },
  {
    id: 11,
    topic: "Forward Bias",
    question: "In forward bias, the diode:",
    options: ["Conducts current", "Does not conduct", "Has high resistance", "Breaks down"],
    answer: "Conducts current",
    explanation: "Depletion width decreases, allowing current.",
    difficulty: "Easy"
  },
  {
    id: 12,
    topic: "Reverse Bias",
    question: "In reverse bias, the depletion layer width:",
    options: ["Increases", "Decreases", "Remains same", "Vanishes"],
    answer: "Increases",
    explanation: "External field aids barrier field, widening the layer.",
    difficulty: "Medium"
  },
  {
    id: 13,
    topic: "Rectifier",
    question: "A device that converts AC to DC is called:",
    options: ["Rectifier", "Amplifier", "Oscillator", "Inverter"],
    answer: "Rectifier",
    explanation: "Diode rectifiers (Half/Full wave).",
    difficulty: "Easy"
  },
  {
    id: 14,
    topic: "Full Wave Rectifier",
    question: "Full wave rectifier uses:",
    options: ["Two diodes", "One diode", "Three diodes", "No diode"],
    answer: "Two diodes",
    explanation: "Center tapped FWR uses 2 diodes.",
    difficulty: "Medium"
  },
  {
    id: 15,
    topic: "Zener Diode",
    question: "Zener diode is used as:",
    options: ["Voltage Regulator", "Rectifier", "Amplifier", "Switch"],
    answer: "Voltage Regulator",
    explanation: "Operates in reverse breakdown region to maintain constant voltage.",
    difficulty: "Medium"
  },
  {
    id: 16,
    topic: "Photodiode",
    question: "Photodiodes are operated in:",
    options: ["Reverse Bias", "Forward Bias", "Zero Bias", "Any Bias"],
    answer: "Reverse Bias",
    explanation: "To detect small changes in minority current due to light.",
    difficulty: "Medium"
  },
  {
    id: 17,
    topic: "LED",
    question: "LED emits light when:",
    options: ["Forward Biased", "Reverse Biased", "Unbiased", "Heated"],
    answer: "Forward Biased",
    explanation: "Recombination of carriers releases energy as light.",
    difficulty: "Easy"
  },
  {
    id: 18,
    topic: "Solar Cell",
    question: "Solar cell works on the principle of:",
    options: ["Photovoltaic effect", "Photoelectric effect", "Heating", "Chemical effect"],
    answer: "Photovoltaic effect",
    explanation: "Generation of emf by light falling on junction.",
    difficulty: "Easy"
  },
  {
    id: 19,
    topic: "Materials",
    question: "Elemental semiconductors are:",
    options: ["Si and Ge", "Cu and Al", "GaAs and CdS", "C and O"],
    answer: "Si and Ge",
    explanation: "Silicon and Germanium (Group 14).",
    difficulty: "Easy"
  },
  {
    id: 20,
    topic: "Logic Gates",
    question: "NOT gate is also called:",
    options: ["Inverter", "Converter", "Diverter", "Adder"],
    answer: "Inverter",
    explanation: "Inverts input (0->1, 1->0).",
    difficulty: "Easy"
  },
  {
    id: 21,
    topic: "Logic Gates",
    question: "Which gate gives output 1 only if both inputs are 1?",
    options: ["AND", "OR", "NAND", "XOR"],
    answer: "AND",
    explanation: "Logic multiplication.",
    difficulty: "Easy"
  },
  {
    id: 22,
    topic: "Logic Gates",
    question: "Which gate gives output 0 only if both inputs are 0?",
    options: ["OR", "AND", "NOR", "NAND"],
    answer: "OR",
    explanation: "Logic addition (any 1 gives 1).",
    difficulty: "Easy"
  },
  {
    id: 23,
    topic: "Universal Gates",
    question: "Which of the following are Universal Gates?",
    options: ["NAND and NOR", "AND and OR", "XOR and XNOR", "NOT and Buffer"],
    answer: "NAND and NOR",
    explanation: "Can construct any other gate using only these.",
    difficulty: "Medium"
  },
  {
    id: 24,
    topic: "Temperature",
    question: "At absolute zero, Silicon acts as:",
    options: ["Insulator", "Conductor", "Semiconductor", "Superconductor"],
    answer: "Insulator",
    explanation: "No thermal energy to excite electrons to conduction band.",
    difficulty: "Easy"
  },
  {
    id: 25,
    topic: "Numerical",
    question: "Band gap of Silicon is approx:",
    options: ["1.1 eV", "0.7 eV", "5 eV", "0.1 eV"],
    answer: "1.1 eV",
    explanation: "Standard value (Ge is 0.7 eV).",
    difficulty: "Fact"
  },
  {
    id: 26,
    topic: "Barrier Potential",
    question: "Barrier potential for Silicon diode is approx:",
    options: ["0.7 V", "0.3 V", "1.1 V", "5 V"],
    answer: "0.7 V",
    explanation: "Knee voltage for Si is ~0.7V.",
    difficulty: "Fact"
  },
  {
    id: 27,
    topic: "Current",
    question: "In p-n junction, diffusion current is from:",
    options: ["p to n", "n to p", "Zero", "n to n"],
    answer: "p to n",
    explanation: "Holes diffuse p->n, Electrons diffuse n->p (current p->n).",
    difficulty: "Medium"
  },
  {
    id: 28,
    topic: "Current",
    question: "Drift current in p-n junction is due to:",
    options: ["Minority carriers", "Majority carriers", "External source", "Heating"],
    answer: "Minority carriers",
    explanation: "Electric field sweeps minority carriers across junction.",
    difficulty: "Medium"
  },
  {
    id: 29,
    topic: "Resistance",
    question: "Dynamic resistance of a diode is:",
    options: ["dV/dI", "V/I", "I/V", "dI/dV"],
    answer: "dV/dI",
    explanation: "Reciprocal of slope of I-V curve.",
    difficulty: "Medium"
  },
  {
    id: 30,
    topic: "Filter",
    question: "To smoothen the output of a rectifier, we use:",
    options: ["Capacitor Filter", "Resistor", "Switch", "Transformer"],
    answer: "Capacitor Filter",
    explanation: "Capacitor stores charge and reduces ripple.",
    difficulty: "Medium"
  },
  {
    id: 31,
    topic: "LED Material",
    question: "Material used for making visible LEDs:",
    options: ["GaAsP (Gallium Arsenide Phosphide)", "Si", "Ge", "Carbon"],
    answer: "GaAsP (Gallium Arsenide Phosphide)",
    explanation: "Compound semiconductors have band gaps corresponding to visible light.",
    difficulty: "Fact"
  },
  {
    id: 32,
    topic: "Bias",
    question: "Solar cells are operated in:",
    options: ["No bias", "Forward bias", "Reverse bias", "High voltage"],
    answer: "No bias",
    explanation: "They generate emf, no external bias needed.",
    difficulty: "Medium"
  },
  {
    id: 33,
    topic: "Symbol",
    question: "Arrow in the transistor symbol indicates direction of:",
    options: ["Current", "Electron flow", "Hole flow", "Heat"],
    answer: "Current",
    explanation: "Conventional current flow (Emitter current).",
    difficulty: "Easy"
  },
  {
    id: 34,
    topic: "Truth Table",
    question: "Output is 0 if any input is 1. This is:",
    options: ["NOR gate", "NAND gate", "OR gate", "AND gate"],
    answer: "NOR gate",
    explanation: "Inverted OR. (0,0)->1, others->0.",
    difficulty: "Medium"
  },
  {
    id: 35,
    topic: "Digital",
    question: "Digital signals can have:",
    options: ["Only discrete values (0 and 1)", "Continuous values", "Any value", "Infinite values"],
    answer: "Only discrete values (0 and 1)",
    explanation: "Binary logic.",
    difficulty: "Easy"
  },
  {
    id: 36,
    topic: "Structure",
    question: "Diamond is an insulator because band gap is:",
    options: ["Very large (~5.4 eV)", "Small", "Zero", "Negative"],
    answer: "Very large (~5.4 eV)",
    explanation: "Carbon in diamond form has large Eg.",
    difficulty: "Fact"
  },
  {
    id: 37,
    topic: "Conductivity",
    question: "Electrical conductivity of semiconductor is given by:",
    options: ["σ = e(ne µe + nh µh)", "σ = ne e µe", "σ = 1/ρ", "σ = ne²τ/m"],
    answer: "σ = e(ne µe + nh µh)",
    explanation: "Contribution from both electrons and holes.",
    difficulty: "Hard"
  },
  {
    id: 38,
    topic: "Atom",
    question: "Dopant atom As (Arsenic) in Si acts as:",
    options: ["Donor", "Acceptor", "Neutral", "Insulator"],
    answer: "Donor",
    explanation: "Pentavalent atom donates one electron.",
    difficulty: "Medium"
  },
  {
    id: 39,
    topic: "Atom",
    question: "Dopant atom B (Boron) in Si acts as:",
    options: ["Acceptor", "Donor", "Metal", "Gas"],
    answer: "Acceptor",
    explanation: "Trivalent atom accepts an electron (creates hole).",
    difficulty: "Medium"
  },
  {
    id: 40,
    topic: "Charge",
    question: "n-type semiconductor is electrically:",
    options: ["Neutral", "Negative", "Positive", "Charged"],
    answer: "Neutral",
    explanation: "Dopant atoms are neutral, overall charge is conserved.",
    difficulty: "Concept"
  },
  {
    id: 41,
    topic: "Frequency",
    question: "Frequency of output of Full Wave Rectifier (input f) is:",
    options: ["2f", "f", "f/2", "0"],
    answer: "2f",
    explanation: "Output pulses occur twice per input cycle.",
    difficulty: "Medium"
  },
  {
    id: 42,
    topic: "IV Curve",
    question: "The I-V characteristic of a solar cell is drawn in:",
    options: ["4th Quadrant", "1st Quadrant", "3rd Quadrant", "2nd Quadrant"],
    answer: "4th Quadrant",
    explanation: "It delivers power, acting as a battery (V positive, I negative direction).",
    difficulty: "Hard"
  },
  {
    id: 43,
    topic: "Logic",
    question: "Boolean expression Y = A + B represents:",
    options: ["OR gate", "AND gate", "NOT gate", "NOR gate"],
    answer: "OR gate",
    explanation: "Standard Boolean algebra.",
    difficulty: "Easy"
  },
  {
    id: 44,
    topic: "Logic",
    question: "Boolean expression Y = A . B represents:",
    options: ["AND gate", "OR gate", "NAND gate", "XOR gate"],
    answer: "AND gate",
    explanation: "Standard Boolean algebra.",
    difficulty: "Easy"
  },
  {
    id: 45,
    topic: "Temperature",
    question: "When temperature increases, potential barrier of p-n junction:",
    options: ["Decreases", "Increases", "Remains same", "Fluctuates"],
    answer: "Decreases",
    explanation: "Vb decreases by approx 2mV per degree Celsius.",
    difficulty: "Hard"
  },
  {
    id: 46,
    topic: "Breakdown",
    question: "Zener breakdown occurs in:",
    options: ["Heavily doped diodes", "Lightly doped diodes", "Forward bias", "Metals"],
    answer: "Heavily doped diodes",
    explanation: "Thin depletion layer leads to high field and direct rupture of bonds.",
    difficulty: "Medium"
  },
  {
    id: 47,
    topic: "Breakdown",
    question: "Avalanche breakdown occurs in:",
    options: ["Lightly doped diodes", "Heavily doped diodes", "Forward bias", "Zener diodes"],
    answer: "Lightly doped diodes",
    explanation: "Collision ionization due to high velocity carriers.",
    difficulty: "Medium"
  },
  {
    id: 48,
    topic: "Compound",
    question: "GaAs is used for:",
    options: ["LEDs and Laser diodes", "Rectifiers", "Transistors", "Insulators"],
    answer: "LEDs and Laser diodes",
    explanation: "Direct band gap semiconductor.",
    difficulty: "Fact"
  },
  {
    id: 49,
    topic: "Integrated Circuit",
    question: "An IC (Integrated Circuit) contains:",
    options: ["Many components (R, C, Transistors) on a single chip", "Only resistors", "Only capacitors", "Vacuum tubes"],
    answer: "Many components (R, C, Transistors) on a single chip",
    explanation: "Miniaturization of circuits.",
    difficulty: "Easy"
  },
  {
    id: 50,
    topic: "Signal",
    question: "A time varying voltage/current that conveys information is called:",
    options: ["Signal", "Noise", "Power", "Bias"],
    answer: "Signal",
    explanation: "Definition of signal in electronics.",
    difficulty: "Easy"
  }
];