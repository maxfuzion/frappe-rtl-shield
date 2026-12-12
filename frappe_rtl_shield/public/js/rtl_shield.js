(function () {
  "use strict";

  const RTL_LANGS = new Set(["ar", "ur", "fa", "ps", "sd", "he"]);

  function detectLang() {
    if (window.frappe && frappe.boot && frappe.boot.lang) {
      return String(frappe.boot.lang).toLowerCase().split("-")[0].split("_")[0];
    }
    return String(document.documentElement.lang || "en").toLowerCase().split("-")[0];
  }

  function applyRtlShield(customConfig) {
    const root = document.documentElement;
    const lang = detectLang();
    const isRtl = RTL_LANGS.has(lang) || root.getAttribute("dir") === "rtl";
    const cfg = customConfig || (window.frappe && frappe.boot && frappe.boot.rtl_shield) || {
      enabled: 1,
      enable_grid_hygiene: 1,
      enable_ltr_isolation: 1,
      enable_nav_mirroring: 1,
      enable_print_guard: 1,
      enable_label_collision_guard: 1,
    };

    if (!isRtl || !Number(cfg.enabled)) {
      root.removeAttribute("data-mf-rtl-shield");
      root.removeAttribute("data-mf-rtl-grid");
      root.removeAttribute("data-mf-rtl-ltr-fields");
      root.removeAttribute("data-mf-rtl-nav");
      root.removeAttribute("data-mf-rtl-print");
      root.removeAttribute("data-mf-rtl-labels");
      return;
    }

    root.setAttribute("data-mf-rtl-shield", "1");
    root.setAttribute("data-mf-rtl-grid", Number(cfg.enable_grid_hygiene) ? "1" : "0");
    root.setAttribute("data-mf-rtl-ltr-fields", Number(cfg.enable_ltr_isolation) ? "1" : "0");
    root.setAttribute("data-mf-rtl-nav", Number(cfg.enable_nav_mirroring) ? "1" : "0");
    root.setAttribute("data-mf-rtl-print", Number(cfg.enable_print_guard) ? "1" : "0");
    root.setAttribute("data-mf-rtl-labels", Number(cfg.enable_label_collision_guard) ? "1" : "0");
  }

  window.mfApplyRtlShield = applyRtlShield;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      applyRtlShield();
    });
  } else {
    applyRtlShield();
  }
})();
