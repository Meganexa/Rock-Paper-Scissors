let humanScore = 0;
let computerScore = 0;
const choices = ["rock", "paper", "scissor"];

// 1. The Computer Logic
const getComputerChoice = function() {
  let randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
};

// 2. The Game Logic (Returns the string instead of changing a global variable)
const playRound = function(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    return "It's a tie!";
  } else if (
    (humanChoice === "rock" && computerChoice === "scissor") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissor" && computerChoice === "paper")
  ) {
    humanScore++;
    return "You win!";
  } else {
    computerScore++;
    return "You lost :(";
  }
};

// 3. Grab all our HTML elements
const rockBtn = document.querySelector('#rock');
const paperBtn = document.querySelector('#paper');
const scissorBtn = document.querySelector('#scissor');
const resultText = document.querySelector('#result-text');
const scoreDisplay = document.querySelector('#score-display');

// 4. Create a helper function to update the screen
// (This stops us from having to write the display logic 3 separate times!)
const updateScreen = function(humanSelection) {
  let computerSelection = getComputerChoice();
  let roundResult = playRound(humanSelection, computerSelection);
  if (computerScore == 5 || humanScore == 5) {
    scoreDisplay.textContent = `Computer score = ${computerScore} | Your Score = ${humanScore}`;
    if (computerScore == 5) {
      resultText.textContent = "Game Over! Computer Won...";
    } else {
      resultText.textContent = "Game Over! You Won...";
    }
    computerScore = 0;
    humanScore = 0;

  } else {
    resultText.textContent = roundResult;
    scoreDisplay.textContent = `Computer score = ${computerScore} | Your Score = ${humanScore}`;
  };
};

// 5. Set the Tripwires!
rockBtn.addEventListener('click', () => updateScreen("rock"));
paperBtn.addEventListener('click', () => updateScreen("paper"));
scissorBtn.addEventListener('click', () => updateScreen("scissor"));



