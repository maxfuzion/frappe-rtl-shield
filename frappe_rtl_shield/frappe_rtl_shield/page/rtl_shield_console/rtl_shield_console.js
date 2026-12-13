frappe.pages["rtl-shield-console"].on_page_load = function (wrapper) {
  const page = frappe.ui.make_app_page({
    parent: wrapper,
    title: __("RTL Shield Console"),
    single_column: true,
  });

  const $container = $('<div class="mf-rtl-console"></div>').appendTo(page.body);
  let state = null;
  let previewLang = "ur";

  const LAYERS = [
    { key: "enabled", title: "Master RTL Shield Switch", desc: "Activates automatically for Urdu (ur), Arabic (ar), and RTL sessions only." },
    { key: "enable_grid_hygiene", title: "Desk Grid & Form Alignment", desc: "Fixes child table headers, Awesomplete dropdowns, and select carets." },
    { key: "enable_ltr_isolation", title: "LTR Technical Field Isolation", desc: "Keeps phone numbers, emails, IBANs, invoice codes, and amounts legible." },
    { key: "enable_nav_mirroring", title: "Sidebar & Breadcrumb Mirroring", desc: "Mirrors collapse icons, breadcrumb chevrons, and filter bar spacing." },
    { key: "enable_print_guard", title: "Print Format RTL Guard", desc: "Enforces clean Urdu/Arabic typography and table alignment in PDF prints." },
    { key: "enable_label_collision_guard", title: "Translation Collision Shield", desc: "Prevents Urdu/Arabic toolbar buttons and labels from overlapping or clipping." },
  ];

  const SAMPLES = {
    ur: {
      heading: "سیلز انوائس — میکس فیوژن ٹریڈنگ",
      invLabel: "انوائس نمبر",
      phoneLabel: "رابطہ نمبر",
      totalLabel: "کل قابل ادا رقم",
      btnSave: "محفوظ کریں اور جمع کروائیں",
    },
    ar: {
      heading: "فاتورة مبيعات — ماكس فيوجن للتجارة",
      invLabel: "رقم الفاتورة",
      phoneLabel: "رقم الهاتف",
      totalLabel: "الإجمالي المستحق",
      btnSave: "حفظ واعتماد الفاتورة",
    },
  };

  function render() {
    if (!state) return;
    const cfg = state.config;
    const s = SAMPLES[previewLang];

    $container.html(`
      <div class="mf-rtl-card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div>
          <h2 style="margin:0 0 4px;font-size:20px;font-weight:700;">Frappe RTL Shield — Urdu & Arabic Hygiene Console</h2>
          <div style="font-size:12.5px;color:#475569;font-family:'JetBrains Mono',monospace;">
            Frappe ${frappe.utils.escape_html(state.frappe_version)} · Active Session Lang: ${frappe.utils.escape_html(state.active_lang)} · Scoped RTL Mode: ${state.is_rtl_session ? "ACTIVE" : "STANDBY (0ms LTR impact)"}
          </div>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-default btn-sm" data-lang="ur">Preview Urdu (ur)</button>
          <button type="button" class="btn btn-default btn-sm" data-lang="ar">Preview Arabic (ar)</button>
          <button type="button" class="btn btn-primary btn-sm" data-action="save">Save Settings</button>
        </div>
      </div>

      <div class="mf-rtl-grid">
        <div class="mf-rtl-card">
          <div style="font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:#475569;margin-bottom:8px;">Hygiene Layers</div>
          ${LAYERS.map(
            (l) => `
            <label class="mf-toggle-row" style="cursor:pointer;">
              <div>
                <div style="font-size:13.5px;font-weight:700;color:#0f172a;">${l.title}</div>
                <div style="font-size:12px;color:#475569;margin-top:2px;">${l.desc}</div>
              </div>
              <input type="checkbox" data-layer="${l.key}" ${Number(cfg[l.key]) ? "checked" : ""} />
            </label>
          `
          ).join("")}
        </div>

        <div class="mf-rtl-card">
          <div style="font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:#475569;margin-bottom:12px;">Live Before vs. After RTL Verification (${previewLang.toUpperCase()})</div>
          <div class="mf-sandbox-grid">
            <div class="mf-sandbox-pane">
              <div class="mf-sandbox-title" style="color:#dc2626;">✕ Unshielded Raw RTL (Mixed-Token Inversion)</div>
              <div class="mf-rtl-sample" style="line-height:1.2;">
                <div style="font-weight:700;margin-bottom:8px;">${s.heading}</div>
                <div>${s.invLabel}: SINV-2026-00418-PK</div>
                <div>${s.phoneLabel}: +92-300-5551234</div>
                <div>${s.totalLabel}: PKR 1,450,000.00</div>
                <div style="margin-top:10px;"><span style="display:inline-block;padding:2px 6px;border:1px solid #cbd5e1;font-size:11px;max-width:95px;overflow:hidden;white-space:nowrap;">${s.btnSave}</span></div>
              </div>
            </div>
            <div class="mf-sandbox-pane">
              <div class="mf-sandbox-title" style="color:#16a34a;">✓ Protected by Frappe RTL Shield</div>
              <div class="mf-rtl-sample">
                <div style="font-weight:700;margin-bottom:8px;color:#084b7a;">${s.heading}</div>
                <div>${s.invLabel}: <span class="mf-ltr-token">SINV-2026-00418-PK</span></div>
                <div>${s.phoneLabel}: <span class="mf-ltr-token">+92-300-5551234</span></div>
                <div>${s.totalLabel}: <span class="mf-ltr-token" style="font-weight:700;">PKR 1,450,000.00</span></div>
                <div style="margin-top:10px;"><span style="display:inline-block;padding:5px 12px;border-radius:6px;background:#005f9e;color:#fff;font-size:12px;white-space:nowrap;">${s.btnSave}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mf-rtl-card" style="background:#f7fafd;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;font-size:13px;color:#475569;">
        <div><strong>frappe-rtl-shield</strong> (MIT Open Source) by <strong>MaxFuzion Custom Solutions</strong> · Pure CSS/JS RTL hygiene — zero core route overrides.</div>
        <a href="https://maxfuzion.com/#contact" target="_blank" rel="noopener noreferrer" style="color:#005f9e;font-weight:700;text-decoration:none;">Need enterprise bilingual ERPNext rollouts across Pakistan or GCC? Talk to MaxFuzion →</a>
      </div>
    `);

    $container.find("[data-lang]").on("click", function () {
      previewLang = $(this).data("lang");
      render();
    });

    $container.find("[data-layer]").on("change", function () {
      const key = $(this).data("layer");
      state.config[key] = this.checked ? 1 : 0;
      if (window.mfApplyRtlShield) window.mfApplyRtlShield(state.config);
    });

    $container.find('[data-action="save"]').on("click", function () {
      frappe.call({
        method: "frappe_rtl_shield.api.update_rtl_shield_settings",
        args: { settings: JSON.stringify(state.config) },
        callback: function () {
          frappe.show_alert({ message: __("RTL Shield settings saved"), indicator: "green" });
        },
      });
    });
  }

  frappe.call({
    method: "frappe_rtl_shield.api.get_rtl_shield_state",
    callback: function (r) {
      if (r && r.message) {
        state = r.message;
        render();
      }
    },
  });
};
