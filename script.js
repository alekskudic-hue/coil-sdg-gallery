
const questions = [
  {
    question: "What should you do with an old phone?",
    answers: [
      "Throw it in the normal rubbish",
      "Repair or recycle it responsibly",
      "Leave it outside"
    ],
    correct: 1,
    explanation:
      "Correct! Repairing and recycling helps reduce electronic waste."
  },

  {
    question: "Why is electronic waste dangerous?",
    answers: [
      "It can contain harmful materials",
      "It makes devices faster",
      "It improves the environment"
    ],
    correct: 0,
    explanation:
      "Correct! Electronic waste can contain substances harmful to the environment."
  },

  {
    question: "What does SDG 12 promote?",
    answers: [
      "Buying more products",
      "Responsible consumption and production",
      "Throwing away old devices"
    ],
    correct: 1,
    explanation:
      "Correct! SDG 12 promotes sustainable consumption and production."
  }
];

let current = 0;
let score = 0;
let answered = false;
let finished = false;


// HTML ELEMENTS

const questionElement =
  document.getElementById("question");

const optionsElement =
  document.getElementById("options");

const feedbackElement =
  document.getElementById("feedback");

const nextButton =
  document.getElementById("nextButton");

const progressElement =
  document.getElementById("progress");

const scoreElement =
  document.getElementById("score");


// SHOW QUESTION

function showQuestion() {

  const q = questions[current];

  questionElement.textContent = q.question;

  optionsElement.innerHTML = "";

  feedbackElement.textContent = "";

  progressElement.textContent =
    `QUESTION ${current + 1} / ${questions.length}`;

  scoreElement.textContent =
    `Score: ${score}`;

  nextButton.textContent =
    current === questions.length - 1
      ? "See my results →"
      : "Next question →";

  nextButton.disabled = true;

  answered = false;

  finished = false;


  // CREATE ANSWER BUTTONS

  q.answers.forEach((answer, index) => {

    const button = document.createElement("button");

    button.textContent = answer;

    button.type = "button";

    button.addEventListener("click", () => {

      if (answered) return;

      answered = true;

      const correct = index === q.correct;


      // CORRECT ANSWER

      if (correct) {

        score++;

        button.classList.add("correct");

        feedbackElement.textContent =
          "✓ " + q.explanation;

      }

      // INCORRECT ANSWER

      else {

        button.classList.add("incorrect");

        feedbackElement.textContent =
          "Not quite! " + q.explanation;

        optionsElement.children[q.correct]
          .classList.add("correct");

      }


      // DISABLE ALL ANSWERS

      Array.from(optionsElement.children).forEach(option => {

        option.disabled = true;

      });


      scoreElement.textContent =
        `Score: ${score}`;

      nextButton.disabled = false;

    });

    optionsElement.appendChild(button);

  });

}


// SHOW FINAL RESULTS

function showResults() {

  finished = true;

  questionElement.textContent =
    "Quiz completed! 🎉";

  optionsElement.innerHTML = "";

  progressElement.textContent =
    "QUIZ FINISHED";

  scoreElement.textContent =
    `Final score: ${score}/3`;


  let message = "";


  if (score === 3) {

    message =
      "Excellent! You know a lot about sustainability!";

  }

  else if (score === 2) {

    message =
      "Great job! You are learning how to protect our planet!";

  }

  else if (score === 1) {

    message =
      "Good effort! Keep learning about electronic waste!";

  }

  else {

    message =
      "Keep learning! Every small action makes a difference.";

  }


  feedbackElement.textContent =
    `${message} Thank you for participating in Aleks and Tian's SDG quiz!`;


  nextButton.textContent =
    "Try again ↻";

  nextButton.disabled = false;

}


// RESTART QUIZ

function restartQuiz() {

  current = 0;

  score = 0;

  answered = false;

  finished = false;

  showQuestion();

}


// NEXT QUESTION BUTTON

nextButton.addEventListener("click", () => {

  if (finished) {

    restartQuiz();

    return;

  }

  if (!answered) return;


  if (current < questions.length - 1) {

    current++;

    showQuestion();

  }

  else {

    showResults();

  }

});


// START QUIZ

showQuestion();
