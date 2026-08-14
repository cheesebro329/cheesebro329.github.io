(function () {
  "use strict";

  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  var domesticDetails = document.querySelector(".domestic-details");

  function openDomesticFragment() {
    var id = window.location.hash.slice(1);
    if (!id || id.indexOf("pub-k") !== 0 || !domesticDetails) return;

    domesticDetails.open = true;
    window.requestAnimationFrame(function () {
      var target = document.getElementById(id);
      if (target) target.scrollIntoView({ block: "start" });
    });
  }

  openDomesticFragment();
  window.addEventListener("hashchange", openDomesticFragment);

  if (!("IntersectionObserver" in window)) return;

  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.site-nav a[href^="#"]')
  );
  var sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          var active = link.getAttribute("href") === "#" + entry.target.id;
          if (active) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
})();
