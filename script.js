/* =========================================================
   SRI DHANUSKA SJ — PORTFOLIO JAVASCRIPT
   ========================================================= */
/* =========================
   ELEMENTS
   ========================= */
const navbar = document.getElementById("navbar");
const backTop = document.getElementById("backTop");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const cursorGlow = document.querySelector(".cursor-glow");
/* =========================
   NAVBAR SCROLL EFFECT
   ========================= */
window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
  /* Show Back To Top */
  if (window.scrollY > 500) {
    backTop.classList.add("show");
  } else {
    backTop.classList.remove("show");
  }
});
/* =========================
   BACK TO TOP
   ========================= */
backTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
/* =========================
   MOBILE MENU
   ========================= */
menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
  /* Change menu icon */
  if (navMenu.classList.contains("open")) {
    menuToggle.innerHTML = "✕";
  } else {
    menuToggle.innerHTML = "☰";
  }
});
/* =========================
   CLOSE MOBILE MENU
   WHEN LINK IS CLICKED
   ========================= */
document
  .querySelectorAll("#navMenu a")
  .forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.innerHTML = "☰";
    });
  });
/* =========================
   SCROLL REVEAL ANIMATION
   ========================= */
/* =========================================================
   ADVANCED SCROLL REVEAL
   ========================================================= */
const revealElements =
  document.querySelectorAll(".reveal");
const revealObserver =
  new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }
        entry.target.classList.add(
          "visible"
        );
        /*
          Once revealed, stop observing.
          This prevents repeated animation
          when scrolling back and forth.
        */
        revealObserver.unobserve(
          entry.target
        );
      });
    },
    {
      threshold: 0.12,
      rootMargin:
        "0px 0px -70px 0px"
    }
  );
revealElements.forEach(
  (element, index) => {
    /*
      Very subtle stagger.
      Maximum delay is limited so
      the page never feels slow.
    */
    const delay =
      Math.min(
        index * 55,
        350
      );
    element.style.transitionDelay =
      `${delay}ms`;
    revealObserver.observe(
      element
    );
  }
);
/* =========================
   CURSOR GLOW
   ========================= */
document.addEventListener(
  "mousemove",
  (event) => {
    if (!cursorGlow) {
      return;
    }
    cursorGlow.style.left =
      `${event.clientX}px`;
    cursorGlow.style.top =
      `${event.clientY}px`;
  }
);
/* =========================
   ACTIVE NAVIGATION LINK
   ========================= */
const sections =
  document.querySelectorAll("section[id]");
const navLinks =
  document.querySelectorAll(
    "#navMenu a"
  );
window.addEventListener(
  "scroll",
  () => {
    let currentSection = "";
    sections.forEach((section) => {
      const sectionTop =
        section.offsetTop - 150;
      const sectionHeight =
        section.offsetHeight;
      if (
        window.scrollY >= sectionTop &&
        window.scrollY <
          sectionTop + sectionHeight
      ) {
        currentSection =
          section.getAttribute("id");
      }
    });
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (
        link.getAttribute("href") ===
        `#${currentSection}`
      ) {
        link.classList.add("active");
      }
    });
  }
);
/* =========================
   PROJECT CARD TILT EFFECT
   ========================= */
const projectCards =
  document.querySelectorAll(
    ".project-card"
  );
projectCards.forEach((card) => {
  card.addEventListener(
    "mousemove",
    (event) => {
      /*
        Disable tilt on small screens.
      */
      if (window.innerWidth < 800) {
        return;
      }
      const rect =
        card.getBoundingClientRect();
      const x =
        event.clientX - rect.left;
      const y =
        event.clientY - rect.top;
      const centerX =
        rect.width / 2;
      const centerY =
        rect.height / 2;
      const rotateX =
        ((y - centerY) / centerY) * -3;
      const rotateY =
        ((x - centerX) / centerX) * 3;
      card.style.transform =
        `perspective(800px)
         rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)
         translateY(-6px)`;
    }
  );
  card.addEventListener(
    "mouseleave",
    () => {
      card.style.transform =
        "";
    }
  );
});
/* =========================
   SKILL CARD HOVER
   ========================= */
const skillCards =
  document.querySelectorAll(
    ".skill-card"
  );
skillCards.forEach((card) => {
  card.addEventListener(
    "mouseenter",
    () => {
      card.style.setProperty(
        "--card-glow",
        "1"
      );
    }
  );
  card.addEventListener(
    "mouseleave",
    () => {
      card.style.setProperty(
        "--card-glow",
        "0"
      );
    }
  );
});
/* =========================================================
   PREMIUM HERO TEXT ROTATION
   ========================================================= */
const heroSubtitle =
  document.querySelector(".hero h1 strong");
if (heroSubtitle) {
  const phrases = [
    "Building ideas into code.",
    "Creating useful digital experiences.",
    "Learning. Building. Growing."
  ];
  let phraseIndex = 0;
  let isAnimating = false;
  function changeHeroText() {
    if (isAnimating) {
      return;
    }
    isAnimating = true;
    /* EXIT */
    heroSubtitle.classList.remove(
      "text-enter"
    );
    heroSubtitle.classList.add(
      "text-exit"
    );
    /*
      Wait for the exit animation
      before changing the text.
    */
    setTimeout(() => {
      phraseIndex =
        (phraseIndex + 1) %
        phrases.length;
      heroSubtitle.textContent =
        phrases[phraseIndex];
      /* Reset */
      heroSubtitle.classList.remove(
        "text-exit"
      );
      /*
        Force browser reflow.
        This allows the enter animation
        to restart cleanly.
      */
      void heroSubtitle.offsetWidth;
      /* ENTER */
      heroSubtitle.classList.add(
        "text-enter"
      );
      setTimeout(() => {
        heroSubtitle.classList.remove(
          "text-enter"
        );
        isAnimating = false;
      }, 850);
    }, 550);
  }
  /*
    Change every 4.5 seconds.
    Longer timing gives the visitor
    enough time to read the text.
  */
  setInterval(
    changeHeroText,
    4500
  );
}
/* =========================
   SMOOTH INTERNAL LINKS
   ========================= */
document
  .querySelectorAll(
    'a[href^="#"]'
  )
  .forEach((link) => {
    link.addEventListener(
      "click",
      (event) => {
        const targetId =
          link.getAttribute("href");
        const target =
          document.querySelector(
            targetId
          );
        if (!target) {
          return;
        }
        event.preventDefault();
        const navbarHeight =
          navbar.offsetHeight;
        const targetPosition =
          target.offsetTop -
          navbarHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: "smooth"
        });
      }
    );
  });
/* =========================
   ESCAPE KEY
   CLOSE MOBILE MENU
   ========================= */
document.addEventListener(
  "keydown",
  (event) => {
    if (event.key === "Escape") {
      navMenu.classList.remove("open");
      menuToggle.innerHTML = "☰";
    }
  }
);
/* =========================
   PAGE LOAD
   ========================= */
window.addEventListener(
  "load",
  () => {
    /*
      Trigger initial navbar state.
    */
    if (window.scrollY > 20) {
      navbar.classList.add(
        "scrolled"
      );
    }
    /*
      Add loaded class.
    */
    document.body.classList.add(
      "loaded"
    );
  }
);