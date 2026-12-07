# Parkeringsavgifterna (ISGB04, grupp G10)

Fastighetsbolaget Älvstranden Parkering i Hammarö driver ett tiotal små parkeringsplatser med olika taxor: timtaxa i centrum, lägre timtaxa vid pendlarparkeringen och fast dygnstaxa för boende. Bolaget vill ha ett litet program där vakten kan lägga upp zoner och fordon, registrera parkeringstillfällen med start- och sluttid, få avgiften uträknad enligt bolagets regler, ta fram en dygnsrapport och spara allt till fil.

## Kom igång

Körmiljö: Node.js 22 LTS (22.13 eller senare), 24 LTS eller 26 och senare.

Installera beroendena en gång, i projektets rotmapp, innan programmet startas eller testas första gången:

```sh
npm ci
```

Starta:

```sh
npm run start
```

Öppna sedan adressen som visas i terminalen, normalt <http://localhost:5173/>. Avsluta servern med Ctrl+C.

Testa:

```sh
npm test
```

I Windows ska testerna köras från en sökväg med stor enhetsbokstav (`C:\...`, inte `c:\...`). Annars kan Vitest ge felet "failed to find the current suite" för alla testfiler.

## Beställarbeslut

Beställarens svar på gruppens frågor gäller som tillägg till kravspecen och finns i [docs/bestallarbeslut.docx](docs/bestallarbeslut.docx).

## Filformat (K5)

Filerna är textfiler som alltid sparas med versionsraden `PARKERING;2`.
Filer med `PARKERING;1` och `PARKERING;2` kan läsas; alla andra versioner nekas.
Versionsraden följs av sektionerna
`[ZONER]`, `[FORDON]` och `[TILLFALLEN]` i den ordningen. Alla sektionsrubriker
ska finnas även när sektionerna är tomma.

Varje datarad använder semikolon som fältavskiljare:

```text
Zon: kod;gatunamn;zontypkod
Fordon: regnr;beskrivning;miljoklass
Tillfälle: nr;regnr;zonkod;start;slut;status;avgift
```

I version 1 är fordonsraden `regnr;beskrivning`. Tillåtna miljöklasser är
`El`, `Hybrid` och `Övrig`. `Övrig` är standard. Zontypkoderna är `A`, `B`,
`BOENDE` och `LADD`.

Tidpunkter anges som `ÅÅÅÅ-MM-DD HH:MM`. Avgifter är icke-negativa heltal i
kronor. Saknad sluttid och avgift
skrivs som `-`. Status är `PAGAENDE`, `AVSLUTAT` eller `BETALT`; ett pågående
tillfälle ska sakna både sluttid och avgift. Textfält får inte innehålla
semikolon eller radbrytningar.

I version 2 behålls de sparade avgifterna, också om ett fordons miljöklass
ändras senare (BB8).

I version 1 får alla fordon miljöklassen Övrig. Avgifterna för Avslutade och
Betalda tillfällen räknas om med de nya reglerna när filen öppnas, och beloppen
i filen används inte (BB6). Status, nummer och tider ändras inte. Pågående
tillfällen har fortfarande varken sluttid eller avgift.

Omräkningen görs av `logic/Filmigrering.js` (`migreraVersion1`) innan systemets
data ersätts.

Zonkoder och registreringsnummer normaliseras även vid inläsning och som
referenser. Zonkoden `a1` hittar därför `A1`, och `aaa111` hittar `AAA 111`.

Sparade rader avslutas med `\n`. Versionsraden ska stå på första raden.
Vid inläsning godtas även `\r\n`, och tomma rader efter versionsraden ignoreras.
Radnummer räknas från 1 och inkluderar versionsraden och
tomma rader. Fel anges som `Rad N: orsak`.

Inläsningen nekar saknad eller okänd version, saknade, okända eller
felplacerade sektioner, fel antal fält för filens version, ogiltiga zon- och fordonsuppgifter,
okänd miljöklass, okänd zontyp, duplicerade identifierare, saknade referenser, ogiltiga tider,
okänd status, sluttid före starttid, ogiltig avgift, värden som inte passar
statusen och flera pågående tillfällen för samma fordon. Systemets befintliga
data ersätts först när hela filen och samlingarna har godkänts. Vid fel
behålls befintliga data.

Exempelfilen [docs/exempel/rakneexempel.txt](docs/exempel/rakneexempel.txt)
är räkneexemplet i version 1, med tre zoner, fyra fordon och åtta tillfällen.
Beloppen i filen räknas om när den öppnas.

Exempelfilen [docs/exempel/rakneexempel-v2.txt](docs/exempel/rakneexempel-v2.txt)
är i version 2, med fyra zoner (bland dem L1 av typen LADD), fyra fordon med
miljöklasser och tio tillfällen. Den används av testerna.

Exempelfilen [docs/exempel/rakneexempel-ab1.txt](docs/exempel/rakneexempel-ab1.txt)
är beställarens räkneexempel för ÄB1 i version 2. Tillfälle 9 (DDD 444, El) kostar
15 kr och tillfälle 10 (BBB 222, Övrig) kostar 100 kr, båda i Laddzonen L1.

### Versionshistorik

- Version 1: `PARKERING;1`, med lagrade avgifter och referenser via identifierare.
- Version 2: `PARKERING;2`, med miljöklass på fordonsraderna (ÄB1). Version 1 kan fortfarande läsas.
