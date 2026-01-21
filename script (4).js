let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
  const guess = Number(document.getElementById("guessInput").value);
  attempts++;
  document.getElementById("attempts").innerText = attempts;

  if (guess === randomNumber) {
    document.getElementById("message").innerText = "🎉 Correct! You guessed it!";
  } else if (guess > randomNumber) {
    document.getElementById("message").innerText = "📉 Too High!";
  } else {
    document.getElementById("message").innerText = "📈 Too Low!";
  }
}

function resetGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  document.getElementById("attempts").innerText = 0;
  document.getElementById("message").innerText = "";
  document.getElementById("guessInput").value = "";
}
