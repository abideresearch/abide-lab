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

test("does not double terminal periods or reuse a series for a monograph",()=>{
 const r=generateCitations({type:"monograph",author:"Douglas J. Moo",title:"Romans",edition:"2nd ed.",seriesCode:"WBC",city:"Test",publisher:"Example",year:"2018"});
 for(const text of [r.turBib,r.sblBib])assert.doesNotMatch(text,/\.\.|WBC|Word Biblical/);
});
test("keeps a journal pinpoint separate from the full article",()=>{
 const r=generateCitations({type:"journal",author:"A. Author",title:"Test",journal:"Example",pages:"23",articlePages:"20–40",year:"2026",seriesVol:"7"});
 assert.match(r.turBib,/20–40\.$/); assert.match(r.turFull,/23\.$/);
});
test("fails closed for unsupported inputs",()=>{
 for(const x of ["invalid","V- 3AMI","V- --------","H","HC//Vqw3ms","HUNKNOWN","----NSM-","V- 3AMI-S-- trailing"])assert.equal(decodeAutoMorph(x).ok,false,x);
 for(const x of ["Gen 0:1","Rom 1:9–3","Unknown 1:1"])assert.equal(formatDtsChineseScripture(x),null);
 assert.equal(formatDtsChineseScripture("1 John 1:5"),"约翰一书一章5节");
});
test("distinguishes the OSHB form from a volitional gloss",()=>{
 assert.match(decodeAutoMorph("HVqi1cp").en,/Imperfect/);
 assert.match(decodeAutoMorph("HVqrmsc").en,/Construct/);
});
test("the published page imports this engine",async()=>{
 const {readFileSync}=await import("node:fs");
 const page=readFileSync(new URL("../index.html",import.meta.url),"utf8");
 assert.match(page,/from "\.\/src\/citation_engine.js"/);assert.doesNotMatch(page,/const G_POS|const SERIES_MAP/);
});

import {readFileSync as readReview} from 'node:fs';
import {runInNewContext} from 'node:vm';
const doc = readReview(new URL('../review.html', import.meta.url),'utf8');
const {decision,parseRecord} = runInNewContext(doc.match(/<script id="rules">([\s\S]*?)<\/script>/)[1]+';({decision,parseRecord})');
const complete={access:'read',passage:'Gen 44',claim:'a',source:'Test edition',locator:'v. 33',reviewer:'R',limits:'test',observation:'text',assessment:'support',role:'argue',checked:true};
test('checked catalog entries never count as source review',()=>assert.equal(decision({...complete,access:'catalog'}),'catalog'));
test('missing or conflicting evidence stays open',()=>{
  assert.equal(decision({...complete,locator:' '}),'missing');
  for (const role of ['report','rebut'])assert.equal(decision({...complete,role}),'conflict');
  assert.equal(decision({...complete,checked:false}),'pending');
  assert.equal(decision(complete),'recorded');
});
test('imports discard confirmation and reject invalid fields',()=>{
 const fields=[{name:'claim',maxLength:8},{name:'checked',type:'checkbox'}];
 const record={format:'abide-note-1',values:complete};
 assert.equal(parseRecord(record,fields).checked,undefined);
 assert.throws(()=>parseRecord({...record,values:{claim:'123456789'}},fields));
 assert.throws(()=>parseRecord({format:'other'},fields));
});
test('review form is offline and linked from Lab',()=>{
 assert.doesNotMatch(doc,/\b(fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage)\b|<script src/);
 assert.match(doc,/default-src 'none'/);
 assert.match(readReview(new URL('../index.html',import.meta.url),'utf8'),/href="review.html"/);
});
