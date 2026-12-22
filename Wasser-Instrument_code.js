
// Balken und Audio-Elemente werden von HTML abgerufen
const balken = Array.from({ length: 10 }, (_, i) =>
    document.getElementById(`equilizerBalken${i}`)
);

const audio = Array.from({ length: 10 }, (_, i) =>
    document.getElementById(`Audio${i}-in-html`)
);

window.addEventListener("keydown", (event) => {
    //"i" wird definiert. Gedrückte Taste wird in eine Zahl umgewandelt und um 1 reduziert, da die Indexe bei 0 beginnen.
    const i = Number(event.key);
    if (!Number.isInteger(i) || i < 1 || i > 7 || event.repeat) return;

    balken[i].style.backgroundColor = "#d9b53f";
    audio[i].currentTime = 0;
    audio[i].play();
});

document.addEventListener("keyup", (event) => {
    const i = Number(event.key);
    if (!Number.isInteger(i) || i < 1 || i > 7) return;

    balken[i].style.backgroundColor = "#4b3636";
    audio[i].pause();
    audio[i].currentTime = 0;
});

const player = new Tone.Player(
    "https://github.com/Frida1307/CC2-Frida_Kuebel-26-27/blob/main/Sounds/Wasserglas%20Finger%2014%20C%20gut.wav"
)
.toDestination();
Tone.loaded().then(() => {
    player.start();
});
