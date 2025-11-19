//Rock, Paper, Scissors game
console.log("Rock Paper Scissors");

// getComputerChoice()
// This function randomly returns "rock", "paper", or "scissors"
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"]; // the three options
  const randomNumber = Math.floor(Math.random() * 3); // 0, 1, or 2
  return choices[randomNumber]; // pick based on random number
}

// playRound(playerSelection, computerSelection)
// Decide the winner for one round
function playRound(playerSelection, computerSelection) {
  // Make input lowercase so "Rock" works
  playerSelection = playerSelection.toLowerCase();

  // If both choices are the same then its a tie
  if (playerSelection === computerSelection) {
    return "It's a tie!";
  }

  // All situations where the player wins
  const playerWins =
    (playerSelection === "rock" && computerSelection === "scissors") ||
    (playerSelection === "paper" && computerSelection === "rock") ||
    (playerSelection === "scissors" && computerSelection === "paper");

  if (playerWins) {
    return "You win!";
  } else {
    return "Computer wins!";
  }
}

// NEW: function to run one round using a button click
function playFromButton(playerChoice) {
  const computerChoice = getComputerChoice();
  const result = playRound(playerChoice, computerChoice);

  document.body.innerHTML += `<p>You picked: ${playerChoice}</p>`;
  document.body.innerHTML += `<p>Computer picked: ${computerChoice}</p>`;
  document.body.innerHTML += `<p>${result}</p>`;
}

// buttons added
document.getElementById("Rock").addEventListener("click", () => playFromButton("rock"));
document.getElementById("Paper").addEventListener("click", () => playFromButton("paper"));
document.getElementById("Scissors").addEventListener("click", () => playFromButton("scissors"));

// REMOVE prompt version: you can keep the function if you want, but DON'T run it
/*
function game() {
  const playerChoice = prompt("rock, paper, or scissors?"); // human input
  const computerChoice = getComputerChoice(); // computer random choice
  const result = playRound(playerChoice, computerChoice);

  document.body.innerHTML += `<p>You picked: ${playerChoice}</p>`;
  document.body.innerHTML += `<p>Computer picked: ${computerChoice}</p>`;
  document.body.innerHTML += `<p>${result}</p>`;
}
*/

// game();