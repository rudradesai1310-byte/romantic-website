/* ============================================
   PARTICLES.JS — Floating Hearts & Sparkles
   ============================================ */

class ParticleSystem {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.maxParticles = 35;
    this.animationId = null;

    this.resize();
    window.addEventListener('resize', () => this.resize());

    this.init();
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  init() {
    for (let i = 0; i < this.maxParticles; i++) {
      this.particles.push(this.createParticle());
    }
  }

  createParticle() {
    const types = ['heart', 'sparkle', 'petal'];
    const type = types[Math.floor(Math.random() * types.length)];

    const colors = [
      'rgba(255, 203, 164, 0.6)',  // peach
      'rgba(244, 160, 160, 0.5)',  // blush
      'rgba(195, 177, 225, 0.5)',  // lavender
      'rgba(181, 201, 154, 0.5)',  // sage
      'rgba(255, 215, 0, 0.35)',   // golden
    ];

    return {
      x: Math.random() * this.canvas.width,
      y: this.canvas.height + Math.random() * 100,
      size: Math.random() * 8 + 4,
      speedY: -(Math.random() * 0.5 + 0.15),
      speedX: (Math.random() - 0.5) * 0.3,
      wobbleSpeed: Math.random() * 0.02 + 0.01,
      wobbleAmount: Math.random() * 30 + 10,
      opacity: Math.random() * 0.5 + 0.2,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
      type: type,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 0,
      maxLife: Math.random() * 600 + 400,
    };
  }

  drawHeart(x, y, size, color, rotation) {
    this.ctx.save();
    this.ctx.translate(x, y);
    this.ctx.rotate(rotation);
    this.ctx.fillStyle = color;
    this.ctx.beginPath();

    const s = size * 0.5;
    this.ctx.moveTo(0, s * 0.3);
    this.ctx.bezierCurveTo(-s, -s * 0.5, -s * 1.5, s * 0.3, 0, s * 1.5);
    this.ctx.bezierCurveTo(s * 1.5, s * 0.3, s, -s * 0.5, 0, s * 0.3);
    this.ctx.fill();
    this.ctx.restore();
  }

  drawSparkle(x, y, size, color) {
    this.ctx.save();
    this.ctx.fillStyle = color;

    // 4-point star
    const outer = size;
    const inner = size * 0.3;

    this.ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const angle = (Math.PI / 2) * i;
      const outerX = x + Math.cos(angle) * outer;
      const outerY = y + Math.sin(angle) * outer;
      const innerAngle = angle + Math.PI / 4;
      const innerX = x + Math.cos(innerAngle) * inner;
      const innerY = y + Math.sin(innerAngle) * inner;

      if (i === 0) this.ctx.moveTo(outerX, outerY);
      else this.ctx.lineTo(outerX, outerY);
      this.ctx.lineTo(innerX, innerY);
    }
    this.ctx.closePath();
    this.ctx.fill();
    this.ctx.restore();
  }

  drawPetal(x, y, size, color, rotation) {
    this.ctx.save();
    this.ctx.translate(x, y);
    this.ctx.rotate(rotation);
    this.ctx.fillStyle = color;
    this.ctx.beginPath();
    this.ctx.ellipse(0, 0, size * 0.4, size, 0, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.restore();
  }

  update() {
    this.particles.forEach((p, i) => {
      p.life++;
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.life * p.wobbleSpeed) * 0.3;
      p.rotation += p.rotationSpeed;

      // Fade out near end of life
      if (p.life > p.maxLife * 0.7) {
        p.opacity -= 0.005;
      }

      // Reset if off screen or dead
      if (p.y < -20 || p.opacity <= 0 || p.life > p.maxLife) {
        this.particles[i] = this.createParticle();
      }
    });
  }

  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.particles.forEach(p => {
      this.ctx.globalAlpha = Math.max(0, p.opacity);

      switch (p.type) {
        case 'heart':
          this.drawHeart(p.x, p.y, p.size, p.color, p.rotation);
          break;
        case 'sparkle':
          this.drawSparkle(p.x, p.y, p.size, p.color);
          break;
        case 'petal':
          this.drawPetal(p.x, p.y, p.size, p.color, p.rotation);
          break;
      }
    });

    this.ctx.globalAlpha = 1;
  }

  animate() {
    this.update();
    this.draw();
    this.animationId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    cancelAnimationFrame(this.animationId);
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new ParticleSystem('particles-canvas');
});
