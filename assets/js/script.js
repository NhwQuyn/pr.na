document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => document.querySelectorAll(selector);

  // Page loader
  window.addEventListener("load", () => {
    setTimeout(() => $("#pageLoader")?.classList.add("hidden"), 350);
  });

  // Current year
  $("#currentYear").textContent = new Date().getFullYear();

  // Mobile navigation
  const menuToggle = $("#menuToggle");
  const mobileNav = $("#mobileNav");

  menuToggle.addEventListener("click", () => {
    mobileNav.classList.toggle("open");
  });

  $$("#mobileNav a").forEach(link => {
    link.addEventListener("click", () => mobileNav.classList.remove("open"));
  });

  // Theme
  const themeToggle = $("#themeToggle");
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.innerHTML = '<i class="fa-regular fa-moon"></i>';
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const isLight = document.body.classList.contains("light-theme");

    localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
    themeToggle.innerHTML = isLight
      ? '<i class="fa-regular fa-moon"></i>'
      : '<i class="fa-regular fa-sun"></i>';
  });

  // Search panel
  const searchPanel = $("#searchPanel");
  $("#searchToggle").addEventListener("click", () => {
    searchPanel.classList.toggle("open");
    if (searchPanel.classList.contains("open")) $("#siteSearch").focus();
  });
  $("#closeSearch").addEventListener("click", () => searchPanel.classList.remove("open"));

  $("#siteSearch").addEventListener("keydown", event => {
    if (event.key === "Enter") {
      const term = event.target.value.trim().toLowerCase();
      if (!term) return;

      const sections = [...$$("main section")];
      const match = sections.find(section =>
        section.innerText.toLowerCase().includes(term)
      );

      if (match) {
        match.scrollIntoView({ behavior: "smooth" });
        searchPanel.classList.remove("open");
      } else {
        showToast("Không tìm thấy nội dung phù hợp.");
      }
    }
  });

  // Reveal animation
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  $$(".reveal").forEach(element => revealObserver.observe(element));

  // Active navigation
  const sections = $$("main section[id]");
  const navLinks = $$(".desktop-nav .nav-link");

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  sections.forEach(section => sectionObserver.observe(section));

  // Toast
  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
  }

  // Music settings
  const musicModal = $("#musicModal");
  const audio = $("#audioPlayer");
  const playPause = $("#playPause");
  const trackName = $("#trackName");
  const trackStatus = $("#trackStatus");
  const trackButtons = $$(".track");

  const tracks = [
    { name: "Track 01", src: "https://files.catbox.moe/bfah0b.mp3" },
    { name: "Track 02", src: "https://files.catbox.moe/67sb4b.mp3" }
  ];

  let currentTrack = 0;

  function openMusicSettings() {
    musicModal.classList.add("open");
    musicModal.setAttribute("aria-hidden", "false");
  }

  function closeMusicSettings() {
    musicModal.classList.remove("open");
    musicModal.setAttribute("aria-hidden", "true");
  }

  $("#settingsToggle").addEventListener("click", openMusicSettings);
  $("#closeMusic").addEventListener("click", closeMusicSettings);

  musicModal.addEventListener("click", event => {
    if (event.target === musicModal) closeMusicSettings();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMusicSettings();
      searchPanel.classList.remove("open");
    }
  });

  function loadTrack(index, autoplay = false) {
    currentTrack = (index + tracks.length) % tracks.length;
    audio.src = tracks[currentTrack].src;
    trackName.textContent = tracks[currentTrack].name;

    trackButtons.forEach((button, i) => {
      button.classList.toggle("active", i === currentTrack);
    });

    if (autoplay) playAudio();
    else {
      audio.pause();
      playPause.innerHTML = '<i class="fa-solid fa-play"></i>';
      trackStatus.textContent = "Đang tạm dừng";
    }
  }

  async function playAudio() {
    try {
      if (!audio.src) loadTrack(currentTrack);
      await audio.play();
      playPause.innerHTML = '<i class="fa-solid fa-pause"></i>';
      trackStatus.textContent = "Đang phát";
    } catch (error) {
      trackStatus.textContent = "Không thể phát. Hãy thử lại.";
      showToast("Không thể phát nhạc. Kiểm tra đường dẫn hoặc kết nối.");
    }
  }

  playPause.addEventListener("click", () => {
    if (audio.paused) playAudio();
    else {
      audio.pause();
      playPause.innerHTML = '<i class="fa-solid fa-play"></i>';
      trackStatus.textContent = "Đang tạm dừng";
    }
  });

  trackButtons.forEach(button => {
    button.addEventListener("click", () => {
      loadTrack(Number(button.dataset.track), true);
    });
  });

  $("#previousTrack").addEventListener("click", () => {
    loadTrack(currentTrack - 1, true);
  });

  $("#nextTrack").addEventListener("click", () => {
    loadTrack(currentTrack + 1, true);
  });

  $("#volumeControl").addEventListener("input", event => {
    audio.volume = Number(event.target.value);
  });

  audio.volume = 0.7;

  audio.addEventListener("ended", () => {
    loadTrack(currentTrack + 1, true);
  });

  audio.addEventListener("error", () => {
    trackStatus.textContent = "Không tải được tệp âm thanh";
  });

  loadTrack(0);
});