
/* =========================================
   TAABISH KHAN — PORTFOLIO INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // 1. Loading screen
  const bootScreen = document.getElementById("bootScreen");

  if (bootScreen) {
    setTimeout(() => {
      bootScreen.style.display = "none";
    }, 3500);
  }

  // 2. Typing animation
  const typingElement = document.getElementById("typingText");

  if (typingElement) {
    const titles = [
      "Aspiring Cloud Engineer",
      "Cloud & DevOps Enthusiast",
      "Linux & Infrastructure Learner",
      "Automation Enthusiast"
    ];

    let titleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {
      const currentTitle = titles[titleIndex];

      if (deleting) {
        characterIndex--;
      } else {
        characterIndex++;
      }

      typingElement.textContent =
        currentTitle.substring(0, characterIndex);

      let delay = deleting ? 45 : 85;

      if (!deleting && characterIndex === currentTitle.length) {
        deleting = true;
        delay = 1600;
      } else if (deleting && characterIndex === 0) {
        deleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        delay = 450;
      }

      setTimeout(typeEffect, delay);
    }

    typeEffect();
  }

  // 3. Mobile navigation
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navigationLinks = document.querySelectorAll(".nav-link");

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

      const isOpen = navLinks.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

    navigationLinks.forEach(link => {

      link.addEventListener("click", () => {

        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");

      });

    });

  }

  // 4. Scroll reveal animations
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver((entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");
          observer.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

  }

  // 5. Active navigation highlighting
  const sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          const currentId = entry.target.id;

          navigationLinks.forEach(link => {

            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${currentId}`
            );

          });

        }

      });

    }, {
      rootMargin: "-35% 0px -55% 0px"
    });

    sections.forEach(section => {
      sectionObserver.observe(section);
    });

  }

  // 6. Ripple effect on buttons
  document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", event => {

      const rectangle = button.getBoundingClientRect();

      const ripple = document.createElement("span");

      ripple.classList.add("ripple");

      ripple.style.left =
        `${event.clientX - rectangle.left - 6}px`;

      ripple.style.top =
        `${event.clientY - rectangle.top - 6}px`;

      button.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 650);

    });

  });

  // 7. Animated network background
  const canvas = document.getElementById("networkCanvas");

  if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    const context = canvas.getContext("2d");

    let width;
    let height;
    let nodes = [];
    let animationFrame;

    function resizeCanvas() {

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const count = Math.min(
        Math.floor((width * height) / 22000),
        65
      );

      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35
      }));

    }

    function drawNetwork() {

      context.clearRect(0, 0, width, height);

      nodes.forEach((node, index) => {

        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        context.beginPath();
        context.arc(node.x, node.y, 2, 0, Math.PI * 2);
        context.fillStyle = "#31d9ee";
        context.fill();

        for (let j = index + 1; j < nodes.length; j++) {

          const other = nodes[j];

          const dx = node.x - other.x;
          const dy = node.y - other.y;

          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 135) {

            context.beginPath();

            context.moveTo(node.x, node.y);
            context.lineTo(other.x, other.y);

            context.strokeStyle =
              `rgba(49, 217, 238, ${0.13 * (1 - distance / 135)})`;

            context.lineWidth = 1;
            context.stroke();

          }

        }

      });

      animationFrame = requestAnimationFrame(drawNetwork);

    }

    resizeCanvas();
    drawNetwork();

    window.addEventListener("resize", resizeCanvas);

    document.addEventListener("visibilitychange", () => {

      if (document.hidden) {
        cancelAnimationFrame(animationFrame);
      } else {
        cancelAnimationFrame(animationFrame);
        drawNetwork();
      }

    });

  }

  // 8. Current year in footer
  const yearElement = document.getElementById("currentYear");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

});
