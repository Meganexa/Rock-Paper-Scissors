let humanScore = 0;
let computerScore = 0;
const choices = ["rock", "paper", "scissor"];

getComputerChoice = function() {
  let randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

getHumanChoice = function() { return prompt("What do you choose..?"); }

const playRound = function(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    console.log("It's a tie!");
  } else if (
    (humanChoice === "rock" && computerChoice === "scissor") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissor" && computerChoice === "paper")
  ) {
    humanScore++;
    console.log("You Won.");
  } else {
    computerScore++;
    console.log("You lost.");
  }
  // Using Template Literals (backticks) to fix the console.log syntax error!
  console.log(`Computer score = ${computerScore} | Your Score = ${humanScore}`);
}

const playGame = function() {
  for (let i = 1; i <= 5; i++) {
    playRound(getHumanChoice(), getComputerChoice());
  }
  humanScore = 0;
  computerScore = 0;
  repeat = confirm("Do you want to play again..?");
  if (repeat) {
    playGame()
  } else {
    console.log("It was nice playing with you..");
  }
}

playGame();
