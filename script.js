let current = 1;
const effects = document.getElementById("effects");
const bgMusic = document.getElementById("bgMusic");

/* START EXPERIENCE */
function startExperience() {
  bgMusic.muted = false;
  bgMusic.volume = 0.5;

  bgMusic.play()
    .then(() => console.log("Music started"))
    .catch(err => console.log("Music blocked:", err));

  nextScreen();
}

/* SCREEN TRANSITION */
function nextScreen() {
  document.getElementById(`screen${current}`).classList.remove("active");
  current++;
  document.getElementById(`screen${current}`).classList.add("active");

  if (current === 2) typeWriter();
}

/* TYPEWRITER EFFECT */
const text =
  "Every moment with you feels special... 💖 And today, I wanted to ask you something from my heart 💞";
let index = 0;

function typeWriter() {
  const el = document.getElementById("typeText");
  if (index < text.length) {
    el.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeWriter, 50);
  } else {
    setTimeout(nextScreen, 1500);
  }
}

/* BUTTON LOGIC */
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

yesBtn.addEventListener("click", () => {
  nextScreen();
  heartRain();
});

noBtn.addEventListener("mouseover", () => {
  noBtn.style.position = "absolute";
  noBtn.style.left = Math.random() * 80 + "vw";
  noBtn.style.top = Math.random() * 80 + "vh";
});

/* HEART RAIN EFFECT */
function heartRain() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 25 + 15 + "px";
    effects.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
  }, 200);
}
