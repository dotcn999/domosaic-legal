(function () {
  var KEY = "domosaic-lang";

  function preferred() {
    var saved = localStorage.getItem(KEY);
    if (saved === "en" || saved === "zh") return saved;
    var nav = (navigator.language || "en").toLowerCase();
    return nav.startsWith("zh") ? "zh" : "en";
  }

  function apply(lang) {
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    document.querySelectorAll("[data-lang]").forEach(function (el) {
      el.hidden = el.getAttribute("data-lang") !== lang;
    });
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      var is = btn.getAttribute("data-set-lang") === lang;
      btn.setAttribute("aria-pressed", is ? "true" : "false");
    });
    localStorage.setItem(KEY, lang);
  }

  document.addEventListener("DOMContentLoaded", function () {
    apply(preferred());
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        apply(btn.getAttribute("data-set-lang"));
      });
    });
  });
})();
