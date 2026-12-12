from __future__ import annotations

from typing import Any

RTL_LOCALES = {"ar", "ur", "fa", "ps", "sd", "he"}

DEFAULT_CONFIG: dict[str, Any] = {
    "enabled": 1,
    "enable_grid_hygiene": 1,
    "enable_ltr_isolation": 1,
    "enable_nav_mirroring": 1,
    "enable_print_guard": 1,
    "enable_label_collision_guard": 1,
}


def is_rtl_locale(lang: str | None) -> bool:
    """Return True if the Frappe language code belongs to a supported RTL locale."""
    if not lang:
        return False
    base = str(lang).strip().lower().split("-")[0].split("_")[0]
    return base in RTL_LOCALES


def normalize_settings(raw: dict[str, Any] | None = None) -> dict[str, int]:
    """Normalize settings payload into strict integer booleans."""
    src = raw or {}
    return {k: 1 if int(src.get(k, default)) else 0 for k, default in DEFAULT_CONFIG.items()}


def get_rtl_shield_config() -> dict[str, int]:
    """Safely read RTL Shield Settings without failing during early install/migrate."""
    try:
        import frappe

        if not frappe.db or not frappe.db.exists("DocType", "RTL Shield Settings"):
            return dict(DEFAULT_CONFIG)
        doc = frappe.get_single("RTL Shield Settings")
        return normalize_settings(doc.as_dict())
    except Exception:
        return dict(DEFAULT_CONFIG)


def extend_bootinfo(bootinfo: dict[str, Any]) -> None:
    """Attach lightweight rtl_shield flags to frappe.boot."""
    bootinfo["rtl_shield"] = get_rtl_shield_config()
