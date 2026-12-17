// pagina.ts — trilingual cinema room (EN default, PT, ES).
// Velvet-red screening room: marquee bulbs, glowing screen hero with
// curtains, seat rows. Every UI string comes from DICIONARIOS; all three
// languages share the exact same key set (tests/i18n.test.ts).
// Preference saved in localStorage; English is the default.

export const DICIONARIOS = {
  en: {
    title: "Classic Cinema Guide",
    subtitle: "Stories and screenplays of classic cinema: tell the usher your mood and take your seat.",
    marquee: "Now showing · local only",
    tonight: "Tonight's feature",
    mood: "Mood", theme: "Theme", era: "Era", maxMinutes: "Longest film (min)",
    any: "Any", recommend: "Ask the usher", loadDemo: "Tonight's programme (demo)",
    picks: "Ranked picks", path: "Screening path", acts: "Three acts",
    act1: "Act I · Setup", act2: "Act II · Confrontation", act3: "Act III · Resolution",
    score: "score", minutes: "min", director: "Directed by",
    opener: "Opener", feature: "Feature", closer: "Closer",
    doors: "Doors 19:00 · 15 min intermissions", ends: "Evening ends",
    catalog: "classics in the catalog", considered: "fit your evening",
    loading: "Dimming the lights…", error: "The projector jammed. Check the request and try again.",
    noPicks: "No classic fits that evening. Loosen the runtime.",
    mood_joyful: "Joyful", mood_melancholic: "Melancholic", mood_tense: "Tense",
    mood_romantic: "Romantic", mood_contemplative: "Contemplative", mood_adventurous: "Adventurous",
    mood_dark: "Dark", mood_uplifting: "Uplifting",
    theme_love: "Love", theme_identity: "Identity", theme_power: "Power", theme_city: "The city",
    theme_war: "War", theme_family: "Family", theme_justice: "Justice", theme_art: "Art",
    theme_journey: "Journey", theme_society: "Society", theme_memory: "Memory", theme_technology: "Technology",
    era_silent: "Silent era", era_golden: "Golden age", era_postwar: "Post-war", era_newwave: "New waves", era_seventies: "Seventies",
    reason_mood_primary: "exactly your mood", reason_mood_match: "fits your mood",
    reason_era_match: "your era", reason_fits_evening: "fits the evening", reason_acclaim: "enduring acclaim",
    reason_theme: "theme",
    limits: "Honest limits: a curated guide of 20 famous classics with original one-line stories. It streams nothing, knows no rights or availability, and its scores are one usher's opinion — yours may differ, happily.",
    footer: "ARA 1341 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Guia de Cinema Clássico",
    subtitle: "Histórias e roteiros do cinema clássico: diga seu humor ao lanterninha e ocupe seu assento.",
    marquee: "Em cartaz · só local",
    tonight: "Filme da noite",
    mood: "Humor", theme: "Tema", era: "Era", maxMinutes: "Filme mais longo (min)",
    any: "Qualquer", recommend: "Perguntar ao lanterninha", loadDemo: "Programa da noite (demo)",
    picks: "Escolhas ranqueadas", path: "Caminho de exibição", acts: "Três atos",
    act1: "Ato I · Apresentação", act2: "Ato II · Confronto", act3: "Ato III · Resolução",
    score: "pontos", minutes: "min", director: "Direção de",
    opener: "Abertura", feature: "Principal", closer: "Encerramento",
    doors: "Portas às 19:00 · intervalos de 15 min", ends: "A noite termina",
    catalog: "clássicos no catálogo", considered: "cabem na sua noite",
    loading: "Apagando as luzes…", error: "O projetor travou. Confira o pedido e tente de novo.",
    noPicks: "Nenhum clássico cabe nessa noite. Afrouxe a duração.",
    mood_joyful: "Alegre", mood_melancholic: "Melancólico", mood_tense: "Tenso",
    mood_romantic: "Romântico", mood_contemplative: "Contemplativo", mood_adventurous: "Aventureiro",
    mood_dark: "Sombrio", mood_uplifting: "Inspirador",
    theme_love: "Amor", theme_identity: "Identidade", theme_power: "Poder", theme_city: "A cidade",
    theme_war: "Guerra", theme_family: "Família", theme_justice: "Justiça", theme_art: "Arte",
    theme_journey: "Jornada", theme_society: "Sociedade", theme_memory: "Memória", theme_technology: "Tecnologia",
    era_silent: "Era muda", era_golden: "Era de ouro", era_postwar: "Pós-guerra", era_newwave: "Novas ondas", era_seventies: "Anos setenta",
    reason_mood_primary: "exatamente seu humor", reason_mood_match: "combina com seu humor",
    reason_era_match: "sua era", reason_fits_evening: "cabe na noite", reason_acclaim: "aclamação duradoura",
    reason_theme: "tema",
    limits: "Limites honestos: um guia curado de 20 clássicos famosos com histórias originais de uma linha. Não transmite nada, não conhece direitos nem disponibilidade, e os pontos são opinião de um lanterninha — a sua pode diferir, felizmente.",
    footer: "ARA 1341 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Guía de Cine Clásico",
    subtitle: "Historias y guiones del cine clásico: dile tu ánimo al acomodador y toma tu butaca.",
    marquee: "En cartelera · solo local",
    tonight: "Película de la noche",
    mood: "Ánimo", theme: "Tema", era: "Época", maxMinutes: "Película más larga (min)",
    any: "Cualquiera", recommend: "Preguntar al acomodador", loadDemo: "Programa de la noche (demo)",
    picks: "Selección ordenada", path: "Ruta de exhibición", acts: "Tres actos",
    act1: "Acto I · Planteamiento", act2: "Acto II · Confrontación", act3: "Acto III · Resolución",
    score: "puntos", minutes: "min", director: "Dirigida por",
    opener: "Apertura", feature: "Principal", closer: "Cierre",
    doors: "Puertas 19:00 · intermedios de 15 min", ends: "La noche termina",
    catalog: "clásicos en el catálogo", considered: "caben en tu noche",
    loading: "Apagando las luces…", error: "El proyector se atascó. Revisa el pedido e inténtalo de nuevo.",
    noPicks: "Ningún clásico cabe en esa noche. Afloja la duración.",
    mood_joyful: "Alegre", mood_melancholic: "Melancólico", mood_tense: "Tenso",
    mood_romantic: "Romántico", mood_contemplative: "Contemplativo", mood_adventurous: "Aventurero",
    mood_dark: "Oscuro", mood_uplifting: "Inspirador",
    theme_love: "Amor", theme_identity: "Identidad", theme_power: "Poder", theme_city: "La ciudad",
    theme_war: "Guerra", theme_family: "Familia", theme_justice: "Justicia", theme_art: "Arte",
    theme_journey: "Viaje", theme_society: "Sociedad", theme_memory: "Memoria", theme_technology: "Tecnología",
    era_silent: "Era muda", era_golden: "Época dorada", era_postwar: "Posguerra", era_newwave: "Nuevas olas", era_seventies: "Años setenta",
    reason_mood_primary: "exactamente tu ánimo", reason_mood_match: "va con tu ánimo",
    reason_era_match: "tu época", reason_fits_evening: "cabe en la noche", reason_acclaim: "aclamación duradera",
    reason_theme: "tema",
    limits: "Límites honestos: una guía curada de 20 clásicos famosos con historias originales de una línea. No transmite nada, no conoce derechos ni disponibilidad, y los puntos son opinión de un acomodador: la tuya puede diferir, felizmente.",
    footer: "ARA 1341 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
};

export function paginaHtml(): string {
  const i18n = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1341 · Classic Cinema Guide</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;font-family:Georgia,'Times New Roman',serif;color:#f6e7d8;
    background:radial-gradient(1100px 520px at 50% -8%,#5a0f1e 0%,#2a060f 52%,#14030a 100%);min-height:100vh}
  .wrap{max-width:1120px;margin:0 auto;padding:18px 16px 44px}
  .marquee{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;
    border:2px solid #e8b64c;border-radius:18px;padding:12px 16px;background:rgba(20,3,10,.72);
    box-shadow:0 0 0 4px rgba(232,182,76,.14),0 18px 44px rgba(0,0,0,.5)}
  .bulbs{display:flex;gap:7px;flex-wrap:wrap}
  .bulb{width:11px;height:11px;border-radius:50%;background:#ffd98a;box-shadow:0 0 12px 3px rgba(255,196,86,.75);animation:chase 1.1s infinite alternate}
  .bulb:nth-child(even){animation-delay:.55s;background:#c2243f;box-shadow:0 0 10px 2px rgba(194,36,63,.7)}
  @keyframes chase{from{opacity:.45}to{opacity:1}}
  .pill{font-family:system-ui,sans-serif;font-size:12px;letter-spacing:.14em;text-transform:uppercase;
    color:#ffd98a;border:1px solid rgba(232,182,76,.55);padding:6px 12px;border-radius:999px}
  .langs{display:flex;gap:6px;flex-wrap:wrap}
  .langs button{font-family:system-ui,sans-serif;font-weight:700;cursor:pointer;border-radius:999px;
    border:1px solid rgba(232,182,76,.6);background:transparent;color:#f6e7d8;padding:7px 14px}
  .langs button.on{background:#c2243f;border-color:#e8b64c;color:#fff}
  h1{font-size:clamp(30px,5.4vw,52px);margin:26px 0 6px;text-align:center;letter-spacing:.01em;color:#ffe9c9}
  .sub{text-align:center;color:#d9a7ad;max-width:720px;margin:0 auto 22px;font-size:17px;line-height:1.5}
  .screen{position:relative;border-radius:14px;overflow:hidden;border:1px solid rgba(232,182,76,.5);
    background:linear-gradient(160deg,#fdf6e3,#e9dcc0 55%,#c9b489);
    color:#2a060f;padding:34px 12% 30px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.55)}
  .screen:before,.screen:after{content:"";position:absolute;top:0;bottom:0;width:9%;
    background:repeating-linear-gradient(90deg,#7d1226 0 14px,#4d0a18 14px 28px)}
  .screen:before{left:0}.screen:after{right:0}
  .screen .kicker{font-family:system-ui,sans-serif;letter-spacing:.3em;text-transform:uppercase;font-size:12px;color:#8a5a1d}
  .screen h2{font-size:clamp(28px,5vw,46px);margin:10px 0 4px}
  .screen .meta{font-family:system-ui,sans-serif;color:#5c4632}
  .screen .story{font-style:italic;font-size:18px;margin:14px auto 0;max-width:560px;line-height:1.55}
  .seats{display:flex;flex-direction:column;gap:7px;align-items:center;margin:20px 0 4px}
  .row{display:flex;gap:7px;flex-wrap:wrap;justify-content:center}
  .seat{width:34px;height:26px;border-radius:9px 9px 4px 4px;background:linear-gradient(180deg,#a31b34,#5f0d1f);
    border:1px solid rgba(232,182,76,.35)}
  .seat.taken{background:linear-gradient(180deg,#e8b64c,#a97c24)}
  .panel{background:rgba(255,244,230,.055);border:1px solid rgba(232,182,76,.28);border-radius:20px;
    padding:18px;margin-top:20px;backdrop-filter:blur(8px)}
  .controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px}
  label{font-family:system-ui,sans-serif;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#d9a7ad;display:block}
  select,input{width:100%;margin-top:6px;padding:11px;border-radius:12px;border:1px solid rgba(232,182,76,.4);
    background:#1e040c;color:#ffe9c9;font-size:15px}
  .actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}
  .btn{font-family:system-ui,sans-serif;font-weight:700;cursor:pointer;border-radius:999px;padding:12px 20px;
    border:1px solid #e8b64c;background:#c2243f;color:#fff;font-size:15px}
  .btn.ghost{background:transparent;color:#ffd98a}
  .stats{display:flex;gap:12px;flex-wrap:wrap;margin-top:16px;font-family:system-ui,sans-serif}
  .stat{flex:1 1 150px;border:1px solid rgba(232,182,76,.25);border-radius:16px;padding:12px 14px;background:rgba(20,3,10,.5)}
  .stat b{display:block;font-size:30px;color:#ffd98a}
  .stat span{color:#d9a7ad;font-size:13px}
  h3{color:#ffe9c9;font-size:23px;margin:26px 0 12px}
  .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}
  .card{border:1px solid rgba(232,182,76,.3);border-radius:18px;padding:16px;background:linear-gradient(170deg,rgba(125,18,38,.5),rgba(20,3,10,.72))}
  .card .rank{font-family:system-ui,sans-serif;color:#ffd98a;font-weight:800}
  .card h4{margin:6px 0 2px;font-size:21px;color:#fff3df}
  .card .meta{font-family:system-ui,sans-serif;color:#d9a7ad;font-size:13px}
  .card p{line-height:1.5;color:#f0d9c8}
  .tags{display:flex;gap:6px;flex-wrap:wrap}
  .tag{font-family:system-ui,sans-serif;font-size:11.5px;border:1px solid rgba(232,182,76,.45);color:#ffd98a;border-radius:999px;padding:3px 9px}
  .path{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}
  .step{border-left:4px solid #e8b64c;border-radius:12px;background:rgba(20,3,10,.55);padding:12px 14px}
  .step b{font-size:24px;color:#ffd98a;font-family:system-ui,sans-serif}
  .acts{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}
  .act{border-radius:16px;padding:14px;background:rgba(255,244,230,.06);border:1px solid rgba(232,182,76,.22);line-height:1.55}
  .act b{display:block;font-family:system-ui,sans-serif;color:#ffd98a;margin-bottom:6px;font-size:13px;letter-spacing:.08em;text-transform:uppercase}
  .limits,.foot{color:#b97f89;line-height:1.6;margin-top:24px;font-size:14.5px}
  @media(max-width:560px){.screen{padding:26px 13% 22px}.seat{width:26px;height:21px}}
</style>
</head>
<body>
<div class="wrap">
  <div class="marquee">
    <div class="bulbs" aria-hidden="true">${"<span class='bulb'></span>".repeat(14)}</div>
    <span class="pill" data-i18n="marquee"></span>
    <div class="langs" role="group" aria-label="Language">
      <button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button>
    </div>
  </div>
  <h1 data-i18n="title"></h1>
  <p class="sub" data-i18n="subtitle"></p>

  <section class="screen" aria-live="polite">
    <div class="kicker" data-i18n="tonight"></div>
    <h2 id="screen-title">…</h2>
    <div class="meta" id="screen-meta"></div>
    <p class="story" id="screen-story"></p>
  </section>
  <div class="seats" aria-hidden="true">
    <div class="row">${"<span class='seat'></span>".repeat(9)}</div>
    <div class="row">${"<span class='seat'></span>".repeat(4)}<span class="seat taken"></span><span class="seat taken"></span>${"<span class='seat'></span>".repeat(5)}</div>
    <div class="row">${"<span class='seat'></span>".repeat(13)}</div>
  </div>

  <section class="panel">
    <div class="controls">
      <div><label data-i18n="mood"></label><select id="f-mood"></select></div>
      <div><label data-i18n="theme"></label><select id="f-theme"></select></div>
      <div><label data-i18n="era"></label><select id="f-era"></select></div>
      <div><label data-i18n="maxMinutes"></label><input id="f-max" type="number" min="30" max="600" value="130"></div>
    </div>
    <div class="actions">
      <button class="btn" id="btn-rec" data-i18n="recommend"></button>
      <button class="btn ghost" id="btn-demo" data-i18n="loadDemo"></button>
    </div>
    <div class="stats" id="stats"></div>
  </section>

  <h3 data-i18n="picks"></h3>
  <div class="cards" id="cards"><p data-i18n="loading"></p></div>

  <h3 data-i18n="path"></h3>
  <p class="sub" style="text-align:left;margin:0 0 10px" data-i18n="doors"></p>
  <div class="path" id="path"></div>

  <h3 data-i18n="acts"></h3>
  <div class="acts" id="acts"></div>

  <p class="limits" data-i18n="limits"></p>
  <p class="foot" data-i18n="footer"></p>
</div>
<script id="i18n-data" type="application/json">${i18n}</script>
<script>
const D = JSON.parse(document.getElementById("i18n-data").textContent);
const MOODS = ["joyful","melancholic","tense","romantic","contemplative","adventurous","dark","uplifting"];
const THEMES = ["love","identity","power","city","war","family","justice","art","journey","society","memory","technology"];
const ERAS = ["silent","golden","postwar","newwave","seventies"];
let lang = localStorage.getItem("ara1341-lang") || "en";
if (!D[lang]) lang = "en";
let guide = null;
const t = (k) => (D[lang] && D[lang][k]) || D.en[k] || k;
const esc = (s) => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");

function fillSelect(id, values, prefix, current) {
  const el = document.getElementById(id);
  el.innerHTML = '<option value="">' + esc(t("any")) + "</option>" +
    values.map((v) => '<option value="' + v + '"' + (v === current ? " selected" : "") + ">" + esc(t(prefix + v)) + "</option>").join("");
}
function applyLang() {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1341 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
  fillSelect("f-mood", MOODS, "mood_", document.getElementById("f-mood").value || "romantic");
  fillSelect("f-theme", THEMES, "theme_", document.getElementById("f-theme").value || "love");
  fillSelect("f-era", ERAS, "era_", document.getElementById("f-era").value);
  if (guide) render();
}
function reasonText(r) {
  if (r.startsWith("theme_")) return t("reason_theme") + ": " + t("theme_" + r.slice(6));
  return t("reason_" + r);
}
function render() {
  const g = guide, top = g.recommendations[0];
  document.getElementById("screen-title").textContent = top ? top.title : t("noPicks");
  document.getElementById("screen-meta").textContent = top
    ? top.year + " · " + t("director") + " " + top.director + " · " + top.minutes + " " + t("minutes") + " · " + t("era_" + top.era) : "";
  document.getElementById("screen-story").textContent = top ? top.story : "";
  document.getElementById("stats").innerHTML =
    '<div class="stat"><b>' + g.catalogSize + "</b><span>" + esc(t("catalog")) + "</span></div>" +
    '<div class="stat"><b>' + g.considered + "</b><span>" + esc(t("considered")) + "</span></div>" +
    '<div class="stat"><b>' + g.evening.endsAt + "</b><span>" + esc(t("ends")) + "</span></div>";
  document.getElementById("cards").innerHTML = g.recommendations.length ? g.recommendations.map((r, i) =>
    '<article class="card"><span class="rank">#' + (i + 1) + " · " + r.score + " " + esc(t("score")) + "</span>" +
    "<h4>" + esc(r.title) + " (" + r.year + ")</h4>" +
    '<div class="meta">' + esc(t("director")) + " " + esc(r.director) + " · " + r.minutes + " " + esc(t("minutes")) + " · " + esc(t("era_" + r.era)) + "</div>" +
    "<p>" + esc(r.story) + "</p>" +
    '<div class="tags">' + r.moods.map((m) => '<span class="tag">' + esc(t("mood_" + m)) + "</span>").join("") +
    r.reasons.map((x) => '<span class="tag">' + esc(reasonText(x)) + "</span>").join("") + "</div></article>"
  ).join("") : "<p>" + esc(t("noPicks")) + "</p>";
  document.getElementById("path").innerHTML = g.screeningPath.map((s) =>
    '<div class="step"><b>' + s.startsAt + "</b><div>" + esc(t(s.role)) + " · " + esc(s.title) +
    " (" + s.minutes + " " + esc(t("minutes")) + ")</div></div>").join("");
  document.getElementById("acts").innerHTML = top ?
    [["act1", top.acts.setup], ["act2", top.acts.confrontation], ["act3", top.acts.resolution]]
      .map(([k, v]) => '<div class="act"><b>' + esc(t(k)) + "</b>" + esc(v) + "</div>").join("") : "";
}
async function load(url, body) {
  try {
    const res = body
      ? await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })
      : await fetch(url);
    if (!res.ok) throw new Error("bad");
    guide = await res.json();
    render();
  } catch (e) {
    document.getElementById("cards").innerHTML = "<p>" + esc(t("error")) + "</p>";
  }
}
document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => {
  lang = b.dataset.lang;
  localStorage.setItem("ara1341-lang", lang);
  applyLang();
}));
document.getElementById("btn-demo").addEventListener("click", () => load("/api/demo"));
document.getElementById("btn-rec").addEventListener("click", () => {
  const mood = document.getElementById("f-mood").value;
  const theme = document.getElementById("f-theme").value;
  const era = document.getElementById("f-era").value;
  const max = Number(document.getElementById("f-max").value);
  load("/api/recommend", {
    ...(mood ? { mood } : {}), themes: theme ? [theme] : [],
    ...(era ? { era } : {}), ...(max ? { maxMinutes: max } : {}), limit: 6,
  });
});
applyLang();
load("/api/demo");
</script>
</body>
</html>
`;
}
