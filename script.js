(function () {
  "use strict";

  /**
   * Preloader
   */
  window.addEventListener("load", function () {
    var preloader = document.getElementById("preloader");
    if (preloader) {
      preloader.classList.add("hidden");
      setTimeout(function () {
        preloader.remove();
      }, 700);
    }
  });

  /**
   * Mobile nav toggle
   */
  var navToggle = document.getElementById("navToggle");
  var navmenu = document.getElementById("navmenu");

  function closeMenu() {
    navToggle.classList.remove("open");
    navmenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && navmenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = navmenu.classList.toggle("open");
      navToggle.classList.toggle("open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navmenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
  }

  /**
   * Active nav link on scroll + smooth handled by CSS scroll-behavior
   */
  var navLinks = document.querySelectorAll("#navmenu a");
  var sections = Array.from(navLinks)
    .map(function (link) {
      var id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function setActiveLink() {
    var scrollPos = window.scrollY + 120;
    sections.forEach(function (section) {
      var link = document.querySelector('#navmenu a[href="#' + section.id + '"]');
      if (!link) return;
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        navLinks.forEach(function (l) { l.classList.remove("active"); });
        link.classList.add("active");
      }
    });
  }
  window.addEventListener("scroll", setActiveLink);

  /**
   * Scroll-reveal animations (replaces AOS)
   */
  var animatedEls = document.querySelectorAll("[data-animate]");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            var delay = el.getAttribute("data-delay");
            if (delay) {
              el.style.transitionDelay = delay + "ms";
            }
            el.classList.add("in-view");
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.15 }
    );
    animatedEls.forEach(function (el) { observer.observe(el); });
  } else {
    animatedEls.forEach(function (el) { el.classList.add("in-view"); });
  }

  /**
   * Typed text effect (replaces Typed.js)
   */
  var typedEl = document.getElementById("typed");
  if (typedEl) {
    var phrases = ["Programmer", "Basis Data", "Desain dan Algoritma"];
    var phraseIndex = 0;
    var charIndex = 0;
    var deleting = false;

    function typeLoop() {
      var current = phrases[phraseIndex];

      if (!deleting) {
        charIndex++;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(typeLoop, 1500);
          return;
        }
      } else {
        charIndex--;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
      }

      setTimeout(typeLoop, deleting ? 40 : 90);
    }

    typeLoop();
  }

  /**
   * Skills progress bars — animate width when in view
   */
  var progressBars = document.querySelectorAll(".progress-bar");
  if (progressBars.length && "IntersectionObserver" in window) {
    var barObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var bar = entry.target;
            bar.style.width = bar.getAttribute("data-width") + "%";
            barObserver.unobserve(bar);
          }
        });
      },
      { threshold: 0.5 }
    );
    progressBars.forEach(function (bar) { barObserver.observe(bar); });
  }

  /**
   * Stats counters (replaces PureCounter)
   */
  var counters = document.querySelectorAll(".counter");
  if (counters.length && "IntersectionObserver" in window) {
    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            var target = parseInt(el.getAttribute("data-target"), 10) || 0;
            var duration = 1200;
            var startTime = null;

            function step(timestamp) {
              if (!startTime) startTime = timestamp;
              var progress = Math.min((timestamp - startTime) / duration, 1);
              el.textContent = Math.floor(progress * target);
              if (progress < 1) {
                requestAnimationFrame(step);
              } else {
                el.textContent = target;
              }
            }
            requestAnimationFrame(step);
            counterObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (el) { counterObserver.observe(el); });
  }

  /**
   * Portfolio lightbox (replaces GLightbox)
   */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxClose = document.querySelector(".lightbox-close");

  document.querySelectorAll("[data-lightbox]").forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      lightboxImg.src = link.getAttribute("href");
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });

  /**
   * Scroll top button
   */
  var scrollTopBtn = document.getElementById("scroll-top");
  function toggleScrollTop() {
    if (!scrollTopBtn) return;
    if (window.scrollY > 100) {
      scrollTopBtn.classList.add("active");
    } else {
      scrollTopBtn.classList.remove("active");
    }
  }
  window.addEventListener("scroll", toggleScrollTop);
  toggleScrollTop();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /**
   * Contact form (replaces php-email-form validate.js)
   */
  var form = document.getElementById("contactForm");
  if (form) {
    var loadingEl = form.querySelector(".loading");
    var errorEl = form.querySelector(".error-message");
    var sentEl = form.querySelector(".sent-message");

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      loadingEl.style.display = "block";
      errorEl.style.display = "none";
      sentEl.style.display = "none";

      var formData = new FormData(form);

      fetch(form.getAttribute("action"), {
        method: "POST",
        body: formData,
        headers: { "X-Requested-With": "XMLHttpRequest" }
      })
        .then(function (response) {
          if (!response.ok) throw new Error("Form submission failed (" + response.status + ")");
          return response.text();
        })
        .then(function () {
          loadingEl.style.display = "none";
          sentEl.style.display = "block";
          form.reset();
        })
        .catch(function (err) {
          loadingEl.style.display = "none";
          errorEl.style.display = "block";
          errorEl.textContent = "Terjadi kesalahan saat mengirim pesan. Silakan coba lagi nanti.";
        });
    });
  }
})();
