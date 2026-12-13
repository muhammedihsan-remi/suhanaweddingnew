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
  if (venuePhoto) venuePhoto.src = WEDDING_CONFIG.venuePhoto;

  const footerCouplePhoto = document.getElementById("footerCouplePhoto");
  if (footerCouplePhoto) footerCouplePhoto.src = WEDDING_CONFIG.footerCouplePhoto;

  const directionsBtn = document.getElementById("directionsBtn");
  if (directionsBtn) directionsBtn.href = WEDDING_CONFIG.googleMapsUrl;

  // 2. 3D Luxury Ring Box Opening Sequence & Subtle Pointer Tilt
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

    startAmbientMusic();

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

  // 3. 3D Flip Letter Card Interaction
  const flipCard = document.getElementById("flipLetterCard");
  const flipTriggerText = document.getElementById("flipTriggerText");

  function toggleFlipCard() {
    flipCard.classList.toggle("is-flipped");
  }

  if (flipCard) flipCard.addEventListener("click", toggleFlipCard);
  if (flipTriggerText) flipTriggerText.addEventListener("click", toggleFlipCard);

  // 4. Background Music Controller
  const musicBtn = document.getElementById("musicToggle");
  const bgAudio = document.getElementById("bgAudio");
  let isPlaying = false;
  let audioCtx = null;
  let chimeTimer = null;

  function playSoftPianoNote(freq) {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.04, audioCtx.currentTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.4);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 2.5);
  }

  function startAmbientMusic() {
    if (isPlaying) return;
    isPlaying = true;
    musicBtn.classList.add("playing");

    bgAudio.play().catch(() => {
      const notes = [261.63, 329.63, 392.0, 493.88, 523.25, 493.88, 392.0, 329.63];
      let idx = 0;
      playSoftPianoNote(notes[idx++]);
      chimeTimer = setInterval(() => {
        if (!isPlaying) return;
        playSoftPianoNote(notes[idx % notes.length]);
        idx++;
      }, 950);
    });
  }

  function stopAmbientMusic() {
    isPlaying = false;
    musicBtn.classList.remove("playing");
    bgAudio.pause();
    if (chimeTimer) {
      clearInterval(chimeTimer);
      chimeTimer = null;
    }
  }

  musicBtn.addEventListener("click", () => {
    if (isPlaying) {
      stopAmbientMusic();
    } else {
      startAmbientMusic();
    }
  });
});