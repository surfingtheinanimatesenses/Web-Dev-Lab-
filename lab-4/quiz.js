const quizQuestions = [
  {
    question: "What does HTML stand for?",
    answer: "hypertext markup language"
  },
  {
    question: "Which keyword is used to declare a constant in JavaScript?",
    answer: "const"
  },
  {
    question: "What method removes whitespace from both ends of a string in JavaScript?",
    answer: "trim"
  },
  {
    question: "Which symbol is used for strict equality comparison in JavaScript?",
    answer: "==="
  },
  {
    question: "What built-in browser function displays a dialog box asking the user for text input?",
    answer: "prompt"
  }
];

function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    const userAnswer = prompt(quizQuestions[i].question);

    if (userAnswer === null) {
      alert("Quiz cancelled. Your score so far: " + score + " / " + quizQuestions.length);
      return;
    }

    const cleanedAnswer = userAnswer.toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    if (cleanedAnswer === correctAnswer) {
      score++;
      alert("Correct!");
    } else {
      alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
    }
  }

  alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length + ".");
}

runQuiz();
