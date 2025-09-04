    let randomNumber;
    const startBtn = document.getElementById("startBtn");
    const gameArea = document.getElementById("gameArea");
    const submitBtn = document.getElementById("submitBtn");
    const restartBtn = document.getElementById("restartBtn");
    const endBtn = document.getElementById("endBtn");
    const result = document.getElementById("result");
    const userInput = document.getElementById("userInput");

    // Start Game
    startBtn.addEventListener("click", () => {
      startGame();
    });

    // Restart Game
    restartBtn.addEventListener("click", () => {
      startGame();
      result.textContent = "";
    });

    // End Game
    endBtn.addEventListener("click", () => {
      gameArea.style.display = "none";
      startBtn.style.display = "inline-block";
      result.textContent = "Game Ended!";
    });

    // Submit Answer
    submitBtn.addEventListener("click", () => {
      const userGuess = Number(userInput.value);
      if (!userGuess) {
        result.textContent = "Please enter a number!";
        return;
      }
      if (userGuess === randomNumber) {
        result.textContent = "🎉 Correct Guess!";
      } else {
        result.textContent = "❌ Wrong! Try Again.";
      }
    });

    function startGame() {
      randomNumber = Math.floor(Math.random() * 10) + 1; // 1–10
      gameArea.style.display = "block";
      startBtn.style.display = "none";
      userInput.value = "";
      result.textContent = "";
    }