document.addEventListener("DOMContentLoaded", () => {
  // 1. Build Calendar Grid & Hand-Drawn Circle Animation
  const calMonthName = document.getElementById("calMonthName");
  const calYearNum = document.getElementById("calYearNum");
  const calGrid = document.getElementById("calendarDaysGrid");
  const { year, monthIndex, monthName, highlightDay } = WEDDING_CONFIG.calendar;

  if (calMonthName) calMonthName.textContent = monthName;
  if (calYearNum) calYearNum.textContent = year;

  if (calGrid) {
    // Convert Sunday=0..Saturday=6 into Monday-first index (0=Mon..6=Sun)
    const firstDayRaw = new Date(year, monthIndex, 1).getDay();
    const startOffset = firstDayRaw;
    const totalDays = new Date(year, monthIndex + 1, 0).getDate();

    for (let i = 0; i < startOffset; i++) {
      const emptyCell = document.createElement("div");
      emptyCell.className = "cal-day empty";
      calGrid.appendChild(emptyCell);
    }

    for (let day = 1; day <= totalDays; day++) {
      const cell = document.createElement("div");
      cell.className = "cal-day";
      cell.textContent = day;

      if (day === highlightDay) {
        cell.classList.add("is-wedding-day");
        cell.innerHTML = `
          <span>${day}</span>
          <svg class="hand-circle-svg" viewBox="0 0 44 44">
            <circle cx="22" cy="22" r="18" />
          </svg>
        `;
      }
      calGrid.appendChild(cell);
    }
  }

  // Trigger hand-drawn circle when calendar scrolls into view
  const calCard = document.querySelector(".calendar-burgundy-card");
  if (calCard) {
    const calObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            calCard.classList.add("in-view");
          }
        });
      },
      { threshold: 0.35 }
    );
    calObserver.observe(calCard);
  }

  // 2. Live Real-Time Countdown Timer
  const targetTimestamp = new Date(WEDDING_CONFIG.weddingDateISO).getTime();
  const elDays = document.getElementById("cdDays");
  const elHours = document.getElementById("cdHours");
  const elMinutes = document.getElementById("cdMinutes");
  const elSeconds = document.getElementById("cdSeconds");

  function updateCountdown() {
    const now = Date.now();
    const diff = Math.max(0, targetTimestamp - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    if (elDays) elDays.textContent = String(days).padStart(2, "0");
    if (elHours) elHours.textContent = String(hours).padStart(2, "0");
    if (elMinutes) elMinutes.textContent = String(minutes).padStart(2, "0");
    if (elSeconds) elSeconds.textContent = String(seconds).padStart(2, "0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 3. Render Winding Timeline Events ("THE DAY")
  const timelineList = document.getElementById("timelineEventsList");
  const iconSVGs = {
    drinks: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M8 21h8M12 15v6M7 3h10l-1 7a4 4 0 0 1-8 0L7 3z"/></svg>`,
    rings: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="9.5" cy="13" r="5"/><circle cx="14.5" cy="13" r="5"/><path d="M13 6l1.5-2L16 6l-1.5 1.5z"/></svg>`,
    camera: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="7" width="18" height="12" rx="2"/><circle cx="12" cy="13" r="3"/><path d="M8 7l1.5-2h5L16 7"/></svg>`,
    dinner: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="6"/><path d="M4 5v14M20 5v6a2 2 0 0 1-2 2v6"/></svg>`,
    cake: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 19h16M6 19v-5h12v5M8 14v-4h8v4M12 6v4"/></svg>`,
    shuttle: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="4" y="5" width="16" height="12" rx="2"/><path d="M4 11h16M8 17v2M16 17v2"/></svg>`
  };

  if (timelineList) {
    WEDDING_CONFIG.timelineEvents.forEach((ev, index) => {
      const alignClass = index % 2 === 0 ? "align-left" : "align-right";
      const item = document.createElement("div");
      item.className = `timeline-item ${alignClass}`;
      item.innerHTML = `
        <div class="timeline-text">
          <p class="timeline-time">${ev.time}</p>
          <p class="timeline-title">${ev.title}</p>
          <p class="timeline-sub">${ev.subtitle}</p>
        </div>
        <div class="timeline-badge">
          ${iconSVGs[ev.icon] || iconSVGs.rings}
        </div>
      `;
      timelineList.appendChild(item);
    });
  }

  // Scroll-Linked Winding S-Curve Path Progress & Event Activation
  const timelineWrapper = document.getElementById("timelineWrapper");
  const progressPath = document.getElementById("timelineTrackProgress");

  if (timelineWrapper && progressPath) {
    const pathLength = progressPath.getTotalLength();
    progressPath.style.strokeDasharray = pathLength;
    progressPath.style.strokeDashoffset = pathLength;

    function updateTimelineScroll() {
      const rect = timelineWrapper.getBoundingClientRect();
      const windowH = window.innerHeight;
      const start = windowH * 0.78;
      const totalScrollable = rect.height + windowH * 0.25;
      const scrolled = start - rect.top;
      const ratio = Math.min(1, Math.max(0, scrolled / totalScrollable));

      progressPath.style.strokeDashoffset = pathLength * (1 - ratio);

      const items = timelineWrapper.querySelectorAll(".timeline-item");
      items.forEach((item, idx) => {
        const threshold = (idx + 0.3) / items.length;
        if (ratio >= threshold * 0.85) {
          item.classList.add("is-active");
        }
      });
    }

    window.addEventListener("scroll", updateTimelineScroll, { passive: true });
    updateTimelineScroll();
  }

  // 4. Downloadable .ICS Calendar Event Generator
  window.downloadWeddingICS = function () {
    const title = `${WEDDING_CONFIG.partner1} & ${WEDDING_CONFIG.partner2} Wedding`;
    const location = `${WEDDING_CONFIG.venueName}, ${WEDDING_CONFIG.venueAddress}`;
    const startClean = WEDDING_CONFIG.weddingDateISO.replace(/[-:]/g, "");
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Luxury Wedding Invitation//EN",
      "BEGIN:VEVENT",
      `DTSTART:${startClean}`,
      `SUMMARY:${title}`,
      `LOCATION:${location}`,
      "DESCRIPTION:We look forward to celebrating with you!",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "wedding-invitation.ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  document.querySelectorAll(".add-calendar-trigger").forEach((btn) => {
    btn.addEventListener("click", window.downloadWeddingICS);
  });
});