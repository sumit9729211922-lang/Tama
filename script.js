const main = document.getElementById("main");
const start = document.getElementById("start");
const song = document.getElementById("song");
const music = document.getElementById("music");
const forgive = document.getElementById("forgive");
const reply = document.getElementById("reply");

start.onclick = () => {
    main.classList.remove("hidden");
    main.scrollIntoView({ behavior: "smooth" });

    song.play()
        .then(() => {
            music.textContent = "🔊";
        })
        .catch(() => {});

    for (let i = 0; i < 15; i++) {
        setTimeout(makePetal, i * 90);
    }
};

music.onclick = () => {
    if (song.paused) {
        song.play();
        music.textContent = "🔊";
    } else {
        song.pause();
        music.textContent = "🎵";
    }
};

forgive.onclick = () => {
    reply.innerHTML =
        "Yesss... 🥹❤️ I promise I'll try harder to protect that beautiful smile.";

    for (let i = 0; i < 45; i++) {
        setTimeout(makePetal, i * 45);
    }

    forgive.textContent = "Thank you, Tamanna 💗";
};

function makePetal() {
    const petal = document.createElement("div");

    petal.className = "petal";
    petal.textContent = ["♥", "♡", "✨", "💗", "🌸"][
        Math.floor(Math.random() * 5)
    ];

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = 12 + Math.random() * 22 + "px";
    petal.style.animationDuration = 3 + Math.random() * 4 + "s";

    document.body.appendChild(petal);

    setTimeout(() => petal.remove(), 8000);
}

setInterval(() => {
    if (!document.hidden) {
        makePetal();
    }
}, 1600);