const questions = [
  {
    question: "What is the capital of Pakistan?",
    options: ["Lahore", "Karachi", "Islamabad", "Peshawar"],
    answer: 2
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: 1
  },
  {
    question: "How many continents are there?",
    options: ["5", "6", "7", "8"],
    answer: 2
  },
  {
    question: "What is 12 × 5?",
    options: ["50", "60", "70", "80"],
    answer: 1
  },
  {
    question: "Which gas do humans need to breathe?",
    options: ["Carbon dioxide", "Nitrogen", "Oxygen", "Hydrogen"],
    answer: 2
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("nextBtn");
const progressElement = document.getElementById("progress");
const quizElement = document.getElementById("quiz");
const resultElement = document.getElementById("result");
const scoreElement = document.getElementById("score");
const restartButton = document.getElementById("restartBtn");

function loadQuestion() {
  answered = false;

  const question = questions[currentQuestion];

  progressElement.textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;

  questionElement.textContent = question.question;

  optionsElement.innerHTML = "";

  question.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.className = "option";
    button.textContent = option;

    button.addEventListener("click", () => {
      selectAnswer(button, index);
    });

    optionsElement.appendChild(button);
  });

  nextButton.style.display = "none";
}

function selectAnswer(button, selectedIndex) {
  if (answered) return;

  answered = true;

  const correctIndex = questions[currentQuestion].answer;
  const allOptions = document.querySelectorAll(".option");

  allOptions.forEach((option, index) => {
    option.disabled = true;

    if (index === correctIndex) {
      option.classList.add("correct");
    }
  });

  if (selectedIndex === correctIndex) {
    score++;
  } else {
    button.classList.add("wrong");
  }

  nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  quizElement.style.display = "none";
  resultElement.style.display = "block";

  scoreElement.textContent =
    `Your Score: ${score} / ${questions.length}`;
}

restartButton.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;

  resultElement.style.display = "none";
  quizElement.style.display = "block";

  loadQuestion();
});

loadQuestion();
