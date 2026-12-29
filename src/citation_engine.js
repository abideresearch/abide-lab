/**
 * Abide Lab — Core Theological Citation (Turabian 9th / SBL 2nd / DTS ZH)
 * and Biblical Language Morphology Decoding Engine (Zero Dependencies).
 */

export const SERIES_MAP = {
  NICNT: {
    full: "New International Commentary on the New Testament",
    sbl: "NICNT",
  },
  NICOT: {
    full: "New International Commentary on the Old Testament",
    sbl: "NICOT",
  },
  BECNT: {
    full: "Baker Exegetical Commentary on the New Testament",
    sbl: "BECNT",
  },
  WBC: {
    full: "Word Biblical Commentary",
    sbl: "WBC",
  },
  ZECNT: {
    full: "Zondervan Exegetical Commentary on the New Testament",
    sbl: "ZECNT",
  },
  PNTC: {
    full: "Pillar New Testament Commentary",
    sbl: "PNTC",
  },
  NIGTC: {
    full: "New International Greek Testament Commentary",
    sbl: "NIGTC",
  },
  TOTC: {
    full: "Tyndale Old Testament Commentaries",
    sbl: "TOTC",
  },
  TNTC: {
    full: "Tyndale New Testament Commentaries",
    sbl: "TNTC",
  },
  NAC: {
    full: "New American Commentary",
    sbl: "NAC",
  },
  ICC: {
    full: "International Critical Commentary",
    sbl: "ICC",
  },
  NONE: { full: "", sbl: "" },
};

export function authorToBib(authorNote) {
  const clean = (authorNote || "").trim();
  if (!clean) return "";
  if (clean.includes(",")) return clean;
  const parts = clean.split(/\s+/);
  if (parts.length < 2) return clean;
  const last = parts.pop();
  return `${last}, ${parts.join(" ")}`;
}

export function authorSurname(authorNote) {
  const clean = (authorNote || "").trim();
  if (!clean) return "";
  if (clean.includes(",")) return clean.split(",")[0].trim();
  const parts = clean.split(/\s+/);
  return parts[parts.length - 1];
}

export function generateCitations(input) {
  const type = input.type || "commentary";
  const author = (input.author || "").trim();
  const title = (input.title || "").trim();
  const shortTitle = (input.shortTitle || title).trim();
  const seriesCode = input.seriesCode || "NONE";
  const seriesVol = (input.seriesVol || "").trim();
  const edition = (input.edition || "").trim();
  const city = (input.city || "").trim();
  const publisher = (input.publisher || "").trim();
  const year = (input.year || "").trim();
  const pages = (input.pages || "").trim();
  const journal = (input.journal || "").trim();
  const issue = (input.issue || "").trim();
  const lemma = (input.lemma || "").trim();

  const ser = SERIES_MAP[seriesCode] || SERIES_MAP.NONE;
  const pubBlock = [city ? `${city}: ${publisher}` : publisher, year]
    .filter(Boolean)
    .join(", ");
  const bibAuthor = authorToBib(author);
  const surname = authorSurname(author);

  if (type === "lexicon") {
    const lexAbbr = shortTitle || title;
    const sv = lemma ? `s.v. “${lemma}”` : "";
    const loc = [sv, pages ? `p. ${pages}` : ""].filter(Boolean).join(", ");
    const turFull = `${author}, *${title}*${edition ? `, ${edition}` : ""} (${pubBlock})${loc ? `, ${loc}` : ""}.`;
    const turShort = `${lexAbbr}${loc ? `, ${loc}` : ""}.`;
    const turBib = `${bibAuthor}. *${title}*.${edition ? ` ${edition}.` : ""} ${pubBlock}.`;
    const sblNote = `${lexAbbr}, ${sv || (pages ? pages : "")}${sv && pages ? `, ${pages}` : ""}.`.replace(/,\s*\./g, ".");
    const sblBib = `${bibAuthor}. *${title}*.${edition ? ` ${edition}.` : ""} ${pubBlock}.`;
    return { turFull, turShort, turBib, sblNote, sblBib };
  }

  if (type === "journal") {
    const volIssue = [seriesVol, issue ? `no. ${issue}` : ""].filter(Boolean).join(", ");
    const turFull = `${author}, “${title},” *${journal}* ${volIssue} (${year})${pages ? `: ${pages}` : ""}.`;
    const turShort = `${surname}, “${shortTitle},” ${pages || ""}.`.replace(/,\s*\./g, ".");
    const turBib = `${bibAuthor}. “${title}.” *${journal}* ${volIssue} (${year})${pages ? `: ${pages}` : ""}.`;
    const sblVol = [seriesVol, issue ? `.${issue}` : ""].join("");
    const sblNote = `${author}, “${title},” *${journal}* ${sblVol} (${year})${pages ? `: ${pages}` : ""}.`;
    const sblBib = `${bibAuthor}. “${title}.” *${journal}* ${sblVol} (${year})${pages ? `: ${pages}` : ""}.`;
    return { turFull, turShort, turBib, sblNote, sblBib };
  }

  // Commentary or Monograph
  const turSeries = ser.full ? `${ser.full}${seriesVol ? ` ${seriesVol}` : ""}` : "";
  const sblSeries = ser.sbl ? `${ser.sbl}${seriesVol ? ` ${seriesVol}` : ""}` : "";

  const noteMeta = [edition, turSeries].filter(Boolean).join(", ");
  const turFull = `${author}, *${title}*${noteMeta ? `, ${noteMeta}` : ""} (${pubBlock})${pages ? `, ${pages}` : ""}.`;
  const turShort = `${surname}, *${shortTitle}*${pages ? `, ${pages}` : ""}.`;

  const bibMeta = [edition ? `${edition}.` : "", turSeries ? `${turSeries}.` : ""]
    .filter(Boolean)
    .join(" ");
  const turBib = `${bibAuthor}. *${title}*.${bibMeta ? ` ${bibMeta}` : ""} ${pubBlock}.`;

  const sblNoteMeta = [edition, sblSeries].filter(Boolean).join(", ");
  const sblNote = `${author}, *${title}*${sblNoteMeta ? `, ${sblNoteMeta}` : ""} (${pubBlock})${pages ? `, ${pages}` : ""}.`;
  const sblBibMeta = [edition ? `${edition}.` : "", sblSeries ? `${sblSeries}.` : ""]
    .filter(Boolean)
    .join(" ");
  const sblBib = `${bibAuthor}. *${title}*.${sblBibMeta ? ` ${sblBibMeta}` : ""} ${pubBlock}.`;

  return { turFull, turShort, turBib, sblNote, sblBib };
}

// ─── DTS Chinese Scripture Style Converter (e.g. Romans 1:4 -> 罗马书一章4节) ──
const ZH_DIGITS = "零一二三四五六七八九";

export function intToZhChapter(n) {
  const num = parseInt(n, 10);
  if (!Number.isFinite(num) || num <= 0) return String(n);
  if (num < 10) return ZH_DIGITS[num];
  if (num < 20) return "十" + (num === 10 ? "" : ZH_DIGITS[num % 10]);
  if (num < 100) {
    const t = Math.floor(num / 10);
    const o = num % 10;
    return ZH_DIGITS[t] + "十" + (o === 0 ? "" : ZH_DIGITS[o]);
  }
  const h = Math.floor(num / 100);
  const rem = num % 100;
  if (rem === 0) return ZH_DIGITS[h] + "百";
  if (rem < 10) return ZH_DIGITS[h] + "百零" + ZH_DIGITS[rem];
  if (rem < 20) return ZH_DIGITS[h] + "百一十" + (rem === 10 ? "" : ZH_DIGITS[rem % 10]);
  return ZH_DIGITS[h] + "百" + intToZhChapter(rem);
}

const BOOK_ZH_MAP = {
  gen: "创世记", genesis: "创世记", "创世记": "创世记", "创": "创世记",
  exod: "出埃及记", exodus: "出埃及记", "出埃及记": "出埃及记",
  lev: "利未记", leviticus: "利未记", "利未记": "利未记",
  num: "民数记", numbers: "民数记", "民数记": "民数记",
  deut: "申命记", deuteronomy: "申命记", "申命记": "申命记",
  ps: "诗篇", psa: "诗篇", psalm: "诗篇", psalms: "诗篇", "诗篇": "诗篇",
  isa: "以赛亚书", isaiah: "以赛亚书", "以赛亚书": "以赛亚书",
  matt: "马太福音", matthew: "马太福音", "马太福音": "马太福音",
  mark: "马可福音", "马可福音": "马可福音",
  luke: "路加福音", "路加福音": "路加福音",
  john: "约翰福音", "约翰福音": "约翰福音",
  acts: "使徒行传", "使徒行传": "使徒行传",
  rom: "罗马书", romans: "罗马书", "罗马书": "罗马书", "罗": "罗马书",
  "1cor": "哥林多前书", "1 cor": "哥林多前书", "1 corinthians": "哥林多前书", "哥林多前书": "哥林多前书",
  "2cor": "哥林多后书", "2 cor": "哥林多后书", "2 corinthians": "哥林多后书", "哥林多后书": "哥林多后书",
  gal: "加拉太书", galatians: "加拉太书", "加拉太书": "加拉太书",
  eph: "以弗所书", ephesians: "以弗所书", "以弗所书": "以弗所书",
  phil: "腓立比书", philippians: "腓立比书", "腓立比书": "腓立比书",
  col: "歌罗西书", colossians: "歌罗西书", "歌罗西书": "歌罗西书",
  heb: "希伯来书", hebrews: "希伯来书", "希伯来书": "希伯来书",
  jas: "雅各书", james: "雅各书", "雅各书": "雅各书",
  rev: "启示录", revelation: "启示录", "启示录": "启示录",
};

export function formatDtsChineseScripture(rawRef) {
  const s = (rawRef || "").trim();
  const m = s.match(/^([1-3]?\s*[A-Za-z\u4e00-\u9fff]+)\.?\s*(\d+)\s*[:：]\s*(\d+(?:\s*[-–]\s*\d+)?)$/);
  if (!m) return null;
  const bookRaw = m[1].trim().toLowerCase().replace(/\s+/g, " ");
  const zhBook = BOOK_ZH_MAP[bookRaw] || BOOK_ZH_MAP[bookRaw.replace(/\s+/g, "")] || m[1].trim();
  const chZh = intToZhChapter(m[2]);
  const verses = m[3].replace(/\s*-\s*/g, "–").replace(/\s+/g, "");
  return `${zhBook}${chZh}章${verses}节`;
}

// ─── Greek MorphGNT & Hebrew OSHM Decoders ───────────────────────────────────
const G_POS = {
  "A-": ["Adjective", "形容词"], "C-": ["Conjunction", "连词"], "D-": ["Adverb", "副词"],
  "I-": ["Interjection", "感叹词"], "N-": ["Noun", "名词"], "P-": ["Preposition", "介词"],
  "RA": ["Definite Article", "定冠词"], "RD": ["Demonstrative Pronoun", "指示代词"],
  "RI": ["Interrogative/Indefinite Pronoun", "疑问/不定代词"], "RP": ["Personal Pronoun", "人称代词"],
  "RR": ["Relative Pronoun", "关系代词"], "V-": ["Verb", "动词"], "X-": ["Particle", "助词"],
};
const G_TENSE = { P: ["Present", "现在时"], I: ["Imperfect", "未完成时"], F: ["Future", "将来时"], A: ["Aorist", "不定过去时"], X: ["Perfect", "完成时"], Y: ["Pluperfect", "过去完成时"] };
const G_VOICE = { A: ["Active", "主动语态"], M: ["Middle", "关身语态"], P: ["Passive", "被动语态"] };
const G_MOOD = { I: ["Indicative", "直说语气"], D: ["Imperative", "命令语气"], S: ["Subjunctive", "虚拟语气"], O: ["Optative", "祈愿语气"], N: ["Infinitive", "不定词"], P: ["Participle", "分词"] };
const G_PERSON = { 1: ["1st Person", "第一人称"], 2: ["2nd Person", "第二人称"], 3: ["3rd Person", "第三人称"] };
const G_CASE = { N: ["Nominative", "主格"], G: ["Genitive", "属格"], D: ["Dative", "与格"], A: ["Accusative", "宾格"], V: ["Vocative", "呼格"] };
const G_NUM = { S: ["Singular", "单数"], P: ["Plural", "复数"] };
const G_GEN = { M: ["Masculine", "阳性"], F: ["Feminine", "阴性"], N: ["Neuter", "中性"] };

export function decodeGreekMorph(rawCode) {
  const parts = (rawCode || "").trim().split(/\s+/);
  let pos = "", code = "";
  if (parts.length >= 2) {
    [pos, code] = parts;
  } else if (parts[0] && parts[0].length === 10) {
    pos = parts[0].slice(0, 2);
    code = parts[0].slice(2);
  } else if (parts[0] && parts[0].length === 8) {
    pos = "V-";
    code = parts[0];
  } else {
    return { ok: false, error: "Expected MorphGNT format like `V- -APPGSM-` or `V- 3AMI-S--`." };
  }

  const en = [G_POS[pos] ? G_POS[pos][0] : pos];
  const zh = [G_POS[pos] ? G_POS[pos][1] : pos];
  const caution = [];

  if (code.length === 8) {
    const [p, t, v, m, c, n, g] = code.split("");
    const pairs = [[t, G_TENSE], [v, G_VOICE], [m, G_MOOD], [p, G_PERSON], [c, G_CASE], [n, G_NUM], [g, G_GEN]];
    for (const [ch, map] of pairs) {
      if (map[ch]) {
        en.push(map[ch][0]);
        zh.push(map[ch][1]);
      }
    }
    if (t === "A") {
      caution.push("Carson Fallacy Guardrail: Do NOT mechanically preach the Aorist as 'once-for-all completed action.' Aorist marks perfective/summary aspect; time and punctiliar nuance depend on mood and context.");
    }
    if (m === "P") {
      caution.push("Syntax Check: Determine whether this participle is adverbial (temporal/causal/means/result), adjectival (attributive/substantival), or attendant circumstance relative to the main clause verb.");
    }
  }
  return { ok: true, language: "Koine Greek (MorphGNT)", en: en.join(" · "), zh: zh.join(" · "), caution };
}

const H_STEM = { q: ["Qal", "Qal 简单主动"], N: ["Niphal", "Niphal 被动/反身"], p: ["Piel", "Piel 加强主动"], P: ["Pual", "Pual 加强被动"], h: ["Hiphil", "Hiphil 使役主动"], H: ["Hophal", "Hophal 使役被动"], t: ["Hithpael", "Hithpael 反身"] };
const H_CONJ = { p: ["Perfect (Qatal)", "完成式 Qatal"], q: ["Weqatal", "连词完成式 Weqatal"], i: ["Imperfect (Yiqtol)", "未完成式 Yiqtol"], w: ["Wayyiqtol (Narrative)", "叙事连词未完成式 Wayyiqtol"], h: ["Cohortative", "劝勉式"], j: ["Jussive", "祈使式"], v: ["Imperative", "命令式"], r: ["Active Participle", "主动分词"], s: ["Passive Participle", "被动分词"], a: ["Infinitive Absolute", "绝对不定词"], c: ["Infinitive Construct", "附着不定词"] };
const H_GEN = { m: ["Masc.", "阳性"], f: ["Fem.", "阴性"], b: ["Common", "通性"], c: ["Common", "通性"] };
const H_NUM = { s: ["Sg.", "单数"], p: ["Pl.", "复数"], d: ["Dual", "双数"] };
const H_STATE = { a: ["Absolute", "绝对态"], c: ["Construct", "附着态"], d: ["Determined", "定冠态"] };

export function decodeHebrewMorph(rawCode) {
  const s = (rawCode || "").trim();
  if (!s) return { ok: false, error: "Expected OSHM Hebrew code like `HC/Vqw3ms` or `HR/Ncmsc/Sp1cp`." };
  const body = (s.startsWith("H") || s.startsWith("A")) ? s.slice(1) : s;
  const segs = body.split("/").filter(Boolean);
  const en = [], zh = [], caution = [];

  for (const seg of segs) {
    const t = seg[0];
    if (t === "C") {
      en.push("Conjunction (waw)");
      zh.push("连词 (waw)");
    } else if (t === "R") {
      const hasArt = seg.slice(1).includes("d");
      en.push("Preposition" + (hasArt ? " + Def. Art." : ""));
      zh.push("介词" + (hasArt ? "＋定冠词" : ""));
    } else if (t === "T") {
      if (seg[1] === "d") { en.push("Definite Article"); zh.push("定冠词"); }
      else if (seg[1] === "o") { en.push("Direct Object Marker (ʾet)"); zh.push("直接受词标记 (ʾet)"); }
      else { en.push("Particle"); zh.push("助词"); }
    } else if (t === "V") {
      const e = ["Verb"], z = ["动词"];
      if (H_STEM[seg[1]]) { e.push(H_STEM[seg[1]][0]); z.push(H_STEM[seg[1]][1]); }
      if (H_CONJ[seg[2]]) { e.push(H_CONJ[seg[2]][0]); z.push(H_CONJ[seg[2]][1]); }
      if (seg[2] === "w") {
        caution.push("Hebrew Narrative Discourse: Wayyiqtol drives the foreground narrative mainline. Watch for shifts to non-wayyiqtol (X-Qatal) clauses that signal background, contrast, or climax.");
      }
      if (seg[1] === "p") {
        caution.push("IBHS Guardrail: Do not reduce Piel mechanically to 'intensive.' Check whether the root is factitive, resultative, denominative, or lexicalized in HALOT / IBHS.");
      }
      for (const ch of seg.slice(3)) {
        if ("123".includes(ch)) { e.push(`${ch}p`); z.push(`第${ch}人称`); }
        else if (H_GEN[ch]) { e.push(H_GEN[ch][0]); z.push(H_GEN[ch][1]); }
        else if (H_NUM[ch]) { e.push(H_NUM[ch][0]); z.push(H_NUM[ch][1]); }
        else if (H_STATE[ch]) { e.push(H_STATE[ch][0]); z.push(H_STATE[ch][1]); }
      }
      en.push(e.join(" "));
      zh.push(z.join(" · "));
    } else if (t === "N") {
      const e = ["Noun"], z = ["名词"];
      if (seg[1] === "p") { e.push("Proper"); z.push("专有名词"); }
      else if (seg[1] === "c") { e.push("Common"); z.push("普通名词"); }
      if (H_GEN[seg[2]]) { e.push(H_GEN[seg[2]][0]); z.push(H_GEN[seg[2]][1]); }
      if (H_NUM[seg[3]]) { e.push(H_NUM[seg[3]][0]); z.push(H_NUM[seg[3]][1]); }
      if (H_STATE[seg[4]]) { e.push(H_STATE[seg[4]][0]); z.push(H_STATE[seg[4]][1]); }
      en.push(e.join(" "));
      zh.push(z.join(" · "));
    } else if (t === "S") {
      const e = ["Pronominal Suffix"], z = ["人称代词后缀"];
      for (const ch of seg.slice(2)) {
        if ("123".includes(ch)) { e.push(`${ch}p`); z.push(`第${ch}人称`); }
        else if (H_GEN[ch]) { e.push(H_GEN[ch][0]); z.push(H_GEN[ch][1]); }
        else if (H_NUM[ch]) { e.push(H_NUM[ch][0]); z.push(H_NUM[ch][1]); }
      }
      en.push(e.join(" "));
      zh.push(z.join(" · "));
    } else {
      en.push(seg);
      zh.push(seg);
    }
  }
  return { ok: true, language: "Biblical Hebrew (OSHM/WLC)", en: en.join(" + "), zh: zh.join(" ＋ "), caution };
}

export function decodeAutoMorph(rawCode) {
  const s = (rawCode || "").trim();
  if (!s) return { ok: false, error: "Enter a MorphGNT Greek tag or OSHM Hebrew tag." };
  if (/^[HA][A-Z]/i.test(s) || s.includes("/")) {
    return decodeHebrewMorph(s);
  }
  return decodeGreekMorph(s);
}
