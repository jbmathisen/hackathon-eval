# hackathon-eval

Ett enkelt sätt att se hur väl en lösning träffar en brief och de människor som ska bedöma den. Allt underlag körs ihop till ett poängsystem: kriterierna hämtas ur det uppdragsgivaren och juryn faktiskt har sagt, juryn beskrivs som personas, och resultatet visas som ett spindeldiagram och en träff per jurymedlem.

## Flödet

```mermaid
flowchart LR
  B[Hackathon-brief] --> K[Kriterier<br/>vikt, källa, citat]
  P[Projektbrief] --> K
  R[Inspelningar<br/>och transkript] --> K
  N[Anteckningar,<br/>Discord, chattar] --> K
  J[Jury-intel<br/>bakgrund, intressen] --> PJ[Personas<br/>intresse per kriterium]
  K --> S[Poäng per lösning<br/>0–5 med motivering]
  S --> D[Dashboard]
  PJ --> D
  D --> O1[Träff per lösning]
  D --> O2[Spindeldiagram]
  D --> O3[Största luckor]
  D --> O4[Träff per jurymedlem]
```

0. **Börja med onboarding.** Öppna `onboarding/index.html` i en webbläsare. Den frågar efter allt underlag i sju steg, visar vad som saknas och ger ett intag att ge till Claude. Eller be Claude köra onboarding direkt, enligt `CLAUDE.md`.
1. **Samla underlag** i `underlag/`: hackathon-briefen, projektbriefen, inspelningar och transkript, anteckningar och chattar.
2. **Ta fram kriterier** ur underlaget till `data/kriterier.csv`. Ett krav per rad, med källa och ordagrant citat. Bara det som faktiskt har sagts, inga egna gissningar.
3. **Beskriv juryn** i `data/jury.csv`: roll, bakgrund och vad varje person letar efter. Lägg sedan in i `data/jury_intresse.csv` hur mycket varje person bryr sig om varje kriterium.
4. **Bedöm varje lösning** i `data/poang.csv`: 0–5 poäng per kriterium, med en motivering.
5. **Visa resultatet** med `dashboard/index.html`.

## Varför ett jurylager

Kriterierna säger vad som ska lösas. Juryn är människorna som avgör om det är löst, och de läser samma lösning olika beroende på bakgrund. En produktionsingenjör frågar om hen kan använda det i morgon, en mjukvarustrateg om det går att bygga vidare på. Jurylagret visar vilken person en lösning träffar och var den riskerar att tappa någon.

Håll isär det någon har sagt och det ni tror. Märk varje persona med `sakerhet`: `Bekräftat` när personen själv har sagt vad hen letar efter, `Delvis bekräftat` när det finns ett citat eller en intervju, och `Tolkning` när det bara bygger på roll och bakgrund.

## Filerna

### `data/kriterier.csv`

| Kolumn | Innehåll |
|---|---|
| `id` | Kort id, till exempel `K01` |
| `kriterium` | Kravet i några ord |
| `grupp` | Till exempel `Brief`, `Juryn`, `Officiella kriterier` |
| `vikt` | 1–3. 3 för det som sagts flera gånger eller kallats viktigast, 1 för detaljer |
| `kalla` | Var det sades: kickoff, deck, Discord, inspelning |
| `citat` | Ordagrant citat |

### `data/poang.csv`

| Kolumn | Innehåll |
|---|---|
| `kriterium_id` | Id från `kriterier.csv` |
| `losning` | Lösningens namn. Flera lösningar jämförs i samma diagram |
| `poang` | 0–5 |
| `motivering` | En mening om varför |

### `data/jury.csv`

| Kolumn | Innehåll |
|---|---|
| `id` | Kort id, till exempel `J1` |
| `namn` | Personens namn |
| `roll` | Titel och organisation |
| `bakgrund` | Erfarenhet och område i en mening |
| `letar_efter` | Vad personen troligen eller uttryckligen bedömer |
| `kalla` | Var uppgifterna kommer ifrån |
| `sakerhet` | `Bekräftat`, `Delvis bekräftat` eller `Tolkning` |

### `data/jury_intresse.csv`

| Kolumn | Innehåll |
|---|---|
| `jury_id` | Id från `jury.csv` |
| `kriterium_id` | Id från `kriterier.csv` |
| `intresse` | 0–3. Hoppa över raden om intresset är 0 |

## Hur poängen räknas

- **Viktad träff** = summa(poäng × vikt) / summa(5 × vikt), i procent. Samma uträkning görs per grupp.
- **Träff per jurymedlem** = summa(poäng × intresse) / summa(5 × intresse) över de kriterier personen bryr sig om.
- **En lucka** är (5 − poäng) × vikt, alltså hur mycket viktad poäng ett kriterium kostar. För en jurymedlem används intresset i stället för vikten, och det dyraste kriteriet visas som personens största risk.

Poängen och intressena är bedömningar, inte mätningar. Skriv vem som bedömde och när.

## Dashboarden

`dashboard/index.html` är sidan för en Claude-dashboard (Data-typen). Den läser fyra dataset, `kriterier`, `poang`, `jury` och `jury_intresse`, och räknar resten själv. Lägg upp CSV-filerna som dataset med de namnen. Utan jury visas resten som vanligt.

## Mappar

```
data/            kriterier, poäng, jury och juryns intressen
dashboard/       sidan som ritar diagrammen
onboarding/      guiden som samlar in underlaget
underlag/
  brief/         hackathon-brief, projektbrief och uppdragsgivarens material
  inspelningar/  inspelningar och transkript
  anteckningar/  egna anteckningar, Discord och chattar
  jury/          intel om juryn: profiler, intervjuer, inlägg
```

## Om integritet

Jurylagret handlar om riktiga människor. Använd bara det de själva har gjort offentligt i sin yrkesroll, och lägg inte personuppgifter i ett publikt repo.
