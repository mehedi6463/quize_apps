//selecting the cards from the DOM
let startCard = document.querySelector("#st");
let rulesCard = document.querySelector("#rl");
let questionCard = document.querySelector("#qu");
let nextBtn = document.querySelector(".nextBtn");

let timeCount = document.querySelector(".TimeCount .second");
let timeLine = document.querySelector(".question-progress");

//function to show the card passed as an argument and hide the current active card
function showCard(card) {
  document.querySelector(".active").classList.remove("active");
  card.classList.add("active");
}
let counter = 0;
let timerInterval;
let timeLeft = 15;
let counterLine;
let timeLineWidth = 0;

//event listeners for the buttons to show the respective cards
document.querySelector(".startBtn").onclick = () => showCard(rulesCard);
document.querySelector(".exitBtn").onclick = () => showCard(startCard);
document.querySelector(".continueBtn").onclick = () => {
  showCard(questionCard);
  counter = 0;
  showQuestion(counter);
  startTimer(timeLeft);
  startTimerLine(0);
};

//question counter to keep track of the current question index



//event listener for the next button to show the next question
nextBtn.onclick = () => {
  if (counter < questions.length - 1) {
    counter ++;
    showQuestion(counter);
    clearInterval(timerInterval);
    startTimer(timeLeft);

    clearInterval(counterLine);
    startTimerLine(timeLineWidth);

    nextBtn.style.display = "none";

  }else {
    alert("You have completed the quiz!");
  }
};

//function to show the question and options based on the index passed as an argument
function showQuestion(index) {
  let optionTag = "";

  for (let i = 0; i < questions[index].options.length; i++) {
    optionTag += "<div class='question-options' role='listitem'>" + (i + 1) + " : " +
      questions[index].options[i] + "</div>";
  }

  //showing the question and options
  document.querySelector(".question-text").innerHTML =
    questions[index].number + ": " + questions[index].question;
  document.querySelector(".question-option-list").innerHTML = optionTag;

  //showing the question count
  let countQuestion = document.querySelector(".countQuestion");
  countQuestion.innerHTML = "<p>Q. " + (index + 1) + " of " + questions.length + "</p>";

  //adding onclick attribute to all the options
  let questionOptions = document.querySelectorAll(".question-options");
    for (let i = 0; i < questionOptions.length; i++) {
      questionOptions[i].setAttribute("onclick", "optionSelected(this)");
  }
}

//function to check the selected option and show the result
function optionSelected(answer) {
  clearInterval(timerInterval);
  clearInterval(counterLine);
  
  const userAnswer = answer.textContent.split(": ")[1];
  const correctAnswer = questions[counter].answer;
  const allOptions = answer.parentElement.children;

  if (userAnswer === correctAnswer) {
    answer.classList.add("correct");
  } else {
    answer.classList.add("incorrect");
  }

  for (let i = 0; i < allOptions.length; i++) {
    const option = allOptions[i];
    if (option.textContent.split(": ")[1] === correctAnswer) {
      option.classList.add("correct");
    }

    option.classList.add("disabled");
  }
  nextBtn.style.display = "block";
}
function startTimer(duration) {
  timerInterval = setInterval(timer, 1000);

  function timer() {
    timeCount.textContent = duration;
    duration--;
    if (duration < 10) {
      timeCount.textContent = "0" + duration;
    }
    if (duration < 0) {
      clearInterval(timerInterval);
      timeCount.textContent = "00";
    }
  }
}

function startTimerLine(time) {
  timeLine.style.width = "0%";
  counterLine = setInterval(timer, 50);

  function timer() {
    time += 0.05;
    if (time >= timeLeft) {
      timeLine.style.width = "100%";
      clearInterval(counterLine);
    } else {
      timeLine.style.width = (time / timeLeft) * 100 + "%";
    }
  }
}