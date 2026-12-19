(() => {
  "use strict";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = document.getElementById("nav");
  const menu = document.getElementById("navLinks");
  const toggle = document.getElementById("navToggle");
  const toTop = document.getElementById("toTop");
  const sections = [...document.querySelectorAll("main section[id]")];
  const navAnchors = [...document.querySelectorAll('.nav__links a[href^="#"]')];

  function closeMenu() { menu?.classList.remove("is-open"); toggle?.classList.remove("is-open"); toggle?.setAttribute("aria-expanded", "false"); }
  toggle?.addEventListener("click", () => { const open = menu.classList.toggle("is-open"); toggle.classList.toggle("is-open", open); toggle.setAttribute("aria-expanded", String(open)); });
  menu?.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });

  function onScroll() {
    nav?.classList.toggle("is-scrolled", window.scrollY > 40);
    toTop?.classList.toggle("is-visible", window.scrollY > 600);
    const marker = window.scrollY + window.innerHeight * .35;
    let current = ""; sections.forEach(s => { if (s.offsetTop <= marker) current = s.id; });
    navAnchors.forEach(a => { const active = a.getAttribute("href") === `#${current}`; a.classList.toggle("is-active", active); if (active) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current"); });
  }
  window.addEventListener("scroll", onScroll, { passive:true }); onScroll();
  toTop?.addEventListener("click", () => window.scrollTo({ top:0, behavior:reducedMotion ? "auto" : "smooth" }));

  const reveals = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) reveals.forEach(el => el.classList.add("is-visible"));
  else { const observer = new IntersectionObserver((entries, obs) => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); obs.unobserve(entry.target); } }), { threshold:.12 }); reveals.forEach(el => observer.observe(el)); }

  const counters = document.querySelectorAll(".stat__num[data-count]");
  function finalCount(el) { el.textContent = Number(el.dataset.count || 0).toLocaleString("en-IN"); }
  function countUp(el) { const target = Number(el.dataset.count || 0); if (reducedMotion || !Number.isFinite(target)) return finalCount(el); const start = performance.now(), duration = 1300; function tick(now) { const p = Math.min((now-start)/duration,1), eased = 1-Math.pow(1-p,3); el.textContent = Math.floor(target*eased).toLocaleString("en-IN"); if (p<1) requestAnimationFrame(tick); else finalCount(el); } requestAnimationFrame(tick); }
  if ("IntersectionObserver" in window && !reducedMotion) { const observer = new IntersectionObserver((entries,obs) => entries.forEach(e => { if(e.isIntersecting){ countUp(e.target); obs.unobserve(e.target); } }), { threshold:.5 }); counters.forEach(el => observer.observe(el)); } else counters.forEach(finalCount);

  const form = document.getElementById("contactForm"), note = document.getElementById("formNote");
  form?.addEventListener("submit", event => {
    event.preventDefault(); if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim(), email = String(data.get("email") || "").trim(), subject = String(data.get("subject") || "").trim(), message = String(data.get("message") || "").trim();
    if (![name,email,subject,message].every(Boolean)) { if(note) note.textContent = "Please complete all fields."; return; }
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    if(note) note.textContent = "Your email application should open. Review the enquiry and press Send in that application.";
    window.location.href = `mailto:rsstechlab1406@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
  const year = document.getElementById("year"); if(year) year.textContent = new Date().getFullYear();
})();
