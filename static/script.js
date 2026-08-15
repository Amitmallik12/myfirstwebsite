const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const message = document.getElementById("message");

yesButton.addEventListener("click", function () {
    message.textContent = "I knew it! 😍❤️ Now you are mine!";

    createConfetti();
});

noButton.addEventListener("mouseover", function () {
    const maxX = window.innerWidth - noButton.offsetWidth - 20;
    const maxY = window.innerHeight - noButton.offsetHeight - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noButton.style.position = "fixed";
    noButton.style.left = `${randomX}px`;
    noButton.style.top = `${randomY}px`;

    message.textContent = "Nice try 😂 You can't catch the NO";
});

function createConfetti() {
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement("div");

        confetti.classList.add("confetti");

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.animationDuration = (Math.random() * 2 + 2) + "s";
        confetti.style.animationDelay = Math.random() * 0.5 + "s";

        confetti.style.backgroundColor =
            getRandomColor();

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 4500);
    }
}

function getRandomColor() {
    const colors = [
        "#ff4d6d",
        "#ffd166",
        "#06d6a0",
        "#118ab2",
        "#8338ec",
        "#ff9f1c"
    ];

    return colors[Math.floor(Math.random() * colors.length)];
}