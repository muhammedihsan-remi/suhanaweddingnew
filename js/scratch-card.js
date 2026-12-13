document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("scratchCanvas");
  const helperBtn = document.getElementById("scratchHelperBtn");
  if (!canvas) return;

  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  let isDrawing = false;
  let isRevealed = false;

  function setupCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Top burgundy foil layer
    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, "#4a1f25");
    grad.addColorStop(1, "#331419");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // "Brush to reveal the date" prompt
    ctx.fillStyle = "#e8e0d8";
    ctx.textAlign = "center";
    ctx.font = 'italic 23px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("Brush to reveal the date", rect.width / 2, rect.height / 2 - 8);

    // Small diamond ornament line
    ctx.strokeStyle = "rgba(184, 159, 125, 0.65)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(rect.width / 2 - 55, rect.height / 2 + 8);
    ctx.lineTo(rect.width / 2 + 55, rect.height / 2 + 8);
    ctx.stroke();

    ctx.font = '500 10px "Montserrat", sans-serif';
    ctx.fillStyle = "#c8bcb4";
    ctx.fillText("WITH YOUR FINGER", rect.width / 2, rect.height / 2 + 28);
  }

  function getPointerPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  function scratchAt(x, y) {
    if (isRevealed) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
    checkClearedPercentage();
  }

  function checkClearedPercentage() {
    if (isRevealed) return;
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparentCount = 0;
    const step = 32;
    for (let i = 3; i < pixels.length; i += step) {
      if (pixels[i] === 0) transparentCount++;
    }
    const totalSampled = pixels.length / step;
    if (transparentCount / totalSampled > 0.42) {
      completeReveal();
    }
  }

  function completeReveal() {
    isRevealed = true;
    canvas.classList.add("is-cleared");
    if (helperBtn) {
      helperBtn.textContent = "Tap the date to add it to your calendar";
      helperBtn.classList.add("add-calendar-trigger");
    }
  }

  canvas.addEventListener("mousedown", (e) => {
    isDrawing = true;
    const pos = getPointerPos(e);
    scratchAt(pos.x, pos.y);
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDrawing) return;
    const pos = getPointerPos(e);
    scratchAt(pos.x, pos.y);
  });

  window.addEventListener("mouseup", () => {
    isDrawing = false;
  });

  canvas.addEventListener(
    "touchstart",
    (e) => {
      isDrawing = true;
      const pos = getPointerPos(e);
      scratchAt(pos.x, pos.y);
    },
    { passive: true }
  );

  canvas.addEventListener(
    "touchmove",
    (e) => {
      if (!isDrawing) return;
      const pos = getPointerPos(e);
      scratchAt(pos.x, pos.y);
    },
    { passive: true }
  );

  canvas.addEventListener("touchend", () => {
    isDrawing = false;
  });

  if (helperBtn) {
    helperBtn.addEventListener("click", () => {
      if (!isRevealed) {
        completeReveal();
      } else if (typeof window.downloadWeddingICS === "function") {
        window.downloadWeddingICS();
      }
    });
  }

  setupCanvas();
  window.addEventListener("resize", () => {
    if (!isRevealed) setupCanvas();
  });
});