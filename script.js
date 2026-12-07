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

function showQuestion(index) {
  let optionTag = "";

  for (let i = 0; i < questions[index].options.length; i++) {
    optionTag += "<div class='question-options' role='listitem'>Option " + (i + 1) + " : " +
      questions[index].options[i] + "</div>";
  }

  document.querySelector(".question-text").innerHTML =
    questions[index].number + ": " + questions[index].question;
  document.querySelector(".question-option-list").innerHTML = optionTag;

  const countQuestion = document.querySelector(".countQuestion");
  countQuestion.innerHTML = "<p>Q. " + (index + 1) + " of " + questions.length + "</p>";


}