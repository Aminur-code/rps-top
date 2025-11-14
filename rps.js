//Rock, Paper, Scissors game
console.log("Rock Paper Scissors");

// getComputerChoice()
// This function randomly returns "rock", "paper", or "scissors"
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"]; // the three options
  const randomNumber = Math.floor(Math.random() * 3); // 0, 1, or 2
  return choices[randomNumber]; // pick based on random number
}