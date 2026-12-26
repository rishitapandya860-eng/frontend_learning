
const readline = require("readline/promises");

async function playGame() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const secret = Math.floor(Math.random() * 100) + 1;
  const maxTries = 5;
  let tries = 0;
  let score = 100;

  console.log("Guess the number between 1 and 100. You have " + maxTries + " tries.");

  while (tries < maxTries) {
    const answer = await rl.question("Your guess: ");
    const guess = Number(answer);

    if (answer.trim() === "" || !Number.isInteger(guess) || guess < 1 || guess > 100) {
      console.log("Enter a whole number from 1 to 100.");
      continue;
    }

    tries++;

    if (guess === secret) {
      console.log("Correct! <br> You took " + tries + " tries. Score: " + score);
      rl.close();
      return;
    }

    score = score - 15;

    if (guess < secret) {
      console.log("Too low!");
    } else {
      console.log("Too high!");
    }

    if (Math.abs(guess - secret) <= 5) {
      console.log("But you're very close!");
    }

    console.log("Tries left: " + (maxTries - tries));
  }

  console.log("Out of tries! The number was " + secret + ". Score: 0");
  rl.close();
}

playGame();