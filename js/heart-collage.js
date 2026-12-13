document.addEventListener("DOMContentLoaded", () => {
  const heartGrid = document.getElementById("heartCollageGrid");
  const lightbox = document.getElementById("photoLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const closeLightboxBtn = document.getElementById("closeLightboxBtn");

  if (!heartGrid) return;

  /**
   * Exact 8-Row Heart Matrix matching @image3:
   * Row 1: [0, 1, 1, 0, 1, 1, 0] -> 4 tiles with center dip
   * Row 2: [1, 1, 1, 1, 1, 1, 1] -> 7 tiles
   * Row 3: [1, 1, 1, 1, 1, 1, 1] -> 7 tiles
   * Row 4: [1, 1, 1, 1, 1, 1, 1] -> 7 tiles
   * Row 5: [1, 1, 1, 1, 1, 1]    -> 6 tiles centered
   * Row 6: [1, 1, 1, 1, 1]       -> 5 tiles centered
   * Row 7: [1, 1, 1]             -> 3 tiles centered
   * Row 8: [1]                   -> 1 tile bottom tip
   * Total = 40 square framed photos
   */
  const HEART_MATRIX = [
    [0, 1, 1, 0, 1, 1, 0],
    [1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1],
    [1, 1, 1],
    [1]
  ];

  const photos = WEDDING_CONFIG.heartPhotos || [];
  let photoIndex = 0;

  HEART_MATRIX.forEach((rowPattern, rowIdx) => {
    const rowEl = document.createElement("div");
    rowEl.className = "heart-row";

    rowPattern.forEach((cellType, colIdx) => {
      if (cellType === 0) {
        const spacer = document.createElement("div");
        spacer.className = "heart-spacer";
        rowEl.appendChild(spacer);
        return;
      }

      const tile = document.createElement("div");
      tile.className = "heart-tile";
      // Staggered animation delay from center-top outward
      const delayMs = (rowIdx * 55) + (colIdx * 35);
      tile.style.transitionDelay = `${delayMs}ms`;

      const imgSrc = photos[photoIndex % photos.length];
      photoIndex++;

      const img = document.createElement("img");
      img.src = imgSrc;
      img.alt = `Couple memory ${photoIndex}`;
      img.loading = "lazy";

      tile.appendChild(img);

      // Open full photo in Lightbox when clicked
      tile.addEventListener("click", () => {
        if (lightbox && lightboxImg) {
          lightboxImg.src = imgSrc;
          lightbox.classList.add("is-open");
          lightbox.setAttribute("aria-hidden", "false");
        }
      });

      rowEl.appendChild(tile);
    });

    heartGrid.appendChild(rowEl);
  });

  // Trigger Heart Collage Pop-In Animation on Scroll
  const heartObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          heartGrid.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.2 }
  );
  heartObserver.observe(heartGrid);

  // Lightbox Close Handlers
  if (closeLightboxBtn && lightbox) {
    closeLightboxBtn.addEventListener("click", () => {
      closeLightboxBtn.blur();
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
    });

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove("is-open");
      }
    });
  }
});