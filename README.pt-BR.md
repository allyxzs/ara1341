# ARA 1341 · Guia de Cinema Clássico

[English](README.md) · **Português** · [Español](README.es.md)

![Demonstração do ARA 1341 Guia de Cinema Clássico](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1341" width="96" align="left">

**Ocupe seu assento: histórias e roteiros do cinema clássico,
ranqueados para o seu humor, a sua noite e a sua era favorita —
localmente.**

O ARA 1341 é uma sala de cinema de veludo vermelho na sua própria
máquina. Dentro há um catálogo curado de 20 clássicos (1922–1973)
com título, ano, diretor, temas, humores e duração, uma história
original de uma linha para cada um e notas sobre sua estrutura em
três atos. Diga ao lanterninha um humor, temas, o filme mais longo
que a sua noite permite e uma era que você ama, e ele ranqueia as
escolhas, planeja um caminho de exibição (portas às 19:00, intervalos
de 15 minutos) e acende o filme da noite na tela grande. Tudo roda
localmente: sem conta, sem telemetria, sem rede externa, zero
dependências (só a biblioteca padrão do Node 22+).

<br clear="left">

![A sala de veludo vermelho: letreiro, tela e fileiras de assentos](assets/print.png)

## O que ele faz

- **Catálogo embutido de 20 clássicos** — de *Nosferatu* (1922) a
  *Amarcord* (1973): era muda, era de ouro, pós-guerra, novas ondas e
  anos setenta, cada um com diretor, duração, humores, temas, nota de
  aclamação, história de uma linha e notas dos três atos
  (apresentação, confronto, resolução).
- **Recomendações ranqueadas** — humor (acerto principal vale mais que
  o secundário), temas em comum, preferência de era, bônus de encaixe
  na duração máxima e aclamação duradoura viram uma pontuação só, com
  os motivos listados por escolha. O teto de duração é filtro rígido.
- **Caminho de exibição** — os três primeiros viram abertura,
  principal e encerramento, com horários a partir das 19:00,
  intervalos, duração total da noite e a hora em que ela termina.
- **Sala trilíngue** — interface completa em inglês (padrão),
  português e espanhol, com seletor EN/PT/ES visível e preferência
  salva em `localStorage`. O herói é a tela acesa entre cortinas de
  veludo, sob um letreiro de lâmpadas piscantes e acima de fileiras
  de assentos vermelhos.

![Pontuações da demo, geradas pelo próprio agente](assets/grafico.svg)

## Exemplo real (demo determinística)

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

## Como rodar

Requer Node 22+ (type stripping nativo de TypeScript). Sem instalação.

```console
./bin/ara1341 demo                          # demo offline, pedido fixo
./bin/ara1341 demo --json                   # a mesma demo em JSON
./bin/ara1341 recommend exemplo/pedido.json # escolhas de um pedido
./bin/ara1341 catalog                       # lista os 20 clássicos
./bin/ara1341 grafico                       # imprime assets/grafico.svg
./bin/ara1341 serve                         # sala em http://127.0.0.1:13410/
./bin/ara1341 --version
make test                                   # node --test tests/*.test.ts
make check                                  # testes + diff do gráfico + demo + exemplo
```

JSON do pedido (`exemplo/pedido.json`):

```json
{"mood":"tense","themes":["justice","city"],"maxMinutes":115,"era":"postwar","limit":5}
```

Humores: `joyful melancholic tense romantic contemplative adventurous
dark uplifting`. Temas: `love identity power city war family justice
art journey society memory technology`. Eras: `silent golden postwar
newwave seventies`.

## API local (só 127.0.0.1:13410)

| Rota | O que retorna |
|---|---|
| `GET /` | a sala de cinema trilíngue |
| `GET /api/health` | `{"ok":true,"agente":"ara1341","porta":13410}` |
| `GET /api/demo` | o guia da demo determinística em JSON |
| `GET /api/catalog` | resumo do catálogo + os 20 filmes |
| `POST /api/recommend` | guia ranqueado para um pedido JSON |

## Testes

`make test` roda a suíte do Node: integridade do catálogo (20 filmes,
metadados completos, fronteiras de era), demo determinística com
*Casablanca* no topo, ranking movido por humor/tema/era/duração,
aritmética do caminho de exibição, erros de pedido inválido, gráfico
determinístico, a API HTTP (health, demo, catálogo, recommend, 400/404
limpos) e o contrato trilíngue (chaves EN/PT/ES idênticas, seletor,
inglês padrão, `localStorage`, três READMEs linkados no topo).

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1`, sem
conta, sem telemetria, sem CDN e sem nenhuma chamada de rede externa.
Seu humor nunca sai da máquina.

## Limites honestos

Um guia curado de 20 clássicos famosos com histórias originais de uma
linha e esboços dos três atos — não é um banco de dados de filmes nem
um serviço de streaming. Não sabe nada sobre direitos, disponibilidade
ou onde assistir, as notas de aclamação são opinião de um lanterninha
e as notas de atos esboçam premissas em vez de analisar roteiros em
profundidade. Spoilers ficam no nível da premissa, exceto quando o
final *é* a parte famosa.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).

*ARA 1341 · Guia de Cinema Clássico — conta histórias e roteiros de
cinema clássico (família ARA 13xx).*
