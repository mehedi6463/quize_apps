//selecting the cards from the DOM
const startCard = document.querySelector("#st");
const rulesCard = document.querySelector("#rl");
const questionCard = document.querySelector("#qu");
const nextBtn = document.querySelector(".nextBtn");

//function to show the card passed as an argument and hide the current active card
function showCard(card) {
  document.querySelector(".active").classList.remove("active");
  card.classList.add("active");
}

//event listeners for the buttons to show the respective cards
document.querySelector(".startBtn").onclick = () => showCard(rulesCard);
document.querySelector(".exitBtn").onclick = () => showCard(startCard);
document.querySelector(".continueBtn").onclick = () => {
  showCard(questionCard);
  counter = 0;
  showQuestion(counter);
};

let counter = 0;
nextBtn.onclick = () => {
  if (counter < questions.length - 1) {
    counter ++;
    showQuestion(counter);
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
  const countQuestion = document.querySelector(".countQuestion");
  countQuestion.innerHTML = "<p>Q. " + (index + 1) + " of " + questions.length + "</p>";

  //adding onclick attribute to all the options
  const questionOptions = document.querySelectorAll(".question-options");
    for (let i = 0; i < questionOptions.length; i++) {
      questionOptions[i].setAttribute("onclick", "optionSelected(this)");
  }
}

//function to check the selected option and show the result
function optionSelected(answer) {
  const userAnswer = answer.textContent.split(": ")[1];
  const correctAnswer = questions[counter].answer;
  let allOptions = question-options.children;

  if (userAnswer === correctAnswer) {
    answer.classList.add("correct");
    alert("Yes, " + correctAnswer + " is correct answer!");
  } else {
    answer.classList.add("incorrect");
    alert("No, " + correctAnswer + " is the correct answer!");
  }

  for(let i=0; i < allOptions.length; i++) {
    allOptions[i].classList.add("disabled");
  }
}