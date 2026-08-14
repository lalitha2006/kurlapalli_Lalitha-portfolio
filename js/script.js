/*
script.js
General site interactions: loader, navbar, reveal animations,
project tabs, contact form, and mobile menu.
*/

document.addEventListener("DOMContentLoaded", () => {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ---------------- LOADER ---------------- */
  const loader = document.getElementById("loader");

  window.addEventListener("load", () => {
    setTimeout(() => {
      if (loader) loader.classList.add("done");
    }, 500);
  });

  setTimeout(() => {
    if (loader) loader.classList.add("done");
  }, 2200);


  /* ---------------- NAVBAR SCROLL STATE ---------------- */
  const navbar = document.getElementById("navbar");

  function onScroll() {
    if (!navbar) return;

    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  onScroll();

  window.addEventListener("scroll", onScroll, {
    passive: true
  });


  /* ---------------- MOBILE MENU ---------------- */
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");

  if (hamburger && mobileMenu) {

    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("open");
      mobileMenu.classList.toggle("open");
    });

    document.querySelectorAll(".mobile-link").forEach((link) => {

      link.addEventListener("click", () => {
        hamburger.classList.remove("open");
        mobileMenu.classList.remove("open");
      });

    });
  }


  /* ---------------- ACTIVE NAV LINK ON SCROLL ---------------- */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function setActiveLink() {

    if (!sections.length || !navLinks.length) {
      return;
    }

    let current = sections[0].id;

    const offset = window.innerHeight * 0.35;

    sections.forEach((section) => {

      const rect = section.getBoundingClientRect();

      if (rect.top <= offset) {
        current = section.id;
      }

    });

    navLinks.forEach((link) => {

      link.classList.toggle(
        "active",
        link.dataset.section === current
      );

    });
  }

  setActiveLink();

  window.addEventListener("scroll", setActiveLink, {
    passive: true
  });


  /* ---------------- SMOOTH SCROLL ---------------- */
  document
    .querySelectorAll('a[href^="#"]')
    .forEach((anchor) => {

      anchor.addEventListener("click", (e) => {

        const targetId = anchor.getAttribute("href");

        const target = document.querySelector(targetId);

        if (!target) {
          return;
        }

        e.preventDefault();

        const y =
          target.getBoundingClientRect().top +
          window.pageYOffset -
          70;

        window.scrollTo({
          top: y,
          behavior: reducedMotion
            ? "auto"
            : "smooth"
        });

      });

    });


  /*
   * CUSTOM CURSOR
   *
   * Removed intentionally.
   *
   * We are keeping the portfolio clean and
   * avoiding the cursor/ring overlapping the
   * hero content and buttons.
   */


  /*
   * MAGNETIC BUTTONS
   *
   * Removed intentionally.
   *
   * Buttons now use the normal CSS hover effect.
   */


  /* ---------------- SCROLL REVEAL ---------------- */
  const revealElements =
    document.querySelectorAll(
      ".reveal, .reveal-line"
    );

  if ("IntersectionObserver" in window) {

    const revealObserver =
      new IntersectionObserver(
        (entries) => {

          entries.forEach((entry) => {

            if (!entry.isIntersecting) {
              return;
            }

            const element = entry.target;

            let delay = 0;

            if (
              element.classList.contains(
                "reveal-line"
              )
            ) {

              delay =
                Array.from(
                  element.parentElement.children
                ).indexOf(element) * 90;

            }

            setTimeout(() => {

              element.classList.add("in");

            }, reducedMotion ? 0 : delay);

            revealObserver.unobserve(element);

          });

        },
        {
          threshold: 0.15
        }
      );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach((element) => {
      element.classList.add("in");
    });

  }


  /* ---------------- PROJECT SHOWCASE TABS ---------------- */
  const tabs =
    document.querySelectorAll(".project-tab");

  const panels =
    document.querySelectorAll(".project-panel");

  const canvases =
    document.querySelectorAll(".project-canvas");

  tabs.forEach((tab) => {

    tab.addEventListener("click", () => {

      const index = tab.dataset.project;

      tabs.forEach((item) => {
        item.classList.remove("active");
      });

      tab.classList.add("active");


      panels.forEach((panel) => {

        panel.classList.toggle(
          "active",
          panel.dataset.panel === index
        );

      });


      canvases.forEach((canvas) => {

        canvas.classList.toggle(
          "active",
          canvas.id ===
            "projectCanvas" + index
        );

      });

    });

  });


  /* ---------------- CONTACT FORM ---------------- */
  const form =
    document.getElementById("contactForm");

  const status =
    document.getElementById("formStatus");

  if (form && status) {

    form.addEventListener(
      "submit",
      async (e) => {

        e.preventDefault();

        status.textContent = "Sending...";

        const formData =
          new FormData(form);

        try {

          const response =
            await fetch(
              form.action,
              {
                method: "POST",
                body: formData
              }
            );

          if (response.ok) {

            status.textContent =
              "Message sent successfully. Thank you for reaching out!";

            form.reset();

          } else {

            status.textContent =
              "Something went wrong. Please email me directly instead.";

          }

        } catch (error) {

          status.textContent =
            "Thanks! This form will be connected soon — feel free to email me directly.";

        }

      }
    );

  }


  /* ---------------- HERO GLOW PARALLAX ---------------- */
  if (
    !reducedMotion &&
    window.matchMedia("(min-width: 900px)").matches
  ) {

    const glow1 =
      document.querySelector(".glow-1");

    const glow2 =
      document.querySelector(".glow-2");


    window.addEventListener(
      "mousemove",
      (e) => {

        const x =
          (e.clientX / window.innerWidth - 0.5) *
          30;

        const y =
          (e.clientY / window.innerHeight - 0.5) *
          30;


        if (glow1) {

          glow1.style.transform =
            `translate(${x}px, ${y}px)`;

        }


        if (glow2) {

          glow2.style.transform =
            `translate(${-x}px, ${-y}px)`;

        }

      }
    );

  }

});