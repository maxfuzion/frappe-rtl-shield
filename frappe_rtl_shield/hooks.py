app_name = "frappe_rtl_shield"
app_title = "Frappe RTL Shield"
app_publisher = "MaxFuzion Custom Solutions"
app_description = "Scoped Urdu & Arabic RTL styling, LTR numeric isolation, and translation-collision hygiene for Frappe & ERPNext v15/v16."
app_email = "hello@maxfuzion.com"
app_license = "MIT"
app_icon_url = "/assets/frappe_rtl_shield/images/app-icon.svg"
app_icon_title = "RTL Shield"
app_icon_route = "/app/rtl-shield-console"

# Scoped Desk assets: zero visual impact when active session language is LTR (e.g., en)
app_include_css = "/assets/frappe_rtl_shield/css/rtl_shield.css"
app_include_js = "/assets/frappe_rtl_shield/js/rtl_shield.js"

# Lightweight boot flags so activation needs zero extra XHR requests
extend_bootinfo = "frappe_rtl_shield.boot.extend_bootinfo"

add_to_apps_screen = [
    {
        "name": "frappe_rtl_shield",
        "logo": "/assets/frappe_rtl_shield/images/app-icon.svg",
        "title": "RTL Shield",
        "route": "/app/rtl-shield-console",
    }
]
