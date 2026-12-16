import assert from "node:assert/strict";
import test from "node:test";

import { translateJournalPageText } from "../scripts/journal-page-translation.mjs";

test("journal page text accepts both Babele and nested translation shapes", () => {
  assert.equal(translateJournalPageText("Originale", "Tradotto"), "Tradotto");
  assert.equal(translateJournalPageText("Originale", { content: "Tradotto" }), "Tradotto");
  assert.equal(translateJournalPageText("Originale", ""), "");
  assert.equal(translateJournalPageText("Originale", {}), "Originale");
  assert.equal(translateJournalPageText("Originale", undefined), "Originale");
});
