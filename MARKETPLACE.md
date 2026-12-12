# Frappe Cloud Marketplace Submission Kit — `frappe_rtl_shield`

## 1. App Metadata
- **App Name**: `frappe_rtl_shield`
- **Title**: Frappe RTL Shield
- **License**: MIT
- **Supported Versions**: Frappe v15, Frappe v16 (`>=15.0.0,<17.0.0`)
- **Category**: Localization / User Experience
- **Icon**: `frappe_rtl_shield/public/images/app-icon.png` (512×512 PNG, circular-safe, zero text) & `app-icon.svg`

## 2. Short Summary (75 characters — within 40-80 char limit)
Urdu & Arabic RTL styling, numeric isolation & label hygiene for Frappe v15/v16

## 3. Marketplace Long Description (Compliant: Zero Manual CLI Commands)

**Frappe RTL Shield** eliminates the most common Urdu (`ur`) and Arabic (`ar`) right-to-left interface glitches in Frappe and ERPNext v15/v16—while keeping English and other LTR sessions completely untouched.

### What It Fixes Out of the Box
- **Desk Grids & Forms**: Aligns child-table columns, dropdown menus, and form controls cleanly for RTL readers.
- **LTR Numeric & Technical Isolation**: Keeps phone numbers, email addresses, invoice IDs, IBANs, and currency amounts properly formatted left-to-right inside Urdu and Arabic forms.
- **Navigation & Breadcrumb Mirroring**: Mirrors directional chevrons, collapse icons, and filter bars using CSS logical properties.
- **Print Format RTL Guard**: Applies clean Arabic/Urdu font fallbacks and table alignment for board-ready invoices and vouchers.
- **Translation Collision Shield**: Prevents longer Urdu and Arabic toolbar labels from overlapping or truncating.

### In-Desk RTL Shield Console
System Managers can open **RTL Shield Console** inside Frappe Desk to toggle each of the five hygiene layers independently and inspect a live side-by-side Urdu & Arabic verification preview.

### Zero Core Overrides
All CSS rules are strictly scoped to RTL user sessions. No core Desk templates, authentication routes, or DocTypes are overridden. Maintained under the MIT License by **MaxFuzion Custom Solutions**.
