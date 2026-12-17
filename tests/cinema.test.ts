import { test } from "node:test";
import assert from "node:assert/strict";
import { CATALOG, ErroCinema, catalogSummary, eraOf, recommend } from "../src/cinema.ts";
import { executarDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("catalog has 20 classics with complete metadata", () => {
  assert.equal(CATALOG.length, 20);
  const ids = new Set(CATALOG.map((f) => f.id));
  assert.equal(ids.size, 20);
  for (const film of CATALOG) {
    assert.ok(film.title && film.director && film.year >= 1922 && film.year <= 1973);
    assert.ok(film.minutes >= 60 && film.moods.length >= 2 && film.themes.length >= 2);
    assert.ok(film.story.length > 20 && film.acts.setup && film.acts.confrontation && film.acts.resolution);
  }
  const s = catalogSummary();
  assert.equal(Object.values(s.byEra).reduce((a, b) => a + b, 0), 20);
});

test("era boundaries", () => {
  assert.equal(eraOf(1927), "silent");
  assert.equal(eraOf(1942), "golden");
  assert.equal(eraOf(1954), "postwar");
  assert.equal(eraOf(1962), "newwave");
  assert.equal(eraOf(1972), "seventies");
});

test("demo is deterministic and Casablanca tops the romantic evening", () => {
  const a = executarDemo(), b = executarDemo();
  assert.deepEqual(a, b);
  assert.equal(a.summary.topPick, "casablanca");
  assert.equal(a.recommendations.length, 5);
  for (let i = 1; i < a.recommendations.length; i++)
    assert.ok(a.recommendations[i - 1].score >= a.recommendations[i].score);
  for (const r of a.recommendations) assert.ok(r.minutes <= 130);
});

test("mood, theme, era and runtime all move the ranking", () => {
  const tense = recommend({ mood: "tense", maxMinutes: 120 });
  assert.ok(tense.recommendations[0].moods.includes("tense"));
  const silent = recommend({ era: "silent", limit: 3 });
  assert.ok(silent.recommendations.every((r) => r.era === "silent"));
  const short = recommend({ maxMinutes: 90, limit: 12 });
  assert.ok(short.recommendations.every((r) => r.minutes <= 90));
  assert.ok(short.considered < short.catalogSize);
  const themed = recommend({ themes: ["technology"], limit: 3 });
  assert.ok(themed.recommendations[0].themes.includes("technology"));
  assert.ok(themed.recommendations[0].reasons.includes("theme_technology"));
});

test("screening path starts 19:00 with intermissions and a consistent evening", () => {
  const g = executarDemo();
  assert.equal(g.screeningPath[0].startsAt, "19:00");
  assert.equal(g.screeningPath.length, 3);
  assert.deepEqual(g.screeningPath.map((s) => s.role), ["opener", "feature", "closer"]);
  assert.equal(g.evening.totalMinutes, g.evening.screenMinutes + 30);
  assert.equal(g.evening.intermissions, 2);
});

test("invalid requests are rejected with clear errors", () => {
  assert.throws(() => recommend({ mood: "sleepy" }), ErroCinema);
  assert.throws(() => recommend({ themes: ["aliens"] }), ErroCinema);
  assert.throws(() => recommend({ era: "future" }), ErroCinema);
  assert.throws(() => recommend({ maxMinutes: 10 }), ErroCinema);
  assert.throws(() => recommend({ limit: 99 }), ErroCinema);
  assert.throws(() => recommend("nope"), ErroCinema);
});

test("empty request still ranks by acclaim; tiny evening can be empty", () => {
  const g = recommend({});
  assert.equal(g.recommendations.length, 5);
  assert.ok(g.recommendations[0].acclaim >= 9.4);
  const none = recommend({ maxMinutes: 60 });
  assert.equal(none.recommendations.length, 0);
  assert.equal(none.summary.topPick, null);
  assert.equal(none.evening.films, 0);
});

test("grafico is deterministic SVG mentioning the top pick", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.ok(svg.startsWith("<svg"));
  assert.ok(svg.includes("Casablanca"));
});
