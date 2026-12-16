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
const startGame = document.getElementByID("startGame");
const gameScreen = document.getElementByID("gameScreen");
const homeScreen = document.querySelector("main");
startGame.addEventListener("click", () => {
    homeScreen.style.display = "none";
    gameScreen.style.display ="block";
    document.getElementByID("opponentDifficulty").textContent = "Difficulty: "+ selectedDifficulty;
});

document.getElementByID("backHome").addEventListener("click", () => {
    gameScreen.style.display = "none";
    homeScreen.style.display = "block";
});