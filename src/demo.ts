// demo.ts — deterministic offline demo: a fixed request, fixed date.
import { recommend } from "./cinema.ts";
import type { Guide } from "./cinema.ts";

export const DATA_REFERENCIA = "2026-12-17";
export const PEDIDO_DEMO = { mood: "romantic", themes: ["love", "city"], maxMinutes: 130, limit: 5 };

export function executarDemo(): Guide {
  return recommend(PEDIDO_DEMO, DATA_REFERENCIA);
}

export function relatorioDemo(g: Guide = executarDemo(), titulo = "demo (fixed request)"): string {
  const r = g.request;
  const lines = [
    `ARA 1341 Classic Cinema Guide — ${titulo} (${g.referenceDate})`,
    `Request: mood=${r.mood ?? "any"} themes=${r.themes.join(",") || "any"} max=${r.maxMinutes ?? "any"}min era=${r.era ?? "any"}`,
    `Catalog: ${g.catalogSize} classics · considered ${g.considered} within the evening`,
    "",
    "Ranked recommendations (score):",
    ...g.recommendations.map((x, i) =>
      `  ${i + 1}. ${x.title} (${x.year}) — ${x.director} · ${x.minutes}min · ${x.era} · score ${x.score}`),
    "",
    `Top pick: ${g.recommendations[0]?.title ?? "—"} — ${g.recommendations[0]?.story ?? ""}`,
    "Three acts of the top pick:",
    `  I.   ${g.recommendations[0]?.acts.setup ?? ""}`,
    `  II.  ${g.recommendations[0]?.acts.confrontation ?? ""}`,
    `  III. ${g.recommendations[0]?.acts.resolution ?? ""}`,
    "",
    "Screening path (doors 19:00, 15min intermissions):",
    ...g.screeningPath.map((s) => `  ${s.startsAt}  ${s.role.padEnd(7)} ${s.title} (${s.minutes}min)`),
    `Evening: ${g.evening.films} films · ${g.evening.screenMinutes}min on screen · ends ${g.evening.endsAt}`,
    `Eras covered: ${g.summary.erasCovered.join(", ")} · average ${g.summary.averageMinutes}min`,
    "Note: a curated guide of famous classics with original one-line",
    "stories — no streaming, no rights, no spoilers beyond the premise.",
  ];
  return lines.join("\n") + "\n";
}
