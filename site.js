(function () {
  var toggle = document.getElementById("mobile-menu-toggle");
  var drawer = document.getElementById("mobile-nav-drawer");

  if (toggle && drawer) {
    toggle.addEventListener("click", function () {
      var isHidden = drawer.hasAttribute("hidden");
      drawer.toggleAttribute("hidden", !isHidden);
      toggle.setAttribute("aria-expanded", isHidden ? "true" : "false");
    });
  }

  var filterButtons = document.querySelectorAll(".menu-filter-btn");
  var sections = document.querySelectorAll(".menu-section");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.getAttribute("data-filter");

      filterButtons.forEach(function (candidate) {
        candidate.classList.toggle("is-active", candidate === button);
      });

      sections.forEach(function (section) {
        var matches =
          filter === "all" || section.getAttribute("data-category") === filter;
        section.toggleAttribute("hidden", !matches);
      });
    });
  });
})();
