// Select the <h1> element
const title = document.querySelector("h1");
const para = document.getElementById("paragraph");



const button = document.getElementById("grid");
const body = document.body;

button.addEventListener("click", () => {
    const isHeads = Math.random() < 0.5;

   if (isHeads) {
    coinImage.src = "resources/heads.svg";
    para.textContent = "Heads";
  } else {
    coinImage.src = "resources/tails.svg";
    para.textContent = "Tails";
  }

});

const coin = document.getElementById("coin");
const coinImage = document.getElementById("coinImage");

coin.addEventListener("click", () => {
  // Randomly pick heads or tails
  const isHeads = Math.random() < 0.5;

  // Change image based on result
  if (isHeads) {
    coinImage.src = "resources/heads.svg";
    para.textContent = "Heads";
  } else {
    coinImage.src = "resources/tails.svg";
    para.textContent = "Tails";
  }
});

coin.addEventListener("click", () => {
  coinImage.style.transform = "rotateY(360deg)";
    setTimeout(() => {
    coinImage.style.transform = "rotateY(0deg)";
    }, 1000);
});
button.addEventListener("click", () => {
    coinImage.style.transform = "rotateX(0deg)";
    setTimeout(() => {
    coinImage.style.transform = "rotateX(360deg)";
    }, 1000);
});

para.style.fontSize = "24px";
para.style.color = "white";
para.style.textAlign = "center";
para.style.marginTop = "20px";








