from __future__ import annotations

import json
from typing import Any

import frappe
from frappe_rtl_shield.boot import get_rtl_shield_config, is_rtl_locale, normalize_settings


@frappe.whitelist()
def get_rtl_shield_state() -> dict[str, Any]:
    """Return current RTL Shield configuration and active session diagnostics."""
    frappe.only_for("System Manager")
    lang = getattr(frappe.local, "lang", "en") or "en"
    return {
        "frappe_version": getattr(frappe, "__version__", "unknown"),
        "active_lang": lang,
        "is_rtl_session": is_rtl_locale(lang),
        "config": get_rtl_shield_config(),
    }


@frappe.whitelist()
def update_rtl_shield_settings(settings: str | dict[str, Any]) -> dict[str, Any]:
    """Persist RTL Shield hygiene toggles to RTL Shield Settings Single DocType."""
    frappe.only_for("System Manager")
    raw = json.loads(settings) if isinstance(settings, str) else dict(settings or {})
    cleaned = normalize_settings(raw)

    doc = frappe.get_single("RTL Shield Settings")
    for field, val in cleaned.items():
        doc.set(field, val)
    doc.save()
    return {"saved": True, "config": cleaned}
