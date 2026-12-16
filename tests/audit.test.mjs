import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";

import { loadBabelePack } from "../scripts/lib/babele-inventory.mjs";
import { auditPack, buildReport, hasBlockingFailures, renderMarkdownReport, translationForField } from "../scripts/lib/coverage.mjs";
import { isAllowed } from "../scripts/lib/allowlist.mjs";
import { detectResiduals } from "../scripts/lib/residuals.mjs";
import { loadSourcePack } from "../scripts/lib/source-inventory.mjs";

const FIXTURES = path.join(import.meta.dirname, "fixtures");

async function mixedAudit() {
  const sourceRecords = await loadSourcePack(path.join(FIXTURES, "source", "mixed"));
  const translationRecords = await loadBabelePack(path.join(FIXTURES, "compendium", "dnd5e.mixed.json"));
  return auditPack({ pack: "mixed", sourceRecords, translationRecords, allowlist: [], permitTestPack: true });
}

test("auditPack reports missing documents, ambiguous duplicate names, and folder coverage", async () => {
  const audit = await mixedAudit();

  assert.equal(audit.summary.documents.total, 6);
  assert.equal(audit.summary.fields.total, 25);
  assert.equal(audit.summary.folders.total, 1);
  assert.equal(audit.summary.folders.translated, 1);
  assert.ok(audit.issues.some(issue => issue.code === "missing-document" && issue.name === "Sample Hero"));
  assert.ok(audit.issues.some(issue => issue.code === "missing-document" && issue.name === "Celestial Ward"));
  assert.equal(audit.issues.filter(issue => issue.code === "ambiguous-name" && issue.name === "Flame Test").length, 2);
});

test("auditPack reports missing Journal page content and RollTable result coverage by range", async () => {
  const audit = await mixedAudit();

  assert.ok(audit.issues.some(issue => issue.code === "missing-field" && issue.fieldPath === "pages[page000000000001].text.content"));
  assert.ok(audit.issues.some(issue => issue.code === "missing-field" && issue.fieldPath === "pages[page000000000002].name"));
  assert.ok(!audit.issues.some(issue => issue.code === "missing-field" && issue.fieldPath === "results[result0000000001].text"));
});

test("detectResiduals flags unchanged English prose and imperial measurements", () => {
  const issues = detectResiduals({
    source: "You can move 30 feet as part of the action.",
    translation: "You can move 30 feet as part of the action.",
    context: { pack: "spells", id: "spell1", fieldPath: "system.description.value" },
    allowlist: []
  });

  assert.ok(issues.some(issue => issue.code === "unchanged-english"));
  assert.ok(issues.some(issue => issue.code === "english-residual"));
  assert.ok(issues.some(issue => issue.code === "imperial-unit"));
});

test("recognizes inch abbreviations without confusing Italian numeric phrases", () => {
  const context = { pack: "classes24", id: "test", fieldPath: "description" };
  const issues = text => detectResiduals({ source: "source", translation: text, context, allowlist: [] });
  assert.ok(issues("lunghezza 2 in.").some(item => item.code === "imperial-unit"));
  assert.ok(!issues("incantesimi di livello 1 o 2 in qualsiasi combinazione").some(item => item.code === "imperial-unit"));
});

test("detectResiduals does not treat the Italian preposition in as inches", () => {
  const issues = detectResiduals({
    source: "You live in a temple.",
    translation: "Vivi in un tempio.",
    context: { pack: "backgrounds", id: "italian-in", fieldPath: "description" },
    allowlist: []
  });

  assert.equal(issues.some(item => item.code === "imperial-unit"), false);
});

test("detectResiduals detects imperial measurements written in Italian", () => {
  const context = { pack: "spells24", id: "metric", fieldPath: "description" };
  for (const translation of ["entro 30 piedi", "pesa 2 libbre", "lungo un miglio", "un pollice di spessore", "1d3 piedi", "[[/r 1d10]] piedi"]) {
    const issues = detectResiduals({ source: "", translation, context, allowlist: [] });
    assert.ok(issues.some(issue => issue.code === "imperial-unit"), translation);
  }
  const issues = detectResiduals({ source: "", translation: "La creatura è in piedi a 9 metri.", context, allowlist: [] });
  assert.equal(issues.some(issue => issue.code === "imperial-unit"), false);
  const tool = detectResiduals({ source: "", translation: "Usa un piede di porco.", context, allowlist: [] });
  assert.equal(tool.some(issue => issue.code === "imperial-unit"), false);
});

test("detectResiduals does not treat an Italian sentence beginning with In as inches", () => {
  const issues = detectResiduals({
    source: "The modifier is -10. On a successful save, the target is unaffected.",
    translation: "Modificatore del tiro salvezza -10 In caso di tiro salvezza superato, il bersaglio non è influenzato.",
    context: { pack: "spells", id: "italian-in-sentence", fieldPath: "system.description.value" },
    allowlist: []
  });

  assert.equal(issues.some(item => item.code === "imperial-unit"), false);
});

test("detectResiduals does not treat the Italian noun creature as English", () => {
  const issues = detectResiduals({
    source: "Creatures in the area are affected.",
    translation: "Le creature nell'area sono influenzate.",
    context: { pack: "rules", id: "creature-it", fieldPath: "description" },
    allowlist: []
  });
  assert.equal(issues.some(issue => issue.code === "english-residual"), false);
});

test("detectResiduals ignores preserved generic placeholders but detects surrounding English", () => {
  const context = { pack: "monsterfeatures24", id: "generic", fieldPath: "description" };
  const italian = detectResiduals({ source: "", translation: "La creatura ha taglia {creature size and type}.", context, allowlist: [] });
  assert.equal(italian.some(issue => issue.code === "english-residual"), false);
  const english = detectResiduals({ source: "", translation: "The creature has {creature size and type}.", context, allowlist: [] });
  assert.equal(english.some(issue => issue.code === "english-residual"), true);
});

test("journal page text resolves Babele scalar text by page name or ID", () => {
  const record = { data: { pages: [{ _id: "page1", name: "Lightly Obscured" }] } };
  const field = { fieldPath: "pages[page1].text.content" };
  assert.equal(translationForField(record, field, { pages: { "Lightly Obscured": { text: "<p>Italiano</p>" } } }), "<p>Italiano</p>");
  assert.equal(translationForField(record, field, { pages: { page1: { text: "<p>Per ID</p>" } } }), "<p>Per ID</p>");
  assert.equal(translationForField(record, field, { pages: { page1: { text: { content: "<p>Annidato</p>" } } } }), "<p>Annidato</p>");
});

test("translationForField resolves stable IDs in structured advancement arrays", () => {
  const record = {
    data: {
      system: {
        advancement: [{ _id: "grant1", title: "Feature" }]
      }
    }
  };
  const field = { fieldPath: "system.advancement[grant1].title" };
  const translation = { advancement: { grant1: { title: "Privilegio" } } };

  assert.equal(translationForField(record, field, translation), "Privilegio");
});

test("translationForField resolves an advancement nested inside an Actor embedded item", () => {
  const record = {
    data: {
      items: [{
        _id: "item1",
        name: "Class",
        system: { advancement: [{ _id: "grant1", title: "Feature" }] }
      }]
    }
  };
  const field = { fieldPath: "items[item1].system.advancement[grant1].title" };
  const translation = {
    items: { item1: { advancement: { grant1: { title: "Privilegio" } } } }
  };

  assert.equal(translationForField(record, field, translation), "Privilegio");
});

test("translationForField accepts legacy range strings for TableResult descriptions", () => {
  const sourceRecord = {
    data: {
      results: [{ _id: "result1", range: [1, 2], description: "Original result" }]
    }
  };
  const field = { fieldPath: "results[result1].description" };
  const translation = { results: { "1-2": "Risultato tradotto" } };

  assert.equal(translationForField(sourceRecord, field, translation), "Risultato tradotto");
});

test("translationForField resolves Active Effect prose by stable ID", () => {
  const record = { data: { effects: [{ _id: "effect1", name: "Lucky", description: "Rule" }] } };
  const translation = { effects: { effect1: { name: "Fortunato", description: "Regola" } } };
  assert.equal(translationForField(record, { fieldPath: "effects[effect1].description" }, translation), "Regola");
});

test("translationForField resolves activity profiles by stable IDs", () => {
  const record = { data: { system: { activities: { activity1: { name: "Transform", profiles: {} } } } } };
  const translation = { activities: { activity1: { profiles: { profile1: { name: "GS 1" } } } } };
  const field = { fieldPath: "system.activities.activity1.profiles[profile1].name" };
  assert.equal(translationForField(record, field, translation), "GS 1");
});

test("translationForField prefers stable activity IDs over stale name-keyed data", () => {
  const record = { data: { system: { activities: { activity1: { name: "Cast" } } } } };
  const translation = {
    activities: {
      Cast: {},
      activity1: { name: "Lancia" }
    }
  };
  const field = { fieldPath: "system.activities.activity1.name" };

  assert.equal(translationForField(record, field, translation), "Lancia");
});

test("scoped allowlist permits an approved proper name but not the same value elsewhere", () => {
  const allowlist = [{
    kind: "unchanged-english",
    pack: "spells",
    id: "melf",
    fieldPath: "name",
    value: "Melf",
    reason: "Attested proper name",
    status: "verified"
  }];

  assert.equal(isAllowed({ code: "unchanged-english", value: "Melf" }, { pack: "spells", id: "melf", fieldPath: "name" }, allowlist), true);
  assert.equal(isAllowed({ code: "unchanged-english", value: "Melf" }, { pack: "monsters", id: "melf", fieldPath: "name" }, allowlist), false);
});

test("scoped allowlist accepts an explicit set of canonical unchanged values", () => {
  const allowlist = [{
    kind: "unchanged-english",
    pack: "monsters",
    fieldPath: "name",
    values: ["Aboleth", "Couatl"],
    reason: "Canonical creature names",
    status: "verified"
  }];
  assert.equal(isAllowed({ code: "unchanged-english", value: "Aboleth" }, { pack: "monsters", fieldPath: "name" }, allowlist), true);
  assert.equal(isAllowed({ code: "unchanged-english", value: "Dragon" }, { pack: "monsters", fieldPath: "name" }, allowlist), false);
  assert.equal(isAllowed({ code: "unchanged-english", value: "Aboleth" }, { pack: "monsters", fieldPath: "prototypeToken.name" }, allowlist), false);
});

test("detectResiduals ignores technical Foundry targets, rolls, formulas, and placeholders", () => {
  const issues = detectResiduals({
    source: "<p>@UUID[Compendium.dnd5e.items.Item.abc]{Sword} [[1d20 + @mod]] {{actor.name}}</p>",
    translation: "<p>@UUID[Compendium.dnd5e.items.Item.abc]{Spada} [[1d20 + @mod]] {{actor.name}}</p>",
    context: { pack: "items", id: "abc", fieldPath: "system.description.value" },
    allowlist: []
  });

  assert.deepEqual(issues, []);
});

test("detectResiduals ignores technical ampersand reference targets", () => {
  const issues = detectResiduals({
    source: "<p>Take the &amp;reference[Attack] action.</p>",
    translation: "<p>Effettua l'azione &amp;reference[Attack].</p>",
    context: { pack: "items", id: "item1", fieldPath: "description" },
    allowlist: []
  });

  assert.deepEqual(issues, []);
});

test("auditPack rejects modern content from the legacy coverage boundary", () => {
  assert.throws(
    () => auditPack({ pack: "spells24", sourceRecords: [], translationRecords: [], allowlist: [] }),
    /excluded modern pack spells24/
  );
});

test("auditPack accepts modern packs when scope is 2024", () => {
  const audit = auditPack({ pack: "spells24", sourceRecords: [], translationRecords: [], allowlist: [], scope: "2024" });
  assert.equal(audit.pack, "spells24");
  assert.equal(audit.issues.length, 0);
});

test("translationForField resolves keyed object advancements and class journal page fields", () => {
  const itemRecord = {
    data: {
      system: {
        advancement: { adv1: { name: "Rage Damage", hint: "Hint text" } }
      }
    }
  };
  const itemTranslation = { advancement: { adv1: { name: "Danni dell'Ira", hint: "Suggerimento" } } };
  assert.equal(translationForField(itemRecord, { fieldPath: "system.advancement.adv1.name" }, itemTranslation), "Danni dell'Ira");
  assert.equal(translationForField(itemRecord, { fieldPath: "system.advancement.adv1.hint" }, itemTranslation), "Suggerimento");

  const journalRecord = {
    data: {
      pages: [{ _id: "page1", type: "class", system: { description: { value: "<p>Class</p>", subclass: "<p>Sub</p>" }, subclassHeader: "Subclasses" } }]
    }
  };
  const journalTranslation = {
    pages: {
      page1: {
        system: {
          description: { value: "<p>Classe</p>", subclass: "<p>Sottoclasse</p>" },
          subclassHeader: "Sottoclassi"
        }
      }
    }
  };
  assert.equal(translationForField(journalRecord, { fieldPath: "pages[page1].system.description.value" }, journalTranslation), "<p>Classe</p>");
  assert.equal(translationForField(journalRecord, { fieldPath: "pages[page1].system.description.subclass" }, journalTranslation), "<p>Sottoclasse</p>");
  assert.equal(translationForField(journalRecord, { fieldPath: "pages[page1].system.subclassHeader" }, journalTranslation), "Sottoclassi");
});

test("reports are deterministic and blocking failures control exit status", async () => {
  const audit = await mixedAudit();
  const report = buildReport([audit]);
  const markdown = renderMarkdownReport(report);

  assert.equal(report.schemaVersion, 1);
  assert.equal(report.packs[0].pack, "mixed");
  assert.equal(hasBlockingFailures(report), true);
  assert.match(markdown, /\| mixed \| 6 \|/);
  assert.match(markdown, /missing-document/);
  assert.equal(renderMarkdownReport(report), markdown);
});

test("reports without issues do not end with a blank line", () => {
  const report = buildReport([]);
  const markdown = renderMarkdownReport(report);

  assert.equal(markdown.endsWith("## Issues\n"), true);
  assert.equal(markdown.endsWith("## Issues\n\n"), false);
});

