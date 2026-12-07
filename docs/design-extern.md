# Extern designspecifikation – Parkeringsavgifterna (K6)

Projektgrupp G10, ISGB04 Programutveckling, Karlstads universitet, HT 2026
Version 1.10 (godkänd av PO), 2026-12-07

**Ändringslogg**

| Version | Datum | Ändring |
|---|---|---|
| 1.10 | 2026-12-07 | V11, Fordon (PO-beslut 2026-12-07): Enter i en öppen lista där inget fordon är markerat, till exempel när hela registreringsnumret är skrivet, stänger listan och skickar formuläret som om Starta hade klickats. Om ett fordon är markerat väljer Enter bara fordonet och skickar inte formuläret. Listan öppnas också vid klick i fältet, stängs när fältet tappar fokus och har skärmläsarnamnet "Fordonslista". |
| 1.9 | 2026-12-07 | V11: Fordon är inte längre en vallista utan ett textfält där registreringsnumret kan skrivas fritt (PO-beslut 2026-12-07). När fältet får fokus eller när användaren skriver visar programmet en egen lista under fältet med alla fordon som "AAA 111 – beskrivning", sorterade på registreringsnummer. Listan visar bara fordon vars registreringsnummer börjar med det som har skrivits, utan hänsyn till stora och små bokstäver och mellanslag, och visas inte när inget fordon matchar. Ett fordon väljs med musen eller med piltangenterna och Enter. Escape stänger listan när den är öppen och avbryter annars formuläret. Zon är oförändrad, en vallista enligt 1.8. Felmeddelandena i V11 är F20, F07, F01, F03, F06, F18 och F19, och F22 kan inte uppstå från vallistan för Zon. Avsnitt 1.3 är uppdaterat. Registreringsnummer i V17 är oförändrat. |
| 1.8 | 2026-12-07 | V11: Fordon och Zon är vallistor utan förval (PO-beslut 2026-12-07), eftersom förslagslistan visades dåligt i webbläsaren. Första alternativet är "Välj fordon" respektive "Välj zon". Fordonen visas som "AAA 111 – beskrivning", sorterade på registreringsnummer, och zonerna som "A1 Torggatan (A)", i samma svenska ordning som zonlistan. Meningarna om skiftläge och fritext i de två fälten är borttagna. F20 visas när inget fordon eller ingen zon är vald. F03 står kvar och visas om logikdelen nekar zonen. F07, F01 och F22 kan inte uppstå från vallistorna, men logikdelen kontrollerar dem fortfarande. Avsnitt 1.3 anger att Fordon och Zon i V11 är vallistor utan förval och att övriga fält för befintliga fordon har en förslagslista. V3: zonkoden visas med versaler i kvitton, listor och vallistan i V11, i stället för i förslagslistan. Registreringsnummer i V17 är oförändrat. |
| 1.7 | 2026-12-07 | Ö10.1 är besvarad (beställarbeslut 9) och flyttad till de besvarade frågorna i avsnitt 1.4. V16 anger beslutet i stället för det provisoriska PO-beslutet. Version 1.6 godkändes av PO 2026-12-07. Inget i vyerna, texterna eller felkoderna har ändrats. |
| 1.6 | 2026-12-07 | ÄB1 (#10), PO-beslut 2026-12-04 och beställarbeslut 6–8. V3: Laddzon visas med koden LADD via registret. V6: ny kolumn Miljöklass. V7: vallistan Miljöklass med Övrig förvald. V8: vallistan Miljöklass med fordonets aktuella klass och texten T23 om BB8, och kvittot K15 när miljöklassen ändras. V16: avgiften räknas med fordonets aktuella miljöklass (provisoriskt, Ö10.1). V20: en fil i version 1 räknas om enligt BB6. Avsnitt 1.4 har den nya öppna frågan Ö10.1. Avsnitt 4: Miljöklass i T06 och T08, de nya texterna T23, T24 och K15 och felkoden F24 (ogiltig miljöklass), som också står i felordningen. V19: filen sparas i version 2. K15 visas också när både beskrivningen och miljöklassen ändras. Exempelavgifterna är omräknade med de nya reglerna enligt D1 (PO 2026-12-06): tillfälle 3 och 8 kostar 30 kr i exempeldatan, V10, V12, K08 och B03, Dygnsrapport 2026-11-24 i V18 blir 270 kr i ordningen 2, 1, 5, 8, CCC 333 får 60 kr i V22, och K11 visar tillfälle 3 med 50 kr (tidigare 30 kr). |
| 1.5 | 2026-12-04 | V2: zonlistan sorteras på zonkod i svensk alfabetisk ordning, med Å, Ä och Ö sist (PO-beslut 2026-12-04). Zontypen visas med sin kod, BOENDE i stället för Boende, i avsnitt 3 (Exempeldata och V2) och i 5.3, och V3 anger att alternativen i Zontyp visas med zontypens kod (PO-beslut 2026-12-04). K8: V10 har fått knappen Visa obetalda avgifter, som öppnar den nya vyn V22 Obetalda avgifter. K9: V18 har fått knappen Exportera CSV med fältet Filnamn och knapparna Exportera och Avbryt. Navigeringsöversikten i avsnitt 2 visar V22. Avsnitt 4 har nya texter i T04, T05 och T08 och de nya id:na T22 och K14 (PO-beslut 2026-12-04). Ö8 är besvarad (beställarbeslut 5) och flyttad till de besvarade frågorna i avsnitt 1.4, och raden under ändringsloggen säger att inga frågor är öppna. Meningen efter exempeldatan i avsnitt 3 säger att tillfälle 6 hör till rapporten för 2026-11-26, och exemplet under V18 visar båda raderna och Summa 120 kr. |
| 1.4 | 2026-12-02 | Nytt fel F23 (ogiltigt tecken i text) i V3, V4, V7 och V8, i avsnitt 4.5 och bland formatfelen i felordningen. Nytt meddelande F00 i avsnitt 4.5, som visas vid ett programfel. Noter om F20 och F22 har tillkommit i avsnitt 4.5. |
| 1.3 | 2026-12-01 | F22 har inte längre citattecken kring zonkoden, och felet visar koden så som användaren skrev den. Sammanfattningen av Ö2 i avsnitt 1.4 nämner nu också när en zon läggs till och hänvisar till V3, V11, F09 och F22. I V20 har F08 fått två exempel på orsaker, med de texter programmet ger: en ogiltig zonkod och en dubblett av en zonkod som bara skiljer sig i stora och små bokstäver. F08 behåller {orsak} som platshållare. |
| 1.2 | 2026-11-27 | Ö2 är besvarad (beställarbeslut 4 och PO-beslut 2026-11-27) och flyttad till de besvarade frågorna. Avsnitt 1.4 heter nu "Öppna frågor till beställaren" och har den nya frågan Ö8 (sluttid 00:00). F22 har fått sin text och gäller även en kod med bara mellanslag. V3 och V11 anger att en zonkod med små bokstäver tolkas med stora och visas med versaler, och att F09 gäller även när koden bara skiljer sig i skiftläge. V11 ger F22, och F22 står bland formatfelen i felordningen. K10 visar en rättad starttid som skiljer sig från den gamla, och avsnitt 4 räknar K10 bland texterna med illustrerade värden. T16 använder fordonsbeskrivningen "Röd Volvo" från design.md avsnitt 6. |
| 1.1 | 2026-11-20 | PO-beslut för Ö1 och Ö3–Ö7 är införda, och markeringarna "förslag" är borttagna. Avsnitt 1.4 innehåller bara Ö2. Alla exempel bygger på direktivets räkneexempel (tillfälle 1–8), som nu finns i avsnitt 3. V18 har fått ett exempel på Ö7. F23 heter nu F22, så numreringen saknar lucka. |
| 1.0 | 2026-11-20 | Första utkast. |

Det finns inga öppna frågor till beställaren. Ö2, Ö8 och Ö10.1 är besvarade (beställarbeslut 4, 5 och 9).

---

## 1 Gränssnittstyp och målgrupp

### 1.1 Gränssnittstyp

- Grafiskt gränssnitt (GUI) i webbläsaren, byggt med React 19 och Vite. En enda sida där vyerna byts via en fast menyrad.
- Allt i gränssnittet är på svenska.
- En användare åt gången, ingen inloggning.
- Systemet har ingen klocka. Alla tider matas in av användaren i två separata fält: **datum** (ÅÅÅÅ-MM-DD) och **klockslag** (HH:MM).
- Gränssnittet innehåller ingen affärslogik. Det samlar in indata, lämnar dem till programmets logikdel och visar svaret: data, kvitto eller felmeddelande. Följande avgörs alltid av logikdelen och aldrig av gränssnittet:
  - avgifter,
  - tillåtna statusövergångar,
  - kontroll och formatering av registreringsnummer,
  - sorteringen i dygnsrapporten,
  - vilka tillfällen som ingår i rapporten.

### 1.2 Målgrupp

- **Parkeringsvakten** är den enda direkta användaren. Vakten registrerar många tillfällen under dagen och behöver korta, förutsägbara formulär som går att fylla i med bara tangentbordet. Vakten ska alltid se befintliga zoner, fordon och tillfällen i stället för att behöva minnas dem.
- **Ekonomiavdelningen** (indirekt) använder dygnsrapporten och dess summa.
- **Bilisterna** (indirekt) ska kunna lita på avgifterna.

Därför visas avgift och status alltid tydligt, och det finns inget fält där en avgift kan matas in eller ändras för hand.

### 1.3 Gemensam layout (gäller alla vyer)

```
┌──────────────────────────────────────────────────────────────────────┐
│ Parkeringsavgifterna – Älvstranden Parkering   ● Osparade ändringar  │  rubrikrad
├──────────────────────────────────────────────────────────────────────┤
│ Start | Zoner | Fordon | Tillfällen | Dygnsrapport | Spara | Öppna | Avsluta │  menyrad
├──────────────────────────────────────────────────────────────────────┤
│ Klart: Zonen A1 Torggatan (A) har lagts till.                        │  meddelanderuta
├──────────────────────────────────────────────────────────────────────┤
│ Vyrubrik                                                             │
│ Lista (tabell)                                                       │
│ Formulär  [Primär knapp]  [Avbryt]                                   │
└──────────────────────────────────────────────────────────────────────┘
```

- **Rubrikrad:** visar programmets namn. Indikatorn "● Osparade ändringar" syns när det finns ändringar sedan senaste Spara eller Öppna.
- **Menyrad:** samma åtta val i samma ordning i alla vyer. Den aktiva vyn är markerad. Menyraden går att använda hela tiden, utom när en bekräftelsedialog är öppen.
- **Meddelanderuta:** alltid på samma plats.
  - Kvitton börjar med "Klart:" och visas i grönt.
  - Fel börjar med "Fel:" och visas i rött.
  - Neutrala besked visas utan prefix.
  - Meddelandet står kvar tills användaren gör nästa åtgärd.
- **Listor:** tabeller med en rubrikrad. Varje rad har sina radknappar längst till höger.
  - Tillfällen visas alltid med sitt löpnummer **Nr**.
  - Avgifter visas som heltal med "kr", till exempel "160 kr".
  - Ett Pågående tillfälle visar "–" som Slut och Avgift.
- **Formulär:** visas under listan i samma vy, så att listan syns medan användaren fyller i.
  - Etiketten står ovanför fältet. Formatet visas som platshållartext i fältet, till exempel "ÅÅÅÅ-MM-DD".
  - Den primära knappen står först och **Avbryt** sist.
  - Enter utför den primära knappen och Esc betyder Avbryt.
- **Fält för befintliga zoner och fordon:** Fordon i V11 är ett textfält med en lista över alla fordon under fältet. Zon i V11 är en vallista utan förval. Övriga fält för befintliga fordon är textfält med en förslagslista som visar alla befintliga fordon. Användaren kan välja i listan eller skriva fritt.
- **Vid fel:**
  - Formuläret står kvar med det användaren skrivit.
  - Det felaktiga fältet markeras och får fokus.
  - Inga data ändras.
  - Programmet avslutas aldrig.
- **Efter lyckad åtgärd eller Avbryt:** formuläret stängs och användaren är tillbaka i listan i samma vy.
- **Borttagning:** kräver alltid en bekräftelse, där **Avbryt** har fokus från början.

### 1.4 Öppna frågor till beställaren

Inga öppna frågor.

**Besvarade frågor**

- **Ö2 Zonkodens format.** Besvarad 2026-11-27 i beställarbeslut 4, med PO-beslut samma dag.
  - Zonkoden består av minst ett tecken, och tecknen får bara vara bokstäver (även Å, Ä och Ö) och siffror.
  - Mellanslag och andra tecken nekas, även före och efter koden. Ingen trimning görs. En ogiltig kod ger F22, också en kod med bara mellanslag. F20 gäller bara ett helt tomt fält.
  - Stora och små bokstäver likställs, så "a1" och "A1" är samma zon.
  - Koden lagras och visas med versaler.
  - Samma jämförelse gäller när en zon läggs till, när ett tillfälle startas och när en fil öppnas.

  Se V3, V11, F09 och F22.

- **Ö8 Rapportdatum vid sluttid 00:00.** Besvarad i beställarbeslut 5. Ett tillfälle som slutar exakt 00:00 hör till rapporten för sluttidens datum. Tillfälle 6 (2026-11-25 23:00 till 2026-11-26 00:00) står alltså i rapporten för 2026-11-26. Avgiften påverkas inte: tillfället debiteras för dygnet före och kostar 30 kr. Se V18.

- **Ö10.1 Miljöklass vid ändrad sluttid.** Besvarad 2026-12-07 i beställarbeslut 9. När sluttiden på ett Avslutat tillfälle ändras räknas hela avgiften om med fordonets nuvarande miljöklass. Ingen miljöklass sparas per tillfälle, och filformatet påverkas inte. Ett Betalt tillfälle är låst. Det bekräftar det provisoriska PO-beslutet 2026-12-04. Se V16.

---

## 2 Flöde (navigering mellan vyerna, från start till avslut)

```
 Webbläsaren öppnar programmet
            │
            ▼
        V1 Start ◄──────────── Menyraden når alla huvudvyer när som helst ──────────┐
            │                                                                       │
  ┌─────────┼──────────────┬──────────────────┬──────────────┬────────┬────────┐   │
  ▼         ▼              ▼                  ▼              ▼        ▼        ▼   │
V2 Zoner  V6 Fordon    V10 Tillfällen    V18 Dygnsrapport  V19 Spara V20 Öppna V21 Avsluta
  │         │              │                                                   │
  ├ V3 Lägg till zon       ├ V11 Starta tillfälle                              ▼
  ├ V4 Ändra zon           ├ V17 Tillfällen för ett fordon ──┐            Avslutat
  │                        ├ V22 Obetalda avgifter           │          (fliken kan
  └ V5 Ta bort zon         └ V12 Hantera tillfälle Nr ◄──────┘            stängas)
            │                    ├ V13 Avsluta tillfälle
            ├ V7 Lägg till fordon├ V14 Registrera betalning
            ├ V8 Ändra fordon    ├ V15 Rätta starttid
            ├ V9 Ta bort fordon  └ V16 Ändra sluttid
            └ V17 Tillfällen för ett fordon
```

**Beskrivning av flödet**

1. **Start.** När programmet öppnas i webbläsaren visas V1 Start med tomma data. Användaren väljer ett av två sätt att börja:
   - **Öppna** läser in en sparad fil.
   - **Zoner** och **Fordon** låter användaren lägga upp grunddata.
2. **Huvudvyer.** Zoner, Fordon, Tillfällen och Dygnsrapport nås direkt från menyraden. Varje huvudvy visar en lista och knappar som öppnar formulär för vyns operationer.
3. **Formulär.** Lägg till, Ändra, Starta, Avsluta tillfälle och de andra operationerna öppnas som formulär under listan i samma huvudvy.
   - Efter **lyckad åtgärd** stängs formuläret, listan uppdateras och ett kvitto visas.
   - Efter **Avbryt** stängs formuläret utan ändringar.
   - Vid **fel** står formuläret kvar och felet visas i meddelanderutan.
4. **Tillfällen.** Ett tillfälle hanteras via V12 Hantera tillfälle. Dit kommer användaren med radknappen **Välj** i V10 Tillfällen eller i V17 Tillfällen för ett fordon. Från V12 når användaren de fyra tillståndsoperationerna: Avsluta tillfälle, Registrera betalning, Rätta starttid och Ändra sluttid. **Tillbaka** leder till listan som användaren kom ifrån.
5. **Bekräftelser.** Ta bort, Registrera betalning och varningar för osparade ändringar visas som dialoger som måste besvaras. Medan en dialog är öppen är menyraden spärrad. **Avbryt** stänger alltid dialogen utan ändringar.
6. **Spara och Öppna.** Kan väljas när som helst. Efteråt kommer användaren tillbaka till vyn där valet gjordes.
7. **Avsluta.** Leder till V21. Där kan användaren spara först, avsluta utan att spara eller avbryta och gå tillbaka till föregående vy. När programmet har avslutats är menyraden spärrad och vyn säger att fliken kan stängas.

---

## 3 En vy per operation (för varje vy: namn, indata, utdata och felmeddelanden)

Felmeddelanden anges med id. Den ordagranna texten finns i avsnitt 4.

**Exempeldata.** Alla exempel och skisser bygger på direktivets räkneexempel, med zonerna A1 Torggatan (A), B2 Pendlarvägen (B) och BO Strandvägen (BOENDE):

| Nr | Fordon | Zon | Start | Slut | Status | Avgift |
|---|---|---|---|---|---|---|
| 1 | AAA 111 | A1 | 2026-11-24 10:00 | 2026-11-24 12:00 | Betalt | 40 kr |
| 2 | BBB 222 | A1 | 2026-11-24 09:15 | 2026-11-24 20:45 | Betalt | 160 kr |
| 3 | CCC 333 | B2 | 2026-11-24 22:30 | 2026-11-25 01:15 | Avslutat | 30 kr |
| 4 | DDD 444 | BO | 2026-11-24 18:00 | 2026-11-26 09:00 | Avslutat | 90 kr |
| 5 | AAA 111 | B2 | 2026-11-24 13:00 | 2026-11-24 17:00 | Betalt | 40 kr |
| 6 | CCC 333 | BO | 2026-11-25 23:00 | 2026-11-26 00:00 | Avslutat | 30 kr |
| 7 | AAA 111 | A1 | 2026-11-26 07:30 | – | Pågående | – |
| 8 | CCC 333 | A1 | 2026-11-24 07:00 | 2026-11-24 08:10 | Betalt | 30 kr |

Tillfälle 6 slutar exakt 00:00. Enligt beställarbeslut 5 hör det till rapporten för sluttidens datum, alltså Dygnsrapport 2026-11-26.

**Fält som återkommer i flera vyer**

- **Registreringsnummer** tar emot till exempel "aaa111", "AAA111" och "AAA 111". Logikdelen kontrollerar formatet, och numret visas sedan alltid som logikdelen returnerar det, till exempel "AAA 111". Ett ogiltigt format ger F07. Det kontrolleras före F01, så att en felskrivning inte rapporteras som ett fordon som saknas.
- **Datum** har formatet ÅÅÅÅ-MM-DD. Fel format ger F18.
- **Klockslag** har formatet HH:MM. Fel format ger F19.
- Ett **tomt obligatoriskt fält** ger F20.

### V1 Start

- **Nås från:** när programmet öppnas, och via menyvalet "Start".
- **Indata:** inga.
- **Utdata:**
  - Välkomsttext (T10).
  - Hur många zoner, fordon och tillfällen som finns i minnet (T11).
  - Om data saknas visas en hänvisning till Öppna, Zoner och Fordon (T12).
- **Felmeddelanden:** inga.

### V2 Zoner (lista)

- **Nås från:** menyvalet "Zoner".
- **Indata:** inga. Knappen **Lägg till zon** öppnar V3. Radknapparna **Ändra** och **Ta bort** öppnar V4 och V5.
- **Utdata:**
  - Tabell med kolumnerna Zonkod, Gatunamn och Zontyp, sorterad på zonkod i svensk alfabetisk ordning (Å, Ä och Ö sist).
  - Varje zon visar sin zontyp (AK3.2). Alla zontyper visas i samma tabell på samma sätt, både A, B, BOENDE och framtida typer.
  - En tom lista visar T13.
- **Felmeddelanden:** inga.

```
Zoner                                               [Lägg till zon]
┌────────┬───────────────┬─────────┬────────────────────────┐
│ Zonkod │ Gatunamn      │ Zontyp  │                        │
├────────┼───────────────┼─────────┼────────────────────────┤
│ A1     │ Torggatan     │ A       │ [Ändra] [Ta bort]      │
│ B2     │ Pendlarvägen  │ B       │ [Ändra] [Ta bort]      │
│ BO     │ Strandvägen   │ BOENDE  │ [Ändra] [Ta bort]      │
└────────┴───────────────┴─────────┴────────────────────────┘
Lägg till zon
 Zonkod        Gatunamn          Zontyp
 [A1      ]    [Torggatan    ]   [Välj zontyp ▾]
 [Lägg till]  [Avbryt]
```

### V3 Lägg till zon

- **Nås från:** V2, knappen "Lägg till zon". Formuläret visas under zonlistan.
- **Indata:**
  - **Zonkod:** textfält. Logikdelen likställer stora och små bokstäver, så "a1" tolkas som "A1". Koden visas sedan alltid med versaler, både i kvitton, listor och vallistan i V11.
  - **Gatunamn:** textfält.
  - **Zontyp:** vallista med de zontyper som programmet känner till. Listan hämtas från logikdelen, så att framtida zontyper visas utan ändring i gränssnittet. Inget värde är förvalt, och listan visar "Välj zontyp" tills användaren har valt. Alternativen visas med zontypens kod, till exempel A, B och BOENDE, i den ordning logikdelen returnerar dem. Laddzon visas med koden LADD, eftersom listan hämtas från registret.
  - Knapparna **Lägg till** och **Avbryt**.
- **Utdata:** kvitto K01. Den nya zonen syns i listan.
- **Felmeddelanden:**
  - F20: tomt fält eller ingen vald zontyp.
  - F09: zonkoden finns redan, även när den bara skiljer sig i skiftläge, till exempel "a1" när "A1" finns.
  - F22: ogiltig zonkod, även en kod med bara mellanslag. F20 gäller bara ett helt tomt fält.
  - F23: gatunamnet innehåller semikolon.

### V4 Ändra zon

- **Nås från:** V2, radknappen "Ändra".
- **Indata:**
  - **Zonkod** och **Zontyp** visas men är låsta.
  - **Gatunamn:** textfält, förifyllt med det nuvarande gatunamnet.
  - Knapparna **Ändra** och **Avbryt**.
- **Utdata:** kvitto K02. Listan visar det nya gatunamnet.
- **Felmeddelanden:** F20 (tomt gatunamn), F23 (gatunamnet innehåller semikolon).

### V5 Ta bort zon

- **Nås från:** V2, radknappen "Ta bort".
- **Indata:** bekräftelsedialog B01 med knapparna **Ta bort** och **Avbryt**. Avbryt har fokus från början.
- **Utdata:** kvitto K03, som anger hur många Betalda tillfällen som togs bort samtidigt. Zonen försvinner ur listan.
- **Felmeddelanden:** F11, om zonen har tillfällen med status Pågående eller Avslutat. Då är ingenting borttaget.

### V6 Fordon (lista)

- **Nås från:** menyvalet "Fordon".
- **Indata:** inga. Knappen **Lägg till fordon** öppnar V7. Radknapparna **Tillfällen**, **Ändra** och **Ta bort** öppnar V17, V8 och V9.
- **Utdata:**
  - Tabell med kolumnerna Registreringsnummer, Beskrivning och Miljöklass, sorterad på registreringsnummer.
  - En tom lista visar T14.
- **Felmeddelanden:** inga.

### V7 Lägg till fordon

- **Nås från:** V6, knappen "Lägg till fordon".
- **Indata:**
  - **Registreringsnummer:** textfält med platshållaren "AAA 111".
  - **Beskrivning:** textfält.
  - **Miljöklass:** vallista med alternativen i T24. Övrig är förvald.
  - Knapparna **Lägg till** och **Avbryt**.
- **Utdata:** kvitto K04, där numret visas med versaler och mellanslag. Fordonet syns i listan.
- **Felmeddelanden:**
  - F07: ogiltigt registreringsnummer, till exempel "ABC 12D".
  - F10: fordonet finns redan.
  - F20: tomt fält.
  - F23: beskrivningen innehåller semikolon.
  - F24: ogiltig miljöklass.

### V8 Ändra fordon

- **Nås från:** V6, radknappen "Ändra".
- **Indata:**
  - **Registreringsnummer** visas men är låst.
  - **Beskrivning:** textfält, förifyllt med den nuvarande beskrivningen.
  - **Miljöklass:** vallista med alternativen i T24, förifylld med fordonets aktuella miljöklass. Under fältet visas T23, eftersom en ändring inte räknar om tillfällen som redan är Avslutade eller Betalda (BB8).
  - Knapparna **Ändra** och **Avbryt**.
- **Utdata:** kvitto K05. Har miljöklassen ändrats visas K15 i stället, också när både beskrivningen och miljöklassen har ändrats.
- **Felmeddelanden:** F20, F23 (beskrivningen innehåller semikolon), F24 (ogiltig miljöklass).

### V9 Ta bort fordon

- **Nås från:** V6, radknappen "Ta bort".
- **Indata:** bekräftelsedialog B02 med knapparna **Ta bort** och **Avbryt**. Avbryt har fokus från början.
- **Utdata:** kvitto K06, som anger hur många Betalda tillfällen som togs bort samtidigt.
- **Felmeddelanden:** F12, om fordonet har tillfällen med status Pågående eller Avslutat. Då är ingenting borttaget.

### V10 Tillfällen (lista)

- **Nås från:** menyvalet "Tillfällen".
- **Indata:** inga.
  - Knappen **Starta tillfälle** öppnar V11.
  - Knappen **Visa tillfällen för ett fordon** öppnar V17.
  - Knappen **Visa obetalda avgifter** öppnar V22.
  - Radknappen **Välj** öppnar V12 för det tillfället.
- **Utdata:**
  - Tabell med kolumnerna Nr, Fordon, Zon, Start, Slut, Avgift och Status, sorterad på Nr.
  - Start och Slut visas som "ÅÅÅÅ-MM-DD HH:MM".
  - Ett Pågående tillfälle visar "–" som Slut och Avgift.
  - En tom lista visar T15.
- **Felmeddelanden:** inga.

```
Tillfällen                 [Starta tillfälle] [Visa tillfällen för ett fordon] [Visa obetalda avgifter]
┌────┬─────────┬─────┬──────────────────┬──────────────────┬────────┬───────────┬────────┐
│ Nr │ Fordon  │ Zon │ Start            │ Slut             │ Avgift │ Status    │        │
├────┼─────────┼─────┼──────────────────┼──────────────────┼────────┼───────────┼────────┤
│ 1  │ AAA 111 │ A1  │ 2026-11-24 10:00 │ 2026-11-24 12:00 │ 40 kr  │ Betalt    │ [Välj] │
│ 2  │ BBB 222 │ A1  │ 2026-11-24 09:15 │ 2026-11-24 20:45 │ 160 kr │ Betalt    │ [Välj] │
│ 3  │ CCC 333 │ B2  │ 2026-11-24 22:30 │ 2026-11-25 01:15 │ 30 kr  │ Avslutat  │ [Välj] │
│ 4  │ DDD 444 │ BO  │ 2026-11-24 18:00 │ 2026-11-26 09:00 │ 90 kr  │ Avslutat  │ [Välj] │
│ 5  │ AAA 111 │ B2  │ 2026-11-24 13:00 │ 2026-11-24 17:00 │ 40 kr  │ Betalt    │ [Välj] │
│ 6  │ CCC 333 │ BO  │ 2026-11-25 23:00 │ 2026-11-26 00:00 │ 30 kr  │ Avslutat  │ [Välj] │
│ 7  │ AAA 111 │ A1  │ 2026-11-26 07:30 │ –                │ –      │ Pågående  │ [Välj] │
│ 8  │ CCC 333 │ A1  │ 2026-11-24 07:00 │ 2026-11-24 08:10 │ 30 kr  │ Betalt    │ [Välj] │
└────┴─────────┴─────┴──────────────────┴──────────────────┴────────┴───────────┴────────┘
```

### V11 Starta tillfälle

- **Nås från:** V10, knappen "Starta tillfälle".
- **Indata:**
  - **Fordon:** textfält där användaren kan skriva registreringsnumret fritt.
    - **Listan:** när fältet får fokus, eller när användaren skriver, visas en lista under fältet. Den visar alla fordon som "AAA 111 – beskrivning", sorterade på registreringsnummer. Listan öppnas också vid klick i fältet och stängs när fältet tappar fokus. Den har skärmläsarnamnet "Fordonslista".
    - **Filtrering:** listan visar bara de fordon vars registreringsnummer börjar med det som har skrivits. Stora och små bokstäver likställs, och mellanslag räknas inte, så "aaa1" visar AAA 111. Finns inga träffar visas ingen lista.
    - **Val:** ett fordon kan väljas med musen eller med piltangenterna och Enter. Då får fältet registreringsnumret, till exempel "AAA 111", och listan stängs. Om ett fordon är markerat väljer Enter bara fordonet och skickar inte formuläret. Enter i en öppen lista där inget fordon är markerat stänger listan och skickar formuläret som om Starta hade klickats.
    - **Escape:** när listan är öppen stänger Escape bara listan. När listan är stängd avbryter Escape formuläret, som förut.
  - **Zon:** vallista. Första alternativet är "Välj zon", och därefter kommer alla zoner som "A1 Torggatan (A)", i samma svenska ordning som zonlistan.
  - **Startdatum:** ÅÅÅÅ-MM-DD.
  - **Starttid:** HH:MM.
  - Knapparna **Starta** och **Avbryt**.
- **Utdata:** kvitto K07 med tillfällets nya Nr. Tillfället syns i listan med status Pågående.
- **Felmeddelanden:**
  - F20: tomt fält eller ingen zon vald.
  - F07: ogiltigt registreringsnummer.
  - F01: fordonet finns inte.
  - F03: zonkoden finns inte. Visas om logikdelen nekar zonen.
  - F06: fordonet har redan ett Pågående tillfälle.
  - F18, F19.
  - F22 kan inte uppstå från vallistan för Zon.

### V12 Hantera tillfälle Nr

- **Nås från:** radknappen "Välj" i V10 eller V17.
- **Indata:** inga. Knapparna **Avsluta tillfälle**, **Registrera betalning**, **Rätta starttid**, **Ändra sluttid** och **Tillbaka**.
  - Alla knappar är alltid aktiva. Det är logikdelen som avgör om åtgärden är tillåten för tillfällets status. Se avsnitt 5.
- **Utdata:** tillfällets Nr, Fordon (med beskrivning), Zon (med gatunamn och zontyp), Start, Slut, Avgift och Status. Under rubriken visas statuskedjan "Pågående → Avslutat → Betalt" med den aktuella statusen markerad.
- **Felmeddelanden:** inga i själva vyn. Se V13–V16.

```
Tillfälle 3
 Fordon   CCC 333 – Röd kombi
 Zon      B2 Pendlarvägen (B)
 Start    2026-11-24 22:30
 Slut     2026-11-25 01:15
 Avgift   30 kr
 Status   Pågående → [Avslutat] → Betalt

 [Avsluta tillfälle] [Registrera betalning] [Rätta starttid] [Ändra sluttid] [Tillbaka]
```

### V13 Avsluta tillfälle

- **Nås från:** V12, knappen "Avsluta tillfälle".
- **Indata:**
  - Tillfällets Nr, Fordon, Zon och Start visas, så att användaren ser starttiden.
  - **Slutdatum:** ÅÅÅÅ-MM-DD.
  - **Sluttid:** HH:MM.
  - Knapparna **Avsluta tillfälle** och **Avbryt**.
- **Utdata:** kvitto K08 med den avgift som logikdelen har räknat ut. Status blir Avslutat, och användaren är tillbaka i V12.
- **Felmeddelanden:**
  - F02: sluttiden ligger före starttiden.
  - F05: tillfället är Betalt.
  - F16: tillfället är redan Avslutat.
  - F18, F19, F20.

### V14 Registrera betalning

- **Nås från:** V12, knappen "Registrera betalning".
- **Indata:** bekräftelsedialog B03 med knapparna **Registrera betalning** och **Avbryt**. Inga andra indata.
- **Utdata:** kvitto K09. Status blir Betalt och tillfället är därefter låst.
- **Felmeddelanden:**
  - F04: tillfället är Pågående.
  - F17: tillfället är redan Betalt.

### V15 Rätta starttid

- **Nås från:** V12, knappen "Rätta starttid".
- **Indata:**
  - **Startdatum** och **Starttid**, förifyllda med de nuvarande värdena.
  - Knapparna **Rätta starttid** och **Avbryt**.
- **Utdata:** kvitto K10. V12 visar den nya starttiden.
- **Felmeddelanden:**
  - F14: tillfället är Avslutat.
  - F13: tillfället är Betalt.
  - F18, F19, F20.

### V16 Ändra sluttid

- **Nås från:** V12, knappen "Ändra sluttid".
- **Indata:**
  - Starttiden visas.
  - **Slutdatum** och **Sluttid**, förifyllda med de nuvarande värdena.
  - Knapparna **Ändra sluttid** och **Avbryt**.
- **Utdata:** kvitto K11 med den nya avgiften, som logikdelen har räknat om, och den tidigare avgiften. Avgiften räknas med fordonets aktuella miljöklass (beställarbeslut 9).
- **Felmeddelanden:**
  - F15: tillfället är Pågående.
  - F13: tillfället är Betalt.
  - F02: sluttiden ligger före starttiden.
  - F18, F19, F20.

### V17 Tillfällen för ett fordon

- **Nås från:** V6, radknappen "Tillfällen" (registreringsnumret är då förifyllt och listan visas direkt). Även från V10, knappen "Visa tillfällen för ett fordon".
- **Indata:**
  - **Registreringsnummer:** textfält med förslagslista över alla fordon.
  - Knappen **Visa**.
- **Utdata:**
  - Rubriken T16.
  - Tabell med kolumnerna Nr, Zon, Start, Slut, Avgift och Status, sorterad på starttid. Varje rad har radknappen **Välj**, som öppnar V12.
  - Om fordonet saknar tillfällen visas T17.
- **Felmeddelanden:** F07, F01, F20.

### V18 Dygnsrapport

- **Nås från:** menyvalet "Dygnsrapport".
- **Indata:**
  - **Datum:** ÅÅÅÅ-MM-DD.
  - Knappen **Visa rapport**.
  - Knappen **Exportera CSV** syns när en rapport visas. Den öppnar fältet **Filnamn**, förifyllt med dygnsrapport-{datum}.csv (till exempel dygnsrapport-2026-11-24.csv), och knapparna **Exportera** och **Avbryt**. Filen hämtas ned via webbläsaren.
- **Utdata:**
  - Rubriken T18.
  - Tabell med kolumnerna Plac, Fordon, Zon, Start, Slut och Avgift och en summarad "Summa".
  - Raderna visas i den ordning logikdelen levererar dem. Plac är radens löpnummer i den ordningen.
  - Rapporten tar med tillfällen med status Avslutat eller Betalt vars sluttid ligger på det valda datumet. Pågående tillfällen visas inte.
  - Start visas som klockslag (HH:MM) när starten ligger på rapportdatumet, och annars som "ÅÅÅÅ-MM-DD HH:MM". Slut visas alltid som klockslag.
  - Om inga tillfällen ingår visas T19 och summaraden "Summa 0 kr". Det är inget fel.
  - Efter Exportera visas kvitto K14. Exporten ändrar inga data och tänder inte indikatorn "● Osparade ändringar". Efter Avbryt stängs fältet utan export.
- **Felmeddelanden:** F18, F20. Vid export: F20 (tomt filnamn) och F21 (exporten misslyckades).

```
Dygnsrapport                     Datum [2026-11-24]  [Visa rapport]

Dygnsrapport 2026-11-24
┌──────┬─────────┬─────┬───────┬───────┬────────┐
│ Plac │ Fordon  │ Zon │ Start │ Slut  │ Avgift │
├──────┼─────────┼─────┼───────┼───────┼────────┤
│ 1    │ BBB 222 │ A1  │ 09:15 │ 20:45 │ 160 kr │
│ 2    │ AAA 111 │ A1  │ 10:00 │ 12:00 │  40 kr │
│ 3    │ AAA 111 │ B2  │ 13:00 │ 17:00 │  40 kr │
│ 4    │ CCC 333 │ A1  │ 07:00 │ 08:10 │  30 kr │
├──────┴─────────┴─────┴───────┴───────┼────────┤
│ Summa                                │ 270 kr │
└──────────────────────────────────────┴────────┘
[Exportera CSV]

Filnamn [dygnsrapport-2026-11-24.csv]  [Exportera] [Avbryt]
```

**Exempel på Start som ligger ett annat datum.** Utdraget visar Dygnsrapport 2026-11-26.

```
┌──────┬─────────┬─────┬──────────────────┬───────┬────────┐
│ Plac │ Fordon  │ Zon │ Start            │ Slut  │ Avgift │
├──────┼─────────┼─────┼──────────────────┼───────┼────────┤
│ 1    │ DDD 444 │ BO  │ 2026-11-24 18:00 │ 09:00 │  90 kr │
│ 2    │ CCC 333 │ BO  │ 2026-11-25 23:00 │ 00:00 │  30 kr │
├──────┴─────────┴─────┴──────────────────┴───────┼────────┤
│ Summa                                           │ 120 kr │
└─────────────────────────────────────────────────┴────────┘
```

### V19 Spara

- **Nås från:** menyvalet "Spara".
- **Indata:**
  - **Filnamn:** textfält, förifyllt med namnet på den senast öppnade eller sparade filen.
  - Knapparna **Spara till fil** och **Avbryt**.
  - Filen hämtas ned via webbläsaren. Filen sparas i filformat version 2 enligt design.md avsnitt 6.
- **Utdata:** kvitto K12. Indikatorn "Osparade ändringar" försvinner. Användaren är tillbaka i föregående vy.
- **Felmeddelanden:** F20, F21.

### V20 Öppna

- **Nås från:** menyvalet "Öppna".
- **Indata:**
  - Om det finns osparade ändringar visas först varningen B04 med knapparna **Fortsätt utan att spara** och **Avbryt**.
  - Sedan öppnas webbläsarens filväljare.
- **Utdata:**
  - Vid lyckad inläsning ersätts data i minnet med filens innehåll, och kvitto K13 visas.
  - Om användaren avbryter filvalet visas T20, och data är oförändrade.
  - En fil i version 1 läses med miljöklassen Övrig för alla fordon, och avgifterna för Avslutade och Betalda tillfällen räknas om med de nya reglerna innan data ersätts (BB6). Status, nummer och tider är oförändrade. En fil i version 2 behåller sina sparade avgifter.
- **Felmeddelanden:** F08, vid en trasig fil. Meddelandet anger radnummer och orsak, och data i minnet är oförändrade. Två exempel på orsaker, så som programmet ger dem:
  - Ogiltig zonkod: "Ogiltig zonkod: a-1. Ange bokstäver eller siffror utan mellanslag."
  - Dubblett av en zonkod som bara skiljer sig i stora och små bokstäver, till exempel a1 när A1 redan finns i filen: "Duplicerad zonkod: A1."

### V21 Avsluta

- **Nås från:** menyvalet "Avsluta".
- **Indata:**
  - Om det finns osparade ändringar visas varningen B05 med knapparna **Spara och avsluta**, **Avsluta utan att spara** och **Avbryt**. "Spara och avsluta" går via V19.
  - Utan osparade ändringar visas B06 med knapparna **Avsluta** och **Avbryt**.
- **Utdata:**
  - T21 visas och menyraden spärras.
  - Avbryt leder tillbaka till föregående vy utan ändringar.
- **Felmeddelanden:** F21, om sparandet misslyckas. Då avslutas programmet inte.

### V22 Obetalda avgifter

- **Nås från:** V10, knappen "Visa obetalda avgifter".
- **Indata:** inga. Knappen **Tillbaka** leder till V10.
- **Utdata:**
  - Vyrubriken "Obetalda avgifter".
  - Tabell med kolumnerna Fordon, Tillfällen och Summa. Raderna visas i den ordning logikdelen levererar dem.
  - Fordon visas som registreringsnumret, Tillfällen som tillfällenas nummer åtskilda med kommatecken (till exempel "3, 6") och Summa som heltal med "kr" (till exempel "60 kr").
  - En tom lista visar T22.
- **Felmeddelanden:** inga.

```
Obetalda avgifter                                   [Tillbaka]
┌─────────┬────────────┬────────┐
│ Fordon  │ Tillfällen │ Summa  │
├─────────┼────────────┼────────┤
│ DDD 444 │ 4          │ 90 kr  │
│ CCC 333 │ 3, 6       │ 60 kr  │
└─────────┴────────────┴────────┘
```

---

## 4 Texter och felmeddelanden (ordagrant, så som de visas)

Exempelvärden inom klamrar, `{...}`, ersätts med verkliga värden när texten visas. Prefixet "Fel:" eller "Klart:" visas i meddelanderutan framför texten.

Exempelvärdena följer räkneexemplet i avsnitt 3. Tre texter beskriver lägen som inte finns i exemplet, och där är värdena bara illustrationer:

- **K03:** ingen zon i exemplet kan tas bort, eftersom alla zoner har tillfällen som är Pågående eller Avslutade.
- **T17:** alla fordon i exemplet har tillfällen.
- **K10:** ingen starttid rättas i exemplet. Den rättade starttiden 07:15 är påhittad.

### 4.1 Rubriker, menyval och knappar

| Id | Text |
|---|---|
| T01 | Parkeringsavgifterna – Älvstranden Parkering |
| T02 | ● Osparade ändringar |
| T03 | Menyval: Start · Zoner · Fordon · Tillfällen · Dygnsrapport · Spara · Öppna · Avsluta |
| T04 | Vyrubriker: Start · Zoner · Lägg till zon · Ändra zon · Fordon · Lägg till fordon · Ändra fordon · Tillfällen · Starta tillfälle · Tillfälle {3} · Avsluta tillfälle {3} · Rätta starttid för tillfälle {3} · Ändra sluttid för tillfälle {3} · Tillfällen för ett fordon · Dygnsrapport · Spara · Öppna · Avsluta · Obetalda avgifter |
| T05 | Knappar: Lägg till zon · Lägg till fordon · Lägg till · Ändra · Ta bort · Tillfällen · Starta tillfälle · Starta · Visa tillfällen för ett fordon · Välj · Avsluta tillfälle · Registrera betalning · Rätta starttid · Ändra sluttid · Tillbaka · Visa · Visa rapport · Spara till fil · Fortsätt utan att spara · Spara och avsluta · Avsluta utan att spara · Avsluta · Avbryt · Visa obetalda avgifter · Exportera CSV · Exportera |
| T06 | Fältetiketter: Zonkod · Gatunamn · Zontyp · Registreringsnummer · Beskrivning · Fordon · Zon · Startdatum · Starttid · Slutdatum · Sluttid · Datum · Filnamn · Miljöklass |
| T07 | Platshållare: "ÅÅÅÅ-MM-DD" · "HH:MM" · "AAA 111" · "Välj zontyp" |
| T08 | Kolumnrubriker: Zonkod · Gatunamn · Zontyp · Registreringsnummer · Beskrivning · Nr · Fordon · Zon · Start · Slut · Avgift · Status · Plac · Tillfällen · Summa · Miljöklass |
| T09 | Statustexter: Pågående · Avslutat · Betalt. Tom cell: – |

### 4.2 Informationstexter

| Id | Text |
|---|---|
| T10 | Välkommen till Parkeringsavgifterna. Välj i menyn vad du vill göra. |
| T11 | I minnet finns {3} zoner, {4} fordon och {8} tillfällen. |
| T12 | Inga data är inlästa. Välj Öppna för att läsa in en sparad fil, eller börja med Zoner och Fordon. |
| T13 | Inga zoner finns. Välj Lägg till zon. |
| T14 | Inga fordon finns. Välj Lägg till fordon. |
| T15 | Inga tillfällen finns. Välj Starta tillfälle. |
| T16 | Tillfällen för {AAA 111} – {Röd Volvo} |
| T17 | Fordonet {EEE 555} har inga tillfällen. |
| T18 | Dygnsrapport {2026-11-24} |
| T19 | Inga avslutade tillfällen detta datum. |
| T20 | Öppna avbröts. Data i programmet är oförändrade. |
| T21 | Programmet är avslutat. Du kan nu stänga fliken. |
| T22 | Inga obetalda avgifter. |
| T23 | En ändrad miljöklass gäller tillfällen som avslutas därefter. Avslutade och Betalda tillfällen räknas inte om. |
| T24 | Miljöklasser: El · Hybrid · Övrig |

### 4.3 Bekräftelsedialoger

| Id | Text |
|---|---|
| B01 | Ta bort zonen {A1 Torggatan (A)}? Betalda tillfällen i zonen tas också bort. Det går inte att ångra. |
| B02 | Ta bort fordonet {BBB 222}? Betalda tillfällen för fordonet tas också bort. Det går inte att ångra. |
| B03 | Registrera betalning för tillfälle {3}, {CCC 333} i zon {B2}, {30} kr? |
| B04 | Det finns osparade ändringar. Om du öppnar en annan fil försvinner de. |
| B05 | Det finns osparade ändringar. Vill du spara innan du avslutar? |
| B06 | Vill du avsluta programmet? |

### 4.4 Kvitton (prefix "Klart:")

| Id | Text |
|---|---|
| K01 | Zonen {A1 Torggatan (A)} har lagts till. |
| K02 | Gatunamnet för zon {A1} har ändrats till {Torggatan}. |
| K03 | Zonen {A1} har tagits bort. {2} betalda tillfällen togs också bort. |
| K04 | Fordonet {AAA 111} har lagts till. |
| K05 | Beskrivningen för fordonet {AAA 111} har ändrats. |
| K06 | Fordonet {BBB 222} har tagits bort. {1} betalda tillfällen togs också bort. |
| K07 | Tillfälle {7} har startats för {AAA 111} i zon {A1}. |
| K08 | Tillfälle {3} har avslutats. Avgift: {30} kr. |
| K09 | Betalning har registrerats för tillfälle {3}. |
| K10 | Starttiden för tillfälle {7} har rättats till {2026-11-26 07:15}. |
| K11 | Sluttiden för tillfälle {3} har ändrats. Ny avgift: {50} kr (tidigare {30} kr). |
| K12 | Data har sparats till {parkering.txt}. |
| K13 | Filen {parkering.txt} har öppnats: {3} zoner, {4} fordon och {8} tillfällen. |
| K14 | Dygnsrapporten för {2026-11-24} har exporterats till {dygnsrapport-2026-11-24.csv}. |
| K15 | Fordonet {DDD 444} har ändrats. Miljöklass: {El}. |

### 4.5 Felmeddelanden (prefix "Fel:")

De tre felen som AK6.2 kräver är F01, F02 och F03.

| Id | När | Text |
|---|---|---|
| F00 | Programfel, alltså ett undantag som inte är ett Regelfel | Ett oväntat fel inträffade: {meddelande}. Inga data har ändrats. |
| F01 | Start eller visning för ett fordon som inte finns (AK6.2) | Fordonet {EEE 555} finns inte. Lägg till det under Fordon först. |
| F02 | Sluttiden ligger före starttiden (AK6.2) | Sluttiden får inte ligga före starttiden ({2026-11-26 07:30}). |
| F03 | Zonkoden finns inte (AK6.2) | Zonen {A9} finns inte. Välj en zon i listan eller lägg till den under Zoner. |
| F04 | Betalning av ett Pågående tillfälle | Tillfälle {7} är Pågående och kan inte betalas. Avsluta tillfället först. |
| F05 | Avslut av ett Betalt tillfälle | Tillfälle {1} är Betalt och kan inte avslutas. |
| F06 | Ett andra Pågående tillfälle för samma fordon | Fordonet {AAA 111} har redan ett Pågående tillfälle (nr {7}). Avsluta det först. |
| F07 | Ogiltigt registreringsnummer | Ogiltigt registreringsnummer: "{ABC 12D}". Ange tre bokstäver följda av tre siffror, till exempel AAA 111. |
| F08 | Trasig fil vid Öppna | Filen {parkering.txt} kunde inte öppnas. Rad {7}: {orsak}. Data i programmet är oförändrade. |
| F09 | Dubblett av zonkod | Zonkoden {A1} finns redan. |
| F10 | Dubblett av registreringsnummer | Fordonet {AAA 111} finns redan. |
| F11 | Borttagning av en zon med Pågående eller Avslutade tillfällen | Zonen {A1} kan inte tas bort eftersom den har tillfällen som är Pågående eller Avslutade. |
| F12 | Borttagning av ett fordon med Pågående eller Avslutade tillfällen | Fordonet {AAA 111} kan inte tas bort eftersom det har tillfällen som är Pågående eller Avslutade. |
| F13 | Ändring av ett Betalt tillfälle | Tillfälle {1} är Betalt och kan inte ändras. |
| F14 | Rättad starttid för ett Avslutat tillfälle | Starttiden kan bara rättas för ett Pågående tillfälle. Tillfälle {3} är Avslutat. |
| F15 | Ändrad sluttid för ett Pågående tillfälle | Sluttiden kan bara ändras för ett Avslutat tillfälle. Tillfälle {7} är Pågående. Välj Avsluta tillfälle. |
| F16 | Avslut av ett Avslutat tillfälle | Tillfälle {3} är redan Avslutat. |
| F17 | Betalning av ett Betalt tillfälle | Tillfälle {1} är redan Betalt. |
| F18 | Ogiltigt datum | Ogiltigt datum: "{24/11}". Ange datum som ÅÅÅÅ-MM-DD, till exempel 2026-11-24. |
| F19 | Ogiltigt klockslag | Ogiltigt klockslag: "{9.15}". Ange klockslag som HH:MM, till exempel 09:15. |
| F20 | Tomt obligatoriskt fält | {Gatunamn} måste fyllas i. |
| F21 | Sparandet misslyckades | Filen kunde inte sparas: {orsak}. Inga data har ändrats. |
| F22 | Ogiltig zonkod | Zonkoden {A-1} är ogiltig. Använd bara bokstäver och siffror, utan mellanslag eller andra tecken. |
| F23 | Ogiltigt tecken i text | {Gatunamn} får inte innehålla semikolon. |
| F24 | Ogiltig miljöklass | Ogiltig miljöklass: "{Grön}". Välj El, Hybrid eller Övrig. |

Not: I F22 visas koden så som användaren skrev den.

Not: F20 gäller även gatunamn och beskrivning med bara mellanslag. En zonkod med bara mellanslag ger F22.

Om ett fält kan ge flera fel visas bara det första, i den här ordningen: F20 (tomt), F18, F19, F07, F22, F23 eller F24 (format), F01 eller F03 (finns inte) och sist statusfelen.

---

## 5 Motivering mot gränssnittsprinciperna

### 5.1 Ångra och avbryta utan att något går sönder

- Varje formulär och dialog har **Avbryt** på samma plats och kan också avbrytas med Esc. Avbryt ändrar aldrig några data.
- Borttagning och betalning går inte att ändra efteråt, eftersom ett Betalt tillfälle är låst. Därför kräver de en bekräftelse (B01–B03) där **Avbryt** har fokus från början, så att en snabb Enter inte gör något som inte går att ta tillbaka.
- En felskrivning i ett Pågående eller Avslutat tillfälle kan rättas med Rätta starttid eller Ändra sluttid. Beskrivning och gatunamn kan alltid ändras tillbaka.
- Fel ändrar aldrig några data. Formuläret står kvar med det användaren skrev, så att bara det felaktiga behöver rättas. Programmet avslutas aldrig vid fel (AK6.2).
- Öppna ändrar ingenting om filen är trasig (F08) eller om användaren avbryter filvalet (T20). Varningar för osparade ändringar (B04, B05) skyddar arbetet mot att försvinna.

### 5.2 Inget "mänskligt RAM"

- Fält för fordon och zoner har förslagslistor med alla befintliga fordon och zoner, inklusive beskrivning, gatunamn och zontyp.
- Tillfällen pekas ut med radknappen **Välj** i stället för att användaren skriver ett nummer. Nr visas ändå i alla listor och kvitton, så att användaren kan hänvisa till ett tillfälle.
- Formulär visas under sin lista, så att listan syns medan användaren fyller i.
- V12, V13 och V16 visar starttiden när användaren anger en sluttid. Det minskar risken för F02.
- Kvitton upprepar vad som hände, med Nr, registreringsnummer och avgift, så att användaren inte behöver kontrollera det i listan.
- Indikatorn "Osparade ändringar" gör att användaren inte behöver minnas om data är sparade.
- Felmeddelandena säger vad som är fel och vad användaren kan göra, till exempel "Avsluta tillfället först" och "till exempel AAA 111".

### 5.3 Inlärning: samma mönster överallt

- Alla huvudvyer följer samma mönster: först en lista, sedan en knapp som öppnar ett formulär under listan, sedan den primära knappen och Avbryt, och sist ett kvitto eller fel i meddelanderutan.
- Ändra och Ta bort fungerar på samma sätt för zoner och fordon.
- Datum och klockslag matas alltid in i två separata fält med samma platshållare.
- Alla zontyper, både A, B, BOENDE och framtida typer, hanteras i samma vyer, listor och rapport. Listan över zontyper hämtas från logikdelen, så en ny zontyp kräver ingen ny vy och inget nytt menyval.
- Knapparnas text upprepar operationens namn ("Avsluta tillfälle", "Ändra sluttid"), så att användaren lär sig ett ord per operation. Tillfällen avslutas alltid med knappen "Avsluta tillfälle", så att det inte förväxlas med menyvalet "Avsluta".

### 5.4 Konsekvent utseende och beteende

- Menyraden, meddelanderutan och placeringen av knapparna är desamma i alla vyer.
- Kvitton och fel har alltid samma prefix ("Klart:" och "Fel:"), färg och plats.
- Registreringsnummer, datum, klockslag och avgifter visas alltid på samma sätt: "AAA 111", "2026-11-24 09:15" och "40 kr". Pågående tillfällen visar alltid "–" för Slut och Avgift.
- I V12 är alla fyra tillståndsknappar alltid synliga och aktiva, oavsett status:
  - Gränssnittet ska inte innehålla affärslogik, så det är logikdelen som avgör om en övergång är tillåten. Felmeddelandet förklarar varför när den inte är det (F04, F05, F13–F17).
  - Vyn ser likadan ut för alla tillfällen.
  - Statuskedjan "Pågående → Avslutat → Betalt" visar ändå vilket steg som kommer härnäst, så att användaren sällan behöver se felmeddelandet.
- Det finns inget fält för att ändra en avgift. Avgiften visas bara som den logikdelen har räknat ut den.
