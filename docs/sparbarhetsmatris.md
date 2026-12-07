# Spårbarhetsmatris – Parkeringsavgifterna (G10)

Version 1.5, 2026-12-07. Gäller main vid commit b3cb197. 163 automatiska tester är gröna. Ändrat sedan 1.4: tabellen över belopp som ÄB1 ändrar, zonkoden i AK6.2 som känd avvikelse, och avvikelsen för V11 är borttagen efter en ny granskning i TF72.

Matrisen visar var varje krav finns i designen, vilka filer som uppfyller det och vilka testfall som prövar det. K1–K6 och K8–K10 är implementerade.

Så läses kolumnerna:

- **Designelement:** siffror är avsnitt i [design.md](design.md). V1–V22 är vyer i [design-extern.md](design-extern.md).
- **Testfall:** numren finns i [testprotokoll.docx](testprotokoll.docx). Testernas namn och filer står i avsnitt 3.
- **BB1–BB9:** beställarbeslut i [bestallarbeslut.docx](bestallarbeslut.docx).
- **K1 (utan AK)** och liknande: kravtexten eller ett beställarbeslut ställer kravet, men det saknar eget AK-nummer.

## 1 Krav till design, kod och testfall

### K1 Entiteter och tillstånd

| Krav-ID | Innebörd | Designelement | Fil | Testfall |
|---|---|---|---|---|
| AK1.1 | Skapa, visa och ändra zon, fordon och tillfälle | 3 Zon, Fordon, Parkeringstillfälle; 4 | model/Zon.js, model/Fordon.js, model/Parkeringstillfalle.js, logic/Parkeringssystem.js | TF35, TF36, TF37, X8, X9, X10, X11, X12, X18, X19, X24, X25, X28, X29, X30, TF51, TF55, TF92, TF93, TF94, TF95, TF107, TF108, TF110 |
| AK1.2 | Otillåtna statusövergångar nekas | 3 Parkeringstillfälle, Status; 4 | model/Parkeringstillfalle.js, model/Status.js, model/Regelfel.js | X1, X2, TF54, TF64 |
| AK1.3 | Sluttid före starttid, tomma fält och fel format nekas | 3 Tidpunkt, Fordon, Zon; 4 | model/Tidpunkt.js, model/Fordon.js, model/Zon.js, model/Parkeringstillfalle.js | X3, X4, X13, TF48, TF49, TF50 |
| K1 (utan AK) | Tillåtna övergångar och nytt tillfälle som Pågående | 3 Parkeringstillfälle, Status | model/Parkeringstillfalle.js, model/Status.js | X14, X15, X16, X17 |

### K2 Relationer och integritet

| Krav-ID | Innebörd | Designelement | Fil | Testfall |
|---|---|---|---|---|
| AK2.1 | Okänd zon, okänt fordon och okänt nummer nekas | 3–4 Parkeringssystem (starta, hamtaZon, hamtaFordon, hamtaTillfalle) | logic/Parkeringssystem.js | X5, X24, X25, X26, TF52 |
| AK2.2 | Borttagning nekas när tillfällen finns | 3–4 Parkeringssystem (taBortZon, taBortFordon) | logic/Parkeringssystem.js | X7, TF53 |
| AK2.3 | Högst ett Pågående tillfälle per fordon | 3–4 Parkeringssystem (starta) | logic/Parkeringssystem.js | X6, X25, TF56 |
| K2 (utan AK) | Övriga borttagningsregler, numrering och lista per fordon | 3–4 Parkeringssystem | logic/Parkeringssystem.js | X20, X21, X22, X23, X27, X31, X32 |

### K3 Zontyper

| Krav-ID | Innebörd | Designelement | Fil | Testfall |
|---|---|---|---|---|
| AK3.1 | Rätt belopp per zontyp, med tak | 3 ZontypA, ZontypB, Boende; 4 Zontyp.dygnsavgift | model/ZontypA.js, model/ZontypB.js, model/Boende.js, model/Zontyp.js | TF01, TF02, TF03, TF04, TF05, TF06, TF07a, TF07b, TF08, TF28, TF29, TF30, TF31 |
| AK3.2 | Zontypen visas i zonlistan | 3 Zontyp (register); V2, V3 | model/Zontyp.js, model/zontyper.js, ui/Zonvy.jsx, ui/Zonformular.jsx | TF32, TF33, TF62, TF90 |
| AK3.3 | Ny zontyp kan läggas till utan att andra klasser ändras | 3 Zontyp, utökningspunkten | model/Zontyp.js, model/zontyper.js, model/Laddzon.js | TF09, TF116 |

### K4 Avgift och dygnsrapport

| Krav-ID | Innebörd | Designelement | Fil | Testfall |
|---|---|---|---|---|
| AK4.1 | Räkneexemplets avgifter och rapport | 5 Algoritm K4, räkneexemplet steg för steg | model/Parkeringstillfalle.js, logic/Parkeringssystem.js, logic/Dygnsrapport.js | TF10, TF13, TF14, TF15a, TF15b, TF16, TF94, TF118 |
| AK4.2 | Tom rapport | 5 Dygnsrapport; V18 | logic/Parkeringssystem.js, ui/Dygnsrapportvy.jsx, logic/Dygnsrapport.js | TF17, TF67, TF76 |
| AK4.3 | Sortering vid lika avgift | 5 Dygnsrapport | logic/Parkeringssystem.js, logic/Dygnsrapport.js | TF18 |
| AK4.4 | Pågående saknar avgift; slut 00:00 debiteras inte nytt dygn | 5 Algoritm K4 | model/Parkeringstillfalle.js, logic/Parkeringssystem.js, logic/Dygnsrapport.js | TF11, TF12, TF34, TF19, X14 |

### K5 Filformat

| Krav-ID | Innebörd | Designelement | Fil | Testfall |
|---|---|---|---|---|
| AK5.1 | Spara och öppna ger samma data | 6 Sparning, Inläsning; V19 | storage/Filhanterare.js, storage/Radtolkning.js, logic/Datakontroll.js | TF20, TF22, TF68 |
| AK5.2 | Okänd version och okänd zon nekas med radnummer | 6 Felfall | storage/Filhanterare.js, storage/Radtolkning.js, storage/FilformatFel.js | TF23, TF24, TF57 |
| AK5.3 | Fel klockslag nekas med radnummer | 6 Felfall | storage/Radtolkning.js, model/Tidpunkt.js, storage/FilformatFel.js | TF25, TF26 |
| AK5.4 | Sluttid före starttid nekas med radnummer | 6 Felfall | storage/Radtolkning.js, model/Tidpunkt.js, storage/FilformatFel.js | TF27 |
| AK5.5 | Räkneexemplet finns som exempelfil | 6 Exempel | docs/exempel/rakneexempel.txt, storage/Filhanterare.js | TF21 |
| K5 (utan AK) | Dubbletter, normaliserade referenser, sektioner och öppna-flödet | 6 Inläsning, Felfall; V20 | storage/Filhanterare.js, storage/Radtolkning.js, logic/Datakontroll.js, ui/useOppnaFil.js | TF38, TF39, TF40, TF41, TF42, TF43, TF65, TF96, TF97, TF83, TF112, TF113, TF120, TF121 |

### K6 Gränssnitt

| Krav-ID | Innebörd | Designelement | Fil | Testfall |
|---|---|---|---|---|
| AK6.1 | De åtta operationerna kan utföras, och tillkommande operationer enligt BB3 | V1–V21 | ui/App.jsx, ui/Startvy.jsx, ui/Menyrad.jsx, ui/Zonvy.jsx, ui/Fordonsvy.jsx, ui/Tillfallesomrade.jsx, ui/Tillfallesvy.jsx, ui/Tillfallesdetaljer.jsx, ui/Startformular.jsx, ui/Avslutsformular.jsx, ui/Tidsrattningsformular.jsx, ui/Dygnsrapportvy.jsx, ui/Sparvy.jsx, ui/Filvaljare.jsx, ui/useOppnaFil.js, ui/useProgramflode.js, ui/Fordonsformular.jsx, ui/Zonformular.jsx, ui/Fordonstillfallesvy.jsx, ui/Forslagslistor.jsx, ui/Fordonsval.jsx, ui/informationstext.js | TF61, TF62, TF63, TF64, TF65, TF66, TF67, TF68, TF69, TF86, TF87, TF88, TF89, TF90, TF91, TF92, TF94, TF96, TF97, TF98, TF99, TF100, TF114, TF115, TF116, TF117, TF122, TF123, TF125, TF126, TF127, TF129, TF130 |
| AK6.2 | Begripliga felmeddelanden | 4 Regelfel och felkoder; design-extern 4.5 | model/Regelfel.js, ui/feltext.js, ui/Meddelanderuta.jsx, ui/useInmatningsformular.js, ui/Startformular.jsx, ui/Fordonsval.jsx | TF44, TF45, TF46, TF47, TF58, TF59, TF70, TF71, TF84, TF85, TF86, TF87, TF88, TF89, TF93, TF95, TF101, TF117, TF124, TF129, TF130 |
| AK6.3 | Logiken fungerar utan gränssnittet | 2 Modulindelning | logic/Parkeringssystem.js, model/Parkeringstillfalle.js, storage/Filhanterare.js | TF60 |
| AK6.4 | Varje operation har en vy i den externa designen | design-extern avsnitt 2–3 | docs/design-extern.md, ui/App.jsx | TF61, TF72 |

### K8 Obetalda avgifter och K9 export

| Krav-ID | Innebörd | Designelement | Fil | Testfall |
|---|---|---|---|---|
| AK8.1 | Lista över obetalda avgifter per fordon | 4 Parkeringssystem.obetaldaAvgifter; V22 | logic/Parkeringssystem.js, ui/ObetaldaAvgiftervy.jsx, logic/ObetaldaAvgifter.js | TF73, TF75, TF98, TF99, TF119 |
| AK8.2 | Listan uppdateras efter betalning | 4 Parkeringssystem.obetaldaAvgifter | logic/Parkeringssystem.js, logic/ObetaldaAvgifter.js | TF74 |
| AK9.1 | Dygnsrapporten exporteras som CSV | 4 Rapportexport; V18 | storage/Rapportexport.js, ui/Exportformular.jsx, ui/exporteraRapport.js | TF76, TF77, TF78, TF100, TF101 |

### K7 Arbetssätt

K7 gäller hur projektet utvecklas och har därför inga egna filer i programmet. Det redovisas i [testprotokoll.docx](testprotokoll.docx) (röda och gröna commits), [ai-logg.docx](ai-logg.docx), [bestallarbeslut.docx](bestallarbeslut.docx), [README.md](../README.md) och projektets pull requests.

### K10 ÄB1

| Krav-ID | Innebörd | Designelement | Fil | Testfall |
|---|---|---|---|---|
| AK10.1 | Konsekvensanalys före koden | Hela analysen | docs/ab1_konsekvensanalys.docx | Inget (dokument). Analysen committades första gången i 821089f (2026-12-04) och uppdaterades i 9a66aaf och e24478f, före första kodcommiten för ÄB1 (eb89049) |
| AK10.2, AK10.a | Laddzon och påbörjade halvtimmar, per kalenderdygn (BB7) | 3 Laddzon; 4 Zontyp.dygnsavgift; 5; V3 | model/Laddzon.js, model/ZontypA.js, model/ZontypB.js, model/zontyper.js, model/Parkeringstillfalle.js | TF80, TF81, TF82, TF102, TF103, TF104, TF105, TF106, TF116, TF118, TF119, TF128 |
| AK10.2, AK10.b | De nya reglerna gäller även tillfällen i en fil i version 1 (BB6) | 4 Filmigrering.migreraVersion1; 5 Räkneexemplet efter ÄB1; 6; V20 | logic/Filmigrering.js, storage/Filhanterare.js, ui/useOppnaFil.js, docs/exempel/rakneexempel.txt | TF79, TF83, TF111, TF112, TF113, TF118, TF128 |
| AK10.2, AK10.c | Miljöklass på fordon och rabatt för El i Laddzon (BB8, BB9) | 3–4 Fordon; 4 Parkeringstillfälle.beraknaAvgift och andraSluttid; 5; V6–V8, V16 | model/Fordon.js, model/Parkeringstillfalle.js, logic/Parkeringssystem.js, ui/Fordonsvy.jsx, ui/Fordonsformular.jsx, ui/informationstext.js, ui/kvittotext.js, ui/feltext.js | TF82, TF104, TF105, TF106, TF107, TF108, TF109, TF110, TF114, TF115, TF117, TF128 |
| AK10.3, AK10.c | Version 1 läses med miljöklassen Övrig; version 2 sparar miljöklassen och behåller avgifterna | 6 Filformat version 2; V19, V20 | storage/Filhanterare.js, storage/Radtolkning.js, docs/exempel/rakneexempel-v2.txt, docs/exempel/rakneexempel-ab1.txt, README.md | TF79, TF83, TF112, TF113, TF128 |

ÄB1 gav 33 befintliga tester nya förväntade värden. De gamla och nya värdena står i [testprotokollet](testprotokoll.docx), avsnittet "Ändrade förväntade värden efter ÄB1 (D1)".

#### Belopp i direktivet som ÄB1 ändrar

Programmet räknar enligt ÄB1, som ersätter beloppen i direktivet version 1.3. Övriga belopp i direktivets acceptanskriterier gäller oförändrade.

| Krav | Direktivet version 1.3 | Efter ÄB1 |
|---|---|---|
| AK3.1, 190 minuter | Zontyp A 80 kr, zontyp B 40 kr | Zontyp A 70 kr, zontyp B 35 kr |
| AK4.1, tillfälle 3 och 8 | 40 kr vardera | 30 kr vardera |
| AK4.1, dygnsrapporten 2026-11-24 | BBB 222 160 kr, CCC 333 40 kr, AAA 111 40 kr, AAA 111 40 kr, summa 280 kr | BBB 222 160 kr, AAA 111 40 kr, AAA 111 40 kr, CCC 333 30 kr, summa 270 kr (AK10.b) |
| AK8.1 och AK8.2, CCC 333 | 70 kr | 60 kr |

## 2 Kända avvikelser och luckor

| Krav | Avvikelse | Orsak | Åtgärd |
|---|---|---|---|
| AK6.2 | Felet för en zonkod som inte finns (F03) går inte att framkalla genom att starta ett tillfälle i gränssnittet. | Zon i Starta tillfälle (V11) är en vallista sedan #33, så användaren kan bara välja zoner som finns (PO-beslut 2026-12-07, design-extern 1.8). | Ingen ändring planeras. Kontrollen finns kvar i logikdelen (X5, TF47), och V11 visar F03 om logikdelen nekar zonen (TF129). |
| K6 | Att filnamnet inte är tomt (F20) kontrolleras i ui/, inte i model/. | Medvetet val: filnamnet hör bara till nedladdningen och inte till parkeringsdata. | Ingen. |
| AK7.5 | Granskningarna är inte registrerade som godkännanden på GitHub. | En annan medlem än den som körde kodagenten granskade koden före sammanslagning, men GitHubs funktion Approve användes inte på grund av okunskap kring pull request. | Kommande pull requests godkänns med Approve på GitHub. |
| AK7.5 | #6 har ingen egen pull request. Koden kom in via #22. | Grenen för #8 utgick från grenen för #6, och pull requesten för #6 väntade på TF72. | Ingen. Koden är redan sammanslagen, och commitarna för #6 går att följa i historiken. |

## 3 Testfall till automatiskt test

Testfilerna ligger i tests/.

| Testfall | Krav | Testnamn | Testfil |
|---|---|---|---|
| TF01 | AK3.1 | test_AK3_1_zontyp_A_190_min | zontyper.test.js |
| TF02 | AK3.1 | test_AK3_1_zontyp_B_190_min | zontyper.test.js |
| TF03 | AK3.1 | test_AK3_1_boende_190_min | zontyper.test.js |
| TF04 | AK3.1 | test_AK3_1_gv_60_min | zontyper.test.js |
| TF05 | AK3.1 | test_AK3_1_gv_61_min | zontyper.test.js |
| TF06 | AK3.1 | test_AK3_1_gv_tak_480_min | zontyper.test.js |
| TF07a | AK3.1 | test_AK3_1_gv_tak_481_min | zontyper.test.js |
| TF07b | AK3.1 | test_AK3_1_tak_600_min | zontyper.test.js |
| TF08 | AK3.1 | test_AK3_1_gv_zontyp_B_1440_min | zontyper.test.js |
| TF09 | AK3.3 | test_AK3_3_ny_zontyp_via_arv | zontyper.test.js |
| TF10 | AK4.1 | test_AK4_1_over_midnatt | avgift.test.js |
| TF11 | AK4.4 | test_AK4_4_slut_exakt_midnatt | avgift.test.js |
| TF12 | AK4.4 | test_AK4_4_slut_en_minut_efter_midnatt | avgift.test.js |
| TF13 | AK4.1 | test_AK4_1_boende_tre_dygn | avgift.test.js |
| TF14 | AK4.1 | test_AK4_1_zontyp_A_flera_dygn | avgift.test.js |
| TF15a | AK4.1 | test_AK4_1_rakneexempel_avgifter | avgift.test.js |
| TF15b | AK4.1 | test_AK4_1_rakneexempel_rapport | dygnsrapport.test.js |
| TF16 | AK4.1 | test_AK4_1_avslutat_ingar_i_rapport | dygnsrapport.test.js |
| TF17 | AK4.2 | test_AK4_2_tom_rapport | dygnsrapport.test.js |
| TF18 | AK4.3 | test_AK4_3_lika_avgift_sortering | dygnsrapport.test.js |
| TF19 | AK4.4 | test_AK4_4_pagaende_utan_avgift | dygnsrapport.test.js |
| TF20 | AK5.1 | test_AK5_1_rundresa | filhanterare.test.js |
| TF21 | AK5.5 | test_AK5_5_exempelfil | filhanterare.test.js |
| TF22 | AK5.1 | test_AK5_1_gv_tomma_sektioner | filhanterare.test.js |
| TF23 | AK5.2 | test_AK5_2_fel_version | filhanterare.test.js |
| TF24 | AK5.2 | test_AK5_2_okand_zon | filhanterare.test.js |
| TF25 | AK5.3 | test_AK5_3_fel_klockslag | filhanterare.test.js |
| TF26 | AK5.3 | test_AK5_3_gv_klockslag | filhanterare.test.js |
| TF27 | AK5.4 | test_AK5_4_sluttid_fore_starttid | filhanterare.test.js |
| TF28 | AK3.1 | test_AK3_1_gv_1_min | zontyper.test.js |
| TF29 | AK3.1 | test_AK3_1_gv_boende_1440_min | zontyper.test.js |
| TF30 | AK3.1 | test_AK3_1_gv_ogiltiga_minuter | zontyper.test.js |
| TF31 | AK3.1 | test_AK3_1_ej_heltal | zontyper.test.js |
| TF32 | AK3.2 | test_AK3_2_koder_och_lista | zontyper.test.js |
| TF33 | AK3.2 | test_AK3_2_okand_kod | zontyper.test.js |
| TF34 | AK4.4 | test_AK4_4_helt_dygn_midnatt_till_midnatt | avgift.test.js |
| TF35 | AK1.1 | test_AK1_1_otillatna_zonkoder | entiteter.test.js |
| TF36 | AK1.1 | test_AK1_1_sma_versaler | entiteter.test.js |
| TF37 | AK1.1 | test_AK1_1_giltiga_zonkoder | entiteter.test.js |
| TF38 | K5, BB4 | test_K5_BB4_duplicerad_zonkod | filhanterare.test.js |
| TF39 | K5, BB4 | test_K5_BB4_zonreferens_skiftlage | filhanterare.test.js |
| TF40 | K5, BB1 | test_K5_BB1_duplicerat_regnr | filhanterare.test.js |
| TF41 | K5, BB1 | test_K5_BB1_fordonsreferens_normalisering | filhanterare.test.js |
| TF42 | K5 | test_K5_felaktiga_sektioner | filhanterare.test.js |
| TF43 | K5 | test_K5_duplicerat_tillfallesnummer | filhanterare.test.js |
| TF44 | K6, AK6.2 | test_AK6_2_regelfel_klass | regelfel.test.js |
| TF45 | AK6.2 | test_AK6_2_fordon_saknas | regelfel.test.js |
| TF46 | AK6.2, BB2 | test_AK6_2_sluttid_fore_starttid | regelfel.test.js |
| TF47 | AK6.2, BB4 | test_AK6_2_zon_saknas | regelfel.test.js |
| TF48 | AK1.3, K6, BB4 | test_AK1_3_tomt_falt | regelfel.test.js |
| TF49 | AK1.3, K6 | test_AK1_3_datum_och_klockslag | regelfel.test.js |
| TF50 | AK1.3, K6, BB1, BB4 | test_AK1_3_format_regnr_zonkod | regelfel.test.js |
| TF51 | AK1.1, K6, K5, BB3 | test_AK1_1_semikolon | regelfel.test.js |
| TF52 | AK2.1, K6, BB1, BB4 | test_AK2_1_dubbletter | regelfel.test.js |
| TF53 | AK2.2, K6 | test_AK2_2_borttagning_felkod | regelfel.test.js |
| TF54 | AK1.2, K6 | test_AK1_2_statusfel_avslut_betalning | regelfel.test.js |
| TF55 | AK1.1, K6, BB2 | test_AK1_1_statusfel_andring | regelfel.test.js |
| TF56 | AK2.3, K6 | test_AK2_3_andra_pagaende_felkod | regelfel.test.js |
| TF57 | AK5.2, K6 | test_AK5_2_filformatfel_kod | regelfel.test.js |
| TF58 | AK6.2, K6 | test_AK6_2_felordning | regelfel.test.js |
| TF59 | AK6.2, K6 | test_AK6_2_programfel_ej_regelfel | regelfel.test.js |
| TF60 | AK6.3 | test_AK6_3_utan_granssnitt | modulberoenden.test.js |
| TF61 | AK6.1, AK6.4 | test_AK6_1_startvy_och_menyrad | startvy.test.jsx |
| TF62 | AK6.1, AK3.2, BB4 | test_AK6_1_lagg_till_zon | zonvy.test.jsx |
| TF63 | AK6.1, BB1 | test_AK6_1_lagg_till_fordon | fordonsvy.test.jsx |
| TF64 | AK6.1, AK1.2 | test_AK6_1_hantera_tillfalle | tillfallesvy.test.jsx |
| TF65 | AK6.1, K5 | test_AK6_1_oppna | oppna.test.jsx |
| TF66 | AK6.1 | test_AK6_1_tillfallen_for_fordon | tillfallesvy.test.jsx |
| TF67 | AK6.1, AK4.2, BB5 | test_AK6_1_dygnsrapport | slutvyer.test.jsx |
| TF68 | AK6.1, AK5.1 | test_AK6_1_spara | slutvyer.test.jsx |
| TF69 | AK6.1 | test_AK6_1_avsluta | slutvyer.test.jsx |
| TF70 | AK6.2 | test_AK6_2_fel_i_granssnittet | tillfallesfel.test.jsx |
| TF71 | AK6.2 | test_AK6_2_programfel_F00 | zonvy.test.jsx |
| TF72 | AK6.4, BB3 | Inget (manuell granskning) | – |
| TF73 | AK8.1 | test_AK8_1_obetalda_avgifter | obetaldaAvgifter.test.js |
| TF74 | AK8.2 | test_AK8_2_efter_betalning | obetaldaAvgifter.test.js |
| TF75 | AK8.1 | test_AK8_1_tom_lista_och_sortering | obetaldaAvgifter.test.js |
| TF76 | AK9.1, AK4.2 | test_AK9_1_export_csv | rapportexport.test.js |
| TF77 | AK9.1, BB5 | test_AK9_1_export_flera_dygn | rapportexport.test.js |
| TF78 | AK9.1 | test_AK9_1_export_tom_rapport | rapportexport.test.js |
| TF79 | AK10.b, BB6 | test_AK10_b_version1_nya_regler | ab1-filformat.test.js |
| TF80 | AK10.a, BB7 | test_AK10_a_laddzon_per_dygn | ab1-avgift.test.js |
| TF81 | AK10.a, BB7 | test_AK10_a_laddzon_dygnstak | ab1-avgift.test.js |
| TF82 | AK10.c, AK10.a, BB8 | test_AK10_c_miljoklass | ab1-miljoklass.test.js |
| TF83 | AK10.c, AK10.b, BB6, BB8, K5 | test_AK10_c_rundresa_ny_version | ab1-filformat.test.js |
| TF84 | AK6.2, BB4 | test_AK6_2_fel_lagg_till_zon | zonvy.test.jsx |
| TF85 | AK6.2, BB1 | test_AK6_2_fel_lagg_till_fordon | fordonsvy.test.jsx |
| TF86 | AK6.1, AK6.2, BB3 | test_AK6_1_andra_zon | zonandringar.test.jsx |
| TF87 | AK6.1, AK6.2, BB3 | test_AK6_1_andra_fordon | fordonsandringar.test.jsx |
| TF88 | AK6.1, AK6.2, BB3 | test_AK6_1_ta_bort_zon | zonandringar.test.jsx |
| TF89 | AK6.1, AK6.2, BB3 | test_AK6_1_ta_bort_fordon | fordonsandringar.test.jsx |
| TF90 | AK6.1, AK3.2 | test_AK6_1_tom_fordonslista_och_sortering | fordonsvy.test.jsx |
| TF91 | AK6.1 | test_AK6_1_zonlista_svensk_ordning | zonandringar.test.jsx |
| TF92 | AK6.1, AK1.1, BB2, BB3 | test_AK6_1_ratta_starttid | tidsrattning.test.jsx |
| TF93 | AK6.2, AK1.1, BB2 | test_AK6_2_ratta_starttid_nekas | tidsrattning.test.jsx |
| TF94 | AK6.1, AK1.1, AK4.1, BB2, BB3 | test_AK6_1_andra_sluttid | tidsrattning.test.jsx |
| TF95 | AK6.2, AK1.1, BB2 | test_AK6_2_andra_sluttid_nekas | tidsrattning.test.jsx |
| TF96 | AK6.1, K5 | test_AK6_1_oppna_osparade_andringar_B04 | oppna-osparat.test.jsx |
| TF97 | AK6.1, K5 | test_AK6_1_oppna_avbrutet_filval_T20 | oppna-osparat.test.jsx |
| TF98 | AK8.1, AK6.1 | test_AK8_1_obetalda_avgifter_i_granssnittet | obetaldaAvgifter-vy.test.jsx |
| TF99 | AK8.1, AK6.1 | test_AK8_1_obetalda_avgifter_tom_lista | obetaldaAvgifter-vy.test.jsx |
| TF100 | AK9.1, AK6.1 | test_AK9_1_export_csv_i_granssnittet | rapportexport-vy.test.jsx |
| TF101 | AK6.2, AK9.1 | test_AK6_2_export_tomt_filnamn | rapportexport-vy.test.jsx |
| TF102 | AK10.a, BB7 | test_AK10_a_halvtimmar_A_och_B | ab1-avgift.test.js |
| TF103 | AK10.a, BB7 | test_AK10_a_laddzon_halvtimmar_och_tak | ab1-avgift.test.js |
| TF104 | AK10.c, AK10.a | test_AK10_c_rabatt_bara_i_laddzon | ab1-avgift.test.js |
| TF105 | AK10.a, AK10.c, BB7 | test_AK10_a_avrundning_per_dygn | ab1-avgift.test.js |
| TF106 | AK10.c, AK10.a, BB7 | test_AK10_c_el_vid_taket | ab1-avgift.test.js |
| TF107 | AK10.c, AK1.1 | test_AK10_c_miljoklasser_och_standard | ab1-miljoklass.test.js |
| TF108 | AK10.c, AK1.1 | test_AK10_c_F24_ogiltig_miljoklass | ab1-miljoklass.test.js |
| TF109 | AK10.c, BB8 | test_AK10_c_BB8_byte_av_miljoklass | ab1-miljoklass.test.js |
| TF110 | AK10.c, AK1.1, BB8, BB9 | test_AK10_c_andrad_sluttid_aktuell_miljoklass | ab1-miljoklass.test.js |
| TF111 | AK10.b, BB6 | test_AK10_b_version1_belopp_raknas_om | ab1-filformat.test.js |
| TF112 | AK10.c, AK10.b, BB8, K5 | test_AK10_c_version2_behaller_avgifter | ab1-filformat.test.js |
| TF113 | AK10.b, AK10.c, K5 | test_AK10_c_trasig_fil_version_och_miljoklass | ab1-filformat.test.js |
| TF114 | AK6.1, AK10.c | test_AK6_1_AK10_c_fordon_med_miljoklass | ab1-granssnitt.test.jsx |
| TF115 | AK6.1, AK10.c, BB8 | test_AK6_1_AK10_c_andra_miljoklass_K15 | ab1-granssnitt.test.jsx |
| TF116 | AK6.1, AK10.a, AK3.3 | test_AK6_1_AK10_a_laddzon_i_granssnittet | ab1-granssnitt.test.jsx |
| TF117 | AK6.1, AK6.2, AK10.c | test_AK6_2_AK10_c_F24_i_granssnittet | ab1-granssnitt.test.jsx |
| TF118 | AK10.b, AK10.a, AK4.1, BB5, BB6 | test_AK10_b_rapport_efter_version1 | ab1-filformat.test.js |
| TF119 | AK8.1, AK10.a | test_AK8_1_AK10_a_lika_summa_sortering | ab1-miljoklass.test.js |
| TF120 | K5 | test_K5_tom_rad_fore_versionsrad | versionsrad.test.js |
| TF121 | K5 | test_K5_tomma_rader_efter_versionsrad | versionsrad.test.js |
| TF122 | AK6.1 | test_AK6_1_V10_visa_tillfallen_for_ett_fordon | designavvikelser.test.jsx |
| TF123 | AK6.1 | test_AK6_1_V17_visa_registreringsnummer | designavvikelser.test.jsx |
| TF124 | AK6.2 | test_AK6_2_V17_fel_registreringsnummer | designavvikelser.test.jsx |
| TF125 | AK6.1 | test_AK6_1_V17_T17_inga_tillfallen | designavvikelser.test.jsx |
| TF126 | AK6.1 | test_AK6_1_V17_fran_V6_forifyllt | designavvikelser.test.jsx |
| TF127 | AK6.1 | test_AK6_1_forslagslistor_fordon_och_zon | designavvikelser.test.jsx |
| TF128 | AK10.a, AK10.b, AK10.c | test_AK10_c_exempelfil_AB1 | ab1-exempelfil.test.js |
| TF129 | AK6.1, AK6.2 | test_AK6_1_V11_vallistor_fordon_och_zon | v11-vallistor.test.jsx |
| TF130 | AK6.1, AK6.2 | test_AK6_1_V11_sokbart_fordonsfalt | v11-vallistor.test.jsx |
| X1 | AK1.2 | test_AK1_2_betala_pagaende | entiteter.test.js |
| X2 | AK1.2 | test_AK1_2_avsluta_betalt | entiteter.test.js |
| X3 | AK1.3 | test_AK1_3_sluttid_fore_start | entiteter.test.js |
| X4 | AK1.3, BB1 | test_AK1_3_regnr_format | entiteter.test.js |
| X5 | AK2.1 | test_AK2_1_okand_zon_fordon | parkeringssystem.test.js |
| X6 | AK2.3 | test_AK2_3_ett_pagaende_per_fordon | parkeringssystem.test.js |
| X7 | AK2.2 | test_AK2_2_ta_bort_zon | parkeringssystem.test.js |
| X8 | AK1.1, BB2 | test_AK1_1_pagaende_andra_starttid | entiteter.test.js |
| X9 | AK1.1, BB2 | test_AK1_1_pagaende_andra_sluttid_nekas | entiteter.test.js |
| X10 | AK1.1, BB2 | test_AK1_1_avslutat_andra_sluttid | entiteter.test.js |
| X11 | AK1.1, BB2 | test_AK1_1_avslutat_andra_starttid_nekas | entiteter.test.js |
| X12 | AK1.1, BB2 | test_AK1_1_betalt_andring_nekas | entiteter.test.js |
| X13 | AK1.3 | test_AK1_3_andra_sluttid_fore_start | entiteter.test.js |
| X14 | K1, AK4.4 | test_AK4_4_nytt_tillfalle_pagaende | entiteter.test.js |
| X15 | K1 | test_K1_avsluta_ger_avslutat | entiteter.test.js |
| X16 | K1 | test_K1_betala_ger_betalt | entiteter.test.js |
| X17 | K1 | test_K1_ovriga_overgangar_nekas | entiteter.test.js |
| X18 | AK1.1, BB3 | test_AK1_1_zon_skapa_och_andra | entiteter.test.js |
| X19 | AK1.1, BB3 | test_AK1_1_fordon_skapa_och_andra | entiteter.test.js |
| X20 | K2, BB3 | test_K2_ta_bort_zon_pagaende_nekas | parkeringssystem.test.js |
| X21 | K2, BB3 | test_K2_ta_bort_fordon_obetalda_nekas | parkeringssystem.test.js |
| X22 | K2, BB3 | test_K2_ta_bort_fordon_betalda | parkeringssystem.test.js |
| X23 | K2, BB3 | test_K2_ta_bort_fordon_utan_tillfallen | parkeringssystem.test.js |
| X24 | AK1.1, AK2.1, BB4 | test_AK2_1_zonkod_skiftlage | parkeringssystem.test.js |
| X25 | AK1.1, AK2.1, AK2.3, BB1 | test_AK2_1_regnr_normalisering | parkeringssystem.test.js |
| X26 | AK2.1 | test_AK2_1_okant_tillfallesnummer | parkeringssystem.test.js |
| X27 | K2, K5 | test_K2_tillfallesnummer_ateranvands_inte | parkeringssystem.test.js |
| X28 | AK1.1, K3 | test_K3_lagg_till_zon_okand_zontyp | parkeringssystem.test.js |
| X29 | AK1.1, BB3, BB4 | test_AK1_1_andra_zon_system | parkeringssystem.test.js |
| X30 | AK1.1, BB1, BB3 | test_AK1_1_andra_fordon_system | parkeringssystem.test.js |
| X31 | K2, K6, BB1 | test_K2_lista_tillfallen_for_fordon | parkeringssystem.test.js |
| X32 | K2, BB3 | test_K2_ta_bort_zon_utan_tillfallen | parkeringssystem.test.js |
