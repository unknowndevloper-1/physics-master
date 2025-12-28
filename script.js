/**
 * CONFIGURATION
 * ------------------------------------------------------------------
 * Update this list with your actual 28 chapters.
 */
const chapterList = [
    { label: "Units & Dimentions", file: "units_and_measurement" },
    { label: "Motion in a Straight Line", file: "motion_straight_line" },
    { label: "Motion in a Plane", file: "motion_in_a_plane" },
    { label: "Laws of Motion", file: "laws_of_motion" },
    { label: "Work Energy Power", file: "work_energy_power" },
    { label: "Rotational Motion", file: "rotational_motion" },
    { label: "Gravitation", file: "gravitation" },
    { label: "Mechanical Properties of Solids", file: "mechanical_properties_solids" },
    { label: "Mechanical Properties of Fluids", file: "mechanical_properties_fluids" },
    { label: "Thermal Properties of Matter", file: "thermal_properties_matter" },
    { label: "Thermodynamics", file: "thermodynamics" },
    { label: "Kinetic Theory", file: "kinetic_theory" },
    { label: "Oscillations", file: "oscillations" },
    { label: "Waves", file: "waves" },
    { label: "Electric Charges & Fields", file: "electric_charges_fields" },
    { label: "Electrostatic Potential", file: "electrostatic_potential" },
    { label: "Current Electricity", file: "current_electricity" },
    { label: "Moving Charges & Magnetism", file: "moving_charges_magnetism" },
    { label: "Magnetism & Matter", file: "magnetism_matter" },
    { label: "Electromagnetic Induction", file: "electromagnetic_induction" },
    { label: "Alternating Current", file: "alternating_current" },
    { label: "Electromagnetic Waves", file: "electromagnetic_waves" },
    { label: "Ray Optics", file: "ray_optics" },
    { label: "Wave Optics", file: "wave_optics" },
    { label: "Dual Nature", file: "dual_nature" },
    { label: "Atoms", file: "atoms" },
    { label: "Nuclei", file: "nuclei" },
    { label: "Semiconductors", file: "semiconductors" }
];

// --- Global Variables ---
let currentQuestions = []; 
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = []; // Stores user's selected option text for each question
let timerInterval;
let seconds = 0;
let isPaused = false;

// --- DOM Elements ---
const screens = {
    welcome: document.getElementById('welcome-screen'),
    selection: document.getElementById('selection-screen'),
    quiz: document.getElementById('quiz-screen'),
    result: document.getElementById('result-screen')
};

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Standard Navigation
    document.getElementById('enter-btn').addEventListener('click', () => {
        switchScreen('selection');
        generateChapterGrid();
    });

    document.getElementById('pause-btn').addEventListener('click', togglePause);
    
    // Quiz Controls
    document.getElementById('next-btn').addEventListener('click', nextQuestion);
    document.getElementById('prev-btn').addEventListener('click', prevQuestion);
    document.getElementById('finish-btn').addEventListener('click', finishQuiz);
});

// --- Screen Switching Logic ---
function switchScreen(screenName) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[screenName].classList.add('active');
}

// --- Chapter Grid Generator ---
function generateChapterGrid() {
    const grid = document.getElementById('chapter-grid');
    grid.innerHTML = ''; 

    chapterList.forEach((chapter, index) => {
        const box = document.createElement('div');
        box.classList.add('chapter-box');
        
        box.innerHTML = `<span>${(index + 1).toString().padStart(2, '0')}</span> ${chapter.label}`;
        box.onclick = () => loadChapterData(chapter.file);
        
        grid.appendChild(box);
    });
}

// --- Dynamic Data Loader ---
function loadChapterData(fileName) {
    const oldScript = document.getElementById('dynamic-chapter-script');
    if (oldScript) oldScript.remove();

    const script = document.createElement('script');
    script.id = 'dynamic-chapter-script';
    script.src = `data/${fileName}.js`; 

    script.onload = () => {
        if (window.chapterQuestions && window.chapterQuestions.length > 0) {
            currentQuestions = window.chapterQuestions;
            // Initialize user answers state (empty array)
            userAnswers = new Array(currentQuestions.length).fill(null);
            startQuiz();
        } else {
            alert(`Error: The file "data/${fileName}.js" loaded, but no questions were found.`);
        }
    };

    script.onerror = () => {
        alert(`Error: Could not find file "data/${fileName}.js".`);
    };

    document.body.appendChild(script);
}

// --- Quiz Logic ---
function startQuiz() {
    score = 0;
    currentQuestionIndex = 0;
    seconds = 0;
    isPaused = false;
    
    document.getElementById('timer-container').classList.remove('hidden');
    document.getElementById('pause-btn').innerText = "||";
    
    startTimer();
    switchScreen('quiz');
    loadQuestion();
}

function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        if (!isPaused) {
            seconds++;
            const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
            const secs = (seconds % 60).toString().padStart(2, '0');
            document.getElementById('time-display').innerText = `${mins}:${secs}`;
        }
    }, 1000);
}

function togglePause() {
    isPaused = !isPaused;
    const btn = document.getElementById('pause-btn');
    const options = document.getElementById('options-container');
    
    if (isPaused) {
        btn.innerText = "▶";
        options.style.opacity = "0.3";
        options.style.pointerEvents = "none";
    } else {
        btn.innerText = "||";
        options.style.opacity = "1";
        options.style.pointerEvents = "auto";
    }
}

// --- Main Question Loader ---
function loadQuestion() {
    const qData = currentQuestions[currentQuestionIndex];
    document.getElementById('question-text').innerText = `${currentQuestionIndex + 1}. ${qData.question}`;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';

    // Check if user has already answered this question
    const existingAnswer = userAnswers[currentQuestionIndex];

    qData.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.innerText = opt;
        
        // If already answered, disable click and show result immediately
        if (existingAnswer) {
            btn.style.pointerEvents = "none";
            
            // Highlight Correct Answer
            if (opt === qData.answer) {
                btn.classList.add('correct');
            } 
            // Highlight User's Wrong Answer
            if (opt === existingAnswer && opt !== qData.answer) {
                btn.classList.add('wrong');
            }
        } else {
            // If not answered, enable click
            btn.onclick = () => handleAnswer(opt, btn);
        }

        optionsContainer.appendChild(btn);
    });

    updateProgress();
}

function updateProgress() {
    // Text Progress
    document.getElementById('progress-text').innerText = `Q ${currentQuestionIndex + 1} / ${currentQuestions.length}`;
    document.getElementById('score-display').innerText = score;

    // Visual Bar Progress
    const percent = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
    document.getElementById('progress-fill').style.width = `${percent}%`;

    // Disable/Enable Nav Buttons
    document.getElementById('prev-btn').disabled = (currentQuestionIndex === 0);
    // If it's the last question, Next becomes Finish
    const nextBtn = document.getElementById('next-btn');
    if (currentQuestionIndex === currentQuestions.length - 1) {
        nextBtn.innerText = "Finish";
        nextBtn.onclick = finishQuiz;
    } else {
        nextBtn.innerText = "Next →";
        nextBtn.onclick = nextQuestion;
    }
}

// --- Answer Handling ---
function handleAnswer(selectedText, btnElement) {
    const currentQ = currentQuestions[currentQuestionIndex];
    
    // 1. Save Answer
    userAnswers[currentQuestionIndex] = selectedText;

    // 2. Visual Feedback
    const allOptions = document.querySelectorAll('.option-btn');
    allOptions.forEach(btn => btn.style.pointerEvents = "none"); // Lock buttons

    if (selectedText === currentQ.answer) {
        score++;
        btnElement.classList.add('correct');
    } else {
        btnElement.classList.add('wrong');
        // Show correct one
        allOptions.forEach(btn => {
            if (btn.innerText === currentQ.answer) btn.classList.add('correct');
        });
    }

    // 3. Auto-Next after delay (Optional: you can remove this if you prefer manual "Next")
    // Keeping it 1.5s allows user to see result before moving
    setTimeout(() => {
        if (currentQuestionIndex < currentQuestions.length - 1) {
            nextQuestion();
        } else {
            finishQuiz();
        }
    }, 1500);
}

// --- Navigation Functions ---
function nextQuestion() {
    if (currentQuestionIndex < currentQuestions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

function finishQuiz() {
    clearInterval(timerInterval);
    document.getElementById('timer-container').classList.add('hidden');
    document.getElementById('final-score').innerText = `${score} / ${currentQuestions.length}`;
    switchScreen('result');
}