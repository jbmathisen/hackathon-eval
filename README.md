# hackathon-eval

![Träffar ni briefen, och juryn?](docs/social-card.png)

Ett enkelt sätt att se hur väl en lösning träffar en brief och de människor som ska bedöma den. Allt underlag körs ihop till ett poängsystem: kriterierna hämtas ur det uppdragsgivaren och juryn faktiskt har sagt, juryn beskrivs som personas, och resultatet visas som ett spindeldiagram och en träff per jurymedlem.

- **Underlag in:** hackathon-brief, projektbrief, inspelningar, anteckningar och jury-intel samlas via en onboarding i sju steg.
- **Kriterier och personas:** bara det uppdragsgivaren och juryn faktiskt har sagt blir kriterier, och juryn beskrivs som personas med vad de bryr sig om.
- **Saklig bedömning:** varje poäng har ett spann, ett evidensläge och ett belägg. Regler som körs på datan säger emot när en favorit vilar på planer i stället för det som finns.
- **Vidare:** luckorna blir konkreta steg med ägare och stoppregel, sorterade efter vad de faktiskt flyttar.
- **Konsultmetodik i grunden:** optionsjämförelse, hypotesdriven problemlösning, "so what" och sifferkontroll. Det är det som skiljer det från ett AI-verktyg som håller med.
- **AI-agnostiskt:** bygger på vanliga konsultmetoder för att jämföra alternativ och dra slutsatser, fungerar med vilken AI-modell eller agent som helst via `AGENTS.md`, och dashboarden körs i en vanlig webbläsare.

## Byggt på konsultmetodik

De flesta AI-verktyg ger ett svar som låter bra. Det här verktyget arbetar i stället som en konsult som ska kunna försvara sin bedömning inför en styrgrupp. Bedömningen följer fyra beprövade metoder, och det är de som gör att den säger emot när underlaget inte räcker.

| Metod | Vad den gör i verktyget | Vad du får |
|---|---|---|
| **Optionsjämförelse** | Kriterier, vikter och ankare låses innan någon poäng sätts. Varje cell motiveras. Det som finns i dag jämförs som ett eget alternativ. Verktyget letar efter den vikt som skulle vända ordningen. | Ett val du kan försvara, och du ser vad som skulle ändra det. |
| **Hypotesdriven problemlösning** | Det planerade hålls isär från det belagda. Varje poäng har ett spann. Favoriten testas mot det starkaste motargumentet. | Du vet vad som är bevisat och vad som bara är förhoppning. |
| **Från analys till "so what"** | Slutsatsen formuleras så säkert som underlaget tillåter och inte mer. Luckor blir steg med ägare, klart-när och stoppregel. | En lista med nästa steg som går att börja på direkt. |
| **Sifferkontroll** | Alla summor räknas om i kod från rådatan, inte från en text som en AI har skrivit. | Siffror som håller när någon granskar dem. |

## Vad du får ut av det

### På en hackathon

Ni har en brief, en kickoff, en Discord och en jury, och några timmar på er. Verktyget visar:

- vilken idé som träffar briefen och vilka i juryn den träffar,
- hur mycket av er poäng som vilar på sådant som ännu inte är byggt,
- vad demon måste visa för att poängen ska hålla,
- vilka steg som flyttar mest under de sista timmarna.

Ett exempel från ett test på en verklig hackathon-utmaning: favoriten fick 81 %, men 38 % av poängen gällde sådant som bara var planerat. Om planen landade lågt höll ledningen bara med 69 mot 66 % mot det som redan fanns. Det enskilt viktigaste steget var inte en ny funktion utan att filma en ny användare som klarar verktyget utan hjälp.

### I ett projekt

Byt juryn mot styrgruppen eller beställaren, och briefen mot uppdragsbeskrivningen. Då fungerar samma flöde för att välja lösning, leverantör eller riktning i en förstudie:

- kriterierna kommer ur det beställaren faktiskt har sagt,
- intressenterna blir personas med vad de bryr sig om,
- dagens läge jämförs som ett eget alternativ,
- nästa steg blir små tester med en stoppregel i stället för stora beslut.

### I en pitch eller ett anbud

Lägg in beställarens utvärderingskriterier och utvärderingsgruppen som personas. Saklighetskollen visar då det som utvärderarna kommer att hitta: var ni lovar mer än ni kan visa, och de starkaste skälen att välja någon annan.

## Använd metoderna fullt ut

Reglerna är inbyggda i verktyget och i `AGENTS.md`, så det fungerar med vilken AI-assistent som helst. Kan din assistent läsa skills, alltså mappar med en `SKILL.md`, kan du dessutom ge den en samling konsultskills, till exempel Consulting Skills Pack. `AGENTS.md` säger vilken metod som passar för vilken uppgift, så att assistenten använder rätt metod vid rätt tillfälle.

## Flödet

![Så är det byggt: underlag, data, motor och kontrollrummet](docs/flow.png)

Samma flöde i mer detalj:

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
  D --> O5[Saklighetskoll]
  D --> O6[Så tar ni det vidare]
```

0. **Börja med onboarding.** Öppna `onboarding/index.html` i en webbläsare. Den frågar efter allt underlag i sju steg, visar vad som saknas och ger ett intag att ge till valfri AI-assistent. Eller be assistenten köra onboarding direkt, enligt `AGENTS.md`.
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
| `ankare` | Vad 0, 3 och 5 betyder för just det här kriteriet, till exempel `0: kräver utbildning · 3: en kollega klarar det · 5: en ny person klarar det, provat` |
| `last` | Datum då kriteriet och vikten låstes. Sätts innan någon poäng finns |

### `data/poang.csv`

| Kolumn | Innehåll |
|---|---|
| `kriterium_id` | Id från `kriterier.csv` |
| `losning` | Lösningens namn. Flera lösningar jämförs i samma diagram. Ta med det som finns i dag som en egen lösning |
| `poang` | 0–5, enligt kriteriets ankare |
| `poang_min`, `poang_max` | Lägsta och högsta rimliga poäng. Ett smalt spann betyder att ni är säkra |
| `evidens` | `Verifierat` (mätt eller provat), `Dokumenterat` (står i kod, README eller anteckningar), `Planerat` (finns inte än) eller `Antagande` (bedömning utan underlag) |
| `belagg` | Vad poängen vilar på: en mätning, en fil, en anteckning, eller att det saknas |
| `motivering` | En mening om varför |

### `data/nasta_steg.csv`

| Kolumn | Innehåll |
|---|---|
| `id` | Kort id, till exempel `N1` |
| `losning`, `kriterium_id` | Vilken lösning och vilket kriterium steget gäller |
| `atgard` | Vad som ska göras, så konkret att någon kan börja |
| `agare` | Vem som gör det |
| `klart_nar` | Hur ni ser att det är klart |
| `stoppa_om` | När ni slutar och vad ni gör i stället |
| `poang_till`, `evidens_till` | Poängen och evidensläget om steget lyckas |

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

## Saklighet: så säger verktyget inte ja till allt

En AI som bedömer sitt eget lags idé tenderar att hålla med. Därför vilar bedömningen på regler som körs på datan, inte på hur övertygande en text låter. Dashboarden visar resultatet under **Saklighetskoll**.

| Regel | Vad den fångar |
|---|---|
| **Kriterier före poäng** | Kriterier, vikter och ankare låses och dateras innan någon poäng sätts. Ändras en vikt efteråt är det en ny version, och båda rankningarna visas. |
| **Samma grund för alla** | Om en lösning bedöms på det som är planerat och de andra på det som finns, flaggas det som plan mot verklighet. |
| **Håller ledningen?** | Ettan räknas om med allt som bara är planerat på sin lägsta nivå och jämförs med tvåan. Är skillnaden mindre än osäkerheten i en enda poäng står det att det är för jämnt att avgöra. |
| **Avgör vikterna?** | Verktyget söker den vikt mellan 0 och 3 som skulle vända ordningen mellan ettan och tvåan. Finns en sådan är vikten själva beslutet. |
| **Bevisläget** | Hur stor del av poängen som är verifierad eller dokumenterad, och hur mycket som är planer och antaganden. |
| **Juryns personas** | Hur många personas som bara bygger på roll och bakgrund. |
| **Motivering i varje cell** | Varje poäng ska ha både motivering och belägg. |
| **Starkaste skälen att välja något annat** | De kriterier där en annan lösning slår ettan, och de antaganden ettan vilar på. Det är motsidans argument, hämtade ur datan. |

Slutsatsen på första skärmen formuleras efter det här. Den säger till exempel att ledningen håller men bara med liten marginal, i stället för att bara visa en procentsats.

## Så tar ni det vidare

`data/nasta_steg.csv` gör om luckorna till steg. Varje steg ska vara konkret, ha en ägare, ett klart-när och en stoppregel. Verktyget räknar ut vad varje steg flyttar:

- **Träff** visar hur mycket den viktade träffen stiger om kriteriet når poängen i steget.
- **Säker nivå** visar samma sak räknat från läget där allt planerat landar lågt. Ett steg som gör en plan till något verifierat höjer den säkra nivån mest.

Stegen sorteras på säker nivå. Det är förslag, och laget bestämmer.

## Dashboarden

`dashboard/index.html` läser fem dataset, `kriterier`, `poang`, `jury`, `jury_intresse` och `nasta_steg`, och räknar resten själv, saklighetskollen också. Utan jury visas resten som vanligt.

Kör den lokalt med valfri statisk webbserver från repots rot och öppna `dashboard/standalone.html`:

```
python -m http.server 8000
```

Öppna sedan http://localhost:8000/dashboard/standalone.html. `dashboard/dash-runtime.js` läser CSV-filerna i `data/` och ger sidan det lilla gränssnitt den behöver (`dash.data`, `dash.calc`, `dash.draw`, `dash.onData`). Samma sida går att lägga i vilken miljö som helst som ger det gränssnittet.

## Mappar

```
data/            kriterier, poäng, jury, juryns intressen och nästa steg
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
