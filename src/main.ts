// main.ts — CLI of ARA 1341 Classic Cinema Guide (Guia de Cinema Clássico).
//
//   bin/ara1341 demo [--json]
//   bin/ara1341 recommend exemplo/pedido.json [--json]
//   bin/ara1341 catalog [--json]
//   bin/ara1341 grafico [file.svg]
//   bin/ara1341 serve [--porta 13410]
//   bin/ara1341 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { CATALOG, ErroCinema, catalogSummary, recommend } from "./cinema.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1341 · Classic Cinema Guide ${VERSAO}
Stories and screenplays of classic cinema — local and private.

A built-in catalog of 20 classics (1922–1973) with title, year,
director, themes, moods and runtime. Tell it a mood, themes, a
maximum runtime and a favourite era, and it ranks recommendations,
plans a screening path for the evening (doors 19:00, intermissions)
and shows the three-act structure of every pick. It streams nothing
and knows no rights or availability — it is a guide, not a cinema.

Usage:
  ./bin/ara1341 demo                          offline demo (fixed request)
  ./bin/ara1341 demo --json                   the same demo as JSON
  ./bin/ara1341 recommend exemplo/pedido.json ranked picks from a JSON request
  ./bin/ara1341 recommend file.json --json    full guide as JSON
  ./bin/ara1341 catalog                       list the built-in catalog
  ./bin/ara1341 grafico                       print assets/grafico.svg
  ./bin/ara1341 grafico out.svg               write the chart to out.svg
  ./bin/ara1341 serve                         cinema room at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1341 --version                     version
  ./bin/ara1341 help                          this help

Request JSON: {"mood":"romantic","themes":["love","city"],
  "maxMinutes":130,"era":"golden","limit":5}
Moods: joyful melancholic tense romantic contemplative adventurous dark uplifting
Themes: love identity power city war family justice art journey society memory technology
Eras: silent golden postwar newwave seventies
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1341 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "recommend" || cmd === "recomendar") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new ErroCinema("usage: ara1341 recommend <request.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroCinema(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const guide = recommend(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(guide, null, 2) : relatorioDemo(guide, `request from ${file}`).trimEnd());
    } else if (cmd === "catalog" || cmd === "catalogo") {
      if (rest.includes("--json")) console.log(JSON.stringify({ ...catalogSummary(), films: CATALOG }, null, 2));
      else {
        const s = catalogSummary();
        console.log(`ARA 1341 catalog — ${s.count} classics · ${s.totalMinutes} minutes in total`);
        for (const film of CATALOG)
          console.log(`  ${film.year}  ${film.title.padEnd(24)} ${film.director.padEnd(26)} ${String(film.minutes).padStart(3)}min  ${film.moods.join("/")}`);
      }
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroCinema("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
