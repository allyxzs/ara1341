// grafico.ts — deterministic SVG: demo recommendation scores as marquee
// bars (velvet red / gold) with runtime markers.
import { executarDemo } from "./demo.ts";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export function gerarGrafico(): string {
  const g = executarDemo();
  const W = 880, H = 460, left = 70, right = 30, top = 64, bottom = 86;
  const plotW = W - left - right, plotH = H - top - bottom;
  const n = g.recommendations.length;
  const slot = plotW / n, barW = Math.min(72, slot * 0.55);
  const maxScore = Math.max(...g.recommendations.map((r) => r.score), 1);
  const y = (v: number) => top + plotH - (v / (maxScore * 1.12)) * plotH;
  const grid = [0, 0.25, 0.5, 0.75, 1].map((p) => {
    const v = Math.round(maxScore * p);
    return `<line x1="${left}" y1="${y(v).toFixed(1)}" x2="${W - right}" y2="${y(v).toFixed(1)}" stroke="#4a1420" stroke-width="1"/>` +
      `<text x="${left - 10}" y="${(y(v) + 4).toFixed(1)}" fill="#c98a94" font-size="12" text-anchor="end">${v}</text>`;
  }).join("\n");
  const bars = g.recommendations.map((r, i) => {
    const x = left + slot * i + (slot - barW) / 2;
    const words = r.title.split(" ");
    const line1 = words.slice(0, 2).join(" "), line2 = words.slice(2).join(" ");
    return [
      `<rect x="${x.toFixed(1)}" y="${y(r.score).toFixed(1)}" width="${barW.toFixed(1)}" height="${(top + plotH - y(r.score)).toFixed(1)}" rx="8" fill="${i === 0 ? "#e8b64c" : "#c2243f"}"/>`,
      `<text x="${(x + barW / 2).toFixed(1)}" y="${(y(r.score) - 10).toFixed(1)}" fill="#ffe9c9" font-size="14" font-weight="bold" text-anchor="middle">${r.score}</text>`,
      `<text x="${(x + barW / 2).toFixed(1)}" y="${H - bottom + 24}" fill="#f3d9dc" font-size="12.5" text-anchor="middle">${esc(line1)}</text>`,
      line2 ? `<text x="${(x + barW / 2).toFixed(1)}" y="${H - bottom + 42}" fill="#f3d9dc" font-size="12.5" text-anchor="middle">${esc(line2)}</text>` : "",
      `<text x="${(x + barW / 2).toFixed(1)}" y="${H - bottom + 62}" fill="#b97f89" font-size="11" text-anchor="middle">${r.year} · ${r.minutes}min</text>`,
    ].join("\n");
  }).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Classic cinema recommendation scores">
<rect width="${W}" height="${H}" fill="#160409"/>
<text x="${left}" y="34" fill="#ffe9c9" font-family="system-ui,sans-serif" font-size="21" font-weight="bold">ARA 1341 · Classic Cinema Guide — demo scores</text>
<text x="${left}" y="54" fill="#c98a94" font-family="system-ui,sans-serif" font-size="13">Romantic mood · love + city · up to 130min · ${g.referenceDate} · gold = top pick</text>
<g font-family="system-ui,sans-serif">
${grid}
${bars}
</g>
</svg>
`;
}
