let currentHidden = 0;
let hiddenImages = ["hidden1.png", "hidden2.png", "hidden3.png"];

const music = document.getElementById("bgMusic");

function startExperience() {
  document.getElementById("opening").classList.remove("active");
  document.getElementById("sections").classList.add("active");
  music.play();
}

function openSection(section) {
  document.getElementById("sections").classList.remove("active");
  document.getElementById("hidden").classList.add("active");
  currentHidden = 0;
  showHidden();
}

function showHidden() {
  document.getElementById("hiddenImage").src = hiddenImages[currentHidden];
}

function nextHidden() {
  currentHidden++;
  if (currentHidden < hiddenImages.length) {
    showHidden();
  } else {
    document.getElementById("hidden").classList.remove("active");
    document.getElementById("restart").style.display = "block";
  }
}

function restart() {
  location.reload();
}
function openLetter() {
  document.getElementById("opening").classList.remove("active");
  document.getElementById("letterScreen").classList.add("active");

  // PLAY MUSIC (this fixes audio issue)
  const music = document.getElementById("bgMusic");
  music.volume = 0.6;
  music.play();

  // START HEART SHOWER
  setInterval(createHeart, 400);
}

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = "💗";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 3 + Math.random() * 3 + "s";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}

function goToSections() {
  document.getElementById("letterScreen").classList.remove("active");
  document.getElementById("sections").classList.add("active");
}
