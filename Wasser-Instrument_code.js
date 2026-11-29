const balken = document.getElementById("equilizerBalken");

document.addEventListener("keydown", function(event) {
  if (event.key === "1") {
    balken.style.height = "200px";
  }
});

document.addEventListener("keyup", function(event) {
  if (event.key === "1") {
    balken.style.height = "20px";
  }
});