const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
let w = canvas.width = window.innerWidth;
let h = canvas.height = window.innerHeight;
const fireworks = [];

// Fireworks setup (same as before)
function random(min, max) {
  return Math.random() * (max - min) + min;
}

function createFirework() {
  const x = random(0, w);
  const y = random(0, h / 2);
  const particles = [];

  for (let i = 0; i < 100; i++) {
    particles.push({
      x,
      y,
      radius: 2,
      color: `hsl(${Math.floor(Math.random() * 360)}, 100%, 60%)`,
      angle: Math.random() * 2 * Math.PI,
      speed: Math.random() * 5 + 1,
      alpha: 1,
      decay: random(0.01, 0.03)
    });
  }

  fireworks.push(particles);
}

function updateFireworks() {
  ctx.clearRect(0, 0, w, h);
  fireworks.forEach((particles, index) => {
    particles.forEach(p => {
      p.x += Math.cos(p.angle) * p.speed;
      p.y += Math.sin(p.angle) * p.speed;
      p.alpha -= p.decay;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, 2 * Math.PI);
      ctx.fillStyle = `rgba(${hexToRgb(p.color)}, ${p.alpha})`;
      ctx.fill();
    });
    fireworks[index] = particles.filter(p => p.alpha > 0);
    if (fireworks[index].length === 0) fireworks.splice(index, 1);
  });
}

function hexToRgb(h) {
  const dummy = document.createElement('div');
  dummy.style.color = h;
  document.body.appendChild(dummy);
  const rgb = window.getComputedStyle(dummy).color;
  document.body.removeChild(dummy);
  return rgb.match(/\d+,\s*\d+,\s*\d+/)[0];
}

function loop() {
  if (Math.random() < 0.2) createFirework();
  updateFireworks();
  requestAnimationFrame(loop);
}

loop();

window.addEventListener('resize', () => {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
});

// Falling hearts
function createFallingHeart() {
  const heart = document.createElement("div");
  heart.classList.add("falling-heart");
  heart.innerText = "💕";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 3 + Math.random() * 5 + "s";
  heart.style.fontSize = (16 + Math.random() * 20) + "px";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 8000);
}

setInterval(createFallingHeart, 300);

// Zoom & redirect on clicking the heart text
const heartText = document.getElementById('heart-text');

heartText.addEventListener('click', () => {
  // Ensure styling is reset and centered
  heartText.style.position = 'absolute';
  heartText.style.top = '50%';
  heartText.style.left = '50%';
  heartText.style.transformOrigin = 'center center';

  // Apply BOTH glitch and zoom animations simultaneously
  heartText.style.animation = 'glitch 0.4s linear 3, zoomExpandText 1.8s ease-in-out forwards';

  // Redirect to dating page after zoom completes
  setTimeout(() => {
    window.location.href = '/templates/login.html';
  }, 1800);
});





