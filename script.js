const words = ["Was ist das lieben?", "Wer gefellt du mehr? Vater oder Mutter",  "Welche film magst du?", "Gelb oder gefuhl?", "Osh oder Bischkek?", "Katze und Hund?", "Berumt oder Einfach", "Nurbek ist dumm.Wagum?"];
const colors = ["#e74c3c",  "#f1c40f", "#9b59b6",  "#e67e22", "#2ecc71", "#e84393", "#fd79a8", "#0984e3"];

const container = document.getElementById("cards-container");
let flippedCard = null;

words.forEach((word, index) => {
  const card = document.createElement("div");
  card.className = "card";

  const inner = document.createElement("div");
  inner.className = "card-inner";

  const front = document.createElement("div");
  front.className = "card-front";
  front.textContent = word;
  front.style.background = colors[index % colors.length];

  const back = document.createElement("div");
  back.className = "card-back";
  back.textContent = "?";

  inner.appendChild(front);
  inner.appendChild(back);
  card.appendChild(inner);

  card.addEventListener("click", () => {
    if (flippedCard && flippedCard !== card) {
      flippedCard.classList.remove("flipped");
    }
    card.classList.toggle("flipped");
    flippedCard = card.classList.contains("flipped") ? card : null;
  });

  container.appendChild(card);
});
