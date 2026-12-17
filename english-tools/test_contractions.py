"""Offline regression for contraction answers (AUTHORING.md: translate / write / short / correct)."""
import re
import unittest

import build


def forms(sentence):
    return build.contraction_forms(sentence)[0]


class ContractionTest(unittest.TestCase):
    def test_every_combination_is_accepted(self):
        answer = "If it is sunny tomorrow, we will play soccer. I'm sure it'll be fun."
        got = forms(answer)
        self.assertEqual(len(got), 16)  # four independent pairs
        self.assertIn("If it's sunny tomorrow, we will play soccer. I am sure it will be fun.", got)
        self.assertIn("No, I do not.", forms("No, I don't."))
        self.assertIn("I've been to Kyoto.", forms("I have been to Kyoto."))
        self.assertIn("She has been there twice.", forms("She's been there twice."))

    def test_past_and_modal_negatives(self):
        for answer, other in (("Did you read the book? — No, I didn't.", "Did you read the book? — No, I did not."),
                              ("There weren't any cats. There wasn't a dog.", "There were not any cats. There was not a dog."),
                              ("Because Ken was not there.", "Because Ken wasn't there."),
                              ("He couldn't have read my e-mail.", "He could not have read my e-mail."),
                              ("They must not use their phones.", "They mustn't use their phones."),
                              ("I wish we hadn't canceled the meeting.", "I wish we had not canceled the meeting.")):
            with self.subTest(answer=answer):
                self.assertIn(other, forms(answer))

    def test_wrong_forms_are_not_accepted(self):
        for answer, wrong in (("Yes, I am.", "Yes, I'm."), ("Is Tom swimming? — Yes, he is.", "Is Tom swimming? — Yes, he's."),
                              ("Can you tell me what time it is?", "Can you tell me what time it's?"),
                              ("I have a dog.", "I've a dog."), ("Ken and I have been friends.", "Ken and I've been friends."),
                              ("It's been a long day.", "It is been a long day."),
                              ("Didn't you go?", "Did not you go?"), ("It's cold, isn't it?", "It's cold, is not it?"),
                              ("I didn't play tennis.", "I did not played tennis.")):
            with self.subTest(answer=answer):
                self.assertNotIn(wrong, forms(answer))
        self.assertEqual(build.contraction_forms("Yes, I am.")[2], ["I am"])

    def test_answer_lists_pairs_not_combinations(self):
        block = {"type": "write", "instruction": "x", "items": [{
            "q": "q", "note": "n", "a": "I'm Ken. It is sunny, so we're happy. I don't like rain.",
            "alt": ["I am Ken. It's sunny, so we are happy. I do not like rain.", "I'm Ken. It is fine, so we're happy."]}]}
        html = build.Compiler().practice(block, "test")
        alt = re.search(r"別解：(.*?)</span>", html).group(1)
        self.assertNotIn("I am Ken", alt)  # differs from the answer only by contractions
        self.assertIn("It is fine", alt)
        self.assertIn("どちらで書いても正解です", html)
        for pair in ("I'm", "it's", "we're", "don't"):
            self.assertIn(build.en(pair), html)


if __name__ == "__main__":
    unittest.main()
