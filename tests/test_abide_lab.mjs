import test from "node:test";
import assert from "node:assert/strict";
import {
  decodeAutoMorph,
  decodeGreekMorph,
  decodeHebrewMorph,
  formatDtsChineseScripture,
  generateCitations,
} from "../src/citation_engine.js";

test("generates Turabian 9th & SBL 2nd commentary citations accurately", () => {
  const res = generateCitations({
    type: "commentary",
    author: "Douglas J. Moo",
    title: "The Letter to the Romans",
    shortTitle: "Romans",
    seriesCode: "NICNT",
    edition: "2nd ed.",
    city: "Grand Rapids",
    publisher: "Eerdmans",
    year: "2018",
    pages: "52–54",
  });
  assert.match(res.turFull, /Douglas J\. Moo, \*The Letter to the Romans\*, 2nd ed\., New International Commentary on the New Testament \(Grand Rapids: Eerdmans, 2018\), 52–54\./);
  assert.match(res.turShort, /Moo, \*Romans\*, 52–54\./);
  assert.match(res.sblNote, /NICNT \(Grand Rapids: Eerdmans, 2018\), 52–54\./);
  assert.match(res.turBib, /^Moo, Douglas J\./);
});

test("generates BDAG lexicon citations cleanly", () => {
  const res = generateCitations({
    type: "lexicon",
    author: "Walter Bauer, Frederick William Danker, William F. Arndt, and F. Wilbur Gingrich",
    title: "A Greek-English Lexicon of the New Testament and Other Early Christian Literature",
    shortTitle: "BDAG",
    edition: "3rd ed.",
    city: "Chicago",
    publisher: "University of Chicago Press",
    year: "2000",
    lemma: "ὁρίζω",
    pages: "723",
  });
  assert.match(res.sblNote, /BDAG, s\.v\. “ὁρίζω”, 723\./);
  assert.match(res.turFull, /3rd ed\./);
});

test("formats DTS Chinese scripture references", () => {
  assert.equal(formatDtsChineseScripture("Romans 1:4"), "罗马书一章4节");
  assert.equal(formatDtsChineseScripture("Gen 1:26-28"), "创世记一章26–28节");
  assert.equal(formatDtsChineseScripture("Ps 119:105"), "诗篇一百一十九章105节");
});

test("decodes Greek MorphGNT participle with Carson aorist guardrail", () => {
  const res = decodeGreekMorph("V- -APPGSM-");
  assert.equal(res.ok, true);
  assert.match(res.en, /Aorist · Passive · Participle · Genitive · Singular · Masculine/);
  assert.match(res.zh, /不定过去时 · 被动语态 · 分词/);
  assert.ok(res.caution.length >= 2);
});

test("decodes Hebrew OSHM wayyiqtol and construct suffix tags", () => {
  const w = decodeHebrewMorph("HC/Vqw3ms");
  assert.equal(w.ok, true);
  assert.match(w.en, /Wayyiqtol/);
  assert.ok(w.caution.length >= 1);

  const n = decodeAutoMorph("HR/Ncmsc/Sp1cp");
  assert.equal(n.ok, true);
  assert.match(n.en, /Preposition \+ Noun Common Masc\. Sg\. Construct \+ Pronominal Suffix 1p Common Pl\./);
});
