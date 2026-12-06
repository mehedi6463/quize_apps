//selecting the cards from the DOM
const startCard = document.querySelector("#st");
const rulesCard = document.querySelector("#rl");
const questionCard = document.querySelector("#qu");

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
  showQuestion(0);
  showQuestionAnswers(0);}


//selecting the question and answer elements from the DOM
function showQuestion(index) {

  //selecting the question text element from the DOM
  const questionText = document.querySelector(".question-content");
  let questionTag = "<h2>"+ questions[index].number + ": " + questions[index].question + "</h2>";
  questionText.innerHTML = questionTag;
}

//function to show the answer options for the question passed as an argument
function showQuestionAnswers(index) {

  //selecting the question text element from the DOM
  const questionText = document.querySelector(".question-options");
  let questionTag = "<div class='options wrong' role='listitem'>"+ options[index].options + "</div>";
  questionText.innerHTML = questionTag;
}