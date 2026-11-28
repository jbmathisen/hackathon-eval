# hackathon-eval

Ett enkelt sätt att se hur väl en lösning träffar en brief. Kriterierna hämtas ur det uppdragsgivaren och juryn faktiskt har sagt, varje lösning får poäng per kriterium, och resultatet visas som ett spindeldiagram.

## Så fungerar det

1. **Samla underlag** i `underlag/`: briefen, inspelningar och transkript, anteckningar och chattar.
2. **Ta fram kriterier** ur underlaget till `data/kriterier.csv`. Ett krav per rad, med källa och ordagrant citat. Bara det som faktiskt har sagts, inga egna gissningar.
3. **Bedöm varje lösning** i `data/poang.csv`: 0–5 poäng per kriterium, med en motivering.
4. **Visa resultatet** med `dashboard/index.html`: träff per lösning, spindeldiagram, största luckor och en tabell med alla kriterier.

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

## Hur poängen räknas

Viktad träff = summa(poäng × vikt) / summa(5 × vikt), i procent. Samma uträkning görs per grupp. En lucka är (5 − poäng) × vikt, alltså hur mycket viktad poäng ett kriterium kostar.

Poängen är en bedömning, inte en mätning. Skriv vem som bedömde och när.

## Dashboarden

`dashboard/index.html` är sidan för en Claude-dashboard (Data-typen). Den läser två dataset, `kriterier` och `poang`, och räknar resten själv. Lägg upp CSV-filerna som dataset med de namnen.

## Mappar

```
data/            kriterier och poäng
dashboard/       sidan som ritar diagrammet
underlag/
  brief/         briefen och uppdragsgivarens material
  inspelningar/  inspelningar och transkript
  anteckningar/  egna anteckningar, Discord och chattar
```
