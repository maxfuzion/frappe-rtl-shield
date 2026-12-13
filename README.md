# frappe-rtl-shield

**Scoped Urdu (`ur`) & Arabic (`ar`) RTL Hygiene Utility for Frappe & ERPNext v15/v16.**

Solves Frappe Desk RTL grid alignment, LTR technical field inversion (phones, emails, invoice codes, IBANs, currency figures), breadcrumb/sidebar mirroring, print format alignment, and Urdu/Arabic translation label clipping—**without touching English/LTR sessions (`0ms` visual impact)** and **without overriding any core Frappe Desk templates**.

Built and maintained under the **MIT License** by [MaxFuzion Custom Solutions](https://maxfuzion.com).

## Five Independently Toggleable Hygiene Layers
1. **Desk Grid & Form Alignment**: Fixes `.grid-row`, `.form-grid`, Awesomplete dropdown alignment, and `<select>` caret overlap.
2. **LTR Technical Field Isolation**: Applies `direction: ltr; unicode-bidi: isolate;` to phone numbers, emails, URLs, currency, floats, integers, and code fields.
3. **Sidebar, Breadcrumb & Filter Mirroring**: Mirrors directional icons and applies logical inline spacing (`margin-inline-start/end`).
4. **Print Format RTL Guard**: Enforces crisp Arabic/Urdu typography and right-aligned tables with clean LTR currency columns.
5. **Translation Collision Shield**: Prevents long Urdu/Arabic toolbar button text and list headers from clipping or colliding.

## Installation

### Frappe Cloud Marketplace
Install **Frappe RTL Shield** directly onto your v15/v16 bench from the Frappe Cloud Marketplace and open **RTL Shield Console** (`/app/rtl-shield-console`) to verify and customize layers.

### Self-Hosted Bench
```bash
bench get-app --branch main https://github.com/maxfuzion/frappe-rtl-shield.git
bench --site your-site.com install-app frappe_rtl_shield
bench --site your-site.com migrate
```

## Live Browser Sandbox & Companion Tools (MIT)
- **Live Sandbox (EN / RU):** https://maxfuzion.com/tools/rtl-shield
- [frappe-sec-audit](https://github.com/maxfuzion/frappe-sec-audit) — 24-check Security, RBAC & MariaDB Auditor ([Sandbox](https://maxfuzion.com/tools/sec-audit))
- [frappe-backup-verifier](https://github.com/maxfuzion/frappe-backup-verifier) — Backup Integrity & ISO-27001 RPO Guard ([Sandbox](https://maxfuzion.com/tools/backup-verifier))
- [frappe-tax-diagnostics](https://github.com/maxfuzion/frappe-tax-diagnostics) — ZATCA TLV QR & FBR Pakistan E-Invoicing Validator ([Sandbox](https://maxfuzion.com/tools/tax-diagnostics))

## License
MIT © MaxFuzion Custom Solutions
