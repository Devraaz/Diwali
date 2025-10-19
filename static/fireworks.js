const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
let fireworks = [];

class Particle {
  constructor(x, y, color, velocity, life, type = "spark") {
    this.x = x;
    this.y = y;
    this.color = color;
    this.velocity = velocity;
    this.life = life;
    this.alpha = 1;
    this.type = type;
  }

  update() {
    this.x += this.velocity.x;
    this.y += this.velocity.y;
    this.velocity.y += 0.02; // gravity
    this.alpha -= 0.01;
    this.life--;
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.beginPath();
    ctx.fillStyle = this.color;
    if (this.type === "ring") {
      ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
    } else if (this.type === "glitter") {
      ctx.rect(this.x, this.y, 2, 2);
    } else {
      ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.restore();
  }
}

class Firework {
  constructor(x, y, targetY, color) {
    this.x = x;
    this.y = y;
    this.targetY = targetY;
    this.color = color;
    this.trail = [];
    this.exploded = false;
    this.type = ["classic", "ring", "comet"][Math.floor(Math.random() * 3)];
  }

  update() {
    this.trail.push({ x: this.x, y: this.y });
    if (this.trail.length > 10) this.trail.shift();

    this.y -= 58;

    if (this.y < this.targetY && !this.exploded) {
      this.explode();
      this.exploded = true;
    }
  }

  draw() {
    ctx.beginPath();
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 2;
    for (let i = 0; i < this.trail.length - 1; i++) {
      const a = this.trail[i];
      const b = this.trail[i + 1];
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
    }
    ctx.stroke();
  }

  explode() {
    const colors = [
      "#FF3CAC",
      "#784BA0",
      "#2B86C5",
      "#FFD700",
      "#FF6B6B",
      "#4ECDC4",
    ];
    const mainColor = colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < 60; i++) {
      const angle = Math.random() * 2 * Math.PI;
      const speed = Math.random() * 4 + 1;
      const velocity = {
        x: Math.cos(angle) * speed,
        y: Math.sin(angle) * speed,
      };
      const type =
        Math.random() > 0.8
          ? "ring"
          : Math.random() > 0.6
          ? "glitter"
          : "spark";
      particles.push(
        new Particle(this.x, this.y, mainColor, velocity, 100, type)
      );
    }
  }
}

function animate() {
  requestAnimationFrame(animate);
  ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (Math.random() < 0.05) {
    const x = Math.random() * canvas.width;
    const y = canvas.height;
    const targetY = Math.random() * (canvas.height / 2);
    const color = `hsl(${Math.random() * 360}, 100%, 60%)`;
    fireworks.push(new Firework(x, y, targetY, color));
  }

  fireworks.forEach((fw, i) => {
    fw.update();
    fw.draw();
    if (fw.exploded && fw.trail.length === 0) fireworks.splice(i, 1);
  });

  particles.forEach((p, i) => {
    p.update();
    p.draw();
    if (p.life <= 0 || p.alpha <= 0) particles.splice(i, 1);
  });
}

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

animate();
