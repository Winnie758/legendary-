(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var menuBtn = document.querySelector(".menu-toggle");
  var mobileDrawer = document.querySelector(".mobile-drawer");
  var navAnchors = document.querySelectorAll("[data-scroll-to]");

  function showToast(message) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = message;
    t.classList.add("is-show");
    window.clearTimeout(showToast._tid);
    showToast._tid = window.setTimeout(function () {
      t.classList.remove("is-show");
    }, 3200);
  }

  function scrollToId(id) {
    var el = document.getElementById(id);
    if (el) {
      var headerH = header ? header.offsetHeight : 0;
      var y = el.getBoundingClientRect().top + window.scrollY - headerH;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
    if (mobileDrawer) mobileDrawer.classList.remove("is-open");
  }

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", function () {
      mobileDrawer.classList.toggle("is-open");
      var open = mobileDrawer.classList.contains("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  navAnchors.forEach(function (btn) {
    btn.addEventListener("click", function () {
      scrollToId(btn.getAttribute("data-scroll-to"));
    });
  });

  document.querySelectorAll(".reveal").forEach(function (el) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-visible");
      return;
    }
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            obs.unobserve(e.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    obs.observe(el);
  });

  var contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      showToast("Thank you — your message was received. We'll respond within 24 hours.");
      contactForm.reset();
    });
  }

  var newsletterForm = document.getElementById("newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      showToast("Thanks for subscribing!");
      newsletterForm.reset();
    });
  }

  document.querySelectorAll('.hero-actions button[data-scroll-to="services"]').forEach(function (b) {
    b.addEventListener("click", function () {
      scrollToId("services");
    });
  });
  document.querySelectorAll('.hero-actions button[data-scroll-to="contact"]').forEach(function (b) {
    b.addEventListener("click", function () {
      scrollToId("contact");
    });
  });

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  document.querySelectorAll(".interactive-photo").forEach(function (btn) {
    function playBounce() {
      if (reduceMotion.matches) return;
      btn.classList.remove("is-bouncing");
      void btn.offsetWidth;
      btn.classList.add("is-bouncing");
    }

    btn.addEventListener("animationend", function (e) {
      if (e.animationName === "photo-bounce-wrap") {
        btn.classList.remove("is-bouncing");
      }
    });

    btn.addEventListener("click", function (e) {
      var url = btn.getAttribute("data-full-image");
      if (e.altKey && url) {
        window.open(url, "_blank", "noopener,noreferrer");
        return;
      }
      playBounce();
    });
  });
})();
