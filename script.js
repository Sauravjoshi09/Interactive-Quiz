// Questions array
const questions = [
    { question: "What does HTML stand for?", options: ["Hyper Text Markup Language","High Text Markup Language","Hyper Tabular Markup Language","None"], answer: "Hyper Text Markup Language"},
    { question: "Which tag is used to create a paragraph in HTML?", options: ["<p>","<h1>","<div>","<span>"], answer: "<p>"},
    { question: "Which attribute is used to add a link in HTML?", options: ["href","src","link","ref"], answer: "href"},
    { question: "Which CSS property is used to change text color?", options: ["color","background","font-style","text-decoration"], answer: "color"},
    { question: "Which CSS property is used to add space inside an element?", options: ["padding","margin","spacing","border"], answer: "padding"},
    { question: "How do you make a list with bullets in HTML?", options: ["<ul>","<ol>","<li>","<list>"], answer: "<ul>"},
    { question: "Which tag is used to include an image?", options: ["<img>","<image>","<src>","<picture>"], answer: "<img>"},
    { question: "Which CSS property changes the background color of an element?", options: ["background-color","color","bgcolor","background-style"], answer: "background-color"},
    { question: "Which planet is known as the Red Planet?", options: ["Mars","Venus","Jupiter","Saturn"], answer: "Mars"},
    { question: "Who invented the telephone?", options: ["Alexander Graham Bell","Thomas Edison","Nikola Tesla","Guglielmo Marconi"], answer: "Alexander Graham Bell"},
    { question: "What is the capital of Nepal?", options: ["Kathmandu","Pokhara","Lalitpur","Biratnagar"], answer: "Kathmandu"},
    { question: "Which is the largest ocean in the world?", options: ["Pacific Ocean","Atlantic Ocean","Indian Ocean","Arctic Ocean"], answer: "Pacific Ocean"},
    { question: "What gas do plants absorb from the atmosphere?", options: ["Carbon Dioxide","Oxygen","Nitrogen","Hydrogen"], answer: "Carbon Dioxide"},
    { question: "Which is the fastest land animal?", options: ["Cheetah","Lion","Tiger","Horse"], answer: "Cheetah"},
    { question: "Which element’s chemical symbol is O?", options: ["Oxygen","Gold","Osmium","Iron"], answer: "Oxygen"}
];

// HTML elements
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const quizDiv = document.getElementById("quiz");
const startScreen = document.getElementById("start-screen");
const endScreen = document.getElementById("end-screen");
const questionDiv = document.getElementById("question");
const options = document.querySelectorAll(".option");
const nextBtn = document.getElementById("nextBtn");
const finalScore = document.getElementById("finalScore");

let currentQuestion = 0;
let score = 0;

// Shuffle array function
function shuffleArray(array) {
    for (let i = array.length -1; i>0; i--) {
        const j = Math.floor(Math.random() * (i+1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Load question
function loadQuestion() {
    questionDiv.innerText = questions[currentQuestion].question;
    let shuffledOptions = [...questions[currentQuestion].options];
    shuffleArray(shuffledOptions);
    options.forEach((btn, index) => {
        btn.innerText = shuffledOptions[index];
        btn.className = "option";
        btn.disabled = false;
    });
    nextBtn.classList.add("hidden");
}

// Select answer
function selectAnswer(e) {
    const selected = e.target;

    // Highlight correct answer
    options.forEach(btn => {
        if (btn.innerText === questions[currentQuestion].answer) {
            btn.classList.add("correct");
        }
    });

    // Highlight wrong answer if clicked
    if (selected.innerText !== questions[currentQuestion].answer) {
        selected.classList.add("wrong");
    } else {
        score++; // Increment score if correct
    }

    // Disable all buttons after selection
    options.forEach(btn => btn.disabled = true);

    // Show next button
    nextBtn.classList.remove("hidden");
}

options.forEach(btn => btn.addEventListener("click", selectAnswer));

// Next button
nextBtn.addEventListener("click", () => {
    currentQuestion++;
    if(currentQuestion < questions.length){
        loadQuestion();
    } else {
        quizDiv.classList.add("hidden");
        endScreen.classList.remove("hidden");
        finalScore.innerText = `Your Score: ${score}/${questions.length}`;
    }
});

// Start button
startBtn.addEventListener("click", () => {
    shuffleArray(questions);
    currentQuestion = 0;
    score = 0;
    startScreen.classList.add("hidden");
    endScreen.classList.add("hidden");
    quizDiv.classList.remove("hidden");
    loadQuestion();
});

// Reset button
resetBtn.addEventListener("click", () => {
    startScreen.classList.remove("hidden");
    endScreen.classList.add("hidden");
});
