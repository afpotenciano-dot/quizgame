let math = document.getElementById("math");
let science = document.getElementById("science");
let history = document.getElementById("history");
let questionNumbers = document.getElementById("question-number");

let question = document.getElementById("question");

let questionNumber = 1;
let score = 0;
let play = document.getElementById("cheer");

let cheerAudio = document.getElementById("cheer");
let correctAudio = document.getElementById("correct");
let wrongAudio = document.getElementById("wrong");

function playCheerSound() {
  cheerAudio.play();
}

function playCorrectSound() {
  correctAudio.play();
}

function playWrongAudio() {
  wrongAudio.play();
}

function popupOpen() {
  document.getElementById("popup").style.display = "block";
  document.getElementById("overlay").style.display = "block";
}

function popupClose() {
  document.getElementById("popup").style.display = "none";
  document.getElementById("overlay").style.display = "none";
}

math.onclick = function () {
  category = "math";
  questionNumber = 1;
  showQuestionMath();
  popupOpen();
};

science.onclick = function () {
  category = "science";
  questionNumber = 1;
  showQuestionScience();
  popupOpen();
};

history.onclick = function () {
  category = "history";
  questionNumber = 1;
  showQuestionHistory();
  popupOpen();
};

function nextQuestion() {
  currentQuestion++;
  document.getElementById("result").innerHTML = ""; // Clear previous result
  if (currentQuestion < questions.length) {
    displayQuestion();
  } else {
    showFinalScore();
  }
}

function showQuestionMath() {
  if (category === "math") {
    if (questionNumber === 1) {
      questionNumbers.innerHTML = "Question 1";
      question.innerHTML = "What is 2x2?<br>A. 3<br>B. 5<br>C. 4<br>D. 100";
    } else if (questionNumber === 2) {
      questionNumbers.innerHTML = "Question 2";
      question.innerHTML = "What is 2 + 2?<br>A. 3<br>B. 4<br>C. 5<br>D. 6";
    } else if (questionNumber === 3) {
      questionNumbers.innerHTML = "Question 3";
      question.innerHTML =
        "What is square root of 100?<br>A. 100<br>B. 1<br>C. 10<br>D. 3";
    } else {
      question.innerHTML = "Quiz Finished!";
      document.getElementById("answers").style.display = "none";
      document.getElementById("result").innerHTML =
        "Your final score is: " + score + "/3";
      if (score == 3) {
        playCheerSound();
        document.getElementById("gif-container").innerHTML =
          '<img src="giphy.gif" alt="Result GIF">';
      }
      setTimeout(() => {
        location.reload();
      }, 3000);
    }
  }
}

function showQuestionScience() {
  if (category === "science") {
    if (questionNumber === 1) {
      questionNumbers.innerHTML = "Question 1";
      question.innerHTML =
        "What is the process by which plants make their own food? <br>A. Photosynthesis<br>B. Hibernating<br>C. Evaporation<br>D. Condensation";
    } else if (questionNumber === 2) {
      questionNumbers.innerHTML = "Question 2";
      question.innerHTML =
        "What is the name of the scientist who studied gravity?<br>A. Gallileo<br>B. Einstein<br>C. Newton<br>D. Andrew Potenciano";
    } else if (questionNumber === 3) {
      questionNumbers.innerHTML = "Question 3";
      question.innerHTML =
        "What is the chemical symbol for water?<br>A. H2O<br>B. CO2<br>C. FE<br>D. MYKOLIJ";
    } else {
      question.innerHTML = "Quiz Finished!";
      document.getElementById("answers").style.display = "none";
      document.getElementById("result").innerHTML =
        "Your final score is: " + score + "/3";

      if (score == 3) {
        playCheerSound();
        document.getElementById("gif-container").innerHTML =
          '<img src="giphy.gif" alt="Result GIF">';
      }

      // ✅ Reload after a delay (optional: 3 seconds)
      setTimeout(() => {
        location.reload();
      }, 3000);
    }
  }
}

function showQuestionHistory() {
  if (category === "history") {
    if (questionNumber === 1) {
      questionNumbers.innerHTML = "Question 1";
      question.innerHTML =
        "Who was the first president of the United States?<br>A. Abraham Lincoln<br>B. George Washington<br>C. Thomas Jefferson<br>D. John Adams";
    } else if (questionNumber === 2) {
      questionNumbers.innerHTML = "Question 2";
      question.innerHTML =
        "In what year did World War II end?<br>A. 1940<br>B. 1945<br>C. 1939<br>D. 1950";
    } else if (questionNumber === 3) {
      questionNumbers.innerHTML = "Question 3";
      question.innerHTML =
        "Which civilization built the pyramids?<br>A. Romans<br>B. Greeks<br>C. Egyptians<br>D. Mayans";
    } else {
      question.innerHTML = "Quiz Finished!";
      document.getElementById("answers").style.display = "none";
      document.getElementById("result").innerHTML =
        "Your final score is: " + score + "/3";
      if (score == 3) {
        playCheerSound();
        document.getElementById("gif-container").innerHTML =
          '<img src="giphy.gif" alt="Result GIF">';
      }
      setTimeout(() => {
        location.reload();
      }, 3000);
    }
  }
}

//==============================================================================================================//
function checkAnswer(answer) {}
function checkAnswer(answer) {
  if (category === "math") {
    if (questionNumber === 1) {
      if (answer === "C") {
        score++;
        document.getElementById("result").innerHTML = "Correct!";
        document.getElementById("c").style.background = "green";

        setTimeout(() => {
          document.getElementById("result").innerHTML = ""; // Clear after a short delay
          document.getElementById("c").style.background = "white";
          nextQuestion();
        }, 1000);
      } else {
        document.getElementById("result").innerHTML = "Wrong! The answer is C.";
        document.getElementById("a").style.background = "red";
        document.getElementById("b").style.background = "red";
        document.getElementById("c").style.background = "green";
        document.getElementById("d").style.background = "red";
        playWrongAudio();

        setTimeout(() => {
          document.getElementById("result").innerHTML = ""; // Clear after a short delay
          document.getElementById("a").style.background = "white";
          document.getElementById("b").style.background = "white";
          document.getElementById("c").style.background = "white";
          document.getElementById("d").style.background = "white";
          nextQuestion();
        }, 1000);
      }
    } else if (questionNumber === 2) {
      if (answer === "B") {
        score++;
        document.getElementById("result").innerHTML = "Correct!";
        document.getElementById("b").style.background = "green";
        setTimeout(() => {
          document.getElementById("result").innerHTML = ""; // Clear after a short delay
          document.getElementById("b").style.background = "white";
          nextQuestion();
        }, 1000);
      } else {
        document.getElementById("result").innerHTML = "Wrong! The answer is B.";
        document.getElementById("a").style.background = "red";
        document.getElementById("b").style.background = "green";
        document.getElementById("c").style.background = "red";
        document.getElementById("d").style.background = "red";
        playWrongAudio();

        setTimeout(() => {
          document.getElementById("result").innerHTML = ""; // Clear after a short delay
          document.getElementById("a").style.background = "white";
          document.getElementById("b").style.background = "white";
          document.getElementById("c").style.background = "white";
          document.getElementById("d").style.background = "white";
          nextQuestion();
        }, 1000);
      }
    } else if (questionNumber === 3) {
      if (answer === "C") {
        score++;
        document.getElementById("result").innerHTML = "Correct!";
        document.getElementById("c").style.background = "green";
        setTimeout(() => {
          document.getElementById("result").innerHTML = ""; // Clear after a short delay
          document.getElementById("b").style.background = "white";
          nextQuestion();
        }, 1000);
      } else {
        document.getElementById("result").innerHTML = "Wrong! The answer is C.";
        document.getElementById("a").style.background = "red";
        document.getElementById("b").style.background = "red";
        document.getElementById("c").style.background = "green";
        document.getElementById("d").style.background = "red";
        playWrongAudio();

        setTimeout(() => {
          document.getElementById("result").innerHTML = ""; // Clear after a short delay
          document.getElementById("a").style.background = "white";
          document.getElementById("b").style.background = "white";
          document.getElementById("c").style.background = "white";
          document.getElementById("d").style.background = "white";

          nextQuestion();
        }, 1000);
      }
    }

    questionNumber++;
    setTimeout(showQuestionMath, 1000);
  } else if (category === "science") {
    if (questionNumber === 1) {
      if (answer === "A") {
        score++;
        document.getElementById("result").innerHTML = "Correct!";
        document.getElementById("a").style.background = "green";
        correctAudio.play();

        setTimeout(() => {
          document.getElementById("result").innerHTML = ""; // Clear after a short delay
          document.getElementById("a").style.background = "white";
          nextQuestion();
        }, 1000);
      } else {
        document.getElementById("result").innerHTML = "Wrong! The answer is A.";
        document.getElementById("a").style.background = "green";
        document.getElementById("b").style.background = "red";
        document.getElementById("c").style.background = "red";
        document.getElementById("d").style.background = "red";
        playWrongAudio();

        setTimeout(() => {
          document.getElementById("result").innerHTML = ""; // Clear after a short delay
          document.getElementById("a").style.background = "white";
          document.getElementById("b").style.background = "white";
          document.getElementById("c").style.background = "white";
          document.getElementById("d").style.background = "white";
          nextQuestion();
        }, 1000);
      }
    } else if (questionNumber === 2) {
      if (answer === "C") {
        score++;
        document.getElementById("result").innerHTML = "Correct!";
        document.getElementById("c").style.background = "green";
        correctAudio.play();

        setTimeout(() => {
          document.getElementById("result").innerHTML = ""; // Clear after a short delay
          document.getElementById("c").style.background = "white";
          nextQuestion();
        }, 1000);
      } else {
        document.getElementById("result").innerHTML = "Wrong! The answer is C.";
        document.getElementById("a").style.background = "red";
        document.getElementById("b").style.background = "red";
        document.getElementById("c").style.background = "green";
        document.getElementById("d").style.background = "red";
        playWrongAudio();
        setTimeout(() => {
          document.getElementById("result").innerHTML = ""; // Clear after a short delay
          document.getElementById("a").style.background = "white";
          document.getElementById("b").style.background = "white";
          document.getElementById("c").style.background = "white";
          document.getElementById("d").style.background = "white";
          nextQuestion();
        }, 1000);
      }
    } else if (questionNumber === 3) {
      if (answer === "A") {
        score++;
        document.getElementById("result").innerHTML = "Correct!";
        document.getElementById("a").style.background = "green";
        correctAudio.play();

        setTimeout(() => {
          document.getElementById("result").innerHTML = ""; // Clear after a short delay
          document.getElementById("a").style.background = "white";
          nextQuestion();
        }, 1000);
      } else {
        document.getElementById("result").innerHTML = "Wrong! The answer is A.";
        document.getElementById("a").style.background = "green";
        document.getElementById("b").style.background = "red";
        document.getElementById("c").style.background = "red";
        document.getElementById("d").style.background = "red";
        playWrongAudio();

        setTimeout(() => {
          document.getElementById("result").innerHTML = ""; // Clear after a short delay
          document.getElementById("a").style.background = "white";
          document.getElementById("b").style.background = "white";
          document.getElementById("c").style.background = "white";
          document.getElementById("d").style.background = "white";

          nextQuestion();
        }, 1000);
      }
    }
    questionNumber++;
    setTimeout(showQuestionScience, 1000);
  } else if (category === "history") {
    if (questionNumber === 1) {
      if (answer === "B") {
        score++;
        document.getElementById("result").innerHTML = "Correct!";
        document.getElementById("b").style.background = "green";
        correctAudio.play();

        setTimeout(() => {
          document.getElementById("result").innerHTML = ""; // Clear after a short delay
          document.getElementById("b").style.background = "white";
          nextQuestion();
        }, 1000);
      } else {
        document.getElementById("result").innerHTML = "Wrong! The answer is B.";
        document.getElementById("a").style.background = "red";
        document.getElementById("b").style.background = "green";
        document.getElementById("c").style.background = "red";
        document.getElementById("d").style.background = "red";
        playWrongAudio();

        setTimeout(() => {
          document.getElementById("result").innerHTML = ""; // Clear after a short delay
          document.getElementById("a").style.background = "white";
          document.getElementById("b").style.background = "white";
          document.getElementById("c").style.background = "white";
          document.getElementById("d").style.background = "white";
          nextQuestion();
        }, 1000);
      }
    } else if (questionNumber === 2) {
      if (answer === "B") {
        score++;
        document.getElementById("result").innerHTML = "Correct!";
        document.getElementById("b").style.background = "green";
        correctAudio.play();

        setTimeout(() => {
          document.getElementById("result").innerHTML = ""; // Clear after a short delay
          document.getElementById("b").style.background = "white";
          nextQuestion();
        }, 1000);
      } else {
        document.getElementById("result").innerHTML = "Wrong! The answer is C.";
        document.getElementById("a").style.background = "red";
        document.getElementById("b").style.background = "green";
        document.getElementById("c").style.background = "red";
        document.getElementById("d").style.background = "red";
        playWrongAudio();

        setTimeout(() => {
          document.getElementById("result").innerHTML = ""; // Clear after a short delay
          document.getElementById("a").style.background = "white";
          document.getElementById("b").style.background = "white";
          document.getElementById("c").style.background = "white";
          document.getElementById("d").style.background = "white";
          nextQuestion();
        }, 1000);
      }
    } else if (questionNumber === 3) {
      if (answer === "C") {
        score++;
        document.getElementById("result").innerHTML = "Correct!";
        document.getElementById("c").style.background = "green";
        correctAudio.play();

        setTimeout(() => {
          document.getElementById("result").innerHTML = ""; // Clear after a short delay
          document.getElementById("c").style.background = "white";
          nextQuestion();
        }, 1000);
      } else {
        document.getElementById("result").innerHTML = "Wrong! The answer is C.";
        document.getElementById("a").style.background = "red";
        document.getElementById("b").style.background = "red";
        document.getElementById("c").style.background = "green";
        document.getElementById("d").style.background = "red";
        playWrongAudio();

        setTimeout(() => {
          document.getElementById("result").innerHTML = ""; // Clear after a short delay
          document.getElementById("a").style.background = "white";
          document.getElementById("b").style.background = "white";
          document.getElementById("c").style.background = "white";
          document.getElementById("d").style.background = "white";

          nextQuestion();
        }, 1000);
      }
    }
    questionNumber++;
    setTimeout(showQuestionHistory, 1000);
  }
}
