const difficulties = document.querySelectorAll(".difficulty-option");

difficulties.forEach(button => {
    button.addEventListener("click", () => {

        difficulties.forEach(btn => {
            btn.classList.remove("selected");
        });

        button.classList.add("selected");

    });
});