
document.addEventListener("DOMContentLoaded", function () {

    const intro = document.getElementById("introScreen");
    const experience = document.getElementById("experience");
    const startBtn = document.getElementById("startBtn");
    const restartBtn = document.getElementById("restartBtn");

    const scenes = document.querySelectorAll(".scene");
    const nextButtons = document.querySelectorAll(".next");
    const progressText = document.getElementById("progressText");

    let currentScene = 0;

    function showScene(index) {

        if (index < 0 || index >= scenes.length) return;

        scenes.forEach(function(scene) {
            scene.classList.remove("active");
        });

        currentScene = index;

        scenes[currentScene].classList.add("active");

        progressText.textContent =
            String(currentScene + 1).padStart(2, "0") +
            " / " +
            String(scenes.length).padStart(2, "0");

    }

    startBtn.addEventListener("click", function() {

        intro.classList.add("hidden");

        experience.classList.remove("hidden");

        showScene(0);

    });

    nextButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            if (currentScene < scenes.length - 1) {

                showScene(currentScene + 1);

            }

        });

    });

    restartBtn.addEventListener("click", function() {

        showScene(0);

    });

});
