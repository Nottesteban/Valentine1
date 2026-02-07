document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("finalScreen").classList.add("hidden");
});

let noCount = 0;

const noMessages = [
  "oye amor 😕 tienes que escoger si",
  "Ey enserio o me enojo dime que si😠",
  "así no vale asi asi escoge si 😢",
  "Mi vidaaa :<"
];



function handleNo() {
  const bear = document.getElementById("bear");
  const message = document.getElementById("message");
  const noBtn = document.getElementById("noBtn");
  const yesBtn = document.getElementById("yesBtn");

  noCount++;

  // cambiar imagen según el no
  if (noCount === 1) {
    bear.src = "bear-tonto.jpeg";
  } else if (noCount === 2) {
    bear.src = "gato-enojado.jpeg";
  } else {
    bear.src = "perro-llorando.jpeg";
  }

  // 🔥 CAMBIAR TEXTO AQUÍ
  const index = Math.min(noCount - 1, noMessages.length - 1);
  message.textContent = noMessages[index];

  // mover botón NO
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 100);
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";

  // hacer crecer el SÍ
  const currentSize = parseFloat(
    window.getComputedStyle(yesBtn).fontSize
  );
  yesBtn.style.fontSize = currentSize + 88 + "px";
}


function handleYes() {
  const message = document.getElementById("message");
  const bear = document.getElementById("bear");
  const noBtn = document.getElementById("noBtn");
  const music = document.getElementById("music");

  bear.src = "nino-sonriendo.jpeg";
  typeText(message, "Sabía que dirías que sí 💖");
  noBtn.style.display = "none";
  music.play();

  setInterval(createHeart, 300);
  setTimeout(() => {
  document.getElementById("finalScreen").classList.remove("hidden");
  }, 8000);


}

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "💖";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 2 + 3 + "s";

  document.getElementById("hearts").appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}

function typeText(element, text, speed = 60) {
  let i = 0;
  element.textContent = "";

  const interval = setInterval(() => {
    element.textContent += text.charAt(i);
    i++;

    if (i >= text.length) {
      clearInterval(interval);
    }
  }, speed);
}
