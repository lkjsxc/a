"""Offline regression for the reading contract in AUTHORING.md."""
import re
import unittest

import yaml

import build


class ReadingValidationTest(unittest.TestCase):
    def test_required_reading_fields(self):
        required = ("id", "title", "voice", "text", "glossary", "questions", "chunks", "translation")
        for course, unit in (("english-g7", "u06"), ("english-g8", "u02")):
            build.configure(course)
            src = build.SRC / "units" / f"{unit}.md"
            meta, body = build.split_front(src.read_text(encoding="utf-8"), src)
            reading = yaml.safe_load(re.search(r"^```reading\n(.*?)^```$", body, re.S | re.M).group(1))

            def compile_reading(block):
                fence = "```reading\n" + yaml.safe_dump(block, allow_unicode=True) + "```\n"
                return build.Compiler().page(src, f"units/{unit}.md", meta, fence)

            with self.subTest(course=course, case="complete"):
                self.assertIn('class="reading"', compile_reading(reading))
            with self.subTest(course=course, case="no new vocabulary"):
                self.assertIn('class="reading"', compile_reading(dict(reading, glossary={})))

            for field in required:
                for case, value in (("omitted", None), ("null", None), ("empty", type(reading[field])())):
                    if field == "glossary" and case == "empty":
                        continue  # an explicitly empty glossary is valid when there are no new words
                    with self.subTest(course=course, field=field, case=case):
                        changed = dict(reading)
                        if case == "omitted":
                            del changed[field]
                        else:
                            changed[field] = value
                        with self.assertRaisesRegex(build.ContentError, rf":reading:.*\b{field}\b"):
                            compile_reading(changed)


if __name__ == "__main__":
    unittest.main()
