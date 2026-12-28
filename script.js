
const intro = document.getElementById("intro");
const main = document.getElementById("main");
const enterBtn = document.getElementById("enterBtn");

// ENTER WEBSITE
enterBtn.addEventListener("click", () => {
  intro.style.transition = "opacity 1s";
  intro.style.opacity = "0";

  setTimeout(() => {
    intro.classList.add("hidden");
    main.classList.remove("hidden");
    window.scrollTo(0, 0);
  }, 1000);
});

// 3D PHOTO CAROUSEL
const cards = document.querySelectorAll(".photo-card");
let current = 0;

function showCard(index) {
  cards.forEach(card => card.classList.remove("active"));
  current = (index + cards.length) % cards.length;
  cards[current].classList.add("active");
}

document.getElementById("next").addEventListener("click", () => {
  showCard(current + 1);
});

document.getElementById("prev").addEventListener("click", () => {
  showCard(current - 1);
});

// SWIPE SUPPORT
let touchStart = 0;

const carousel = document.getElementById("carousel");

carousel.addEventListener("touchstart", e => {
  touchStart = e.changedTouches[0].screenX;
}, { passive: true });

carousel.addEventListener("touchend", e => {
  const distance = e.changedTouches[0].screenX - touchStart;

  if (Math.abs(distance) > 45) {
    showCard(current + (distance < 0 ? 1 : -1));
  }
}, { passive: true });

// FINAL SURPRISE
const surpriseBtn = document.getElementById("surpriseBtn");

surpriseBtn.addEventListener("click", () => {
  const message = document.getElementById("surpriseMessage");

  message.innerHTML =
    "💜 You are my favourite chapter, my sweetest memory and my endless galaxy. I choose you, again and again! ❤️";

  surpriseBtn.textContent = "SURPRISE OPENED 💖";
  surpriseBtn.disabled = true;

  createHearts();
});

// FLOATING HEARTS
function createHearts() {
  for (let i = 0; i < 25; i++) {
    const heart = document.createElement("div");

    heart.innerHTML = "💜";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.fontSize = "22px";
    heart.style.zIndex = "20";
    heart.style.pointerEvents = "none";
    heart.style.transition = "transform 4s linear, opacity 4s";

    document.body.appendChild(heart);

    requestAnimationFrame(() => {
      heart.style.transform =
        `translateY(-${window.innerHeight + 100}px) rotate(360deg)`;
      heart.style.opacity = "0";
    });

    setTimeout(() => heart.remove(), 4100);
  }
}

// GALAXY STAR BACKGROUND
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let stars = [];

function resizeStars() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;

  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  stars = Array.from({ length: 100 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    size: Math.random() * 1.8 + .3,
    alpha: Math.random()
  }));
}

function drawStars() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  stars.forEach(star => {
    star.alpha += (Math.random() - .5) * .08;
    star.alpha = Math.max(.2, Math.min(1, star.alpha));

    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(190,160,255,${star.alpha})`;
    ctx.fill();
  });

  requestAnimationFrame(drawStars);
}

resizeStars();
drawStars();

window.addEventListener("resize", resizeStars);

// ==================================
// GALAXY TOUCH FIREWORKS EFFECT
// ==================================

const fireworksCanvas = document.createElement("canvas");

fireworksCanvas.id = "fireworksCanvas";

fireworksCanvas.style.position = "fixed";
fireworksCanvas.style.inset = "0";
fireworksCanvas.style.width = "100%";
fireworksCanvas.style.height = "100%";
fireworksCanvas.style.pointerEvents = "none";
fireworksCanvas.style.zIndex = "100";
document.body.appendChild(fireworksCanvas);

const fwCtx = fireworksCanvas.getContext("2d");

let particles = [];

function resizeFireworks() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  fireworksCanvas.width = innerWidth * dpr;
  fireworksCanvas.height = innerHeight * dpr;

  fwCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

resizeFireworks();
window.addEventListener("resize", resizeFireworks);

function explodeFirework(x, y) {

  const colors = [
    "#d900ff",
    "#8a2bff",
    "#00d9ff",
    "#ffffff",
    "#ff65d5",
    "#5577ff",
    "#ffe6ff"
  ];

  const color = colors[
    Math.floor(Math.random() * colors.length)
  ];

  // Main explosion particles
  for (let i = 0; i < 65; i++) {

    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5 + 2;

    particles.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      size: Math.random() * 3 + 1,
      color: color
    });
  }

  // Bright central flash
  particles.push({
    x, y,
    vx: 0,
    vy: 0,
    life: 1,
    size: 12,
    color: "#ffffff"
  });
}

function animateFireworks() {

  fwCtx.clearRect(
    0, 0,
    innerWidth,
    innerHeight
  );

  particles.forEach((p, index) => {

    p.x += p.vx;
    p.y += p.vy;

    p.vy += 0.025;

    p.vx *= 0.985;
    p.vy *= 0.985;

    p.life -= 0.012;

    fwCtx.globalAlpha = Math.max(0, p.life);

    fwCtx.beginPath();

    fwCtx.arc(
      p.x,
      p.y,
      p.size,
      0,
      Math.PI * 2
    );

    fwCtx.fillStyle = p.color;

    fwCtx.shadowBlur = 15;
    fwCtx.shadowColor = p.color;

    fwCtx.fill();

    if (p.life <= 0) {
      particles.splice(index, 1);
    }

  });

  fwCtx.globalAlpha = 1;
  fwCtx.shadowBlur = 0;

  requestAnimationFrame(animateFireworks);
}

animateFireworks();

// TOUCH ANYWHERE TO EXPLODE
document.addEventListener("pointerdown", function(e) {

  explodeFirework(e.clientX, e.clientY);

}, { passive: true });

// ENVELOPE OPENING

const envelope = document.getElementById("envelope");
const openEnvelope = document.getElementById("openEnvelope");

openEnvelope.addEventListener("click", () => {
  envelope.classList.toggle("open");

  if (envelope.classList.contains("open")) {
    openEnvelope.textContent = "CLOSE LETTER 💜";
    document.getElementById("letterHint").textContent =
      "A little message from the heart ❤️";
    explodeFirework(innerWidth / 2, innerHeight / 2);
  } else {
    openEnvelope.textContent = "OPEN MY LETTER 💌";
    document.getElementById("letterHint").textContent =
      "Tap to discover a secret message";
  }
});

// CAKE CUTTING

const cutCake = document.getElementById("cutCake");
const cake = document.getElementById("cake");
const cakeMessage = document.getElementById("cakeMessage");

let cakeCut = false;

cutCake.addEventListener("click", () => {

  if (cakeCut) return;

  cakeCut = true;

  cake.classList.add("cut");

  document.querySelectorAll(".flame").forEach(flame => {
    flame.style.display = "none";
  });

  cakeMessage.textContent =
    "🎉 Wish granted! May your life be filled with endless happiness and love! 💜";

  cutCake.textContent = "CAKE CELEBRATION 🎉";

  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      explodeFirework(
        innerWidth * (0.2 + Math.random() * 0.6),
        innerHeight * (0.3 + Math.random() * 0.4)
      );
    }, i * 300);
  }

});

/* ROMANTIC ALBUM VIEWER */

const albumItems = document.querySelectorAll(".album-item");
const albumViewer = document.getElementById("albumViewer");
const albumFullImage = document.getElementById("albumFullImage");
const albumCaption = document.getElementById("albumCaption");

let albumIndex = 0;

function showAlbumPhoto(index) {
    albumIndex = (index + albumItems.length) % albumItems.length;

    const item = albumItems[albumIndex];

    albumFullImage.src = item.querySelector("img").src;
    albumCaption.textContent = item.querySelector("span").textContent;

    albumViewer.classList.add("show");
}

albumItems.forEach((item, index) => {
    item.addEventListener("click", () => {
        showAlbumPhoto(index);
    });
});

document.getElementById("albumClose").onclick = () => {
    albumViewer.classList.remove("show");
};

document.getElementById("albumPrev").onclick = () => {
    showAlbumPhoto(albumIndex - 1);
};

document.getElementById("albumNext").onclick = () => {
    showAlbumPhoto(albumIndex + 1);
};

albumViewer.addEventListener("click", (event) => {
    if (event.target === albumViewer) {
        albumViewer.classList.remove("show");
    }
});

/* 3D INFINITY PHOTO ORBIT */

const orbitPhotos = document.querySelectorAll(".orbit-photo");

let galaxyAngle = 0;

function animateGalaxy() {

    const width = Math.min(
        document.querySelector(".universe").clientWidth,
        420
    );

    const radiusX = width * 0.39;
    const radiusY = 115;

    orbitPhotos.forEach((photo, index) => {

        const t = galaxyAngle + index *
            (Math.PI * 2 / orbitPhotos.length);

        // Infinity / figure-eight path
        const x = radiusX * Math.sin(t);
        const y = radiusY * Math.sin(t) * Math.cos(t);

        const z = 100 * Math.cos(t);

        const scale = 0.8 + (z + 100) / 500;

        photo.style.transform = `
            translate3d(${x}px, ${y}px, ${z}px)
            scale(${scale})
        `;

        photo.style.zIndex = Math.round(z + 150);

    });

    galaxyAngle += 0.008;

    requestAnimationFrame(animateGalaxy);
}

if (orbitPhotos.length) {
    animateGalaxy();
}

/* =========================
   BOOK OPENING CONTROLLER
========================= */

(function () {
    const bookIntro = document.getElementById("bookIntro");

    if (!bookIntro) return;

    // Wait for the 3D book opening animation
    setTimeout(() => {
        bookIntro.classList.add("book-finished");
    }, 5000);

    // Remove the intro layer after its fade-out
    setTimeout(() => {
        bookIntro.style.display = "none";
    }, 6600);
})();

/* =========================
   AUTOMATIC SECTION PAGE TURN
========================= */

(function () {
    const pageLayer = document.getElementById("pageTurnLayer");
    const sections = document.querySelectorAll("section");

    if (!pageLayer || sections.length < 2) return;

    let currentSection = null;
    let isTurning = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            if (
                currentSection !== null &&
                currentSection !== entry.target &&
                !isTurning
            ) {
                isTurning = true;
                pageLayer.classList.add("active");

                setTimeout(() => {
                    pageLayer.classList.remove("active");
                    isTurning = false;
                }, 1100);
            }

            currentSection = entry.target;
        });
    }, {
        threshold: 0.6
    });

    sections.forEach((section) => observer.observe(section));
})();

/* =========================
   FINAL BOOK CLOSING
========================= */

(function () {
    const closeButton = document.getElementById("closeStoryBtn");
    const closingScreen = document.getElementById("bookCloseScreen");

    if (!closeButton || !closingScreen) return;

    closeButton.addEventListener("click", () => {
        closingScreen.classList.add("show");

        // Hide the closing screen after the animation
        setTimeout(() => {
            closingScreen.style.display = "none";
        }, 4500);
    });
})();

/* POTTI POPUP ON EVERY TAP */

(function () {
    const popup = document.getElementById("pottiPopup");

    if (!popup) return;

    let popupTimer;

    document.addEventListener("click", function (event) {

        // Don't show on the book intro or closing screen
        if (
            event.target.closest(".book-intro") ||
            event.target.closest(".book-close-screen")
        ) return;

        popup.classList.remove("show");

        clearTimeout(popupTimer);

        popup.textContent = "Potti ❤️";

        // Restart animation
        void popup.offsetWidth;

        popup.classList.add("show");

        popupTimer = setTimeout(() => {
            popup.classList.remove("show");
        }, 1200);

    });
})();

/* OUR LOVE SONG CONTROLLER */


/* LOVE SONG AUTOPLAY */

(function () {
    const song = document.getElementById("loveSong");
    const button = document.getElementById("musicBtn");

    if (!song) return;

    async function startLoveSong() {
        try {
            await song.play();

            if (button) {
                button.textContent = "⏸ Pause Our Song";
            }
        } catch (error) {
            console.log("Autoplay blocked. Waiting for first interaction.");

            if (button) {
                button.textContent = "🎵 Tap to Play Our Song";
            }
        }
    }

    // Try playing immediately when the website loads
    startLoveSong();

    // If mobile browser blocks autoplay, start after first interaction
    function startAfterTap() {
        startLoveSong();
        document.removeEventListener("click", startAfterTap);
        document.removeEventListener("touchstart", startAfterTap);
    }

    document.addEventListener("click", startAfterTap);
    document.addEventListener("touchstart", startAfterTap);

    if (button) {
        button.addEventListener("click", async () => {
            if (song.paused) {
                await startLoveSong();
            } else {
                song.pause();
                button.textContent = "🎵 Play Our Song";
            }
        });
    }
})();




