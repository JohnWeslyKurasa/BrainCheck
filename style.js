const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");
const timerElement = document.getElementById("timer");
const timeLeftSpan = document.getElementById("time-left");

// timer settings
const QUESTION_TIME = 10; // seconds per question
let timeLeft = QUESTION_TIME;
let countdownInterval = null;

const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
    
    // reset vars
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");
    showQuestion();
}

function showQuestion() {
    const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + "%";

    const currentQuestion = quizQuestions[currentQuestionIndex];

    questionText.textContent = currentQuestion.question;

    // todo: explain this in a second
    answersContainer.innerHTML = "";

  // reset and start timer for this question
  resetTimer();
  startTimer();

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");

        button.dataset.correct = answer.correct ? "true" : "false";

        button.addEventListener("click", selectAnswer);

        answersContainer.appendChild(button);
    });

    currentQuestionSpan.textContent = (currentQuestionIndex + 1).toString();
}

function selectAnswer(event){
    // optimization check
    if (answersDisabled) return;

    answersDisabled = true;

  // stop timer as user answered
  clearTimer();

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    Array.from(answersContainer.children).forEach((button) => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        } else if(button === selectedButton){
            button.classList.add("incorrect");
        }
    });

    if (isCorrect) {
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(() => {
        currentQuestionIndex++;

        // check if there are more questions
        if (currentQuestionIndex < quizQuestions.length) {
            answersDisabled = false;
            showQuestion();
        } else {
            showResults();
        }
    }, 1000);
}

// Timer helpers
function startTimer(){
  timeLeft = QUESTION_TIME;
  updateTimerDisplay();
  countdownInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
      // time's up: auto-skip the question
      clearTimer();
      handleTimeoutSkip();
    }
  }, 1000);
}

function resetTimer(){
  clearTimer();
  timeLeft = QUESTION_TIME;
  updateTimerDisplay();
}

function clearTimer(){
  if (countdownInterval !== null) {
    clearInterval(countdownInterval);
    countdownInterval = null;
  }
}

function updateTimerDisplay(){
  if (timeLeftSpan) timeLeftSpan.textContent = timeLeft.toString();
}

function handleTimeoutSkip(){
  // prevent multiple triggers
  if (answersDisabled) return;
  answersDisabled = true;

  // visually mark the correct answer
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
  });

  // wait briefly then move to next question
  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
      answersDisabled = false;
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");
  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;

  // set a friendly message based on performance
  let message = '';
  if (percentage === 100) {
    message = "Perfect! You're a genius!";
  } else if (percentage >= 80) {
    message = "Great job! You know your stuff!";
  } else if (percentage >= 60) {
    message = "Good effort! Keep learning!";
  } else if (percentage >= 40) {
    message = "Not bad! Try again to improve!";
  } else {
    message = "Keep studying! You'll get better!";
  }

  maxScoreSpan.textContent = quizQuestions.length;
  resultMessage.textContent = `${message} You scored ${score} out of ${quizQuestions.length}.`;
}

function restartQuiz() {
    console.log("quiz re-started");
  clearTimer();
    resultScreen.classList.remove("active");
    startScreen.classList.add("active");
}