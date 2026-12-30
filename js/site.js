(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  document.querySelectorAll('a[href="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
    });
  });

  document.querySelectorAll("form[data-newsletter]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      var action = (form.getAttribute("action") || "").trim();
      var placeholder =
        !action ||
        action === "#" ||
        action.indexOf("TODO") !== -1 ||
        action.indexOf("example.com") !== -1;

      if (!placeholder) {
        return;
      }

      event.preventDefault();
      var status = form.querySelector(".form-status");
      if (status) {
        status.hidden = false;
        status.dataset.state = "todo";
        status.textContent =
          "TODO: newsletter endpoint is not connected yet. Swap the form action for MailerLite or Kit before launch.";
      }
    });
  });
})();
