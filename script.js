let questions = [
  {
    question: "Wer hat JS erfunden?",
    answer_1: "Brendan Eich",
    answer_2: "Lady Gaga",
    answer_3: "Paris Hilton",
    answer_4: "Romeo Santos",
    right_answer: 1,
  },

  {
    question: "Was bedeutet das HTML tag &lt;a&gt;?",
    answer_1: "Text Fett",
    answer_2: "Container",
    answer_3: "Ein Link",
    answer_4: "Kursiv",
    right_answer: 3,
  },

  {
    question: " Wie viele HTML tags gibt es?",
    answer_1: "100",
    answer_2: "200",
    answer_3: "300",
    answer_4: "400",
    right_answer: 2,
  },

  {
    question: " Was ist Spagetti code?",
    answer_1: "Ein Gericht",
    answer_2: "Unübersichtlicher Code",
    answer_3: "Ein neues Framework",
    answer_4: "Ein neuer Browser",
    right_answer: 2,
  },

  {
    question: " Wie bindet man eine Website in eine Website ein?",
    answer_1: "section",
    answer_2: "div",
    answer_3: "span",
    answer_4: "iframe",
    right_answer: 4,
  },

  {
    question: " Was ist eine CSS?",
    answer_1: "Cascading Style Sheets",
    answer_2: "Computer Software System",
    answer_3: "Central Processing Unit",
    answer_4: "Cloud Storage Service",
    right_answer: 1,
  },

  {
    question: " wofür nutze ich disabled?",
    answer_1: " um ein Element zu ändern",
    answer_2: "um ein Element zu aktivieren",
    answer_3: " um ein Element zu verstecken",
    answer_4: " um ein Element zu deaktivieren",
    right_answer: 4,
  },
];

let currentQuestion = 0;
let correctAnswersSummary = 0;
let AUDIO_SUCCESS = new Audio("./audio/success.mp3");
let AUDIO_FAIL = new Audio("./audio/fail.mp3");

function init() {
  document.getElementById("all-questions").innerHTML = questions.length;
  showQuestion();
}

function showQuestion() {
  if (gameIsOver()) {
    showEndscreen();
  } else {
    updateProgressBar();
    updateToNextQuestion();
  }
}

function gameIsOver() {
  return currentQuestion >= questions.length;
}

function showEndscreen() {
  document.getElementById("endScreen").style = "";
  document.getElementById("questionBody").style = "display: none;";
  document.getElementById("all-win-questions").innerHTML = questions.length;
  document.getElementById("correct-answers").innerHTML = correctAnswersSummary;
  document.getElementById("header-image").src = "./img/trophy.jpg";
  document.getElementById("progress-bar").innerHTML = `100%`;
  document.getElementById("progress-bar").style = `width: 100%;`;
}

function updateProgressBar() {
  let percent = currentQuestion / questions.length;
  percent = Math.round(percent * 100);
  document.getElementById("progress-bar").innerHTML = `${percent}%`;
  document.getElementById("progress-bar").style = `width: ${percent}%;`;
  console.log("Fortschritt: ", percent);
}

function updateToNextQuestion() {
  let question = questions[currentQuestion];
  document.getElementById("question-number").innerHTML = currentQuestion + 1;
  document.getElementById("questiontext").innerHTML = question["question"];
  document.getElementById("answer_1").innerHTML = question["answer_1"];
  document.getElementById("answer_2").innerHTML = question["answer_2"];
  document.getElementById("answer_3").innerHTML = question["answer_3"];
  document.getElementById("answer_4").innerHTML = question["answer_4"];
}

function answer(selection) {
  let question = questions[currentQuestion];
  let selectedQuestionNumber = selection.slice(-1);
  let idOfRightAnswer = `answer_${question["right_answer"]}`;

  if (rightAnsweSerSelected(selectedQuestionNumber, question["right_answer"])) {
    document.getElementById(selection).parentNode.classList.add("bg-success");
    AUDIO_SUCCESS.play();
    correctAnswersSummary++;
  } else {
    document.getElementById(selection).parentNode.classList.add("bg-danger");
    AUDIO_FAIL.play();
    document
      .getElementById(idOfRightAnswer)
      .parentNode.classList.add("bg-success");
  }
  document.getElementById("next-button").disabled = false;
}

function rightAnsweSerSelected(selectedQuestionNumber, rightAnswer) {
  return selectedQuestionNumber == rightAnswer;
}

function nextQuestion() {
  currentQuestion++; //z.B. von 0 auf 1
  showQuestion();
  document.getElementById("next-button").disabled = true;

  resetAnswerButtons();
}

function resetAnswerButtons() {
  document.getElementById("answer_1").parentNode.classList.remove("bg-danger");
  document.getElementById("answer_1").parentNode.classList.remove("bg-success");
  document.getElementById("answer_2").parentNode.classList.remove("bg-danger");
  document.getElementById("answer_2").parentNode.classList.remove("bg-success");
  document.getElementById("answer_3").parentNode.classList.remove("bg-danger");
  document.getElementById("answer_3").parentNode.classList.remove("bg-success");
  document.getElementById("answer_4").parentNode.classList.remove("bg-danger");
  document.getElementById("answer_4").parentNode.classList.remove("bg-success");
}

function restartGame() {
  document.getElementById("header-image").src = "./img/maze.jpg";

  document.getElementById("questionBody").style = "";
  document.getElementById("endScreen").style = "display: none;";
  currentQuestion = 0;
  correctAnswersSummary = 0;
  init();
}
