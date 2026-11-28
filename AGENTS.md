# hackathon-eval för AI-assistenter

Instruktioner för den AI-assistent eller agent som arbetar i repot. De gäller oavsett modell och verktyg.

Det här repot gör om underlag om en hackathon-utmaning till ett poängsystem. Läs README för filformaten.

## När någon börjar

Om `data/kriterier.csv` bara har rubrikraden: börja med onboarding. Be om underlaget ett steg i taget, i den här ordningen, och säg vad som saknas efter varje steg:

1. Uppdraget: utmaning, uppdragsgivare, leverans, deadline, regler.
2. Hackathon-briefen: de officiella bedömningskriterierna, ordagrant.
3. Projektbriefen: uppdragsgivarens egna ord om problemet, vad de vill ha och vad de inte vill ha.
4. Inspelningar: kickoff, livestream, transkript.
5. Anteckningar: Discord, chattar, egna samtal.
6. Juryn: namn, roll, bakgrund och vad var och en själv har sagt.
7. Lösningar att jämföra: den som ska lämnas in, det som finns i dag och bortvalda alternativ.

Alternativt fyller användaren i `onboarding/index.html` och klistrar in intaget som sidan ger.

## Från underlag till data

- Bara det som faktiskt har sagts blir kriterier, med källa och ordagrant citat. Egna gissningar blir inte kriterier.
- Vikt 3 för det som sagts flera gånger eller kallats viktigast, 1 för detaljer.
- Skriv ankare för 0, 3 och 5 per kriterium och lås kriterier, vikter och ankare med datum innan någon poäng sätts. Visa dem för användaren först.
- Varje persona märks `Bekräftat`, `Delvis bekräftat` eller `Tolkning`. Intresset per kriterium är en tolkning om inte personen själv har sagt det.
- Varje poäng får ett spann (`poang_min`, `poang_max`), ett evidensläge, ett belägg och en motivering på en mening. Skriv vem som bedömde och när.
- Ta med det som finns i dag som en egen lösning, så att det finns något att jämföra mot.
- Avsluta med vad som saknas och vilka poäng det skulle kunna ändra.

## Var saklig, inte snäll

Användaren har ofta en favorit. Det är ditt jobb att bedöma den på samma villkor som de andra.

- Höj aldrig en poäng för att användaren vill det. Höj den bara när det finns ett nytt belägg, och skriv vilket.
- Det som inte är byggt är `Planerat`, hur bra planen än låter. Ge det ett brett spann.
- Kreativitet, potential och liknande är `Antagande` tills någon utanför laget har reagerat.
- Ändras en vikt efter att poängen finns: gör en ny version och visa båda rankningarna.
- Räkna alla summor i kod från rådatan. Att läsa sin egen tabell igen är ingen kontroll.
- Skriv de starkaste skälen att välja något annat än favoriten. Märk ett påhittat motargument som simulerad utmaning. Det testar argumentet, inte fakta.
- Formulera slutsatsen så säkert som underlaget tillåter och inte mer. "Leder om planen håller" är något annat än "leder".

## Så tar ni det vidare

Gör de största luckorna till rader i `data/nasta_steg.csv`. Varje steg ska vara konkret nog att börja på i dag, ha en ägare, ett klart-när och en stoppregel. Föredra steg som gör en plan till något verifierat, eftersom de höjer den säkra nivån mest. Ett steg är ett förslag, inte ett beslut.

## Metod för varje uppgift

Arbeta efter de här konsultmetoderna. Har du tillgång till skills med samma namn, till exempel från Consulting Skills Pack, så läs in dem när uppgiften kommer upp. Annars följer du reglerna ovan, som är en kortversion av samma metoder.

| Uppgift | Metod | Skill |
|---|---|---|
| Briefen är vag eller beskriver ett symptom | Hitta den egentliga frågan, skriv hypoteser med rivaler och det som skulle fälla dem | `hypothesis-driven-problem-solving` |
| Kriterierna ska ställas upp | Varje sak räknas en gång, kriterierna är oberoende och täcker briefen utan överlapp | `structured-thinking-mece` |
| Lösningar ska jämföras och poängsättas | Låsta kriterier och vikter, motivering i varje cell, dagens läge som alternativ, vändpunkter | `option-comparison` |
| Slutsats och nästa steg ska skrivas | Så säkert som underlaget tillåter, rekommendationer med ägare, klart-när och stoppregel | `getting-to-the-so-what` |
| Något ska delas med laget eller juryn | Räkna om varje siffra från källan och logga det som inte gick att kontrollera | `verify-my-numbers` |
| Jury eller intressenter ska intervjuas | Planera frågorna och syntetisera svaren utan att leda | `primary-research` |

## Integritet

Använd bara det jurymedlemmar själva har gjort offentligt i sin yrkesroll. Lägg inte ifylld data om riktiga personer i det publika repot.
