// EduCareerGuide Application JavaScript

// Application Data
const appData = {
    enrollmentTrends: {
        years: ["2018-19", "2019-20", "2020-21", "2021-22", "2022-23", "2023-24"],
        enrollment: [26.36, 26.38, 26.40, 26.42, 25.17, 24.80],
        decline: [0, 0.08, 0.08, 0.08, -4.73, -1.47]
    },
    stateDecline: {
        states: ["Uttar Pradesh", "Bihar", "West Bengal", "Karnataka", "Telangana", "Jharkhand", "Haryana", "Kerala"],
        decline: [28.70, 44.88, 3.71, 2.82, 2.25, 2.24, 1.55, 1.33],
        percentage: [15.1, 20.4, 12.1, 8.9, 8.1, 10.2, 5.9, 2.9]
    },
    featureComparison: {
        features: ["Aptitude Assessment", "Career Path Mapping", "College Recommendations", "Real-time Job Market Data", "Personalized Learning", "Offline Access", "Multi-language Support", "Government College Database", "Scholarship Information", "Timeline Tracking"],
        existing: [7, 6, 5, 4, 6, 3, 5, 2, 3, 2],
        ourSolution: [10, 10, 10, 9, 10, 8, 9, 10, 9, 10]
    },
    impactProjections: {
        metrics: ["Students Reached (Year 1)", "College Enrollment Increase (%)", "Dropout Reduction (%)", "Government College Applications (%)", "Career Clarity Improvement (%)"],
        conservative: [500000, 15, 25, 30, 60],
        optimistic: [2000000, 35, 50, 60, 85]
    },
    colleges: [
        {
            name: "Jamia Millia Islamia",
            location: "New Delhi",
            courses: ["B.A.", "B.Sc.", "B.Com.", "B.Tech", "BBA"],
            cutoff: { General: 85, OBC: 80, SC: 75, ST: 70 },
            fees: 5000,
            hostel: true,
            placement: 75
        },
        {
            name: "Delhi University",
            location: "New Delhi",
            courses: ["B.A.", "B.Sc.", "B.Com.", "B.El.Ed"],
            cutoff: { General: 95, OBC: 90, SC: 85, ST: 80 },
            fees: 8000,
            hostel: true,
            placement: 85
        },
        {
            name: "Pune University",
            location: "Maharashtra",
            courses: ["B.A.", "B.Sc.", "B.Com.", "BCA", "BBA"],
            cutoff: { General: 88, OBC: 83, SC: 78, ST: 73 },
            fees: 6500,
            hostel: true,
            placement: 70
        }
    ],
    careerPaths: {
        Science: {
            subjects: ["Physics", "Chemistry", "Mathematics", "Biology"],
            careers: [
                { title: "Software Engineer", salary: "8-15 LPA", growth: "High" },
                { title: "Doctor", salary: "10-25 LPA", growth: "Stable" },
                { title: "Research Scientist", salary: "6-12 LPA", growth: "Medium" }
            ]
        },
        Commerce: {
            subjects: ["Accountancy", "Economics", "Business Studies"],
            careers: [
                { title: "Chartered Accountant", salary: "12-25 LPA", growth: "High" },
                { title: "Financial Analyst", salary: "8-18 LPA", growth: "High" },
                { title: "Business Manager", salary: "10-20 LPA", growth: "Medium" }
            ]
        },
        Arts: {
            subjects: ["History", "Political Science", "Psychology", "Literature"],
            careers: [
                { title: "Civil Services", salary: "15-30 LPA", growth: "High" },
                { title: "Journalist", salary: "6-15 LPA", growth: "Medium" },
                { title: "Teacher", salary: "5-12 LPA", growth: "Stable" }
            ]
        }
    }
};

// Quiz Questions
const quizQuestions = [
    {
        question: "What type of subjects interest you the most?",
        options: [
            { text: "Mathematics and logical problem solving", stream: "Science", weight: 3 },
            { text: "Business, economics, and finance", stream: "Commerce", weight: 3 },
            { text: "History, literature, and social issues", stream: "Arts", weight: 3 },
            { text: "Mixed interests across different fields", stream: "All", weight: 1 }
        ]
    },
    {
        question: "How do you prefer to learn new concepts?",
        options: [
            { text: "Through experiments and practical work", stream: "Science", weight: 2 },
            { text: "By analyzing data and case studies", stream: "Commerce", weight: 2 },
            { text: "Through discussion and reading", stream: "Arts", weight: 2 },
            { text: "Combination of different methods", stream: "All", weight: 1 }
        ]
    },
    {
        question: "What kind of career environment appeals to you?",
        options: [
            { text: "Research labs, hospitals, or tech companies", stream: "Science", weight: 3 },
            { text: "Corporate offices, banks, or consulting firms", stream: "Commerce", weight: 3 },
            { text: "Schools, media houses, or government offices", stream: "Arts", weight: 3 },
            { text: "Flexible work environments", stream: "All", weight: 1 }
        ]
    },
    {
        question: "Which activity would you enjoy most?",
        options: [
            { text: "Conducting scientific experiments", stream: "Science", weight: 2 },
            { text: "Creating business plans and strategies", stream: "Commerce", weight: 2 },
            { text: "Writing essays and giving presentations", stream: "Arts", weight: 2 },
            { text: "All of the above equally", stream: "All", weight: 1 }
        ]
    },
    {
        question: "What motivates you in your studies?",
        options: [
            { text: "Understanding how things work", stream: "Science", weight: 2 },
            { text: "Financial success and business growth", stream: "Commerce", weight: 2 },
            { text: "Making a positive social impact", stream: "Arts", weight: 2 },
            { text: "Personal growth and learning", stream: "All", weight: 1 }
        ]
    },
    {
        question: "How do you approach problem-solving?",
        options: [
            { text: "Using systematic and scientific methods", stream: "Science", weight: 3 },
            { text: "Analyzing costs, benefits, and market trends", stream: "Commerce", weight: 3 },
            { text: "Considering social and ethical implications", stream: "Arts", weight: 3 },
            { text: "Using multiple approaches", stream: "All", weight: 1 }
        ]
    },
    {
        question: "What type of books or content do you enjoy?",
        options: [
            { text: "Science journals and technology news", stream: "Science", weight: 2 },
            { text: "Business magazines and economic reports", stream: "Commerce", weight: 2 },
            { text: "Literature, history, and social commentary", stream: "Arts", weight: 2 },
            { text: "Variety of topics and genres", stream: "All", weight: 1 }
        ]
    },
    {
        question: "Which skill would you like to develop most?",
        options: [
            { text: "Technical and analytical skills", stream: "Science", weight: 2 },
            { text: "Business and financial management", stream: "Commerce", weight: 2 },
            { text: "Communication and critical thinking", stream: "Arts", weight: 2 },
            { text: "Well-rounded skill set", stream: "All", weight: 1 }
        ]
    },
    {
        question: "What kind of impact do you want to make?",
        options: [
            { text: "Advance technology and scientific knowledge", stream: "Science", weight: 3 },
            { text: "Drive economic growth and business innovation", stream: "Commerce", weight: 3 },
            { text: "Influence society and promote cultural understanding", stream: "Arts", weight: 3 },
            { text: "Make diverse contributions", stream: "All", weight: 1 }
        ]
    },
    {
        question: "How comfortable are you with mathematics?",
        options: [
            { text: "Very comfortable, I enjoy complex calculations", stream: "Science", weight: 3 },
            { text: "Comfortable with business math and statistics", stream: "Commerce", weight: 2 },
            { text: "Basic comfort, prefer other subjects", stream: "Arts", weight: 1 },
            { text: "It depends on the context", stream: "All", weight: 1 }
        ]
    },
    {
        question: "What type of projects excite you most?",
        options: [
            { text: "Building models, conducting research", stream: "Science", weight: 2 },
            { text: "Market analysis, business proposals", stream: "Commerce", weight: 2 },
            { text: "Creative writing, social research", stream: "Arts", weight: 2 },
            { text: "Interdisciplinary projects", stream: "All", weight: 1 }
        ]
    },
    {
        question: "How do you see yourself in 10 years?",
        options: [
            { text: "As a specialist in a technical field", stream: "Science", weight: 3 },
            { text: "As a business leader or entrepreneur", stream: "Commerce", weight: 3 },
            { text: "As an educator, writer, or public servant", stream: "Arts", weight: 3 },
            { text: "In a role that combines multiple interests", stream: "All", weight: 1 }
        ]
    }
];

// Application State
let currentQuestion = 0;
let userAnswers = [];
let userProfile = {};
let assessmentResults = {};

// Global function declarations for HTML onclick handlers
window.startAssessment = startAssessment;
window.nextQuestion = nextQuestion;
window.previousQuestion = previousQuestion;
window.selectOption = selectOption;
window.explorecareers = explorecareers;
window.filterColleges = filterColleges;
window.saveProfile = saveProfile;

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded - Initializing App');
    initializeApp();
});

function initializeApp() {
    console.log('Initializing application...');
    setupNavigation();
    loadColleges();
    loadCareers();
    setupCharts();
    loadUserProfile();
    console.log('Application initialized successfully');
}

// Navigation Functions
function setupNavigation() {
    console.log('Setting up navigation...');
    const navLinks = document.querySelectorAll('.nav-link');
    console.log('Found nav links:', navLinks.length);
    
    navLinks.forEach((link, index) => {
        console.log(`Setting up nav link ${index}:`, link.getAttribute('data-section'));
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = this.getAttribute('data-section');
            console.log('Navigation clicked:', targetSection);
            showSection(targetSection);
            updateActiveNavLink(this);
        });
    });
}

function showSection(sectionId) {
    console.log('Showing section:', sectionId);
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        console.log('Section shown successfully:', sectionId);
    } else {
        console.error('Section not found:', sectionId);
    }
}

function updateActiveNavLink(activeLink) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

// Assessment Functions
function startAssessment() {
    console.log('Starting assessment...');
    showSection('assessment');
    const assessmentNavLink = document.querySelector('[data-section="assessment"]');
    if (assessmentNavLink) {
        updateActiveNavLink(assessmentNavLink);
    }
    initializeQuiz();
}

function initializeQuiz() {
    console.log('Initializing quiz...');
    currentQuestion = 0;
    userAnswers = [];
    loadQuestion();
    updateProgress();
}

function loadQuestion() {
    console.log('Loading question:', currentQuestion);
    const quizContainer = document.getElementById('quizContainer');
    const question = quizQuestions[currentQuestion];
    
    if (!quizContainer || !question) {
        console.error('Quiz container or question not found');
        return;
    }
    
    quizContainer.innerHTML = `
        <div class="question active">
            <h3>Question ${currentQuestion + 1}</h3>
            <p>${question.question}</p>
            <div class="options">
                ${question.options.map((option, index) => `
                    <div class="option" onclick="selectOption(${index})">
                        ${option.text}
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    updateNavigationButtons();
}

function selectOption(optionIndex) {
    console.log('Option selected:', optionIndex);
    const options = document.querySelectorAll('.option');
    options.forEach(option => option.classList.remove('selected'));
    if (options[optionIndex]) {
        options[optionIndex].classList.add('selected');
    }
    
    userAnswers[currentQuestion] = optionIndex;
    updateNavigationButtons();
}

function nextQuestion() {
    console.log('Next question clicked');
    if (userAnswers[currentQuestion] === undefined) {
        alert('Please select an option before proceeding.');
        return;
    }
    
    if (currentQuestion < quizQuestions.length - 1) {
        currentQuestion++;
        loadQuestion();
        updateProgress();
    } else {
        calculateResults();
    }
}

function previousQuestion() {
    console.log('Previous question clicked');
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
        updateProgress();
    }
}

function updateProgress() {
    const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    if (progressFill) {
        progressFill.style.width = progress + '%';
    }
    if (progressText) {
        progressText.textContent = `Question ${currentQuestion + 1} of ${quizQuestions.length}`;
    }
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (prevBtn) {
        prevBtn.disabled = currentQuestion === 0;
    }
    
    if (nextBtn) {
        if (currentQuestion === quizQuestions.length - 1) {
            nextBtn.textContent = 'Get Results';
        } else {
            nextBtn.textContent = 'Next';
        }
    }
}

function calculateResults() {
    console.log('Calculating results...');
    const scores = { Science: 0, Commerce: 0, Arts: 0 };
    
    userAnswers.forEach((answerIndex, questionIndex) => {
        const question = quizQuestions[questionIndex];
        const selectedOption = question.options[answerIndex];
        
        if (selectedOption.stream === 'All') {
            scores.Science += selectedOption.weight;
            scores.Commerce += selectedOption.weight;
            scores.Arts += selectedOption.weight;
        } else {
            scores[selectedOption.stream] += selectedOption.weight;
        }
    });
    
    const totalScore = scores.Science + scores.Commerce + scores.Arts;
    const percentages = {
        Science: Math.round((scores.Science / totalScore) * 100),
        Commerce: Math.round((scores.Commerce / totalScore) * 100),
        Arts: Math.round((scores.Arts / totalScore) * 100)
    };
    
    assessmentResults = {
        scores: scores,
        percentages: percentages,
        recommended: Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b)
    };
    
    displayResults();
}

function displayResults() {
    console.log('Displaying results...');
    showSection('results');
    const resultsContent = document.getElementById('resultsContent');
    
    if (!resultsContent) {
        console.error('Results content not found');
        return;
    }
    
    resultsContent.innerHTML = `
        <div class="result-card">
            <div class="result-stream">Recommended Stream: ${assessmentResults.recommended}</div>
            <div class="result-percentage">${assessmentResults.percentages[assessmentResults.recommended]}%</div>
            <div class="result-description">
                Based on your responses, you show strong aptitude for ${assessmentResults.recommended} stream.
                This recommendation considers your interests, learning style, and career preferences.
            </div>
        </div>
        
        <div class="results-breakdown">
            <h3>Complete Breakdown:</h3>
            ${Object.keys(assessmentResults.percentages).map(stream => `
                <div class="stream-result" style="margin-bottom: 16px;">
                    <span>${stream}: ${assessmentResults.percentages[stream]}%</span>
                    <div class="progress-bar" style="margin-top: 8px;">
                        <div class="progress-fill" style="width: ${assessmentResults.percentages[stream]}%"></div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    saveAssessmentResults();
}

function explorecareers() {
    console.log('Exploring careers...');
    showSection('careers');
    const careersNavLink = document.querySelector('[data-section="careers"]');
    if (careersNavLink) {
        updateActiveNavLink(careersNavLink);
    }
    
    if (assessmentResults.recommended) {
        showCareerStream(assessmentResults.recommended);
        const tabs = document.querySelectorAll('.tab-btn');
        tabs.forEach(tab => tab.classList.remove('active'));
        const recommendedTab = document.querySelector(`[data-stream="${assessmentResults.recommended}"]`);
        if (recommendedTab) {
            recommendedTab.classList.add('active');
        }
    }
}

// Career Functions
function loadCareers() {
    console.log('Loading careers...');
    setupCareerTabs();
    loadCareerStreams();
}

function setupCareerTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const stream = this.getAttribute('data-stream');
            showCareerStream(stream);
            
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function showCareerStream(stream) {
    const streams = document.querySelectorAll('.career-stream');
    streams.forEach(s => s.classList.remove('active'));
    const targetStream = document.getElementById(`career-${stream}`);
    if (targetStream) {
        targetStream.classList.add('active');
    }
}

function loadCareerStreams() {
    Object.keys(appData.careerPaths).forEach(stream => {
        const container = document.getElementById(`${stream.toLowerCase()}Careers`);
        const careers = appData.careerPaths[stream].careers;
        
        if (container && careers) {
            container.innerHTML = careers.map(career => `
                <div class="career-card">
                    <div class="career-title">${career.title}</div>
                    <div class="career-salary">₹ ${career.salary}</div>
                    <div class="career-growth growth-${career.growth.toLowerCase()}">${career.growth} Growth</div>
                </div>
            `).join('');
        }
    });
}

// College Functions
function loadColleges() {
    console.log('Loading colleges...');
    displayColleges(appData.colleges);
}

function displayColleges(colleges) {
    const container = document.getElementById('collegesGrid');
    
    if (!container) {
        console.error('Colleges container not found');
        return;
    }
    
    container.innerHTML = colleges.map(college => `
        <div class="college-card">
            <div class="college-name">${college.name}</div>
            <div class="college-location">📍 ${college.location}</div>
            
            <div class="college-courses">
                ${college.courses.map(course => `
                    <span class="course-tag">${course}</span>
                `).join('')}
            </div>
            
            <div class="college-info">
                <div class="info-item">
                    <span class="info-label">Annual Fees:</span>
                    <span class="info-value">₹${college.fees.toLocaleString()}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Hostel:</span>
                    <span class="info-value">${college.hostel ? 'Available' : 'Not Available'}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">General Cutoff:</span>
                    <span class="info-value">${college.cutoff.General}%</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Placement:</span>
                    <span class="info-value">${college.placement}%</span>
                </div>
            </div>
        </div>
    `).join('');
}

function filterColleges() {
    console.log('Filtering colleges...');
    const locationFilter = document.getElementById('locationFilter');
    const courseFilter = document.getElementById('courseFilter');
    
    const location = locationFilter ? locationFilter.value : '';
    const course = courseFilter ? courseFilter.value : '';
    
    let filteredColleges = appData.colleges.filter(college => {
        const locationMatch = !location || college.location === location;
        const courseMatch = !course || college.courses.includes(course);
        return locationMatch && courseMatch;
    });
    
    displayColleges(filteredColleges);
}

// Profile Functions
function loadUserProfile() {
    try {
        const savedProfile = localStorage.getItem('userProfile');
        if (savedProfile) {
            userProfile = JSON.parse(savedProfile);
            populateProfileForm();
        }
        
        const savedResults = localStorage.getItem('assessmentResults');
        if (savedResults) {
            assessmentResults = JSON.parse(savedResults);
            updateRecommendations();
        }
    } catch (error) {
        console.log('No saved profile data');
    }
}

function populateProfileForm() {
    const userName = document.getElementById('userName');
    const userClass = document.getElementById('userClass');
    const userLocation = document.getElementById('userLocation');
    
    if (userProfile.name && userName) userName.value = userProfile.name;
    if (userProfile.class && userClass) userClass.value = userProfile.class;
    if (userProfile.location && userLocation) userLocation.value = userProfile.location;
}

function saveProfile() {
    console.log('Saving profile...');
    const userName = document.getElementById('userName');
    const userClass = document.getElementById('userClass');
    const userLocation = document.getElementById('userLocation');
    
    userProfile = {
        name: userName ? userName.value : '',
        class: userClass ? userClass.value : '',
        location: userLocation ? userLocation.value : ''
    };
    
    try {
        localStorage.setItem('userProfile', JSON.stringify(userProfile));
        
        // Show success message
        const profileForm = document.querySelector('.profile-form');
        if (profileForm) {
            const successMessage = document.createElement('div');
            successMessage.className = 'success-message';
            successMessage.textContent = 'Profile saved successfully!';
            profileForm.appendChild(successMessage);
            
            setTimeout(() => {
                successMessage.remove();
            }, 3000);
        }
    } catch (error) {
        console.log('Could not save to localStorage');
    }
    
    updateRecommendations();
}

function saveAssessmentResults() {
    try {
        localStorage.setItem('assessmentResults', JSON.stringify(assessmentResults));
        updateRecommendations();
    } catch (error) {
        console.log('Could not save assessment results');
    }
}

function updateRecommendations() {
    const container = document.getElementById('userRecommendations');
    
    if (!container) {
        return;
    }
    
    if (assessmentResults.recommended) {
        const recommendedCareers = appData.careerPaths[assessmentResults.recommended].careers;
        const relevantColleges = appData.colleges.filter(college => 
            college.location === userProfile.location || !userProfile.location
        );
        
        container.innerHTML = `
            <div class="recommendation-item">
                <h4>Recommended Stream: ${assessmentResults.recommended}</h4>
                <p>Match: ${assessmentResults.percentages[assessmentResults.recommended]}%</p>
            </div>
            
            <div class="recommendation-item">
                <h4>Top Career Options:</h4>
                <ul>
                    ${recommendedCareers.slice(0, 2).map(career => `
                        <li>${career.title} (${career.salary})</li>
                    `).join('')}
                </ul>
            </div>
            
            <div class="recommendation-item">
                <h4>Recommended Colleges:</h4>
                <ul>
                    ${relevantColleges.slice(0, 2).map(college => `
                        <li>${college.name}, ${college.location}</li>
                    `).join('')}
                </ul>
            </div>
        `;
    }
}

// Chart Functions
function setupCharts() {
    // Delay chart creation to ensure elements are ready
    setTimeout(() => {
        createEnrollmentChart();
        createStateChart();
        createFeatureChart();
        createImpactChart();
    }, 500);
}

function createEnrollmentChart() {
    const ctx = document.getElementById('enrollmentChart');
    if (!ctx) {
        console.error('Enrollment chart canvas not found');
        return;
    }
    
    new Chart(ctx.getContext('2d'), {
        type: 'line',
        data: {
            labels: appData.enrollmentTrends.years,
            datasets: [{
                label: 'Enrollment (Crores)',
                data: appData.enrollmentTrends.enrollment,
                borderColor: '#1FB8CD',
                backgroundColor: 'rgba(31, 184, 205, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Government College Enrollment Trends'
                },
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    title: {
                        display: true,
                        text: 'Enrollment (Crores)'
                    }
                }
            }
        }
    });
}

function createStateChart() {
    const ctx = document.getElementById('stateChart');
    if (!ctx) {
        console.error('State chart canvas not found');
        return;
    }
    
    new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: appData.stateDecline.states,
            datasets: [{
                label: 'Enrollment Decline (Lakhs)',
                data: appData.stateDecline.decline,
                backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325'],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'State-wise Enrollment Decline (2023-24)'
                },
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Decline (Lakhs)'
                    }
                }
            }
        }
    });
}

function createFeatureChart() {
    const ctx = document.getElementById('featureChart');
    if (!ctx) {
        console.error('Feature chart canvas not found');
        return;
    }
    
    new Chart(ctx.getContext('2d'), {
        type: 'radar',
        data: {
            labels: appData.featureComparison.features,
            datasets: [{
                label: 'Existing Apps',
                data: appData.featureComparison.existing,
                borderColor: '#B4413C',
                backgroundColor: 'rgba(180, 65, 60, 0.2)',
                borderWidth: 2
            }, {
                label: 'Our Solution',
                data: appData.featureComparison.ourSolution,
                borderColor: '#1FB8CD',
                backgroundColor: 'rgba(31, 184, 205, 0.2)',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Feature Comparison: Our Solution vs Existing Apps'
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 10
                }
            }
        }
    });
}

function createImpactChart() {
    const ctx = document.getElementById('impactChart');
    if (!ctx) {
        console.error('Impact chart canvas not found');
        return;
    }
    
    new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: appData.impactProjections.metrics,
            datasets: [{
                label: 'Conservative Estimate',
                data: appData.impactProjections.conservative,
                backgroundColor: '#5D878F',
                borderWidth: 1
            }, {
                label: 'Optimistic Estimate',
                data: appData.impactProjections.optimistic,
                backgroundColor: '#1FB8CD',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Projected Impact of EduCareerGuide Platform'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Values (Mixed Units)'
                    }
                }
            }
        }
    });
}