const confettiContainer = document.querySelector("#confetti");
const heartsContainer = document.querySelector("#hearts");
const celebrateButton = document.querySelector("#celebrate");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const colors = ["#ff5c9a", "#ffd166", "#4cc9f0", "#b388ff", "#80ed99", "#ff8a5c"];

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function createConfettiPiece(burst = false) {
  const piece = document.createElement("i");
  const duration = randomBetween(4, 8);

  piece.className = burst ? "confetti-piece burst" : "confetti-piece";
  piece.style.setProperty("--x", `${randomBetween(0, 100)}vw`);
  piece.style.setProperty("--size", `${randomBetween(7, 15)}px`);
  piece.style.setProperty("--color", colors[Math.floor(Math.random() * colors.length)]);
  piece.style.setProperty("--duration", `${duration}s`);
  piece.style.setProperty("--delay", burst ? "0s" : `${randomBetween(-8, 0)}s`);
  piece.style.setProperty("--drift", `${randomBetween(-140, 140)}px`);
  piece.style.setProperty("--rotation", `${randomBetween(360, 1080)}deg`);
  confettiContainer.appendChild(piece);

  if (burst) {
    window.setTimeout(() => piece.remove(), (duration + 1) * 1000);
  }
}

function createHeart() {
  const heart = document.createElement("span");
  const duration = randomBetween(9, 16);

  heart.className = "floating-heart";
  heart.textContent = "♥";
  heart.style.setProperty("--x", `${randomBetween(2, 96)}vw`);
  heart.style.setProperty("--size", `${randomBetween(18, 34)}px`);
  heart.style.setProperty("--color", colors[Math.floor(Math.random() * colors.length)]);
  heart.style.setProperty("--duration", `${duration}s`);
  heart.style.setProperty("--delay", `${randomBetween(-16, 0)}s`);
  heart.style.setProperty("--drift", `${randomBetween(-80, 80)}px`);
  heartsContainer.appendChild(heart);
}

function startAmbientAnimation() {
  if (reducedMotion.matches) {
    return;
  }

  for (let index = 0; index < 42; index += 1) {
    createConfettiPiece();
  }

  for (let index = 0; index < 9; index += 1) {
    createHeart();
  }
}

function celebrate() {
  if (reducedMotion.matches) {
    return;
  }

  for (let index = 0; index < 70; index += 1) {
    createConfettiPiece(true);
  }
}

celebrateButton.addEventListener("click", celebrate);
startAmbientAnimation();
