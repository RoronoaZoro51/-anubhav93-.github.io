/* Portfolio interactions: vanilla JavaScript */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Loading screen ---------- */
  window.addEventListener("load", function () {
    setTimeout(function () { document.getElementById("loader").classList.add("hide"); }, 400);
  });

  /* ---------- Mobile navigation ---------- */
  var toggle = document.getElementById("nav-toggle");
  var links = document.getElementById("nav-links");

  function setMenu(open) {
    links.classList.toggle("open", open);
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", function () { setMenu(!links.classList.contains("open")); });
  links.addEventListener("click", function (e) { if (e.target.tagName === "A") setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  /* ---------- Navbar style, back-to-top ---------- */
  var navbar = document.getElementById("navbar");
  var topBtn = document.getElementById("back-to-top");
  window.addEventListener("scroll", function () {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
    topBtn.classList.toggle("show", window.scrollY > 500);
  }, { passive: true });
  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* ---------- Typing animation ---------- */
  var words = ["Student", "Learner", "Aspiring Developer"];
  var typingEl = document.getElementById("typing");
  var w = 0, c = 0, deleting = false;

  function type() {
    var word = words[w];
    c += deleting ? -1 : 1;
    typingEl.textContent = word.slice(0, c);
    var delay = deleting ? 45 : 90;
    if (!deleting && c === word.length) { deleting = true; delay = 1400; }
    else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 400; }
    setTimeout(type, delay);
  }
  if (reduceMotion) { typingEl.textContent = words[0]; } else { type(); }

  /* ---------- Scroll reveal (Intersection Observer) ---------- */
  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("visible"); revealObs.unobserve(entry.target); }
      });
    }, { threshold: 0.15 });
    revealItems.forEach(function (el) { revealObs.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Active section highlighting ---------- */
  var sections = document.querySelectorAll("main section[id]");
  var navLinks = document.querySelectorAll("#nav-links a");
  var sectionObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        navLinks.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(function (s) { sectionObs.observe(s); });

  /* ---------- Placeholder links ---------- */
  document.querySelectorAll("[data-placeholder]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      alert("This link is a placeholder. Add the real URL in index.html.");
    });
  });

  /* ---------- Contact form validation ---------- */
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");

  function setError(id, msg) {
    document.getElementById(id + "-error").textContent = msg;
    document.getElementById(id).classList.toggle("invalid", !!msg);
    return !msg;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var message = form.message.value.trim();

    var okName = setError("name", name.length < 2 ? "Enter your name (at least 2 characters)." : "");
    var okEmail = setError("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter a valid email address.");
    var okMsg = setError("message", message.length < 10 ? "Message must be at least 10 characters." : "");

    if (okName && okEmail && okMsg) {
      status.className = "ok";
      status.textContent = "Form is valid. Email sending is not connected yet, so nothing was sent.";
      form.reset();
    } else {
      status.className = "bad";
      status.textContent = "Fix the highlighted fields and try again.";
    }
  });

  /* ---------- Subtle background particles ---------- */
  var canvas = document.getElementById("bg-canvas");
  var ctx = canvas.getContext("2d");
  var dots = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    var count = Math.min(45, Math.floor(canvas.width / 30));
    dots = [];
    for (var i = 0; i < count; i++) {
      dots.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3, r: Math.random() * 1.6 + 0.6 });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    dots.forEach(function (d, i) {
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
      if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
      ctx.fillStyle = "rgba(34, 211, 238, 0.6)";
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
      for (var j = i + 1; j < dots.length; j++) {
        var dx = d.x - dots[j].x, dy = d.y - dots[j].y, dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.strokeStyle = "rgba(139, 92, 246," + (0.25 * (1 - dist / 120)) + ")";
          ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(dots[j].x, dots[j].y); ctx.stroke();
        }
      }
    });
    if (!reduceMotion) requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
})();
