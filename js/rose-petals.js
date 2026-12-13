/**
 * =========================================================================
 * REALISTIC FALLING RED ROSE PETALS ENGINE (60 FPS HTML5 Canvas)
 * =========================================================================
 */
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("rosePetalsCanvas");
  if (!canvas) return;

  // Read optional settings from js/config.js (with safe defaults)
  const cfg =
    typeof WEDDING_CONFIG !== "undefined" && WEDDING_CONFIG.rosePetals
      ? WEDDING_CONFIG.rosePetals
      : {};

  if (cfg.enabled === false) {
    canvas.style.display = "none";
    return;
  }

  const PETAL_COUNT = cfg.count || 28;      // സ്ക്രീനിൽ ഒരേസമയം കാണേണ്ട ഇതളുകളുടെ എണ്ണം
  const SPEED_MULTIPLIER = cfg.speed || 1.0; // വീഴുന്ന വേഗത

  const ctx = canvas.getContext("2d");
  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  // Luxury Deep Velvet Red & Crimson Color Palettes
  const PETAL_PALETTES = [
    { tip: "#c91e32", mid: "#8f1120", base: "#4d0710" },
    { tip: "#b5182b", mid: "#7a0d1a", base: "#3d050c" },
    { tip: "#d9263c", mid: "#9e1424", base: "#590913" },
    { tip: "#9c1424", mid: "#660a15", base: "#33040a" }
  ];

  class RosePetal {
    constructor(initialSpawn = false) {
      this.reset(initialSpawn);
    }

    reset(initialSpawn = false) {
      this.x = Math.random() * width;
      this.y = initialSpawn ? Math.random() * height : -35 - Math.random() * 120;

      // Natural depth variation (smaller petals look further away)
      this.depth = 0.55 + Math.random() * 0.65;
      this.size = (11 + Math.random() * 11) * this.depth;

      // Falling & wind drift speeds
      this.vy = (0.75 + Math.random() * 0.95) * this.depth * SPEED_MULTIPLIER;
      this.vx = (Math.random() - 0.5) * 0.6;

      // Gentle sinusoidal sway in the breeze
      this.swayAmplitude = (18 + Math.random() * 28) * this.depth;
      this.swayFrequency = 0.008 + Math.random() * 0.012;
      this.swayPhase = Math.random() * Math.PI * 2;

      // 2D rotation & 3D flutter tumble
      this.rotation = Math.random() * Math.PI * 2;
      this.rotationSpeed = (Math.random() - 0.5) * 0.025;
      this.flipPhase = Math.random() * Math.PI * 2;
      this.flipSpeed = 0.02 + Math.random() * 0.03;

      this.opacity = 0.72 + Math.random() * 0.25;
      this.palette =
        PETAL_PALETTES[Math.floor(Math.random() * PETAL_PALETTES.length)];
    }

    update() {
      this.y += this.vy;
      this.swayPhase += this.swayFrequency * SPEED_MULTIPLIER;
      this.x += this.vx + Math.sin(this.swayPhase) * 0.55;

      this.rotation += this.rotationSpeed * SPEED_MULTIPLIER;
      this.flipPhase += this.flipSpeed * SPEED_MULTIPLIER;

      // Respawn at top when petal falls below the screen
      if (this.y > height + 40) {
        this.reset(false);
      }
      if (this.x > width + 50) {
        this.x = -40;
      } else if (this.x < -50) {
        this.x = width + 40;
      }
    }

    draw(context) {
      context.save();
      context.translate(this.x, this.y);
      context.rotate(this.rotation);

      // Simulate 3D leaf tumbling by modulating Y scale smoothly
      const flutterScale = 0.45 + 0.55 * Math.abs(Math.cos(this.flipPhase));
      context.scale(1, flutterScale);

      context.globalAlpha = this.opacity;

      // Soft ambient drop shadow so petals pop on both parchment & burgundy sections
      context.shadowColor = "rgba(18, 4, 6, 0.32)";
      context.shadowBlur = 6 * this.depth;
      context.shadowOffsetX = 2;
      context.shadowOffsetY = 4;

      const s = this.size;

      // Velvet radial gradient from dark base to rich crimson tip
      const grad = context.createRadialGradient(0, s * 0.4, s * 0.1, 0, -s * 0.2, s * 1.25);
      grad.addColorStop(0, this.palette.base);
      grad.addColorStop(0.55, this.palette.mid);
      grad.addColorStop(1, this.palette.tip);

      context.fillStyle = grad;

      // Organic curved rose petal silhouette using Bezier curves
      context.beginPath();
      context.moveTo(0, s * 0.75); // Narrow stem base
      context.bezierCurveTo(
        -s * 0.85,
        s * 0.45,
        -s * 1.05,
        -s * 0.45,
        -s * 0.25,
        -s * 0.75
      );
      // Subtle heart-like dip at top edge of the rose petal
      context.quadraticCurveTo(0, -s * 0.58, s * 0.25, -s * 0.75);
      context.bezierCurveTo(
        s * 1.05,
        -s * 0.45,
        s * 0.85,
        s * 0.45,
        0,
        s * 0.75
      );
      context.closePath();
      context.fill();

      // Delicate central petal vein highlight
      context.shadowColor = "transparent";
      context.strokeStyle = "rgba(255, 190, 200, 0.14)";
      context.lineWidth = 0.8;
      context.beginPath();
      context.moveTo(0, s * 0.6);
      context.quadraticCurveTo(s * 0.08, 0, 0, -s * 0.55);
      context.stroke();

      context.restore();
    }
  }

  // Create initial petals scattered gracefully across viewport
  const petals = Array.from({ length: PETAL_COUNT }, () => new RosePetal(true));

  function animatePetals() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < petals.length; i++) {
      petals[i].update();
      petals[i].draw(ctx);
    }
    requestAnimationFrame(animatePetals);
  }

  animatePetals();
});