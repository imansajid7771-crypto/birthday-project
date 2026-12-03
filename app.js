const startScreen = document.getElementById("startScreen");
const startBtn = document.getElementById("startBtn");

const birthdayScreen = document.getElementById("birthdayScreen");

const colors = document.querySelectorAll(".color");

const messageBox = document.getElementById("messageBox");
const message = document.getElementById("message");

const surpriseBtn = document.getElementById("surpriseBtn");

const finalScreen = document.getElementById("finalScreen");
const closeFinal = document.getElementById("closeFinal");

const particles = document.querySelector(".particles");


// ===============================
// CREATE BACKGROUND PARTICLES
// ===============================

for (let i = 0; i < 80; i++) {

    const particle = document.createElement("div");

    particle.classList.add("particle");

    particle.style.left = Math.random() * 100 + "%";

    particle.style.animationDuration =
        4 + Math.random() * 8 + "s";

    particle.style.animationDelay =
        Math.random() * 5 + "s";

    particle.style.opacity =
        Math.random();

    particles.appendChild(particle);
}


// ===============================
// START BUTTON
// ===============================

startBtn.addEventListener("click", () => {

    startScreen.classList.add("hide");

    birthdayScreen.classList.add("show");

    createConfetti();

    createHearts();

});


// ===============================
// COLOR MESSAGE
// ===============================

colors.forEach((color) => {

    color.addEventListener("click", () => {

        const newMessage =
            color.dataset.message;

        message.textContent = newMessage;


        // Restart animation

        messageBox.classList.remove("animate");

        void messageBox.offsetWidth;

        messageBox.classList.add("animate");


        // Change background

        if (color.classList.contains("blue")) {

            birthdayScreen.style.background =
                "radial-gradient(circle, #063970, #090014 65%)";

        }

        else if (color.classList.contains("pink")) {

            birthdayScreen.style.background =
                "radial-gradient(circle, #72064d, #090014 65%)";

        }

        else if (color.classList.contains("purple")) {

            birthdayScreen.style.background =
                "radial-gradient(circle, #480878, #090014 65%)";

        }

        else if (color.classList.contains("green")) {

            birthdayScreen.style.background =
                "radial-gradient(circle, #064d36, #090014 65%)";

        }

    });

});


// ===============================
// FINAL SURPRISE
// ===============================

surpriseBtn.addEventListener("click", () => {

    finalScreen.classList.add("show");

    createConfetti();

    createConfetti();

    createHearts();

});


// ===============================
// CLOSE FINAL SCREEN
// ===============================

closeFinal.addEventListener("click", () => {

    finalScreen.classList.remove("show");

});


// ===============================
// CONFETTI FUNCTION
// ===============================

function createConfetti() {

    for (let i = 0; i < 80; i++) {

        const confetti =
            document.createElement("div");

        confetti.classList.add("confetti");

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.animationDuration =
            2 + Math.random() * 4 + "s";

        confetti.style.animationDelay =
            Math.random() * 2 + "s";

        const colors = [
            "#ff4fc8",
            "#9c4dff",
            "#35e68b",
            "#2196f3",
            "#ffffff",
            "#ffd166"
        ];

        confetti.style.background =
            colors[
                Math.floor(
                    Math.random() * colors.length
                )
            ];

        document.body.appendChild(confetti);


        setTimeout(() => {

            confetti.remove();

        }, 7000);

    }

}


// ===============================
// FLOATING HEARTS
// ===============================

function createHearts() {

    for (let i = 0; i < 20; i++) {

        setTimeout(() => {

            const heart =
                document.createElement("div");

            heart.classList.add("heart");

            heart.textContent =
                Math.random() > .5
                    ? "💖"
                    : "💜";

            heart.style.left =
                Math.random() * 100 + "vw";

            heart.style.animationDuration =
                4 + Math.random() * 4 + "s";

            document.body.appendChild(heart);


            setTimeout(() => {

                heart.remove();

            }, 8000);

        }, i * 200);

    }

}