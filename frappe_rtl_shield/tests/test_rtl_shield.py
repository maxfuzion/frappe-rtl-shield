import unittest

from frappe_rtl_shield.boot import DEFAULT_CONFIG, is_rtl_locale, normalize_settings


class TestFrappeRtlShield(unittest.TestCase):
    def test_rtl_locale_detection(self):
        self.assertTrue(is_rtl_locale("ur"))
        self.assertTrue(is_rtl_locale("ur-PK"))
        self.assertTrue(is_rtl_locale("ar"))
        self.assertTrue(is_rtl_locale("ar_SA"))
        self.assertTrue(is_rtl_locale("fa"))
        self.assertFalse(is_rtl_locale("en"))
        self.assertFalse(is_rtl_locale("en-US"))
        self.assertFalse(is_rtl_locale("ru"))
        self.assertFalse(is_rtl_locale(None))

    def test_settings_normalization(self):
        normalized = normalize_settings({"enabled": 1, "enable_print_guard": 0})
        self.assertEqual(normalized["enabled"], 1)
        self.assertEqual(normalized["enable_print_guard"], 0)
        self.assertEqual(normalized["enable_ltr_isolation"], DEFAULT_CONFIG["enable_ltr_isolation"])


if __name__ == "__main__":
    unittest.main()
