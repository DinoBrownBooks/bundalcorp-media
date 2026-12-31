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

  var successMessage =
    "You're on the list. Check your inbox to confirm, then your free BGHM story is on the way.";
  var retryMessage = "Something went wrong. Please try again.";

  function showStatus(form, state, message) {
    var status = form.querySelector(".form-status");
    if (!status) {
      return;
    }
    status.hidden = false;
    status.dataset.state = state;
    status.textContent = message;
  }

  window.ml_webform_success_50570923 = function () {
    document.querySelectorAll("form[data-newsletter]").forEach(function (form) {
      showStatus(form, "success", successMessage);
      form.querySelectorAll("input, button").forEach(function (field) {
        field.disabled = true;
      });
    });
  };

  document.querySelectorAll("form[data-newsletter]").forEach(function (form) {
    var observer = new MutationObserver(function () {
      var status = form.querySelector(".form-status");
      if (status && status.dataset.state === "success") {
        return;
      }
      if (status && status.dataset.state === "error" && status.textContent === retryMessage) {
        return;
      }
      var serverError = form.querySelector(".ml-server-error");
      if (serverError && serverError.textContent.trim()) {
        showStatus(form, "error", retryMessage);
        return;
      }
      if (form.querySelector(".ml-error")) {
        showStatus(form, "error", retryMessage);
      }
    });
    observer.observe(form, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class"],
    });
  });
})();
