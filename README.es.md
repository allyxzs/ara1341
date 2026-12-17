# ARA 1341 · Guía de Cine Clásico

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demostración de ARA 1341 Guía de Cine Clásico](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo de ARA 1341" width="96" align="left">

**Toma tu butaca: historias y guiones del cine clásico, ordenados
para tu ánimo, tu noche y tu época favorita — localmente.**

ARA 1341 es una sala de cine de terciopelo rojo en tu propia máquina.
Dentro hay un catálogo curado de 20 clásicos (1922–1973) con título,
año, director, temas, ánimos y duración, una historia original de una
línea para cada uno y notas sobre su estructura en tres actos. Dile
al acomodador un ánimo, temas, la película más larga que tu noche
permite y una época que ames, y ordenará la selección, planeará una
ruta de exhibición (puertas 19:00, intermedios de 15 minutos) y
encenderá la película de la noche en la pantalla grande. Todo
funciona localmente: sin cuenta, sin telemetría, sin red externa,
cero dependencias (solo la biblioteca estándar de Node 22+).

<br clear="left">

![La sala de terciopelo rojo: marquesina, pantalla y filas de butacas](assets/print.png)

## Qué hace

- **Catálogo integrado de 20 clásicos** — de *Nosferatu* (1922) a
  *Amarcord* (1973): era muda, época dorada, posguerra, nuevas olas y
  años setenta, cada uno con director, duración, ánimos, temas, nota
  de aclamación, historia de una línea y notas de los tres actos
  (planteamiento, confrontación, resolución).
- **Recomendaciones ordenadas** — ánimo (el acierto principal vale más
  que el secundario), temas en común, preferencia de época, bono de
  ajuste a tu duración máxima y aclamación duradera forman una sola
  puntuación, con los motivos listados por selección. El tope de
  duración es un filtro rígido.
- **Ruta de exhibición** — los tres primeros se vuelven apertura,
  principal y cierre, con horarios desde las 19:00, intermedios,
  duración total de la noche y la hora en que termina.
- **Sala trilingüe** — interfaz completa en inglés (por defecto),
  portugués y español, con selector EN/PT/ES visible y preferencia
  guardada en `localStorage`. El héroe es la pantalla encendida entre
  cortinas de terciopelo, bajo una marquesina de bombillas y sobre
  filas de butacas rojas.

![Puntuaciones de la demo, generadas por el propio agente](assets/grafico.svg)

## Ejemplo real (demo determinística)

```console
$ ./bin/ara1341 demo
ARA 1341 Classic Cinema Guide — demo (fixed request) (2026-12-17)
Request: mood=romantic themes=love,city max=130min era=any
Catalog: 20 classics · considered 15 within the evening

Ranked recommendations (score):
  1. Casablanca (1942) — Michael Curtiz · 102min · golden · score 88.47
  2. City Lights (1931) — Charlie Chaplin · 87min · golden · score 87.87
  3. Vertigo (1958) — Alfred Hitchcock · 128min · postwar · score 74.93
  4. Rear Window (1954) — Alfred Hitchcock · 112min · postwar · score 74.6
  5. Some Like It Hot (1959) — Billy Wilder · 121min · postwar · score 58.8

Top pick: Casablanca — A cynical café owner must choose between love and virtue.
Three acts of the top pick:
  I.   Rick runs his café above the war's refugee crossroads.
  II.  Ilsa returns, and two letters of transit change hands.
  III. Rick gives up Ilsa so she and Victor can escape.

Screening path (doors 19:00, 15min intermissions):
  19:00  opener  Casablanca (102min)
  20:57  feature City Lights (87min)
  22:39  closer  Vertigo (128min)
Evening: 3 films · 317min on screen · ends 00:47
```

## Cómo ejecutar

Requiere Node 22+ (type stripping nativo de TypeScript). Sin instalación.

```console
./bin/ara1341 demo                          # demo sin conexión, pedido fijo
./bin/ara1341 demo --json                   # la misma demo en JSON
./bin/ara1341 recommend exemplo/pedido.json # selección desde un pedido
./bin/ara1341 catalog                       # lista los 20 clásicos
./bin/ara1341 grafico                       # imprime assets/grafico.svg
./bin/ara1341 serve                         # sala en http://127.0.0.1:13410/
./bin/ara1341 --version
make test                                   # node --test tests/*.test.ts
make check                                  # pruebas + diff del gráfico + demo + ejemplo
```

JSON del pedido (`exemplo/pedido.json`):

```json
{"mood":"tense","themes":["justice","city"],"maxMinutes":115,"era":"postwar","limit":5}
```

Ánimos: `joyful melancholic tense romantic contemplative adventurous
dark uplifting`. Temas: `love identity power city war family justice
art journey society memory technology`. Épocas: `silent golden
postwar newwave seventies`.

## API local (solo 127.0.0.1:13410)

| Ruta | Qué devuelve |
|---|---|
| `GET /` | la sala de cine trilingüe |
| `GET /api/health` | `{"ok":true,"agente":"ara1341","porta":13410}` |
| `GET /api/demo` | la guía de la demo determinística en JSON |
| `GET /api/catalog` | resumen del catálogo + las 20 películas |
| `POST /api/recommend` | guía ordenada para un pedido JSON |

## Pruebas

`make test` ejecuta la suite de Node: integridad del catálogo (20
películas, metadatos completos, fronteras de época), demo
determinística con *Casablanca* arriba, orden movido por
ánimo/tema/época/duración, aritmética de la ruta de exhibición,
errores de pedido inválido, gráfico determinístico, la API HTTP
(health, demo, catálogo, recommend, 400/404 limpios) y el contrato
trilingüe (claves EN/PT/ES idénticas, selector, inglés por defecto,
`localStorage`, tres README enlazados arriba).

## Privacidad

Local y privado por diseño: el servidor escucha solo en `127.0.0.1`,
sin cuenta, sin telemetría, sin CDN y sin ninguna llamada de red
externa. Tu ánimo nunca sale de la máquina.

## Límites honestos

Una guía curada de 20 clásicos famosos con historias originales de una
línea y bocetos de los tres actos: no es una base de datos de cine ni
un servicio de streaming. No sabe nada de derechos, disponibilidad o
dónde ver, las notas de aclamación son opinión de un acomodador y las
notas de actos bocetan premisas en vez de analizar guiones en
profundidad. Los spoilers quedan al nivel de la premisa, salvo cuando
el final *es* la parte famosa.

## Licencia

MIT © 2026 allyxzs — ver [LICENSE](LICENSE).

*ARA 1341 · Guia de Cinema Clássico — conta histórias e roteiros de
cinema clássico (família ARA 13xx).*
