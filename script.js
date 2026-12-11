/* Minimal interactions: mobile nav only. */
(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () { setOpen(false); });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setOpen(false);
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 760) setOpen(false);
  });
})();

/* Booking link for the free intro call.
   BOOKING_URL: paste the scheduler link (for example a Calendly page) between the quotes.
   Leave it empty ("") and every booking button falls back to the contact form (#contact). */
(function () {
  var BOOKING_URL = "";
  var url = BOOKING_URL.trim();
  if (!/^https?:\/\//i.test(url)) return;
  document.querySelectorAll("[data-booking]").forEach(function (link) {
    link.setAttribute("href", url);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener");
  });
  document.querySelectorAll("[data-booking-box]").forEach(function (box) {
    box.hidden = false;
  });
})();
