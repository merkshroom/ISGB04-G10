# Design – Parkeringsavgifterna (G10)

Version 1.1, 2026-12-07. Lab 2 del B, första version 2026-11-13. Uppdaterad under Lab 3, bland annat för ÄB1. Ändringarna står i avsnitt 7.

## 1. Språk, ramverk och kommandon

Språk och version: JavaScript (ECMAScript 2022+), React 19, Node.js 22 LTS eller senare. Testramverk: Vitest och React Testing Library

Starta: npm run start Testa: npm test

## 2. Modulindelning

| Modul/paket | Innehåll | Får importera |
| --- | --- | --- |
| model/ | Entiteter, tillstånd, regler, varianter (K1–K3) och avgiften i K4 (Parkeringstillfällen.Beräkna_avgift). Alla regelbrott kastas som Regelfel med felkod (se avsnitt 4). Miljöklassen i Fordon och zontypen Laddzon hör hit (K10). | – |
| logic/ | Parkeringssystem samordnar och delegerar dygnsrapporten i K4 till Dygnsrapport, obetalda avgifter i K8 till ObetaldaAvgifter och migreringen av filer i version 1 i K10 till Filmigrering. Modulnamnen Dygnsrapport, ObetaldaAvgifter och Filmigrering är godkända av PO 2026-12-07. Modulerna skapas i steg 10.3. | model |
| storage/ | Filformat K5 i version 1 och 2 och export av dygnsrapporten till CSV i K9 (Rapportexport) | model |
| ui/ | Gränssnitt K6 – ingen affärslogik (AK6.3) | model, logic, storage |
| tests/ | Tester | alla |

## 3. Klassdiagram (K1–K3, K6)

`App` är en React-komponent som använder `Parkeringssystem`, `Filhanterare` och `Rapportexport` samt listar zontyper genom `Zontyp`.

`Parkeringssystem` består av 0..* zoner, 0..* fordon och 0..* parkeringstillfällen. Varje sådan instans hör till ett system. Systemet använder hjälpmodulen `Tidpunkt` och skapar zontyper genom `Zontyp`. Det delegerar dygnsrapporten till `Dygnsrapport`, obetalda avgifter till `ObetaldaAvgifter` och migreringen av filer i version 1 till `Filmigrering`, som alla ligger i logic/.

Varje `Parkeringstillfälle` hör till exakt ett `Fordon` och exakt en `Zon`, använder `Tidpunkt` och har ett värde ur enumerationen `Status`: `PAGAENDE`, `AVSLUTAT` eller `BETALT`. Ett fordon och en zon kan vardera ha 0..* parkeringstillfällen. Ett fordon får ha maximalt ett pågående parkeringstillfälle. Slut och avgift är `null` vid pågående parkering.

Varje `Zon` har exakt en `Zontyp`; en zontyp kan användas av 0..* zoner. `Zontyp` är en abstrakt basklass. `ZontypA`, `ZontypB`, `Boende` och `Laddzon` ärver `Zontyp`. `Pendlarzon` visas som en framtida variant med framtida arv från `Zontyp`.

`Filhanterare` använder `Zon`, `Fordon`, `Parkeringstillfälle`, `Zontyp` och `Tidpunkt`. Dess publika metoder är `spara(data)` och `oppna(fil)`. `Fordon` har attributet `miljoklass` med värdet `El`, `Hybrid` eller `Övrig` och metoden `andraMiljoklass(miljoklass)`.

Attributen är privata i diagrammet utom `Zontyp.kod`, som är publik. Metoderna är publika utom `Parkeringssystem.genereraTillfallesnummer()`, som är privat. De understrukna medlemmarna är statiska: `Zon.valideraKod(kod)`, `Zon.valideraGatunamn(gatunamn)`, `Fordon.valideraRegnr(regnr)`, `Fordon.valideraBeskrivning(beskrivning)`, `Fordon.valideraMiljoklass(miljoklass)`, `Parkeringstillfälle.aterstall(nr, fordon, zon, start, slut, status, avgift)`, `Zontyp.register`, `Zontyp.skapa(zontypkod)` och `Zontyp.listaZontyper()`.

Diagrammet visar även `Parkeringssystem.listaTillfallen(regnr)`, `Parkeringssystem.obetaldaAvgifter()`, `Rapportexport.csv(datum, rapport)` samt `Parkeringstillfälle.andraStarttid(starttid)` och `Parkeringstillfälle.andraSluttid(sluttid)`. `Zontyp` har attributet `kod: string`. Subklassernas koder är `A` för `ZontypA`, `B` för `ZontypB`, `BOENDE` för `Boende`, `LADD` för `Laddzon` och `PENDLAR` för den framtida varianten `Pendlarzon`.

Returtyper som anges i diagrammet är `Date` för `Tidpunkt.tolkaTidpunkt(text)`, `string` för `Tidpunkt.formateraTidpunkt(tidpunkt)`, `Zontyp` för `Zontyp.skapa(zontypkod)` samt `number` för `Parkeringstillfälle.beraknaAvgift(sluttid)` och samtliga `dygnsavgift(minuter)`. Klasser, attribut, metoder och relationer återges i tabellen nedan.

Diagrammet anger dessutom returtypen `string` för `Filhanterare.spara(data)`, `Promise<Parkeringsdata>` för `Filhanterare.oppna(fil)` och `string[]` för `Zontyp.listaZontyper()`.

Klassdiagrammets bild ritades om 2026-12-04 för ÄB1. Den visar även Parkeringssystem.obetaldaAvgifter() (K8), Rapportexport i storage/ med csv(datum, rapport) (K9), Fordon.miljoklass, Laddzon och modulerna Dygnsrapport, ObetaldaAvgifter och Filmigrering i logic/ (K10). Modulnamnen Dygnsrapport, ObetaldaAvgifter och Filmigrering är godkända av PO 2026-12-07. Modulerna skapas i steg 10.3.

Samma klasser i text. Kodagenten kan inte läsa en bild, så det är den här tabellen den följer:

| Klass | Attribut | Metoder | Relationer (multiplicitet, arv/gränssnitt) |
| --- | --- | --- | --- |
| App |  | React-komponent | Använder Parkeringsystem, Filhanterare och Rapportexport |
| Filhanterare |  | spara(),<br>öppna() | Använder Fordon, Zon, Parkeringstillfälle, Zontyp och Tidpunkt |
| Rapportexport |  | csv(datum, rapport) | Hjälpmodul i storage/ (K9). Tar emot resultatet från Parkeringssystem.dygnsrapport(datum). Använder Tidpunkt. |
| Dygnsrapport |  | dygnsrapport(tillfallen, datum) | Modul i logic/ (K4). Ren funktion utan eget tillstånd. Parkeringssystem.dygnsrapport(datum) delegerar hit. |
| ObetaldaAvgifter |  | obetaldaAvgifter(tillfallen) | Modul i logic/ (K8). Ren funktion utan eget tillstånd. Parkeringssystem.obetaldaAvgifter() delegerar hit. |
| Filmigrering |  | migreraVersion1(data) | Modul i logic/ (K10, BB6). Räknar om avgifterna i temporära data från en fil i version 1 innan Parkeringssystem.ersattData(data) anropas. Använder Parkeringstillfälle. |
| Parkeringssystem | zoner: Zon[]<br>fordon: Fordon[]<br>tillfallen: Parkeringstillfalle[] | laggTillZon(kod, gatunamn, zontypkod) <br>laggTillFordon(regnr, beskrivning, miljoklass) <br>hamtaZon(kod) <br>hamtaFordon(regnr) <br>hamtaTillfalle(nr) <br>starta(regnr, zonkod, starttid) <br>avsluta(nr, sluttid) <br>registreraBetalning(nr) <br>dygnsrapport(datum) <br>ersattData(data) <br>genereraTillfallesnummer()<br>andraZon(kod, gatunamn)<br>andraFordon(regnr, beskrivning, miljoklass)<br>taBortZon(kod)<br>taBortFordon(regnr)<br>andraStarttid(nr, starttid)<br>andraSluttid(nr, sluttid)<br>listaTillfallen(regnr)<br>obetaldaAvgifter() | Har 0..* Zon, 0..* Fordon och 0..* Parkeringstillfälle. Använder Tidpunkt och Zontyp. Delegerar till Dygnsrapport, ObetaldaAvgifter och Filmigrering. |
| Zon | kod: string <br>gatunamn: string <br>zontyp: Zontyp | constructor(kod, gatunamn, zontyp) <br>valideraKod(kod)  valideraGatunamn(gatunamn)<br>andraGatunamn(gatunamn) | Har 1 Zontyp och 0..* Parkeringstillfälle. |
| Fordon | regnr: string <br>beskrivning: string<br>miljoklass: string (El, Hybrid eller Övrig) | constructor(regnr, beskrivning, miljoklass = Övrig) <br>valideraRegnr(regnr) <br>valideraBeskrivning(beskrivning)<br>valideraMiljoklass(miljoklass)<br>andraBeskrivning(beskrivning)<br>andraMiljoklass(miljoklass) | Har 0..* Parkeringstillfälle, varav maximalt ett med status Pågående. |
| Parkeringstillfälle | nr: number <br>fordon: Fordon <br>zon: Zon <br>start: Date <br>slut: Date eller null <br>avgift: number eller null <br>status: Status | constructor(nr, fordon, zon, start) <br>avsluta(sluttid) <br>registreraBetalning() <br>beraknaAvgift(sluttid) <br>aterstall(nr, fordon, zon, start, slut, status, avgift)<br>andraStarttid(starttid)<br>andraSluttid(sluttid) | Hör till exakt 1 Fordon och 1 Zon. Har 1 Status. Använder Tidpunkt. |
| Tidpunkt |  | tolkaTidpunkt(text)<br>formateraTidpunkt(tidpunkt) <br>valideraDatum(datum) <br>valideraTidsintervall(start, slut) | Hjälpmodul som används av Parkeringssystem, Parkeringstillfälle och Filhanterare. |
| Status | PAGAENDE AVSLUTAT <br>BETALT | - | Enumeration som används av Parkeringstillfälle. |
| Zontyp | kod: string<br>register: Map (zontypkod → klass) | skapa(zontypkod) <br>dygnsavgift(minuter)<br>listaZontyper() | Abstrakt basklass för samtliga zontyper. |
| ZontypA | kod = A<br>halvtimtaxa = 10 <br>tak = 160 | dygnsavgift(minuter) | Ärver Zontyp |
| ZontypB | kod = B<br>halvtimtaxa = 5 <br>tak = 240 | dygnsavgift(minuter) | Ärver Zontyp |
| Boende | dygnstaxa = 30 | dygnsavgift(minuter) | Ärver Zontyp |
| Laddzon | kod = LADD<br>halvtimtaxa = 7,50 för halvtimme 1–8<br>halvtimtaxa = 20 från halvtimme 9<br>tak = 300 | dygnsavgift(minuter) | Ärver Zontyp. Registreras i Zontyps register: LADD → Laddzon. El ger 50 % rabatt i Laddzon (se Parkeringstillfälle.beraknaAvgift). |
| Pendlarzon | timtaxa = 5 <br>tak = 40 | dygnsavgift(minuter) | Ärver Zontyp. Visar utökningspunkten och implementeras först när beställaren begär det. |
| Regelfel | kod: string (F01–F24)<br>varden: object | constructor(kod, varden, meddelande) | Ärver Error. Kastas av model/ och logic/. |
| FilformatFel | kod = F08<br>varden = {rad, orsak} | – | Ärver Regelfel. |

Utökningspunkt för en ny variant (AK3.3): Pendlarzon läggs till i model/ som en ny klass som ärver Zontyp och har en egen Dygnsavgift() (5 kr per påbörjad timme, tak 40 kr). En rad läggs till i Zontyps register: PENDLAR → Pendlarzon. Filhanterare och App hittar zontypen via registret. Zontyp A, ZontypB, Boende, Parkeringstillfällen, Parkeringssystem, Filhanterare och App behöver inte ändras. Laddzon (K10) har lagts till på samma sätt, med raden LADD → Laddzon i registret.

## 4. Modulkontrakt (minst fem)

Vid regelbrott kastas Regelfel med kod (felets id i design-extern 4.5), varden (värdena inom klamrar i felets text) och message (samma text som tidigare). ui/ slår upp texten för kod, fyller i varden och tolkar aldrig message. Ett undantag som inte är ett Regelfel är ett programfel. ui/ visar det med en allmän text (F00) och programmet fortsätter (AK6.2).

| Metod | Förvillkor | Eftervillkor | Vid regelbrott |
| --- | --- | --- | --- |
| Parkeringssystem.starta(regnr, zonkod, starttid) | Fordonet regnr finns. Zonkoden är giltig enligt Zon.valideraKod(). Zonen zonkod finns. Fordonet har inget tillfälle med status Pågående. Starttid är giltig enligt Tidpunkt.tolkaTidpunkt(). | Ett nytt Parkeringstillfälle skapas med ett unikt tillfällesnummer och referenser till fordonet och zonen. Status = Pågående, slut = null och avgift = null. Antalet tillfällen ökar med 1. Returnerar tillfället. | Kastar Regelfel (F20, F07, F18, F19, F22, F01, F03, F06). Systemet är oförändrat. |
| Parkeringssystem.avsluta(nr, sluttid) | Tillfälle nr finns och har status Pågående. Sluttid är giltig enligt Tidpunkt.tolkaTidpunkt(). Sluttid ≥ starttid. | Tillfället avslutas genom Parkeringstillfalle.avsluta(). Slut = sluttid, avgift = beräknad avgift och status = Avslutat. Returnerar tillfället. | Kastar Regelfel (F20, F18, F19, F02, F05, F16). Tillfället är oförändrat. |
| Parkeringssystem.registreraBetalning(nr) | Tillfälle nr finns och har status Avslutat. | Betalning registreras genom Parkeringstillfalle.registreraBetalning(). Status = Betalt. Övriga attribut är oförändrade. Returnerar tillfället. | Kastar Regelfel (F04, F17). Tillfället är oförändrat. |
| Fordon(regnr, beskrivning, miljoklass) | Regnr är giltigt enligt Fordon.valideraRegnr(). Beskrivningen är giltig enligt Fordon.valideraBeskrivning(). Miljoklass saknas eller är El, Hybrid eller Övrig. | Ett fordon skapas med registreringsnumret i normaliserad form, beskrivningen och miljöklassen. Saknas miljoklass blir miljöklassen Övrig. | Kastar Regelfel (F20, F07, F23, F24). Inget fordon skapas. |
| Fordon.andraMiljoklass(miljoklass) | Miljoklass är El, Hybrid eller Övrig. | Fordonets miljöklass = miljoklass. Inga tillfällen räknas om: Avslutade och Betalda tillfällen behåller sin avgift (BB8). Ett Pågående tillfälle får avgiften med den miljöklass fordonet har när tillfället avslutas. | Kastar Regelfel (F24). Fordonet är oförändrat. |
| Parkeringssystem.laggTillFordon(regnr, beskrivning, miljoklass) | Inget fordon med samma registreringsnummer finns. Värdena är giltiga enligt Fordons konstruktor. Miljoklass får saknas. | Ett nytt fordon läggs till med miljöklassen miljoklass, eller Övrig om miljoklass saknas. Antalet fordon ökar med 1. Returnerar fordonet. | Kastar Regelfel (F20, F07, F23, F24, F10). Systemet är oförändrat. |
| Parkeringssystem.andraFordon(regnr, beskrivning, miljoklass) | Fordonet regnr finns. Beskrivningen är giltig enligt Fordon.valideraBeskrivning(). Miljoklass saknas eller är El, Hybrid eller Övrig. | Båda värdena kontrolleras innan något ändras. Därefter ändras fordonets beskrivning och miljöklass genom andraBeskrivning() och andraMiljoklass(). Saknas miljoklass behålls fordonets nuvarande miljöklass. Inga tillfällen räknas om (BB8). Returnerar fordonet. | Kastar Regelfel (F20, F07, F01, F23, F24). Fordonet är oförändrat. |
| Parkeringstillfälle.beraknaAvgift(sluttid) | Sluttid är ett giltigt Date-objekt. Sluttid ≥ tillfällets starttid. | Returnerar ett icke-negativt heltal i kronor. För varje kalenderdygn med parkeringstid inom intervallet beräknas d = zonens zontyps dygnsavgift(minuter). Om zonens zontyp är Laddzon och fordonets aktuella miljöklass är El blir d = d × 0,5. Varje dygns avgift avrundas uppåt till hela kronor, ⌈d⌉, innan dygnen summeras. Avgiften för Avslutade och Betalda tillfällen räknas inte om när fordonets miljöklass ändras (BB8). Den räknas bara när tillfället avslutas, när sluttiden ändras och när en fil i version 1 migreras. Tillfället är oförändrat. | Kastar Regelfel (F02) om sluttiden ligger före starttiden. Övriga regelbrott är programfel. Tillfället är oförändrat. |
| Parkeringstillfälle.andraSluttid(sluttid) | Tillfället har status Avslutat. Sluttid är ett giltigt Date-objekt. Sluttid ≥ tillfällets starttid. | Slut = sluttid och avgift = beraknaAvgift(sluttid). Avgiften räknas med fordonets aktuella miljöklass (beställarbeslut 9). Status är fortfarande Avslutat. | Kastar Regelfel (F15, F13, F02). Tillfället är oförändrat. |
| Zontyp.dygnsavgift(minuter) | Minuter är ett heltal, 1 ≤ minuter ≤ 1440. | Returnerar avgiften i kronor för ett kalenderdygn enligt respektive subklass avgiftsregler, före rabatt och avrundning. Halvtimmar h = ⌈minuter/30⌉. ZontypA: min(h × 10, 160). ZontypB: min(h × 5, 240). Laddzon: min(7,5 × min(h, 8) + 20 × max(h − 8, 0), 300). Laddzons avgift kan vara ett decimaltal, till exempel 7,5 för en halvtimme. Boende: dygnstaxan 30. | Kastar ett undantag (programfel, visas med F00). Inget tillstånd ändras. |
| Parkeringssystem.Dygnsrapportt(datum) | Datum är giltigt enligt Tidpunkt.valideraDatum(). | Returnerar ett objekt med tillfällen med status Avslutat eller Betalt vars sluttid ligger på angivet datum, sorterade på avgift fallande, starttid stigande och registreringsnummer stigande, samt summan av avgifterna. Om inga tillfällen finns returneras en tom lista och summan 0. Inga tillfällen ändras. | Kastar Regelfel (F20, F18) vid tomt eller ogiltigt datum. |
| Filhanterare.oppna(fil) | Filen är läsbar, har versionsraden PARKERING;1 eller PARKERING;2 och uppfyller den versionens regler (avsnitt 6). Samtliga attribut, referenser och tillstånd är giltiga. | Returnerar ett objekt med samlingar av Zon, Fordon och Parkeringstillfälle och filens version. Fordon i version 1 får miljöklassen Övrig. Parkeringstillfällen återskapas genom Parkeringstillfalle.aterstall() med de sparade avgifterna. I version 2 bibehålls de sparade avgifterna. I version 1 räknas avgifterna för Avslutade och Betalda tillfällen om av Filmigrering.migreraVersion1(data) innan data ersätts (BB6). Systemets data i minnet ändras inte. | Kastar FilformatFel (F08) med radnummer och orsak. Data i minnet är oförändrad. |
| Filhanterare.spara(data) | Data innehåller samlingar av giltiga zoner, fordon och parkeringstillfällen. | Returnerar texten i filformat version 2: versionsraden PARKERING;2 och fordonsraderna regnr;beskrivning;miljoklass. Lagrade avgifter, tillfällesnummer och statusvärden bibehålls, och ingen avgiftsberäkning görs. Data ändras inte. | Inga regelbrott. Ett undantag är ett programfel (F00). |
| Filmigrering.migreraVersion1(data) | Data är resultatet från Filhanterare.oppna() för en fil i version 1. Samlingarna är temporära och är inte systemets data. | Varje tillfälle med status Avslutat eller Betalt återskapas genom Parkeringstillfalle.aterstall() med avgiften beraknaAvgift(slut) enligt de nya reglerna (BB6). Fordonen har miljöklassen Övrig. Status, nummer, tider och referenser är oförändrade, och Pågående tillfällen har fortfarande slut och avgift null. Returnerar data, som därefter lämnas till Parkeringssystem.ersattData(data). Systemets data i minnet ändras inte. | Inga regelbrott. Ett undantag är ett programfel (F00), och systemets data är då oförändrade. |
| Parkeringssystem.obetaldaAvgifter() | Inga. | Returnerar en lista med { fordon, tillfallen, summa } för varje fordon som har minst ett tillfälle med status Avslutat. tillfallen är fordonets Avslutade tillfällen sorterade på Nr. summa är deras sammanlagda avgift. Listan sorteras på summa i fallande ordning och sedan på registreringsnummer i stigande ordning. Pågående och Betalda tillfällen räknas inte. Inga data ändras. | Inga regelbrott, eftersom metoden saknar förvillkor. Ett undantag är ett programfel (F00). |
| Rapportexport.csv(datum, rapport) | datum är det datum som rapporten gäller. rapport är resultatet från Parkeringssystem.dygnsrapport(datum). | Returnerar CSV-texten. Texten börjar med BOM (U+FEFF) och kodas som UTF-8, raderna avslutas med CRLF, fälten skiljs åt med semikolon och inga citattecken används. Första raden är Plac;Fordon;Zon;Start;Slut;Avgift. Därefter kommer en rad per tillfälle i rapportens ordning, där Plac är radens löpnummer, Start och Slut skrivs som ÅÅÅÅ-MM-DD HH:MM och avgiften som heltal utan "kr". Sista raden är Summa;;;;;{summa}. En tom rapport ger bara rubrikraden och Summa;;;;;0. Inga data ändras, och inga avgiftsregler tolkas. | Inga regelbrott. Ett undantag är ett programfel (F00). |

## 5. Algoritm K4

Pseudokod:

```text
Parkeringstillfalle.beraknaAvgift(sluttid):
    Tidpunkt.valideraTidsintervall(start, sluttid)
    summa ← 0
    dygnstart ← start.datum kl 00:00
    MEDAN dygnstart < sluttid:
        dygnslut ← dygnstart + 1 kalenderdygn
        minuter ← min(sluttid, dygnslut)
                   − max(start, dygnstart), i minuter
        OM minuter > 0:
            dygnsavgift ← zon.zontyp.dygnsavgift(minuter)
            OM zon.zontyp är Laddzon OCH fordon.miljoklass == El:
                dygnsavgift ← dygnsavgift × 0,5
            summa ← summa + ⌈dygnsavgift⌉
        dygnstart ← dygnslut
    RETURNERA summa
ZontypA / ZontypB.dygnsavgift(minuter):
    OM minuter inte är ett heltal ELLER minuter < 1
       ELLER minuter > 1440:
        KASTA undantag
    halvtimmar ← (minuter + 29) heltalsdivision 30
    RETURNERA min(halvtimmar × halvtimtaxa, tak)
Laddzon.dygnsavgift(minuter):
    OM minuter inte är ett heltal ELLER minuter < 1
       ELLER minuter > 1440:
        KASTA undantag
    halvtimmar ← (minuter + 29) heltalsdivision 30
    belopp ← 7,5 × min(halvtimmar, 8) + 20 × max(halvtimmar − 8, 0)
    RETURNERA min(belopp, tak)
Boende.dygnsavgift(minuter):
    OM minuter inte är ett heltal ELLER minuter < 1
       ELLER minuter > 1440:
        KASTA undantag
    RETURNERA dygnstaxa
Parkeringstillfalle.avsluta(sluttid):
    OM status != PAGAENDE:
        KASTA undantag
    Tidpunkt.valideraTidsintervall(start, sluttid)
    beraknadAvgift ← beraknaAvgift(sluttid)
    slut ← sluttid
    avgift ← beraknadAvgift
    status ← AVSLUTAT
Parkeringssystem.dygnsrapport(datum):
    Tidpunkt.valideraDatum(datum)
    urval ← alla tillfällen där
        status ∈ {AVSLUTAT, BETALT}
        OCH slut.datum == datum
    SORTERA urval på:
        avgift fallande
        start stigande
        fordon.regnr stigande
    summa ← summan av avgifterna i urval
    RETURNERA {tillfallen: urval, summa: summa}
```

Parkeringstillfället delas upp per kalenderdygn. Antalet parkerade minuter inom respektive kalenderdygn beräknas och skickas till zonens zontyps metod dygnsavgift(minuter). Varje dygn beräknas separat enligt zontypens avgiftsregler, varefter dygnsavgifterna summeras. Timtaxezonerna räknar påbörjade halvtimmar (ÄB1). I Laddzon ger miljöklassen El 50 % rabatt, och varje dygns avgift avrundas uppåt till hela kronor innan dygnen summeras.

Avgiftsberäkningen sker oberoende av parkeringstillfällets status och utgår från tillfällets starttid samt den sluttid som skickas som parameter. Metoden ändrar inte tillfällets tillstånd eller lagrade avgift.

Vid avslutande av ett parkeringstillfälle valideras sluttiden och avgiften beräknas innan tillfällets attribut uppdateras. Om valideringen eller avgiftsberäkningen misslyckas förblir tillfället oförändrat. Pågående parkeringstillfällen har ingen lagrad sluttid eller avgift.

Ett parkeringstillfälle som avslutas exakt vid midnatt debiteras inte för det nya kalenderdygnet. Om starttid och sluttid är identiska blir avgiften 0 kr.

Dygnsrapporten omfattar avslutade och betalda parkeringstillfällen vars sluttid ligger på angivet datum. Tillfällena sorteras på avgift i fallande ordning, därefter på starttid och registreringsnummer i stigande ordning. Rapporten innehåller även summan av tillfällenas avgifter. Tidigare lagrade avgifter används utan ny avgiftsberäkning.

### Räkneexemplet steg för steg

Genomgången använder direktivets ursprungliga regler, före ÄB1. Tillfället delas upp per kalenderdygn. Varje dygn räknas för sig, och sedan läggs dygnen ihop.

Tillfälle 1, A1: 120 min = 2 timmar × 20 kr = 40 kr.

Tillfälle 2, A1: 690 min = 12 timmar × 20 kr = 240 kr, men dygnstaket ger 160 kr.

Tillfälle 3, B2: den 24/11 90 min = 2 timmar = 20 kr, den 25/11 75 min = 2 timmar = 20 kr, totalt 40 kr.

Tillfälle 4, Boende: berör 3 dygn × 30 kr = 90 kr.

Tillfälle 5, B2: 240 min = 4 timmar × 10 kr = 40 kr.

Tillfälle 6, Boende: 1 dygn = 30 kr. Det slutar 00:00, så den 26/11 räknas inte.

Tillfälle 7: pågår fortfarande och har därför ingen avgift.

Tillfälle 8, A1: 70 min = 2 timmar × 20 kr = 40 kr.

Dygnsrapport 2026-11-24: tillfälle 1, 2, 5 och 8 avslutades den 24/11. Sorterat på avgift och vid lika avgift på starttid: BBB 222 (160 kr), CCC 333 (40 kr), AAA 111 (40 kr), AAA 111 (40 kr). Summa 280 kr.

Resultat: algoritmen ger samma avgifter och samma rapport som direktivets facit, så ingenting behövde justeras.

### Räkneexemplet efter ÄB1

Genomgången använder reglerna efter ÄB1 och beställarbeslut 5–7: påbörjade halvtimmar per kalenderdygn och dygnstak, och varje dygns avgift avrundas uppåt till hela kronor innan dygnen summeras. Exemplet har ingen Laddzon, så El-rabatten påverkar det inte, och fordonen har miljöklassen Övrig efter att filen i version 1 har lästs (BB6). Alla dygnsavgifter i exemplet är heltal, så avrundningen ändrar inget belopp.

Tillfälle 1, A1: 120 min = 4 halvtimmar × 10 kr = 40 kr.

Tillfälle 2, A1: 690 min = 23 halvtimmar × 10 kr = 230 kr, men dygnstaket ger 160 kr.

Tillfälle 3, B2: den 24/11 90 min = 3 halvtimmar × 5 kr = 15 kr, den 25/11 75 min = 3 halvtimmar × 5 kr = 15 kr, totalt 30 kr.

Tillfälle 4, Boende: oförändrat, berör 3 dygn × 30 kr = 90 kr.

Tillfälle 5, B2: 240 min = 8 halvtimmar × 5 kr = 40 kr.

Tillfälle 6, Boende: 1 dygn = 30 kr. Det slutar 00:00, så den 26/11 räknas inte, och enligt beställarbeslut 5 står det i rapporten för 2026-11-26.

Tillfälle 7: pågår fortfarande och har därför ingen avgift.

Tillfälle 8, A1: 70 min = 3 halvtimmar × 10 kr = 30 kr.

Dygnsrapport 2026-11-24: tillfälle 1, 2, 5 och 8 avslutades den 24/11. Sorterat på avgift och vid lika avgift på starttid: BBB 222 (160 kr), AAA 111 (40 kr, start 10:00), AAA 111 (40 kr, start 13:00), CCC 333 (30 kr). Summa 270 kr.

Dygnsrapport 2026-11-26: DDD 444 (90 kr) och CCC 333 (30 kr). Summa 120 kr.

Resultat: tillfälle 3 och 8 kostar 30 kr i stället för 40 kr, och rapporten för 2026-11-24 blir 270 kr i ordningen 2, 1, 5, 8, som AK10.b och D1 (PO 2026-12-06) anger. Övriga avgifter är oförändrade.

## 6. Filformat K5

Versionsrad: PARKERING;2 när filen sparas. Filer med PARKERING;1 och PARKERING;2 kan läsas. Versionsraden ska stå på första raden. En tom rad före versionsraden ger fel på rad 1. Tomma rader efter versionsraden ignoreras.

Sektioner: [ZONER], [FORDON] och [TILLFALLEN], i den ordningen.

Radformat:

Zon: kod;gatunamn;zontypkod

Fordon: regnr;beskrivning;miljoklass (i version 1: regnr;beskrivning)

Tillfälle: nr;regnr;zonkod;start;slut;status;avgift

Start- och sluttider anges i formatet ÅÅÅÅ-MM-DD HH:MM. Avgifter anges som icke-negativa heltal i kronor. Om sluttid eller avgift saknas skrivs -. Textfält får inte innehålla semikolon eller radbrytningar.

Tillåtna statusvärden är PAGAENDE, AVSLUTAT och BETALT.

Tillåtna miljöklasser är El, Hybrid och Övrig. Övrig är standard.

### Exempel

```text
PARKERING;2
[ZONER]
A1;Torggatan;A
B2;Pendlarvägen;B
BO;Strandvägen;BOENDE
[FORDON]
AAA 111;Röd Volvo;Övrig
[TILLFALLEN]
1;AAA 111;A1;2026-11-24 10:00;2026-11-24 12:00;BETALT;40
7;AAA 111;A1;2026-11-26 07:30;-;PAGAENDE;-
```

### Inläsning

Filhanterare.oppna(fil) ansvarar för att läsa, tolka och validera filens innehåll. Filens data läses in till temporära samlingar av zoner, fordon och parkeringstillfällen.

Zontyper skapas genom Zontyp.skapa(zontypkod). Zoner och fordon skapas genom respektive klass konstruktor, vilket innebär att samma valideringsregler används vid inläsning som vid manuell registrering. I version 1 får varje fordon miljöklassen Övrig.

Start- och sluttider tolkas och valideras genom den gemensamma hjälpmodulen Tidpunkt. Parkeringstillfällen återskapas genom Parkeringstillfalle.aterstall(), vilket innebär att sparad status, sluttid och avgift bibehålls utan ny avgiftsberäkning. I version 2 är de sparade avgifterna slutgiltiga. I version 1 räknas avgifterna för Avslutade och Betalda tillfällen om i nästa steg (BB6).

Vid inläsning kontrolleras även att samtliga referenser är giltiga, att identifierare är unika och att varje fordon har maximalt ett pågående parkeringstillfälle.

Först när hela filen har lästs och validerats returnerar Filhanterare de temporära samlingarna och filens version. Om versionen är 1 räknar Filmigrering.migreraVersion1(data) i logic/ om avgifterna för Avslutade och Betalda tillfällen i de temporära samlingarna med de nya reglerna. Status, nummer och tider är oförändrade, och Pågående tillfällen har fortfarande slut och avgift null. Därefter anropas Parkeringssystem.ersattData(data), som kontrollerar samlingarnas giltighet och ersätter systemets befintliga data i sin helhet.

Vid fel under inläsning eller ersättning förblir systemets befintliga data oförändrad.

### Sparning

Filhanterare.spara(data) ansvarar för att serialisera systemets samlingar enligt filformat version 2.

Zoner sparas med respektive zontypkod och fordon med sin miljöklass. Parkeringstillfällen sparas med referenser till fordonets registreringsnummer och zonens kod. Tidpunkter formateras genom Tidpunkt.formateraTidpunkt().

Parkeringstillfällenas lagrade avgifter, tillfällesnummer och statusvärden bibehålls. Ingen ny avgiftsberäkning utförs vid sparning.

Sparning ändrar inte systemets data eller tillstånd.

### Felfall (AK5.2–5.4) och radnummer

Raderna räknas från 1. Samtliga rader räknas, inklusive versionsraden och tomma rader. Radnumret i felmeddelandet motsvarar därmed radnumret i en texteditor.

Exempel på felmeddelanden:

AK5.2: ”Rad 9: zonen 'X9' finns inte i filen”.

AK5.3: ”Rad 10: ogiltig tidpunkt 'kl. 10'”.

AK5.4: ”Rad 11: sluttid före starttid”.

Följande ger också fel:

Okänd eller saknad filversion.

Okänd, saknad eller felplacerad sektion.

Fel antal fält.

Ogiltiga fordons- eller zonuppgifter.

Okänd zontypkod.

Dubbletter av registreringsnummer, zonkoder eller tillfällesnummer.

Referenser till fordon eller zoner som saknas.

Ogiltiga start- eller sluttider.

Okända statusvärden.

Sluttid eller avgift som inte överensstämmer med parkeringstillfällets status.

Ogiltig avgift.

Flera pågående parkeringstillfällen för samma fordon.

Okänd miljöklass eller fel antal fält för versionen.

Vid fel kastas FilformatFel med information om radnummer, där det är tillämpligt, samt orsak. Ingen data returneras från inläsningen och systemets befintliga data påverkas inte.

### Motivering av formatvalet

Raderna är lätta att läsa för en människa och lätta att tolka utan externa bibliotek. Eftersom sektionerna kommer i fast ordning kan referenser till zoner och fordon kontrolleras direkt vid inläsning av parkeringstillfällen.

Genom att använda modellklassernas konstruktorer och valideringsmetoder undviks duplicering av valideringslogik mellan filhanteringen och den manuella registreringen.

Filhanteraren ansvarar endast för tolkning, validering och serialisering av data. Parkeringssystemet ansvarar för att ersätta sitt eget tillstånd. Därmed behöver modulen storage/ inte importera logic/.

Avgiften sparas i filen. En fil i version 2 behåller sina sparade avgifter, också om ett fordons miljöklass ändras senare (BB8). För en fil i version 1 gäller beställarbeslut 6: avgifterna räknas om med de nya reglerna, och beloppen i filen används inte. Versionsraden gör det möjligt att utöka formatet och samtidigt behålla stöd för tidigare filversioner.

Version 2 (ÄB1): fordonsraderna har fältet miljoklass. När en fil i version 1 läses får fordonen miljöklassen Övrig, och avgifterna för Avslutade och Betalda tillfällen räknas om (BB6). En fil sparas alltid i version 2.

## 7. Designbeslut och ändringar

| Datum | Beslut/ändring | Varför | Påverkade delar |
| --- | --- | --- | --- |
| 2026-11-17 | Avgiften sparas i filen istället för att räknas om vid inläsning | Gamla avgifter ska inte ändras om en regel ändras (ÄB1 b) | Avsnitt 6, storage |
| 2026-11-17 | Ett tillfälle som slutar 00:00 hamnar i rapporten för sluttidens datum. Beslutet gäller tills beställaren har svarat. | Direktivet anger bara regeln för avgiften, inte för rapportdatumet | Avsnitt 5, beställarbeslut |
| 2026-11-27 | Zonkoden består av bokstäverna A–Z, Å, Ä och Ö samt siffror, minst ett tecken. Mellanslag och andra tecken nekas, även före och efter koden. Koden görs om till versaler och lagras så. Zonkoder jämförs efter omvandlingen. En kod med bara mellanslag är ogiltig. Bara ett helt tomt värde räknas som tomt. | Beställarens svar på Ö2 (beställarbeslut 4). Å, Ä och Ö, mellanslag och lagring med versaler är PO-beslut 2026-11-27. | Zon.valideraKod, Parkeringssystem (laggTillZon, hamtaZon, starta, andraZon, taBortZon), Filhanterare.oppna (avsnitt 6), F22 i design-extern.md |
| 2026-11-27 | Klockslaget 24:00 nekas. Dygnets slut anges som 00:00 nästa datum. | Varje tidpunkt ska bara kunna skrivas på ett sätt. Enligt direktivets ordlista tillhör 00:00 det nya dygnet. | model/Tidpunkt, F19 i design-extern 4.5 |
| 2026-12-02 | Regelbrott kastas som Regelfel med felkod och värden, och ui/ tolkar aldrig meddelandet. F23 gäller semikolon i gatunamn och beskrivning. Ett undantag som inte är ett Regelfel är ett programfel och visas med F00. | Texterna i design-extern skiljer sig från kodens, strängtolkning i ui/ vore affärslogik (AK6.3), och nya fel från ÄB1 får en kod på samma sätt. | Avsnitt 2–4, model/, logic/, storage/FilformatFel, ui/, F23 och F00 i design-extern 4.5 |
| 2026-12-03 | Gatunamn och beskrivning med bara mellanslag räknas som tomma och ger F20. En zonkod med bara mellanslag ger fortfarande F22. | Koden nekar redan sådana värden, men felkoden var inte bestämd. | model/Zon, model/Fordon, F20 i design-extern 4.5 |
| 2026-12-04 | Zonlistan sorteras i svensk alfabetisk ordning. | Zonkoder får innehålla Å, Ä och Ö, och vakten förväntar sig svensk ordning. | design-extern V2 |
| 2026-12-04 | K8 nås via knappen Visa obetalda avgifter i V10, som öppnar den nya vyn V22. K9 nås via knappen Exportera CSV i V18. Menyraden och T03 är oförändrade. | Funktionerna hör till befintliga vyer: obetalda avgifter till tillfällena och exporten till dygnsrapporten. En oförändrad menyrad behåller samma mönster i alla vyer. | design-extern V10, V18, V22 och avsnitt 4, Parkeringssystem.obetaldaAvgifter, ui/ |
| 2026-12-04 | CSV-formatet: semikolon som avgränsare, rubrikraden Plac;Fordon;Zon;Start;Slut;Avgift, Start och Slut alltid som ÅÅÅÅ-MM-DD HH:MM, avgiften som heltal utan "kr" och sista raden Summa;;;;;{summa}. En tom rapport har bara rubrikraden och Summa;;;;;0. Filen är UTF-8 med BOM, har CRLF som radslut och inga citattecken. | Semikolon och BOM gör att filen öppnas rätt i Excel med svenska inställningar. Fullständiga tidpunkter och avgifter utan "kr" gör värdena lätta att läsa in och summera. | storage/Rapportexport, design-extern V18 |
| 2026-12-04 | Zontypen visas med sin kod (BOENDE). | Koden kommer från logikdelen och sparas i filen, och framtida zontyper visas utan ändring i ui/ (AK3.3). | design-extern V2, V3 och K01 |
| 2026-12-04 | Ersätter beslutet 2026-11-17 om att sparade avgifter alltid bibehålls. När en fil i version 1 öppnas räknas avgifterna för Avslutade och Betalda tillfällen om med de nya reglerna, och beloppen i filen används inte. Filer i version 2 behåller sina sparade avgifter. | Beställarbeslut 6: de nya reglerna gäller alla tillfällen, också dem som redan är Avslutade eller Betalda. | Avsnitt 4 (Filhanterare.oppna, Filmigrering.migreraVersion1) och 6, storage/, logic/Filmigrering |
| 2026-12-04 | Ett tillfälle som slutar exakt 00:00 hör till rapporten för sluttidens datum. Beslutet 2026-11-17 gäller nu slutgiltigt. | Beställarbeslut 5. Regel 1 i K4 styr bara avgiften: tillfället debiteras för dygnet före. | Avsnitt 5, logic/Dygnsrapport, design-extern V18 |
| 2026-12-04 | Laddzon har registerkoden LADD och läggs till i Zontyps register: LADD → Laddzon. | Koden sparas i filen och visas i gränssnittet. Registret gör att inga andra klasser behöver ändras (AK3.3). | model/Laddzon, Zontyp.register, design-extern V3 |
| 2026-12-04 | Avgiften räknas per kalenderdygn. A: 10 kr per påbörjad halvtimme, högst 160 kr. B: 5 kr per påbörjad halvtimme, högst 240 kr. Laddzon: 7,50 kr per halvtimme för de första 8 halvtimmarna och därefter 20 kr per halvtimme, högst 300 kr. El ger 50 % rabatt, men bara i Laddzon. Varje dygns avgift avrundas uppåt till hela kronor innan dygnen summeras. Boendes avgift är oförändrad. | ÄB1 och beställarbeslut 7. | Avsnitt 3–5, ZontypA, ZontypB, Laddzon, Parkeringstillfälle.beraknaAvgift |
| 2026-12-04 | Filformat version 2: första raden är PARKERING;2, och fordonsraderna är regnr;beskrivning;miljoklass. Miljöklassen är El, Hybrid eller Övrig, och Övrig är standard. Filer i version 1 läses med miljöklassen Övrig, och avgifterna för Avslutade och Betalda tillfällen räknas om med de nya reglerna (BB6). Status, nummer och tider är oförändrade. Filer i version 2 behåller de sparade avgifterna. | ÄB1 kräver miljöklass i filen, och versionsraden skiljer formaten åt. | Avsnitt 4 och 6, storage/Filhanterare, storage/Radtolkning, logic/Filmigrering |
| 2026-12-04 | Provisoriskt, i väntan på beställarens svar på Ö10.1: när sluttiden ändras på ett Avslutat tillfälle räknas avgiften med fordonets aktuella miljöklass. | Så länge frågan är öppen behöver ingen historisk miljöklass sparas på tillfället. | Parkeringstillfälle.andraSluttid, design-extern V16 |
| 2026-12-04 | När ett fordons miljöklass ändras räknas tillfällen som redan är Avslutade eller Betalda inte om. | Beställarbeslut 8. | Fordon.andraMiljoklass, Parkeringssystem.andraFordon, design-extern V8 |
| 2026-12-07 | Ö10.1 är besvarad i beställarbeslut 9: när sluttiden ändras på ett Avslutat tillfälle räknas hela avgiften om med fordonets nuvarande miljöklass. Det provisoriska beslutet 2026-12-04 står fast. | Beställarbeslut 9. Ingen miljöklass sparas per tillfälle, och filformatet påverkas inte. | Parkeringstillfälle.andraSluttid, design-extern 1.7 V16, testprotokollet TF110 |
| 2026-12-07 | Versionsraden ska stå på första raden; en tom rad före den nekas med F08. | K5 kräver versionsnummer på första raden. Programmet godtog tidigare en tom rad före versionsraden. | Avsnitt 6, storage/Filhanterare, testprotokollet TF120–TF121 |

### När designen är klar: textversion för kodagenten

| Det här steget gör TPL åt er – men bara omvandlingen, inte innehållet.<br>1. Klistra in eller ladda upp det här dokumentet hos TPL med uppdraget: ”Här är vår design. Gör om den till markdown ordagrant: samma rubriker, tabeller och formuleringar. Lägg inte till, ta inte bort och förbättra ingenting. Skriv [bild] där klassdiagrammets bild står. Svara bara med markdown-texten.”<br>2. Spara svaret som docs/design.md (ny fil i VS Code, klistra in, spara).<br>3. Läs textversionen mot det här dokumentet. Stämmer något inte: rätta i design.md eller be om en ny omvandling.<br>4. Committa båda filerna och notera omvandlingen i AI-loggen.<br>5. När designen ändras: ändra först här i Word-filen och gör sedan om steg 1–4. |
| --- |
