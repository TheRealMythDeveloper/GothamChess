const difficulties = document.querySelectorAll(".difficulty-option");
let selectedDifficulty = "beginner";
difficulties.forEach(button => {
    button.addEventListener("click", () => {
selectedDifficulty = button.dataset.level;
        difficulties.forEach(btn => {
            btn.classList.remove("selected");
        });

        button.classList.add("selected");

    });
});    
const startGame = document.getElementById("startGame");
const gameScreen = document.getElementById("gameScreen");
const homeScreen = document.querySelector("main");
startGame.addEventListener("click", () => {
    homeScreen.style.display = "none";
    gameScreen.style.display ="block";
    document.getElementById("opponentDifficulty").textContent = "Difficulty: "+ selectedDifficulty;
});

document.getElementById("backHome").addEventListener("click", () => {
    gameScreen.style.display = "none";
    homeScreen.style.display = "block";
});