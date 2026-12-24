#!/usr/bin/env python3
"""The American r and the names: which clips a rule touches, and what the voice model is given."""
import unittest

import build


def job(course, aid, text):
    build.COURSE = course
    audio = build.Audio()
    audio.add(aid, [("af_bella", text, 0.0)], text, "card", 0.85)
    return audio.jobs[aid]


class PronunciationTest(unittest.TestCase):
    def test_r_is_put_in_once(self):
        self.assertEqual(build.rhotic("nˈɜːs"), "nˈɜɹs")
        self.assertEqual(build.rhotic("hɜːɹ ˈoʊn"), "hɜːɹ ˈoʊn")  # the r is already there before a vowel

    def test_only_clips_with_the_vowel_change(self):
        for text in ("nurse", "work", "Her sister lives here."):
            new, old = job({"rhotic": True}, "ead-x01-001-w", text), job({}, "ead-x01-001-w", text)
            self.assertTrue(new["rhotic"], text)
            self.assertFalse(old["rhotic"], text)
            self.assertNotEqual(new["key"], old["key"], text)
        self.assertEqual(job({"rhotic": True}, "ead-x01-001-w", "car")["key"], job({}, "ead-x01-001-w", "car")["key"])

    def test_names_in_every_stage(self):
        for aid in ("g03-r1", "t01-l1", "v03-l1", "c03-l1", "ead-w24-001-s"):
            self.assertIn("luːˈiːs", build.pronounce(aid, "Luis"))
            self.assertIn("dˈiːæz", build.pronounce(aid, "Ruth Diaz"))
            self.assertIn("dʒˈuːn", build.pronounce(aid, "Jun"))


if __name__ == "__main__":
    unittest.main()
