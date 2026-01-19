const quizData = [
  {
    question: "Which language is used to style web pages?",
    options: ["HTML", "JQuery", "CSS", "XML"],
    answer: 2
  },
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["var", "int", "string", "float"],
    answer: 0
  },
  {
    question: "Which HTML tag is used to include JavaScript?",
    options: ["<js>", "<javascript>", "<script>", "<code>"],
    answer: 2
  },
  {
    question: "Which CSS property controls text size?",
    options: ["font-weight", "text-style", "font-size", "text-size"],
    answer: 2
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    options: ["<!-- -->", "#", "//", "**"],
    answer: 2
  }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const q = quizData[currentQuestion];
  document.getElementById("question").innerText = q.question;
  document.getElementById("opt0").innerText = q.options[0];
  document.getElementById("opt1").innerText = q.options[1];
  document.getElementById("opt2").innerText = q.options[2];
  document.getElementById("opt3").innerText = q.options[3];

  document.querySelectorAll("input[name='answer']").forEach(r => r.checked = false);
}

function nextQuestion() {
  const selected = document.querySelector("input[name='answer']:checked");

  if (!selected) {
    alert("Please select an answer");
    return;
  }

  if (parseInt(selected.value) === quizData[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    document.querySelector(".quiz-container").innerHTML = `
      <h2>Quiz Completed 🎉</h2>
      <p>Your Score: <strong>${score} / ${quizData.length}</strong></p>
      <a href="../index.html">⬅ Back to Home</a>
    `;
  }
}

loadQuestion();
