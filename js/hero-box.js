document.addEventListener("DOMContentLoaded", () => {
  // 1. Bind Text & Images from WEDDING_CONFIG
  const coupleFull = `${WEDDING_CONFIG.partner1} & ${WEDDING_CONFIG.partner2}`;
  const bindings = {
    partner1: WEDDING_CONFIG.partner1,
    partner2: WEDDING_CONFIG.partner2,
    coupleNames: coupleFull,
    coupleNamesScript: coupleFull,
    monogram: WEDDING_CONFIG.monogram,
    heroDate: WEDDING_CONFIG.heroDate,
    numericDate: WEDDING_CONFIG.numericDate,
    ceremonyTimeCaps: WEDDING_CONFIG.ceremonyTimeCaps,
    fullDateSentence: WEDDING_CONFIG.fullDateSentence,
    seeYouDate: WEDDING_CONFIG.seeYouDate,
    venueName: WEDDING_CONFIG.venueName,
    venueAddress: WEDDING_CONFIG.venueAddress,
    venueDateSub: WEDDING_CONFIG.venueDateSub,
    travelCar: WEDDING_CONFIG.travelCar,
    travelShuttle: WEDDING_CONFIG.travelShuttle,
    letterGreeting: WEDDING_CONFIG.letterGreeting,
    letterMessage: WEDDING_CONFIG.letterMessage
  };

  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (bindings[key]) {
      el.innerHTML = bindings[key].replace(/\n/g, "<br />");
    }
  });

  document.title = `${coupleFull} — Wedding Invitation`;

  const letterBackPhoto = document.getElementById("letterBackPhoto");
  if (letterBackPhoto) letterBackPhoto.src = WEDDING_CONFIG.letterBackPhoto;

  const venuePhoto = document.getElementById("venuePhoto");
  if (venuePhoto && WEDDING_CONFIG.venuePhoto) {
    venuePhoto.src = WEDDING_CONFIG.venuePhoto;
  }

  const footerCouplePhoto = document.getElementById("footerCouplePhoto");
  if (footerCouplePhoto) footerCouplePhoto.src = WEDDING_CONFIG.footerCouplePhoto;

  const directionsBtn = document.getElementById("directionsBtn");
  if (directionsBtn) directionsBtn.href = WEDDING_CONFIG.googleMapsUrl;

  // 2. Automatic Background Music & Clean Toggle Control
  const musicBtn = document.getElementById("musicToggle");
  const bgAudio = document.getElementById("bgAudio");
  let userManuallyPaused = false;
  let autoPlayStarted = false;

  function syncMusicButtonState() {
    if (!musicBtn || !bgAudio) return;
    if (!bgAudio.paused && !bgAudio.ended) {
      musicBtn.classList.add("playing");
    } else {
      musicBtn.classList.remove("playing");
    }
  }

  function removeFirstTouchListeners() {
    document.removeEventListener("pointerdown", handleFirstInteraction, true);
    document.removeEventListener("touchstart", handleFirstInteraction, true);
    document.removeEventListener("keydown", handleFirstInteraction, true);
  }

  function tryAutoPlayMusic() {
    if (!bgAudio || userManuallyPaused || autoPlayStarted) return;
    bgAudio.volume = 0.85;
    const playPromise = bgAudio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          autoPlayStarted = true;
          removeFirstTouchListeners();
          syncMusicButtonState();
        })
        .catch(() => {
          // Browser requires first user tap before audio can play
          syncMusicButtonState();
        });
    }
  }

  function handleFirstInteraction(e) {
    // Ignore if the user specifically tapped the mute/music button
    if (e.target && e.target.closest("#musicToggle")) return;
    tryAutoPlayMusic();
  }

  // Attempt immediate autoplay as soon as website opens
  tryAutoPlayMusic();

  // Fallback: Start immediately on the very first touch/tap anywhere on the page
  document.addEventListener("pointerdown", handleFirstInteraction, { capture: true, passive: true });
  document.addEventListener("touchstart", handleFirstInteraction, { capture: true, passive: true });
  document.addEventListener("keydown", handleFirstInteraction, { capture: true });

  if (bgAudio) {
    bgAudio.addEventListener("play", syncMusicButtonState);
    bgAudio.addEventListener("pause", syncMusicButtonState);
  }

  // Stop / Resume cleanly when clicking the top-right Music Button
  if (musicBtn && bgAudio) {
    musicBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!bgAudio.paused) {
        userManuallyPaused = true;
        bgAudio.pause();
        syncMusicButtonState();
      } else {
        userManuallyPaused = false;
        autoPlayStarted = true;
        removeFirstTouchListeners();
        bgAudio.volume = 0.85;
        bgAudio.play().then(syncMusicButtonState).catch(syncMusicButtonState);
      }
    });
  }

  // 3. 3D Luxury Ring Box Opening Sequence & Subtle Pointer Tilt
  const overlay = document.getElementById("ringBoxOverlay");
  const stage = document.getElementById("ringBoxStage");
  const ringBox3D = document.getElementById("ringBox3D");
  const hero = document.getElementById("hero");
  let boxOpened = false;

  if (stage && ringBox3D) {
    stage.addEventListener("mousemove", (e) => {
      if (boxOpened) return;
      const rect = ringBox3D.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      ringBox3D.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 12}deg)`;
    });

    stage.addEventListener("mouseleave", () => {
      if (!boxOpened) ringBox3D.style.transform = "";
    });
  }

  function openInvitationBox() {
    if (boxOpened) return;
    boxOpened = true;
    if (ringBox3D) ringBox3D.style.transform = "";
    overlay.classList.add("is-opening");

    // Ensure music starts when entering the invitation
    tryAutoPlayMusic();

    setTimeout(() => {
      overlay.classList.add("opened-hidden");
      hero.classList.add("is-revealed");
    }, 1350);
  }

  if (stage) {
    stage.addEventListener("click", openInvitationBox);
    stage.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openInvitationBox();
      }
    });
  }

  // 4. 3D Flip Letter Card Interaction
  const flipCard = document.getElementById("flipLetterCard");
  const flipTriggerText = document.getElementById("flipTriggerText");

  function toggleFlipCard() {
    flipCard.classList.toggle("is-flipped");
  }

  if (flipCard) flipCard.addEventListener("click", toggleFlipCard);
  if (flipTriggerText) flipTriggerText.addEventListener("click", toggleFlipCard);
});