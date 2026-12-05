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
document.querySelector(".continueBtn").onclick = () => showCard(questionCard);


//selecting the question and answer elements from the DOM
