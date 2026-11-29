//Balken und Audio-Elemente werden von HTML abgerufen
const balken = Array.from({ length: 9 }, (_, i) =>
    document.getElementById(`equilizerBalken${i + 1}`)
);

const audio = Array.from({ length: 9 }, (_, i) =>
    document.getElementById(`Audio${i + 1}-in-html`)
);

document.addEventListener("keydown", (event) => {
    //"i" wird definiert. Gedrückte Taste wird in eine Zahl umgewandelt und um 1 reduziert, da die Indexe bei 0 beginnen.
    const i = Number(event.key) - 1;
    if (i < 0 || i > 8 || event.repeat) return;

    balken[i].style.height = "200px";
    audio[i].currentTime = 0;
    audio[i].play();
});

document.addEventListener("keyup", (event) => {
  const i = Number(event.key) - 1;
  if (i < 0 || i > 8) return;

  balken[i].style.height = "20px";
  audio[i].pause();
  audio[i].currentTime = 0;
});