// LMS Data Structure
const lmsData = {
    subjects: [
        { id: 'english', name: 'English Grammar', icon: '🔤', color: '#6c5ce7', description: 'Master the art of communication and grammar.' },
        { id: 'math', name: 'Mathematics', icon: '🔢', color: '#00b894', description: 'Explore the world of numbers and logic.' },
        { id: 'science', name: 'Science', icon: '🔬', color: '#0984e3', description: 'Discover the secrets of the universe.' },
        { id: 'computer', name: 'Computer Science', icon: '💻', color: '#fdcb6e', description: 'Learn the language of technology.' },
        { id: 'social', name: 'Social Science', icon: '🌍', color: '#e17055', description: 'Understand the world around you.' },
        { id: 'hindi', name: 'Hindi', icon: '🇮🇳', color: '#d63031', description: 'Learn and appreciate the Hindi language.' },
        { id: 'tamil', name: 'Tamil', icon: '📜', color: '#e84393', description: 'Explore the rich heritage of Tamil.' }
    ],
    lessons: {
        'english': [
            { id: 'e1', title: 'Parts of Speech', content: 'Explore Nouns, Verbs, Adjectives and more!', video: 'https://www.youtube.com/embed/nU_T0N9tC74' },
            { id: 'e2', title: 'Tenses', content: 'Learn about Past, Present, and Future tenses.', video: 'https://www.youtube.com/embed/84jVz0D-Sbc' }
        ],
        'math': [
            { id: 'm1', title: 'Fractions', content: 'Understand parts of a whole with fun examples.', video: 'https://www.youtube.com/embed/n0FZhQ_GkKw' },
            { id: 'm2', title: 'Geometry', content: 'Shapes, angles, and everything in between!', video: 'https://www.youtube.com/embed/302eJ3TzJQU' }
        ]
        // More subjects can be populated similarly
    },
    quizzes: {
        'english': [
            {
                question: 'Which of these is a Noun?',
                options: ['Run', 'Apple', 'Quickly', 'Happy'],
                correct: 1
            },
            {
                question: 'Identify the Verb in: "The cat sleeps on the mat."',
                options: ['Cat', 'On', 'Sleeps', 'Mat'],
                correct: 2
            }
        ],
        'math': [
            {
                question: 'What is 1/2 + 1/2?',
                options: ['1/4', '2/4', '1', '2'],
                correct: 2
            }
        ]
    }
};

// State Management
let currentGrade = '3';
let currentSubject = null;
let currentLesson = null;
let currentQuiz = null;
let currentQuestionIndex = 0;
let score = 0;

// DOM Elements
const gradeSelect = document.getElementById('grade-select');
const subjectsGrid = document.getElementById('subjects-grid');
const lessonView = document.getElementById('lesson-view');
const quizView = document.getElementById('quiz-view');
const subjectsSection = document.querySelector('.subjects-section');
const welcomeBanner = document.querySelector('.welcome-banner');
const backToSubjectsBtn = document.getElementById('back-to-subjects');
const lessonTopics = document.getElementById('lesson-topics');
const lessonContentArea = document.getElementById('lesson-content-area');
const mobileMenu = document.getElementById('mobile-menu');
const navLinksContainer = document.getElementById('nav-links');
const navLinks = document.querySelectorAll('.nav-link');
const viewSections = document.querySelectorAll('.view-section');

// Initialize
function init() {
    renderSubjects();
    setupEventListeners();
    renderQuizzes();
}

// Navigation View Switcher
function switchView(viewId) {
    // Hide all main sections
    viewSections.forEach(section => section.style.display = 'none');
    lessonView.style.display = 'none';
    quizView.style.display = 'none';

    // Show selected section
    const targetSection = document.getElementById(`${viewId}-view`);
    if (targetSection) {
        targetSection.style.display = 'block';
        // Show welcome banner only on home
        welcomeBanner.style.display = viewId === 'home' ? 'flex' : 'none';
    }

    // Update active link
    navLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.view === viewId);
    });

    // Close mobile menu if open
    navLinksContainer.classList.remove('mobile-active');
}

// Render Quizzes Landing Page
function renderQuizzes() {
    const quizzesGrid = document.getElementById('quizzes-grid');
    if (!quizzesGrid) return;
    
    quizzesGrid.innerHTML = '';
    lmsData.subjects.forEach(subject => {
        const card = document.createElement('div');
        card.className = 'subject-card';
        card.innerHTML = `
            <span class="subject-icon" style="color: ${subject.color}">${subject.icon}</span>
            <h3>${subject.name} Quiz</h3>
            <p>Test your knowledge in ${subject.name}!</p>
        `;
        card.onclick = () => startQuiz(subject.id);
        quizzesGrid.appendChild(card);
    });
}

// Render Subjects
function renderSubjects() {
    subjectsGrid.innerHTML = '';
    lmsData.subjects.forEach(subject => {
        const card = document.createElement('div');
        card.className = 'subject-card';
        card.innerHTML = `
            <span class="subject-icon" style="color: ${subject.color}">${subject.icon}</span>
            <h3>${subject.name}</h3>
            <p>${subject.description}</p>
        `;
        card.onclick = () => openSubject(subject.id);
        subjectsGrid.appendChild(card);
    });
}

// Open Subject Lessons
function openSubject(subjectId) {
    currentSubject = subjectId;
    const lessons = lmsData.lessons[subjectId] || [];
    
    if (lessons.length === 0) {
        alert("Lessons for this subject are coming soon!");
        return;
    }

    // Hide all view sections
    viewSections.forEach(section => section.style.display = 'none');
    welcomeBanner.style.display = 'none';
    
    lessonView.style.display = 'block';

    renderTopics(lessons);
    showLesson(lessons[0]);
}

// Render Topic List in Sidebar
function renderTopics(lessons) {
    lessonTopics.innerHTML = '<h3>Topics</h3>';
    lessons.forEach((lesson, index) => {
        const topicItem = document.createElement('div');
        topicItem.className = `topic-item ${index === 0 ? 'active' : ''}`;
        topicItem.textContent = lesson.title;
        topicItem.onclick = () => {
            document.querySelectorAll('.topic-item').forEach(el => el.classList.remove('active'));
            topicItem.classList.add('active');
            showLesson(lesson);
        };
        lessonTopics.appendChild(topicItem);
    });

    // Add Quiz Option at the end
    const quizItem = document.createElement('div');
    quizItem.className = 'topic-item quiz-link';
    quizItem.innerHTML = '<i class="fas fa-vial"></i> Take a Quiz!';
    quizItem.style.marginTop = '20px';
    quizItem.style.background = 'var(--accent-color)';
    quizItem.style.color = 'var(--text-dark)';
    quizItem.onclick = () => startQuiz(currentSubject);
    lessonTopics.appendChild(quizItem);
}

// Show Lesson Content
function showLesson(lesson) {
    currentLesson = lesson;
    lessonContentArea.innerHTML = `
        <h2>${lesson.title}</h2>
        <div class="video-container" style="margin: 20px 0; border-radius: 15px; overflow: hidden; position: relative; padding-bottom: 56.25%; height: 0;">
            <iframe style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;" src="${lesson.video}" frameborder="0" allowfullscreen></iframe>
        </div>
        <div class="lesson-text">
            <h3>Lesson Notes</h3>
            <p>${lesson.content}</p>
        </div>
    `;
}

// Quiz Functionality
function startQuiz(subjectId) {
    const quizData = lmsData.quizzes[subjectId];
    if (!quizData) {
        alert("No quiz available for this subject yet!");
        return;
    }

    currentQuiz = quizData;
    currentQuestionIndex = 0;
    score = 0;
    
    // Hide all view sections
    viewSections.forEach(section => section.style.display = 'none');
    lessonView.style.display = 'none';
    welcomeBanner.style.display = 'none';
    
    quizView.style.display = 'flex';
    
    showQuestion();
}

function showQuestion() {
    const q = currentQuiz[currentQuestionIndex];
    document.getElementById('current-q').textContent = currentQuestionIndex + 1;
    document.getElementById('total-q').textContent = currentQuiz.length;
    
    const quizBody = document.getElementById('quiz-body');
    quizBody.innerHTML = `
        <h3 style="margin-bottom: 20px;">${q.question}</h3>
        <div class="options-container">
            ${q.options.map((opt, i) => `
                <button class="quiz-option" onclick="checkAnswer(${i})">${opt}</button>
            `).join('')}
        </div>
    `;
    
    document.getElementById('next-q-btn').style.display = 'none';
}

window.checkAnswer = function(selectedIndex) {
    const q = currentQuiz[currentQuestionIndex];
    const options = document.querySelectorAll('.quiz-option');
    
    options.forEach(opt => opt.disabled = true);
    
    if (selectedIndex === q.correct) {
        options[selectedIndex].classList.add('correct');
        score++;
    } else {
        options[selectedIndex].classList.add('wrong');
        options[q.correct].classList.add('correct');
    }
    
    document.getElementById('next-q-btn').style.display = 'block';
};

document.getElementById('next-q-btn').onclick = () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuiz.length) {
        showQuestion();
    } else {
        showResults();
    }
};

function showResults() {
    quizView.style.display = 'none';
    const feedbackModal = document.getElementById('feedback-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalMessage = document.getElementById('modal-message');
    const modalIcon = document.getElementById('modal-icon');

    modalTitle.textContent = "Quiz Finished!";
    modalMessage.textContent = `You scored ${score} out of ${currentQuiz.length}!`;
    modalIcon.innerHTML = score === currentQuiz.length ? '🏆' : '⭐';
    modalIcon.style.fontSize = '4rem';
    
    feedbackModal.classList.add('open');
}

// Event Listeners
function setupEventListeners() {
    // Navbar Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const viewId = link.dataset.view;
            switchView(viewId);
        });
    });

    gradeSelect.addEventListener('change', (e) => {
        currentGrade = e.target.value;
        // In a real app, this would filter content by grade
        console.log(`Switched to Grade ${currentGrade}`);
    });

    backToSubjectsBtn.addEventListener('click', () => {
        switchView('home');
    });

    document.getElementById('close-modal').onclick = () => {
        document.getElementById('feedback-modal').classList.remove('open');
        switchView('home');
    };

    mobileMenu.onclick = () => {
        navLinksContainer.classList.toggle('mobile-active');
    };
}

// Run Init
init();
