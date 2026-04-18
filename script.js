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

function init() {
  showQuestion();
  document.getElementById("all-questions").innerHTML = questions.length;
}

function showQuestion() {
  if (currentQuestion >= questions.length) {
    document.getElementById("endScreen").style = "";
    document.getElementById("questionBody").style = "display: none;";
  } else {
    let question = questions[currentQuestion];

    document.getElementById("question-number").innerHTML = currentQuestion + 1;
    document.getElementById("questiontext").innerHTML = question["question"];
    document.getElementById("answer_1").innerHTML = question["answer_1"];
    document.getElementById("answer_2").innerHTML = question["answer_2"];
    document.getElementById("answer_3").innerHTML = question["answer_3"];
    document.getElementById("answer_4").innerHTML = question["answer_4"];
  }
}

function answer(selection) {
  let question = questions[currentQuestion];
  let selectedQuestionNumber = selection.slice(-1);
  let idOfRightAnswer = `answer_${question["right_answer"]}`;

  if (selectedQuestionNumber == question["right_answer"]) {
    document.getElementById(selection).parentNode.classList.add("bg-success");
  } else {
    document.getElementById(selection).parentNode.classList.add("bg-danger");
    document
      .getElementById(idOfRightAnswer)
      .parentNode.classList.add("bg-success");
  }
  document.getElementById("next-button").disabled = false;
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
