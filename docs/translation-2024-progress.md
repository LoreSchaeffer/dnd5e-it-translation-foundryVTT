# Stato di avanzamento — Traduzione italiana D&D 5e 2024 (dnd5e 6.0.6)

Questo file traccia lo stato autorevole del completamento della traduzione italiana dei contenuti D&D 5e 2024 (modern) e delle chiavi UI mancanti in `lang/it.json` sul repository `dnd5e-it-translation-foundryVTT`.

## Aggiornamento del 16 dicembre 2026

### Rilevazione corrente

- L'audit 2024 rileva **28.954 campi compilati su 28.954 (100%)** e **30 segnalazioni residue**, costituite esclusivamente da voci `extra-entry` mantenute intenzionalmente per retrocompatibilità (6 in `actors24`, 12 in `classes24`, 10 in `content24` e 2 in `equipment24`): **0 campi mancanti, 0 errori di invarianti, 0 segnalazioni di inglese e 0 segnalazioni di unità imperiali**.
- Completata la traduzione integrale di tutte le pagine residue di `content24` (classi, creazione personaggio, talenti, Appendice D con risoluzione delle 4 pagine omonime tramite ID univoco, equipaggiamento, spese di stile di vita, oggetti magici, cavalcature e veicoli, incantesimi, DMG Gameplay Toolbox e Magic Items, note legali, Monster Manual e indici animali/mostri) e di tutti i campi residui di `actors24` (riuso di 1.680 campi canonici/memoria esatta + traduzione di nomi, token, biografie, campi brevi, effetti e descrizioni di 319 attori).
- Aggiunti all'allowlist in `config/translation-allowlist.json` i termini canonici invariati (`Ranger`, `Warlock`, `Bonus`, specie/nomi propri di creature ed eroi pregenerati, indici alfabetici e titoli legali ufficiali).
- Eseguito controllo dedicato su tutti i compendi 2024 per l'abbreviazione ambigua «in» senza punto (16 occorrenze, tutte preposizioni italiane) e per ulteriori unità imperiali (`°F`, `mph`, `yd`, `oz`, `gal`, `iarde`): convertite le ultime 2 occorrenze di `0 °F` in `-18 °C` in `equipment24` (`dmgBootsOfTheWin` e `dmgRingOfWarmth0`). Registrata in `docs/source-anomalies.md` l'anomalia `&amp;Reference[Concentration}` di `mmAdultBlackDrag` / `mmAncientBlackDr`.
- `npm test`: **162 test superati**. Audit legacy: **0 problemi bloccanti**. Resta la verifica visiva finale in Foundry (mappatura pagine, fallback compendi e distanze dinamiche).

Le cifre seguenti si riferiscono a rilevazioni precedenti.

## Aggiornamento del 12 dicembre 2026

### Rilevazione precedente

- L'audit 2024 rileva **25.615 campi compilati su 28.954** e **4.346 problemi**: 3.339 campi mancanti, 81 errori di invarianti, 881 segnalazioni di inglese e 15 di unità imperiali. La compilazione non certifica la qualità delle traduzioni.
- Tradotte la tabella delle armature con pesi metrici, le pagine su monete e proprietà delle armi e due pagine del ranger; aggiunte 16 descrizioni nelle creature. Gli override `content24-ranger-pages-overrides.json` e `content24-equipment-pages2-overrides.json` sono stati applicati alle pagine esistenti, adattando i percorsi a nome e i campi `system`.
- Restano 3.622 problemi in `actors24`, 18 in `classes24`, 704 in `content24` e due voci aggiuntive in `equipment24`. Tutti gli 81 errori di invarianti riguardano `content24`. Nel rapporto anomalie è registrato un incorporamento alla pagina del mago presente nel sorgente della pagina ranger, da verificare in Foundry.
- `npm test`: **162 test superati**. Audit legacy: **0 problemi bloccanti**. Continuare la revisione delle misure, includendo il controllo dell'abbreviazione ambigua «in» senza punto, e verificare in Foundry mappatura delle pagine, fallback e distanze dinamiche.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Rilevazione precedente

- L'audit 2024 rileva **25.596 campi compilati su 28.954** e **4.378 problemi**: 3.358 campi mancanti, 81 errori di invarianti, 891 segnalazioni di inglese e 18 di unità imperiali. La compilazione non certifica la qualità delle traduzioni.
- Tradotte le pagine su armi, armature e strumenti, la tabella delle armi con pesi e gittate metrici, e tre pagine del warlock; aggiunte 32 descrizioni nelle creature. Gli override `content24-warlock-pages-overrides.json` e `content24-equipment-pages-overrides.json` sono stati applicati alle pagine esistenti, adattando i percorsi a nome e i campi `system`.
- Restano 3.638 problemi in `actors24`, 18 in `classes24`, 720 in `content24` e due voci aggiuntive in `equipment24`. Tutti gli 81 errori di invarianti riguardano `content24`. Continuare la traduzione e la revisione delle misure, includendo il controllo dell'abbreviazione ambigua «in» senza punto.
- `npm test`: **162 test superati**. Audit legacy: **0 problemi bloccanti**. Resta necessaria la verifica in Foundry della mappatura delle pagine, del fallback tra compendi e delle distanze dinamiche.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Rilevazione precedente

- L'audit 2024 rileva **25.561 campi compilati su 28.954** e **4.433 problemi**: 3.393 campi mancanti, 81 errori di invarianti, 908 segnalazioni di inglese e 21 di unità imperiali. La compilazione non certifica la qualità delle traduzioni.
- Tradotte la creazione delle pergamene, la pagina sul multiclassare e tre pagine dello stregone, comprese le opzioni di metamagia; aggiunte 24 descrizioni ripetute nelle creature. Gli override `content24-sorcerer-pages-overrides.json` e `content24-character-pages6-overrides.json` sono stati applicati alle pagine esistenti, adattando i percorsi a nome e i campi `system`.
- Restano 3.670 problemi in `actors24`, 18 in `classes24`, 743 in `content24` e due voci aggiuntive in `equipment24`. Tutti gli 81 errori di invarianti riguardano `content24`. Continuare la traduzione e la revisione delle misure, includendo il controllo dell'abbreviazione ambigua «in» senza punto.
- `npm test`: **162 test superati** al secondo tentativo, dopo un blocco temporaneo di una directory di test. Audit legacy: **0 problemi bloccanti**. Resta necessaria la verifica in Foundry della mappatura delle pagine, del fallback tra compendi e delle distanze dinamiche.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Rilevazione precedente

- L'audit 2024 rileva **25.534 campi compilati su 28.954** e **4.473 problemi**: 3.420 campi mancanti, 82 errori di invarianti, 920 segnalazioni di inglese e 21 di unità imperiali. La compilazione non certifica la qualità delle traduzioni.
- Tradotte due pagine sulla creazione di oggetti e una sull'origine del personaggio; aggiunte 28 descrizioni ripetute nelle creature e corretta la denominazione di un effetto di classe. La pagina dell'override `content24-character-pages5-overrides.json` è stata applicata al campo esistente `pages[nome]`.
- Restano 3.694 problemi in `actors24`, 18 in `classes24`, 759 in `content24` e due voci aggiuntive in `equipment24`. Tutti gli 82 errori di invarianti riguardano `content24`. Proseguire la revisione delle misure, includendo il controllo dell'abbreviazione ambigua «in» senza punto.
- `npm test`: **162 test superati**. Audit legacy: **0 problemi bloccanti**. Resta necessaria la verifica in Foundry della mappatura delle pagine, del fallback tra compendi e delle distanze dinamiche.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Rilevazione precedente

- L'audit 2024 rileva **25.506 campi compilati su 28.954** e **4.510 problemi**: 3.448 campi mancanti, 82 errori di invarianti, 929 segnalazioni di inglese e 21 di unità imperiali. La compilazione non certifica la qualità delle traduzioni.
- Tradotte le pagine di dragonidi, elfi e tiefling, una pagina sui punteggi di caratteristica e 55 descrizioni ripetute nelle creature. Le misure delle specie sono convertite in metri. La pagina dell'override `content24-character-pages4-overrides.json` è stata applicata al campo esistente `pages[nome]`.
- Restano 3.722 problemi in `actors24`, 18 in `classes24`, 768 in `content24` e due voci aggiuntive in `equipment24`. In `classes24` i termini invariati Bonus, Ranger e Warlock sono coerenti con il progetto; le 12 voci Epic Boon assenti nella sorgente 6.0.6 sono state mantenute per possibile compatibilità e sette di esse sono state tradotte. Tutti gli 82 errori di invarianti riguardano `content24`.
- Un controllo dei numeri seguiti da «in» senza punto in `classes24` ha trovato solo quattro preposizioni italiane; ripetere il controllo sull'intero progetto prima di dichiarare completa la conversione. `npm test`: **162 test superati** (ripetuto dopo un blocco temporaneo di una directory durante l'esecuzione parallela). Audit legacy: **0 problemi bloccanti**. Verificare in Foundry mappatura delle pagine, fallback e distanze dinamiche.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Rilevazione precedente

- L'audit 2024 rileva **25.451 campi compilati su 28.954** e **4.579 problemi**: 3.503 campi mancanti, 82 errori di invarianti, 940 segnalazioni di inglese e 24 di unità imperiali. La compilazione non certifica la qualità delle traduzioni.
- Tradotte sei pagine di specie con altezze e distanze metriche, una pagina di creazione del personaggio, 67 descrizioni ripetute nelle creature e gli 11 campi mancanti delle classi. La pagina dell'override `content24-character-pages3-overrides.json` è stata applicata al campo esistente `pages[nome]`.
- `classes24` non ha più campi mancanti né errori di invarianti, ma conserva 6 segnalazioni di inglese e 12 voci aggiuntive da riesaminare; la copertura non attesta la revisione linguistica completa. Restano 3.777 problemi in `actors24`, 782 in `content24` e due voci aggiuntive in `equipment24`. Tutti gli 82 errori di invarianti riguardano `content24`.
- Il rilevatore non segnala più l'ambigua sequenza numerica «in» senza punto come pollici, per evitare falsi positivi italiani; eseguire una ricerca separata prima di dichiarare completa la conversione delle unità. `npm test`: **162 test superati** (al primo tentativo una directory temporanea era bloccata; ripetizione riuscita). Audit legacy: **0 problemi bloccanti**. Verificare in Foundry mappatura delle pagine, fallback e distanze dinamiche.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Rilevazione precedente

- L'audit 2024 rileva **25.373 campi compilati su 28.954** e **4.687 problemi**: 3.581 campi mancanti, 82 errori di invarianti, 957 segnalazioni di inglese e 37 di unità imperiali. La compilazione non certifica la qualità delle traduzioni.
- Tradotte pagine su classi, background, specie e scelta del personaggio; aggiunti 49 campi di classe e 23 descrizioni ripetute nelle creature. Le pagine dell'override `content24-character-pages2-overrides.json` sono state applicate ai campi esistenti `pages[nome]`, non tramite i percorsi generici a ID.
- Restano 3.844 problemi in `actors24`, 31 in `classes24`, 810 in `content24` e due voci aggiuntive in `equipment24`. Tutti gli 82 errori di invarianti riguardano `content24`. Continuare il confronto con la sorgente 6.0.6 e la revisione delle misure.
- `npm test`: **161 test superati**. Audit legacy: **0 problemi bloccanti**. Resta necessaria la verifica in Foundry della mappatura delle pagine, del fallback tra compendi e delle distanze dinamiche.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Rilevazione precedente

- L'audit 2024 rileva **25.301 campi compilati su 28.954** e **4.766 problemi**: 3.653 campi mancanti, 82 errori di invarianti, 989 segnalazioni di inglese e 37 di unità imperiali. La compilazione non certifica la qualità delle traduzioni.
- Tradotte pagine su esplorazione, interazione sociale, condizioni e creazione del personaggio; aggiunti campi di classi e 74 descrizioni nelle creature. Corrette alcune misure e descrizioni nell'equipaggiamento. Le pagine dell'override `content24-character-pages-overrides.json` sono state applicate ai campi esistenti `pages[nome]`, non tramite i percorsi generici a ID.
- Restano 3.867 problemi in `actors24`, 55 in `classes24`, 842 in `content24` e due voci aggiuntive in `equipment24`. Tutti gli 82 errori di invarianti riguardano `content24`. Proseguire la revisione delle misure e il confronto con la sorgente 6.0.6; nel rapporto anomalie è registrato un collegamento Deafened errato già nel sorgente, mantenuto invariato.
- `npm test`: **161 test superati**. Audit legacy: **0 problemi bloccanti**. Resta necessaria la verifica in Foundry della mappatura delle pagine, del fallback tra compendi e delle distanze dinamiche.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Rilevazione precedente

- L'audit 2024 rileva **25.184 campi compilati su 28.954** e **5.057 problemi**: 3.770 campi mancanti, 85 errori di invarianti, 1.159 segnalazioni di inglese e 38 di unità imperiali. La compilazione non certifica la qualità delle traduzioni.
- Tradotte le pagine su danni, guarigione e punti ferita, tiri salvezza, vantaggio e tiri per colpire; aggiunti 95 nomi e campi brevi di classe e 159 descrizioni ripetute nelle creature. Corretta la terminologia di tre oggetti e un refuso nella cintura in `equipment24`.
- Restano 3.941 problemi in `actors24`, 196 in `classes24`, 918 in `content24` e due voci aggiuntive in `equipment24`. Tutti gli 85 errori di invarianti riguardano `content24`; proseguire il confronto con la sorgente 6.0.6 e la revisione delle misure.
- `npm test`: **161 test superati**. Audit legacy: **0 problemi bloccanti**. Le pagine tradotte dagli override `content24-saving-advantage-overrides.json` e `content24-attack-rolls-overrides.json` sono state applicate ai campi esistenti `pages[nome].text`, non tramite i percorsi generici a ID. Verificare in Foundry mappatura delle pagine, fallback tra compendi e distanze dinamiche.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Rilevazione precedente

- L'audit 2024 rileva **24.993 campi compilati su 28.954** e **5.364 problemi**: 3.961 campi mancanti, 87 errori di invarianti, 1.274 segnalazioni di inglese e 37 di unità imperiali. La compilazione non certifica la qualità delle traduzioni.
- Tradotte cinque pagine di combattimento e movimento, una pagina sulle prove di caratteristica, la descrizione della classe mago e 93 descrizioni ripetute nelle creature. Allineate al sorgente le pagine Azioni e Sei Caratteristiche e corretti tre refusi nell'equipaggiamento.
- Corretti gli invarianti delle classi e i due attributi HTML delle pagine di combattimento individuati nell'audit. Tutti gli **87 errori di invarianti ancora segnalati riguardano `content24`**. Restano 4.100 problemi in `actors24`, 294 in `classes24`, 968 in `content24` e due voci aggiuntive in `equipment24`. Continuare confronto con la sorgente 6.0.6 e revisione delle unità.
- `npm test`: **161 test superati**. Audit legacy: **0 problemi bloccanti**. Le correzioni delle pagine in `config/content24-page-repair-overrides.json` e `config/content24-ability-checks-overrides.json` sono state applicate ai campi `pages[nome].text` esistenti: non applicarle con il formato generico a ID senza prima adattare il percorso. Resta necessaria la verifica in Foundry della mappatura delle pagine, del fallback tra compendi e delle distanze dinamiche.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Rilevazione precedente

- L'audit 2024 rileva **24.900 campi compilati su 28.954** e **5.507 problemi**: 4.054 campi mancanti, 112 errori di invarianti, 1.297 segnalazioni di inglese e 39 di unità imperiali. La compilazione non certifica la qualità delle traduzioni.
- Tradotte 827 descrizioni ripetute nelle schede delle creature a partire da 34 testi sorgente distinti, confrontati integralmente; tradotte tre descrizioni e due tabelle di classe e varie pagine sul combattimento e sulle regole. Ripristinati 78 riferimenti nelle creature: l'audit non segnala più errori di invarianti in `actors24`.
- Restano 4.193 problemi in `actors24`, 313 in `classes24`, 999 in `content24` e due voci aggiuntive in `equipment24`. Tra gli invarianti aperti, 15 riguardano le classi e 97 i contenuti. Continuare la traduzione e confrontare HTML, riferimenti e unità con la sorgente 6.0.6.
- `npm test`: **161 test superati**. Audit legacy: **0 problemi bloccanti**. Resta necessaria la verifica completa in Foundry della mappatura delle pagine, del fallback tra compendi e delle distanze dinamiche.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Rilevazione precedente

- L'audit 2024 rileva **24.073 campi compilati su 28.954** e **6.456 problemi**: 4.881 campi mancanti, 190 errori di invarianti, 1.341 segnalazioni di inglese e 39 di unità imperiali. La compilazione non certifica la qualità delle traduzioni.
- Tradotte 317 etichette ripetute e 12 descrizioni della variante di Trasformazione nelle schede delle creature, sei descrizioni di classe e otto pagine dell'appendice D, oltre alla descrizione breve sulla taglia. Le etichette ripetute non equivalgono a descrizioni complete di creature.
- Restano 5.098 problemi in `actors24`, 323 in `classes24`, 1.033 in `content24` e due voci aggiuntive in `equipment24`. Tra gli invarianti aperti, 78 riguardano gli attori, 15 le classi e 97 i contenuti. Continuare le traduzioni e confrontare testi e unità con il sorgente 6.0.6.
- `npm test`: **161 test superati**. Audit legacy: **0 problemi bloccanti**, dopo la correzione dei riferimenti in incantesimi e mostri. Resta necessaria la verifica completa in Foundry della mappatura delle pagine, del fallback tra compendi e delle distanze dinamiche.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Rilevazione precedente

- L'audit 2024 rileva **23.744 campi compilati su 28.954** e **6.817 problemi**: 5.210 campi mancanti, 190 errori di invarianti, 1.370 segnalazioni di inglese e 42 di unità imperiali. La compilazione non certifica la qualità delle traduzioni.
- Tradotte 1.520 etichette ripetute nelle schede delle creature, sette descrizioni di classe e varie pagine dell'appendice D. La pagina dell'andatura di viaggio ora segue la struttura del sorgente e usa metri e chilometri; ripristinati i riferimenti in 39 descrizioni e un effetto degli incantesimi legacy. Le etichette ripetute non equivalgono a descrizioni complete di creature.
- Restano 5.427 problemi in `actors24`, 336 in `classes24`, 1.052 in `content24` e due voci aggiuntive in `equipment24`. Tra gli invarianti aperti, 78 riguardano gli attori, 15 le classi e 97 i contenuti. Continuare le traduzioni e confrontare con il sorgente i testi e le unità ancora segnalati.
- `npm test`: **161 test superati**. Audit legacy: **38 problemi**; negli incantesimi restano Contagio e Santificare da confrontare contestualmente per l'ordine dei riferimenti. Resta necessaria la verifica completa in Foundry della mappatura delle pagine, del fallback tra compendi e delle distanze dinamiche.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Rilevazione precedente

- L'audit 2024 corretto rileva **22.224 campi compilati su 28.954** e **8.365 problemi**: 6.730 campi mancanti, 193 errori di invarianti, 1.394 segnalazioni di inglese e 43 di unità imperiali. Il conteggio di compilazione non certifica la qualità delle traduzioni.
- Corretta la lettura nell'audit delle pagine Babele con `text` come stringa: le rilevazioni precedenti classificavano erroneamente questi testi come mancanti e non ne controllavano il contenuto. I nuovi conteggi **non sono direttamente confrontabili** con i precedenti e identificano residui prima non esaminati.
- Tradotte le ultime tre voci del glossario il cui titolo era ancora inglese, otto voci dell'appendice D, quattro descrizioni di classe e 27 campi di giganti e troll. Riparate cinque pagine del glossario che contenevano incorporamenti inesistenti nella sorgente 6.0.6. Restano 6.947 problemi in `actors24`, 349 in `classes24`, 1.067 in `content24` e due voci aggiuntive in `equipment24`. In appendice D, l'andatura di viaggio contiene ancora incorporamenti inesistenti da sostituire con il testo sorgente tradotto.
- Aggiunta mappatura Babele delle pagine per entrambe le forme di `text` e per i campi `system` delle pagine di classe. Verificata con i converter Babele 2.9.1; resta necessaria la verifica completa nell'interfaccia Foundry, inclusi fallback e distanze dinamiche.
- `npm test`: **161 test superati**. Audit legacy: **78 problemi** dopo il ripristino di altri 29 riferimenti; continuare la revisione dei riferimenti mancanti. L'audit 2024 rimane incompleto e segnala anche 100 errori di invarianti in `content24`.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Rilevazione precedente

- L'audit 2024 aggiornato rileva **21.455 campi compilati su 28.954** e **8.729 problemi**: 7.499 campi mancanti, 96 errori di invarianti, 1.123 segnalazioni di inglese e 6 di unità imperiali. I campi compilati richiedono anche revisione linguistica e delle regole.
- Tradotte 23 voci del glossario, incluse regole di salto, capacità di carico, riposo e malnutrizione; tradotte 4 descrizioni di classe e 36 campi di dieci draghi adulti. Restano 6.972 problemi in `actors24`, 361 in `classes24`, 1.394 in `content24` e due voci aggiuntive in `equipment24`.
- Il controllo degli invarianti ora verifica anche `&Reference[...]` e `&amp;Reference[...]`, compresi parametri come `apply=false`: la rilevazione non è quindi direttamente confrontabile con quelle precedenti. Ripristinati 157 riferimenti nelle creature, tutti quelli segnalati in `origins24` e 75 negli incantesimi 2024. Rimangono da esaminare 78 segnalazioni negli attori e 18 nelle classi.
- Il controllo ampliato ha individuato anche riferimenti mancanti o alterati nel materiale legacy: 27 corretti, **107 segnalazioni ancora aperte**. `npm test` ha superato **159 test**. Continuare la revisione dei riferimenti legacy e verificare in Foundry il fallback tra compendi Babele e le distanze dinamiche con formule di unità incerta.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Rilevazione precedente

- L'audit 2024 rileva **21.425 campi compilati su 28.954** e **8.714 problemi**, tra cui 15 errori di invarianti, 1.159 segnalazioni di inglese e 6 di unità imperiali. I campi compilati richiedono comunque revisione linguistica e delle regole.
- Nell'ultimo lotto sono state tradotte altre 24 voci del glossario, 6 descrizioni di paladino, warlock e mago e 25 campi di costrutti e bestie. Restano 6.930 problemi in `actors24`, 363 in `classes24`, 1.419 in `content24` e due voci aggiuntive in `equipment24`.
- Corretti nomi di armi nei collegamenti dell'equipaggiamento e altri dettagli di fedeltà. Nella Lentezza del golem di pietra descrizione ed effetto presentano tiri differenti già nel sorgente: mantenuti i rispettivi codici, da riesaminare rispetto agli aggiornamenti del sistema.
- `npm test`: **157 test superati**; audit legacy: **0 problemi**. L'audit 2024 resta incompleto. Verificare in Foundry il fallback tra compendi Babele e le distanze dinamiche con formule di unità incerta.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Rilevazione precedente

- L'audit 2024 rileva **21.403 campi compilati su 28.954** e **8.779 problemi**, compresi 15 errori di invarianti, 1.201 segnalazioni di inglese e 7 di unità imperiali. La compilazione non sostituisce la revisione linguistica e delle regole.
- Tradotte 12 voci del glossario, 10 descrizioni di warlock e mago e 23 campi relativi a sei costrutti. Restano 6.955 problemi in `actors24`, 375 in `classes24`, 1.447 in `content24` e due voci aggiuntive in `equipment24`.
- Corrette nell'equipaggiamento alcune condizioni Trattenuto e dettagli delle carte, delle statuette e dei pifferi. Continuare la revisione confrontando i testi con il sorgente 2024.
- `npm test`: **157 test superati**; audit legacy: **0 problemi**. L'audit 2024 rimane incompleto; verificare in Foundry il fallback tra compendi Babele e le distanze dinamiche con formule di unità incerta.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Aggiornamento più recente

- L'audit 2024 rileva **21.386 campi compilati su 28.954** e **8.838 problemi**, inclusi 15 errori di invarianti e 8 segnalazioni di unità imperiali. I testi compilati richiedono anche revisione linguistica e delle regole.
- Tradotte 9 voci e un titolo del glossario 2024, 10 descrizioni di suppliche del warlock e 25 campi per quattro mephit e un magmin. Restano 6.978 problemi in `actors24`, 396 in `classes24`, 1.462 in `content24` e due voci aggiuntive in `equipment24`.
- Corretta la Pozione della Forza del Gigante del Fuoco a Forza 25 come nel sorgente, dopo il confronto con le altre varianti. La revisione dell'equipaggiamento prosegue.
- `npm test` ha superato **157 test** e l'audit legacy segnala **0 problemi**. Restano da verificare in Foundry il fallback tra compendi Babele e le distanze dinamiche con formule di unità incerta.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Aggiornamento più recente

- L'audit 2024 rileva **21.365 campi compilati su 28.954** e **8.895 problemi**, inclusi 15 errori di invarianti e 10 segnalazioni di unità imperiali. I testi compilati richiedono anche revisione linguistica e delle regole.
- Tradotte 11 voci del glossario 2024, incluse condizioni e tabella della disidratazione, 10 descrizioni di suppliche del warlock e 24 campi per elementali e altre creature. Restano 7.002 problemi in `actors24`, 418 in `classes24`, 1.473 in `content24` e due voci aggiuntive in `equipment24`.
- Tradotte cinque etichette di collegamenti agli incantesimi nell'equipaggiamento. Il controllo dei collegamenti a `spells24` nelle descrizioni del pack non ha trovato altre etichette identiche ai nomi inglesi; resta necessaria la revisione complessiva.
- `npm test` ha superato **157 test** e l'audit legacy segnala **0 problemi**. Restano da verificare in Foundry il fallback tra compendi Babele e le distanze dinamiche con formule di unità incerta.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Aggiornamento più recente

- L'audit 2024 rileva **21.346 campi compilati su 28.954** e **8.952 problemi**, inclusi 15 errori di invarianti e 13 segnalazioni di unità imperiali. I testi compilati richiedono anche revisione linguistica e delle regole.
- Tradotte 8 voci del glossario 2024, 10 descrizioni di warlock e stregone e 22 campi per 13 bestie. Restano 7.025 problemi in `actors24`, 441 in `classes24`, 1.484 in `content24` e due voci aggiuntive in `equipment24`.
- Corretto il nome dell'effetto «Forza dell'Ogre» nel compendio e nel relativo override. Verificate le conversioni metriche nelle tabelle delle fosse rispetto al sorgente.
- `npm test` ha superato **157 test** e l'audit legacy segnala **0 problemi**. Restano da verificare in Foundry il fallback tra compendi Babele e le distanze dinamiche con formule di unità incerta.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Aggiornamento più recente

- L'audit 2024 rileva **21.331 campi compilati su 28.954** e **9.001 problemi**, inclusi 15 errori di invarianti e 13 segnalazioni di unità imperiali. I testi compilati richiedono anche revisione linguistica e delle regole.
- Tradotte 9 voci del glossario 2024, 10 descrizioni di ladro e stregone e 26 campi per 10 bestie. Restano 7.046 problemi in `actors24`, 460 in `classes24`, 1.493 in `content24` e due voci aggiuntive in `equipment24`.
- Corrette la nota Foundry della Tintura Pallida e quattro note di equipaggiamento che contenevano «template», mantenendo gli invarianti HTML e Foundry.
- `npm test` ha superato **157 test** e l'audit legacy segnala **0 problemi**. Restano da verificare in Foundry il fallback tra compendi Babele e le distanze dinamiche con formule di unità incerta.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Aggiornamento più recente

- L'audit 2024 rileva **21.312 campi compilati su 28.954** e **9.056 problemi**, inclusi 15 errori di invarianti e 14 segnalazioni di unità imperiali. I testi compilati richiedono anche revisione linguistica e delle regole.
- Tradotte 20 voci del glossario 2024, 12 descrizioni di classe e 22 campi per 10 bestie. Restano 7.071 problemi in `actors24`, 481 in `classes24`, 1.502 in `content24` e due voci aggiuntive in `equipment24`.
- Allineata al sorgente la codifica dei riferimenti Foundry in 66 descrizioni di equipaggiamento e uniformati gli arrotondamenti delle attività del Decanter alla descrizione. Il controllo diretto degli invarianti su tutte le descrizioni presenti di `equipment24` non ha rilevato errori; serve comunque revisione linguistica e delle regole.
- `npm test` ha superato **157 test** e l'audit legacy segnala **0 problemi**. Restano da verificare in Foundry il fallback tra compendi Babele e le distanze dinamiche con formule di unità incerta.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Aggiornamento più recente

- L'audit 2024 rileva **21.290 campi compilati su 28.954** e **9.123 problemi**, inclusi 15 errori di invarianti e 14 segnalazioni di unità imperiali. I testi compilati richiedono anche revisione linguistica e delle regole.
- Tradotte 26 voci e 9 titoli del glossario 2024, 12 descrizioni di classe e 32 campi per otto bestie. Restano 7.093 problemi in `actors24`, 505 in `classes24`, 1.523 in `content24` e due voci aggiuntive in `equipment24`.
- Corretti pesi e volumi in alcune voci dell'equipaggiamento. Nel testo sorgente del tirannosauro compare il parametro Foundry `apply=falsse`, conservato nelle due descrizioni tradotte e registrato in `docs/source-anomalies.md`. La resa della condizione richiede verifica.
- `npm test` ha superato **157 test** e l'audit legacy segnala **0 problemi**. Restano da verificare in Foundry il fallback tra compendi Babele e le distanze dinamiche con formule di unità incerta.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Aggiornamento più recente

- L'audit 2024 rileva **21.264 campi compilati su 28.954** e **9.210 problemi**, inclusi 15 errori di invarianti e 15 segnalazioni di unità imperiali. I testi compilati richiedono anche revisione linguistica e delle regole.
- Tradotte 7 voci delle regole, 9 descrizioni del monaco e 20 campi per 10 bestie. Restano 7.125 problemi in `actors24`, 524 in `classes24`, 1.559 in `content24` e due voci aggiuntive in `equipment24`.
- Corrette misure in 12 testi di equipaggiamento e le distanze moltiplicate della Sfera dell'Annientamento e del Talismano della Sfera. Per il tiro inline dell'Astrale Vendicatore è stata mantenuta la formula originale e indicato nell'etichetta di moltiplicare il risultato per 0,3 per ottenere metri. La resa e l'uso del tiro richiedono verifica in Foundry.
- `npm test` ha superato **157 test** e l'audit legacy segnala **0 problemi**. Restano da verificare in Foundry il fallback tra compendi Babele e le distanze dinamiche con formule di unità incerta, inclusa la portata dello squalo gigante.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Aggiornamento più recente

- L'audit 2024 rileva **21.247 campi compilati su 28.954** e **9.249 problemi**, inclusi 15 errori di invarianti e 15 segnalazioni di unità imperiali. I testi compilati richiedono anche revisione linguistica e delle regole.
- Tradotte 8 voci delle regole, 56 nomi e campi brevi del monaco e 36 campi per 19 bestie, inclusi descrizioni ed effetti. Restano 7.145 problemi in `actors24`, 540 in `classes24`, 1.562 in `content24` e due voci aggiuntive in `equipment24`.
- Revisionate 27 descrizioni di equipaggiamento, traducendo intestazioni Foundry e nomi di attività ed effetti residui. La revisione ha verificato gli invarianti prima e dopo gli interventi, e non rappresenta una revisione completa del pack.
- `npm test` ha superato **157 test** e l'audit legacy segnala **0 problemi**. Restano da verificare in Foundry il fallback tra compendi Babele e le distanze dinamiche con formule di unità incerta.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Aggiornamento più recente

- L'audit 2024 rileva **21.178 campi compilati su 28.954** e **9.350 problemi**, inclusi 15 errori di invarianti e 15 segnalazioni di unità imperiali. I testi compilati richiedono anche revisione linguistica e delle regole.
- Tradotte 7 voci delle regole, 3 tabelle di incantesimi di classe, 20 campi dell'equipaggiamento e nomi di 35 bestie con i corrispondenti nomi token. Applicati 19 campi agli attori goblin, hobgoblin e gnoll. Restano 7.181 problemi in `actors24`, 599 in `classes24` e 1.568 in `content24`.
- `equipment24` ha tutti i 2.162 campi compilati e 2 segnalazioni per voci aggiuntive non presenti nella sorgente 6.0.6, `dmgEfreetiChain0` e `dmgPipeOfSmokeMo`. Le voci sono state conservate per valutare la compatibilità con versioni precedenti. Il campo dell'Ancora composto dal solo `@Embed` è stato riportato identico alla sorgente. Aggiunte due eccezioni puntuali per il nome italiano «Costume».
- `npm test` ha superato **157 test** e l'audit legacy segnala **0 problemi**. Restano da verificare in Foundry il fallback tra compendi Babele e le distanze dinamiche con formule di unità incerta.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Aggiornamento più recente

- L'audit 2024 rileva **21.144 campi compilati su 28.954** e **9.447 problemi**, inclusi 24 errori di invarianti e 15 segnalazioni di unità imperiali. I testi compilati richiedono anche revisione linguistica e delle regole.
- Tradotte 8 voci delle regole, 2 descrizioni di classe, 7 descrizioni delle capacità dei mostri e 85 campi effetti dell'equipaggiamento. Applicati 23 campi agli attori ghast, fantasma, ghoul e ombra e riutilizzati altri 17 campi identici dei mostri. Restano 7.237 problemi in `actors24`, 610 in `classes24`, 1.575 in `content24` e 25 in `equipment24`.
- `monsterfeatures24` ha 1.293 campi compilati e **0 problemi rilevati dall'audit**. Rimane necessaria la revisione linguistica e delle regole, soprattutto per i segnaposto generici. L'audit ora ignora i segnaposto tra parentesi graffe quando cerca parole inglesi, mantenendo il controllo sul testo circostante. Aggiunte due eccezioni puntuali per i termini italiani «Agile» e «Troll»; Incubo e Succube sono stati allineati al 2014.
- `npm test` ha superato **157 test** e l'audit legacy segnala **0 problemi**. Restano da verificare in Foundry il fallback tra compendi Babele e le distanze dinamiche con formule di unità incerta.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Aggiornamento più recente

- L'audit 2024 rileva **21.034 campi compilati su 28.954** e **9.615 problemi**, inclusi 31 errori di invarianti e 21 segnalazioni di unità imperiali. I testi compilati richiedono anche revisione linguistica e delle regole.
- Tradotte 8 voci delle regole, tra cui le tabelle di cibo, acqua e capacità di carico, 9 descrizioni di classe, 58 campi residuali delle capacità dei mostri e 173 campi effetti dell'equipaggiamento. Applicati 18 campi agli attori worg, minotauri, orsogufo e pegaso e riutilizzati altri 177 campi identici dei mostri. Restano 7.277 problemi in `actors24`, 619 in `classes24`, 1.581 in `content24`, 110 in `equipment24` e 28 in `monsterfeatures24`.
- Tutti i 1.293 campi di `monsterfeatures24` sono compilati, ma rimangono descrizioni inglesi e segnalazioni di termini o segnaposto invariati. Sono state aggiunte mappature per requisiti, chat e nome non identificato.
- `npm test` ha superato **156 test** e l'audit legacy segnala **0 problemi**. Restano da verificare in Foundry il fallback tra compendi Babele e le distanze dinamiche con formule di unità incerta.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Aggiornamento più recente

- L'audit 2024 rileva **20.616 campi compilati su 28.954** e **10.080 problemi**, inclusi 57 errori di invarianti e 23 segnalazioni di unità imperiali. I testi compilati richiedono anche revisione linguistica e delle regole.
- Tradotte 10 voci delle regole, 10 descrizioni di classe, 18 descrizioni delle capacità dei mostri e 67 campi attività dell'equipaggiamento. Applicati 20 campi agli attori basilisco, medusa, gorgone e chimera e riutilizzati altri 40 campi identici dei mostri. Restano 7.468 problemi in `actors24`, 657 in `classes24`, 1.588 in `content24`, 283 in `equipment24` e 84 in `monsterfeatures24`.
- Estesa la mappatura delle attività di `equipment24` a descrizioni, tiri e profili, mantenendo compatibile anche la forma piatta di `chatFlavor`. Verificata con Babele 2.9.1 e utility Foundry simulate. Lo Sguardo Pietrificante usa una distanza dinamica che richiede verifica della conversione numerica nell'interfaccia Foundry.
- `npm test` ha superato **156 test** e l'audit legacy segnala **0 problemi**. Resta da verificare in Foundry il fallback tra compendi Babele e le distanze dinamiche con formule di unità incerta.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Aggiornamento più recente

- L'audit 2024 rileva **20.523 campi compilati su 28.954** e **10.293 problemi**, inclusi 84 errori di invarianti e 39 segnalazioni di unità imperiali. I testi compilati richiedono anche revisione linguistica e delle regole.
- Tradotte 10 voci delle regole, 10 descrizioni di classe e 70 campi degli effetti dei mostri. Aggiunti 22 campi agli attori centauro, ettercap e driade e riutilizzati negli attori altri 100 campi identici dei mostri. Restano 7.520 problemi in `actors24`, 693 in `classes24`, 1.595 in `content24`, 350 in `equipment24` e 135 in `monsterfeatures24`.
- Aggiunte le sei voci mancanti di `equipment24` e completata la nota del Ventaglio del Vento. Il numero totale di documenti mancanti nell'audit 2024 è ora 5.
- `npm test` ha superato **156 test** e l'audit legacy segnala **0 problemi**. Restano da verificare in Foundry il fallback tra compendi Babele e le distanze dinamiche con formule di unità incerta.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Aggiornamento più recente

- L'audit 2024 rileva **20.330 campi compilati su 28.954** e **10.530 problemi**, inclusi 108 errori di invarianti e 42 segnalazioni di unità imperiali. La presenza dei campi non garantisce da sola la fedeltà della traduzione.
- Tradotte 22 voci del glossario, 17 suggerimenti di avanzamento delle classi e 110 campi di effetti dei mostri. Applicati 17 campi agli attori ankheg, behir e bulette e riutilizzati altri 163 campi identici dagli effetti dei mostri. Restano 7.641 problemi in `actors24`, 724 in `classes24`, 1.603 in `content24`, 357 in `equipment24` e 205 in `monsterfeatures24`.
- Ripristinati tag e riferimenti di quattro oggetti e tradotti sette nomi e quattro note Foundry. La nomenclatura delle sottoclassi non SRD tradotta negli avanzamenti richiede confronto editoriale.
- `npm test` ha superato **156 test** e l'audit legacy segnala **0 problemi**. Restano da verificare in Foundry il fallback tra compendi Babele e le distanze dinamiche con formule di unità incerta.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Aggiornamento più recente

- L'audit 2024 rileva **20.026 campi compilati su 28.954** e **10.860 problemi**, inclusi 116 errori di invarianti e 42 segnalazioni di unità imperiali. I testi compilati richiedono anche revisione linguistica e delle regole.
- Tradotte 13 voci di regole, 10 descrizioni di attività di classe e 120 nomi di attività delle capacità dei mostri. Applicati 16 campi agli attori cloaker e bocca gorgogliante e riutilizzati altri 301 campi identici delle capacità dei mostri. Restano 7.821 problemi in `actors24`, 741 in `classes24`, 1.608 in `content24`, 375 in `equipment24` e 315 in `monsterfeatures24`.
- Ripristinati contenuti, tag e riferimenti di sei oggetti magici. Uniformata a 3,785 litri la conversione di un gallone per la vulnerabilità all'acqua del mostro e nella relativa copia dell'attore.
- Estesa la mappatura delle attività di `monsterfeatures24` a descrizioni, tiri e profili, con verifica mirata sul converter Babele e utility Foundry simulate. Lo script `apply-field-overrides.mjs` conserva ora la mappatura preesistente, verificato con override vuoto. La resa nell'interfaccia Foundry resta da verificare.
- `npm test` ha superato **156 test** e l'audit legacy segnala **0 problemi**. Restano da verificare in Foundry il fallback tra compendi Babele e le distanze dinamiche con formule di unità incerta.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Aggiornamento più recente

- L'audit 2024 rileva **19.586 campi compilati su 28.954** e **11.314 problemi**, inclusi 128 errori di invarianti e 42 segnalazioni di unità imperiali. Il rilevamento metrico include ora anche quantità espresse con dadi e tiri inline, perciò i confronti con i conteggi precedenti richiedono cautela.
- Tradotte 11 voci aggiuntive delle regole, 14 descrizioni di attività di classe e 50 capacità dei mostri. Sono stati applicati 16 campi agli attori roper e otyugh e riutilizzati altri 132 campi identici delle capacità dei mostri. Le traduzioni riutilizzate richiedono revisione. Restano 8.132 problemi in `actors24`, 751 in `classes24`, 1.610 in `content24`, 388 in `equipment24` e 433 in `monsterfeatures24`.
- Ripristinati tag e contenuti di otto oggetti, inclusa la tabella completa della Pergamena degli Incantesimi. Per una misura in `monsterfeatures24` è stato usato un gallone approssimato a 4 litri, mentre altrove è stato usato il valore più preciso di 3,785 litri. Uniformare e rivedere gli arrotondamenti prima della chiusura.
- `npm test` ha superato **156 test** e l'audit legacy segnala **0 problemi**. Restano da verificare in Foundry il fallback tra compendi Babele e le distanze dinamiche con formule di unità incerta.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Aggiornamento più recente

- L'audit 2024 rileva **19.498 campi compilati su 28.954** e **11.618 problemi**, inclusi 145 errori di invarianti e 57 segnalazioni di misure imperiali. I testi compilati richiedono anche revisione linguistica e delle regole.
- Tradotte 34 voci aggiuntive del glossario, 17 descrizioni di effetti di classe e 48 capacità dei mostri. Applicati 13 campi a Mantoscuro e Grick e riutilizzati negli attori altri 161 campi identici delle capacità dei mostri. Restano 8.280 problemi in `actors24`, 765 in `classes24`, 1.624 in `content24`, 405 in `equipment24` e 544 in `monsterfeatures24`.
- Aggiunto un hook al payload di traduzione Babele per convertire gittate e sagome di oggetti e oggetti incorporati. La prova ha usato Babele 2.9.1 e utility Foundry simulate. Le formule con riferimenti di unità ignota restano in unità originali. Restano necessari una prova nell'interfaccia Foundry, la verifica end-to-end del fallback esterno e il controllo dei casi con riferimenti dimensionali ambigui.
- `npm test` ha superato **156 test** e l'audit legacy segnala **0 problemi**.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Aggiornamento più recente

- L'audit 2024 rileva **19.420 campi compilati su 28.954** e **11.948 problemi**, inclusi 145 errori di invarianti e 68 segnalazioni di misure imperiali. L'audit non sostituisce la revisione linguistica e delle regole.
- Tradotte 47 ulteriori voci brevi del glossario `content24`, dieci campi del barbaro e 87 capacità dei mostri. Applicati 32 campi per aboleth e chuul e riutilizzati negli attori 1.127 campi identici delle capacità dei mostri, con esclusione di candidati ambigui e controlli automatici sugli invarianti e sui residui. Le traduzioni riutilizzate richiedono revisione. Restano 8.455 problemi in `actors24`, 782 in `classes24`, 1.657 in `content24`, 405 in `equipment24` e 649 in `monsterfeatures24`.
- La mappatura Babele degli attori è stata aggiornata per attività, chatFlavor, tiri e profili annidati. La verifica ha usato il codice Babele 2.9.1 installato con utility Foundry simulate. Il fallback a compendi esterni richiede ancora verifica end-to-end in Foundry. Gli avanzamenti incorporati dei dati 2024 sono tutti strutturati come oggetti keyed.
- La conversione metrica dei valori dinamici resta da integrare nel percorso dei compendi Babele. Alcuni testi tradotti usano metri con valori provenienti dalle attività, che potrebbero essere ancora in piedi. Verificare anche i segnaposto dimensionali generici e le formule con riferimenti di unità incerta prima della chiusura.
- `npm test` ha superato **155 test** e l'audit legacy ha segnalato **0 problemi**.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Ripresa degli attori e delle misure dinamiche

- L'audit 2024 rileva **19.017 campi tradotti su 28.954** e **13.350 problemi**, di cui 164 invarianti e 93 misure imperiali. Sono tradotte tutte le 176 cartelle. L'audit misura la presenza e i controlli automatici, mentre la fedeltà dei testi richiede revisione.
- In `actors24` sono stati applicati 4.869 valori già tradotti a partire da campi sorgente identici di `feats24`, `origins24`, `spells24` e `tables24`, escludendo candidati ambigui, con invarianti differenti o residui rilevati. Il conteggio dei campi compilati del pack è salito a 11.802 su 19.933. Rimangono 9.616 problemi e serve revisione delle traduzioni riutilizzate, incluse le etichette dentro i richiami dinamici.
- Tradotte le cartelle degli attori, corretti nomi e dimensioni dei tappeti volanti, tradotte 18 descrizioni di ranger e stregone e altre 53 capacità dei mostri. I due modelli generici con segnaposto dimensionali in piedi richiedono ancora intervento.
- Estesa la conversione sugli oggetti per gittate e sagome delle attività 2024. Le formule leggono i valori originali da `_source`; quelle con riferimenti di unità ignota restano nel sistema originale e possono essere riprovate senza flag di conversione prematuro. Occorre verificarle in Foundry. Gli oggetti tradotti da Babele sono ancora esclusi dal meccanismo preesistente, quindi l'integrazione con i compendi resta aperta.
- `npm test` ha superato **155 test** dopo una ripetizione dovuta a un blocco temporaneo di Windows su una directory di prova. `npm run audit` segnala **0 problemi legacy**. La mappatura degli attori è stata inizialmente verificata con converter Babele 2.9.1 e dati simulati. Descrizioni, tiri e profili delle attività incorporate rimangono esclusi per un limite dei converter annidati. Il converter degli oggetti incorporati è stato poi riportato a `document` con mappatura inline per mantenere il fallback ai compendi canonici, secondo il codice Babele. La configurazione finale richiede una prova completa in Foundry.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Ultima ripresa

- L'audit 2024 rileva **18.437 problemi**, di cui 207 invarianti e 122 misure imperiali. I campi conteggiati come tradotti sono 14.538 su 28.954. Numerose traduzioni hanno sostituito testo inglese già presente, quindi non incrementano il conteggio dei campi compilati.
- Tradotte 32 ulteriori voci brevi del glossario `content24`. Aggiunte 18 descrizioni per bardo, chierico e monaco e un gruppo di 55 capacità di mostri. Risultano rispettivamente 1.682, 872 e 972 problemi nei tre pack.
- Ripristinati contenuti e tag della Pietra di Ioun e delle sue 14 varianti, oltre ai tag di Scudo del Cavaliere e Polvere di Secchezza. `equipment24` presenta ancora 405 problemi.
- Convertiti i residui in pollici dell'incantesimo 2014 Individuazione del Veleno e delle Malattie, anche nelle copie degli eroi. I due riferimenti al piede come parte del corpo sono stati registrati nell'allowlist tramite testo e campo esatti. `npm run audit` segnala **0 problemi legacy** e `npm test` ha superato **152 test**.
- Resta aperto il problema delle distanze dinamiche delle attività. Il convertitore Babele `structured` riceve i dati originali e non applica automaticamente le conversioni metriche alle attività. La conversione degli oggetti su creazione è facoltativa, riguarda solo gli incantesimi e non risolve da sola la visualizzazione nei compendi. Verificare una soluzione che preservi traduzioni, formule e unità prima di modificare il runtime.

Le cifre seguenti si riferiscono a rilevazioni precedenti.

### Ripresa successiva

- L'audit 2024 aggiornato rileva **14.538 campi tradotti su 28.954**, **18.673 problemi**, 282 errori di invarianti e 144 segnalazioni di unità imperiali. Il rilevamento è stato esteso alle misure imperiali scritte in italiano, quindi il confronto dei conteggi con il controllo precedente non è diretto.
- Tradotte 32 voci brevi del glossario delle regole e la pagina «Creare un Background» in `content24`. Il pack presenta ancora 1.707 problemi. Corretti residui metrici in `spells24`, compresa la conversione della profondità variabile di Terremoto preservando il tiro originale.
- Tradotto un gruppo di 47 capacità dei mostri e corretta la durata di Domina Mente. Restano 1.097 problemi in `monsterfeatures24`. In `classes24` sono stati corretti 14 campi del barbaro, con 932 problemi ancora presenti.
- Convertite numerose misure già in italiano in `equipment24`. Per i volumi sono stati usati circa 3,785 litri per gallone USA e 30 ml per oncia fluida. Servono controlli sulle quantità espresse in parole e sugli arrotondamenti. Restano 431 problemi nel pack.
- Le descrizioni che riportano in metri i valori dinamici delle attività richiedono attenzione prioritaria. `scripts/metric-conversion.mjs` converte i campi della vecchia struttura dell'oggetto ma non risulta convertire `system.activities`; verificare e correggere la conversione nel flusso effettivo di Foundry prima di considerare affidabili quelle distanze.
- `npm test` ha superato 152 test. L'audit legacy ora segnala sei problemi dopo l'estensione del rilevamento metrico, inclusi alcuni falsi positivi relativi a parti del corpo e residui reali in pollici. Rivederli e correggerli prima della verifica finale.

Le cifre seguenti si riferiscono alla rilevazione precedente.

L'audit aggiornato rileva **14.529 campi tradotti su 28.954** e **18.844 problemi bloccanti**. Le cifre nelle sezioni storiche sottostanti descrivono una rilevazione precedente.

- `spells24` ha 1.548 campi su 1.548 e zero problemi rilevati dall'audit. Applicati i quattro file `config/spells24-part*-overrides.json`, aggiunta la mappatura dei componenti materiali e corretta la descrizione di Globo Cromatico. Le traduzioni richiedono revisione linguistica e delle regole. Le eccezioni per Clone e Tsunami sono circoscritte ai nomi degli incantesimi.
- `classes24` ha 1.131 campi su 1.370 e 953 problemi. Applicati 257 campi in 90 documenti tramite `config/classes24-short-overrides.json`. Aggiunto il convertitore `italianAdvancement` per strutture ad array e a oggetto, verificato con prove mirate in Node. La visualizzazione degli avanzamenti richiede ancora verifica in Foundry.
- `equipment24` ha 1.808 campi su 2.162 e 433 problemi. Tradotti 369 campi di attività, convertite cinque descrizioni con libbre e tradotte quattro didascalie.
- `monsterfeatures24` ha 935 campi su 1.293 e 1.207 problemi. Aggiunto un primo gruppo di nomi e descrizioni in `config/monsterfeatures24-first-overrides.json`.
- Restano `actors24` con 14.506 problemi e `content24` con 1.745. Dettagli per ogni pack in `reports/translation-audit-2024.json` e `reports/translation-audit-2024.md`.
- `npm test` ha superato 151 test. L'audit 2024 termina con codice 1 per le voci ancora incomplete. Babele 2.9.1 installato localmente include il convertitore `structured`; la resa dei singoli campi va verificata in Foundry.

Proseguire dalla revisione dei testi degli incantesimi e dal completamento dei pack rimasti, controllando le unità dinamiche e gli invarianti HTML e Foundry. Ripetere gli audit dopo ogni gruppo di modifiche e verificare la resa in gioco.

---

## Informazioni di sessione e ripresa

- **Branch dedicato**: `feat/complete-2024-translation-606`
- **Sistema sorgente (sola lettura)**: `C:\Users\lmlor\Desktop\dnd5e` (versione `6.0.6`)
- **Report audit 2024**: `reports/translation-audit-2024.json` e `reports/translation-audit-2024.md`
- **Report audit 2014 + effects (invariato a 0 errori)**: `reports/translation-audit.json` e `reports/translation-audit.md`

### Comandi rapidi per riprendere il lavoro

```powershell
Set-Location -LiteralPath 'C:\Users\lmlor\Desktop\dnd5e-it-translation-foundryVTT'
git status --short
npm test
npm run audit
npm run audit:2024
```

### Regole operative e invarianti

- Tutti i testi visibili in italiano naturale, coerenti con `glossary/glossary.json` e con la traduzione 2014.
- Conversione metrica da gioco: `5 ft` → `1,5 m`, `1 ft` → `0,3 m`, `1 mile` → `1,5 km`, `1 lb` → `0,5 kg` (senza doppia conversione e senza alterare valori meccanici non dimensionali).
- Preservazione byte-per-byte di tag HTML, attributi, classi, `@UUID`, `@Embed`, `@Check`, `@Save`, `@Damage`, `@Template`, `@Condition`, `&reference[...]`, `[[...]]`, formule e placeholder Foundry (verificata tramite `compareInvariants` e audit 2024).
- Mai modificare il repository sorgente `C:\Users\lmlor\Desktop\dnd5e` né regredire la copertura 2014 (`npm run audit` deve restare a `0 blocking issues`).

---

## Avanzamento complessivo (Aggiornato dopo completamento `feats24`, `origins24`, `tables24`)

### 1. Interfaccia di sistema (`lang/it.json`)

| Metrica | Stato iniziale | Stato attuale | Obiettivo |
| --- | ---: | ---: | ---: |
| Chiavi sorgente (`dnd5e/lang/en.json`) | 4.105 | 4.105 | 4.105 |
| Chiavi tradotte in `lang/it.json` | 4.040 | 4.105 | 4.105 |
| Chiavi mancanti | 65 | 0 | 0 |
| Stato | In attesa | **Completato (100%)** | 100% |

### 2. Compendi 2024 (`compendium/dnd5e.*24.json`)

| Pack | Documenti | Completi | Mancanti | Parziali | Cartelle manc. | Campi tradotti / Totali | Copertura campi | Errori bloccanti | Stato |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| `feats24` | 17 | 17 | 0 | 0 | 0 | 49 / 49 | **100,0%** | **0** | **Completato** |
| `origins24` | 63 | 63 | 0 | 0 | 0 | 287 / 287 | **100,0%** | **0** | **Completato** |
| `tables24` | 42 | 42 | 0 | 0 | 0 | 545 / 545 | **100,0%** | **0** | **Completato** |
| `spells24` | 341 | 49 | 0 | 292 | 0 | 816 / 1.548 | 52,7% | 831 | In corso |
| `equipment24` | 633 | 296 | 6 | 331 | 0 | 1.439 / 2.162 | 66,6% | 807 | In attesa |
| `classes24` | 276 | 43 | 5 | 228 | 2 | 874 / 1.370 | 63,8% | 1.210 | In attesa |
| `monsterfeatures24` | 391 | 5 | 0 | 386 | 0 | 935 / 1.293 | 72,3% | 1.238 | In attesa |
| `content24` | 43 | 0 | 0 | 43 | 0 | 903 / 1.767 | 51,1% | 1.745 | In attesa |
| `actors24` | 436 | 2 | 0 | 434 | 5 | 7.323 / 19.933 | 36,7% | 14.506 | In attesa |
| **TOTALE 2024** | **2.242** | **517** | **11** | **1.714** | **7** | **13.171 / 28.954** | **45,5%** | **20.337** | **In corso (3/9 pack al 100%)** |

---

## Piano operativo ordinato

1. [x] **Setup branch, tooling 2024 e baseline** — Estesi `config.mjs`, `visible-fields.mjs`, `coverage.mjs`, `field-overrides.mjs`, `audit-translations.mjs`, `sync-translations.mjs`, `apply-embedded-canonical.mjs`, `apply-exact-memory.mjs`, aggiunti test 2024 (`npm test` 151/151), verificato audit 2014 a 0 errori, generato `reports/translation-audit-2024.{json,md}`.
2. [x] **Completamento `lang/it.json`** — Tradotte tutte le 65 chiavi UI mancanti di dnd5e 6.0.6, risolto il cambio strutturale di `DND5E.Feature.Species` e corretti 7 residui/refusi esistenti (`4.105 / 4.105`, 100%).
3. [x] **Pre-passaggi automatici sicuri sui 9 pack 2024** — Eseguiti `sync-translations --scope 2024 --apply` (547 riparazioni sicure, invarianti da 563 a 471), `apply-activity-terms`, `apply-effect-terms` e `apply-exact-memory --scope 2024 --memory-scope legacy` (+6.117 campi esatti riutilizzati, copertura dal 23,7% al 44,8%).
4. [x] **Completamento `feats24` (17 doc)** → **100% / 0 errori bloccanti** (`940cfac`).
5. [x] **Completamento `origins24` (63 doc)** → **100% / 0 errori bloccanti** (`732b3f9`).
6. [x] **Completamento `tables24` (42 doc)** → **100% / 0 errori bloccanti**.
7. [ ] **Completamento `spells24` (341 doc)** → In corso (4 batch paralleli).
8. [ ] **Completamento `equipment24` (633 doc)** → 100% / 0 errori bloccanti.
9. [ ] **Completamento `classes24` (276 doc)** → 100% / 0 errori bloccanti.
10. [ ] **Completamento `monsterfeatures24` (391 doc)** → 100% / 0 errori bloccanti.
11. [ ] **Completamento `content24` (43 journal)** → 100% / 0 errori bloccanti.
12. [ ] **Completamento `actors24` (436 attori)** — Propagazione `apply-embedded-canonical --scope 2024 --apply` + `apply-exact-memory --scope 2024` seguita da completamento al 100% di mostri, veicoli ed eroi.
13. [ ] **Verifica finale completa** — `npm test`, `npm run audit`, `npm run audit:2024`, `npm run audit:all`, controllo integrità sorgente `dnd5e` e aggiornamento finale documentazione.

---

## Registro cronologico delle attività

### 2026-12-12 — Fase 1: Setup branch, tooling 2024 e baseline
- Creato branch `feat/complete-2024-translation-606` da `main` (`1287811`).
- Esteso il tooling del progetto con supporto `--scope 2024` e `--scope all`, gestione degli `advancement` a oggetto con chiave `_id` e dei campi delle pagine `class`/`subclass` di `content24`.
- Escluso il campo residuo non renderizzato `pages[*].system.text.content` sulle pagine di tipo `text` in `content24` (`Monsters A to Z`), registrato in `docs/source-anomalies.md`.
- Verificati `151/151` test verdi e `0` errori bloccanti sull'audit legacy 2014.
- Generata baseline 2024: `2.242` documenti, `28.954` campi visibili, `6.863` tradotti (`23,7%`), `15.316` errori bloccanti.

### 2026-12-12 — Fase 2: Completamento `lang/it.json`
- Tradotte tutte le 65 chiavi UI mancanti da `dnd5e 6.0.6` (`lang/en.json`), incluse Fazioni, Fama, Antimagia, Incantamenti, Calendario di Harptos e opzioni effetti.
- Risolta la migrazione di `DND5E.Feature.Species` da stringa a oggetto (`Label`, `LabelLegacy`, `Lineage`) e tradotti 6 residui inglesi + refuso `Incanalare Divinità`.
- Verificati tutti i placeholder `{...}`, tag HTML e suite test (`151/151`). Copertura `lang/it.json`: `4.105 / 4.105` (`100%`).

### 2026-12-12 — Fase 3: Pre-passaggi automatici sicuri sui 9 pack 2024
- Eseguito `sync-translations --scope 2024 --apply`: 547 riparazioni sicure applicate (errori invarianti ridotti da 563 a 471).
- Eseguiti `apply-activity-terms`, `apply-effect-terms` e `apply-exact-memory --scope 2024 --memory-scope legacy` (solo dalla memoria 100% verificata 2014 + `effects`): riutilizzati 6.117 campi visibili esatti senza introdurre nuovi errori.
- Copertura campi 2024 salita da `23,7%` (`6.863 / 28.954`) a `44,8%` (`12.980 / 28.954`), documenti completi da `304` a `410`.
- Verificati `151/151` test verdi e `0` errori sull'audit 2014.

### 2026-12-12 — Fase 4: Completamento `feats24`, `origins24` e `tables24` (3/9 pack al 100%)
- **`feats24`** (`17/17` doc, `49/49` campi, `0` errori bloccanti): tradotti tutti i campi mancanti, corretti invarianti HTML/inline-roll e aggiunti mapping Babele `requirements` + `advancement`.
- **`origins24`** (`63/63` doc, `287/287` campi, `0` errori bloccanti): tradotti 182 campi (specie 2024 consolidate, background, lignaggi, tratti), rimosse 8 voci obsolete pre-6.0, aggiunte eccezioni allowlist mirate (`Goliath`, `Halfling`, `Tiefling`, `Trance`, `Versatile`) e documentate anomalie sorgente.
- **`tables24`** (`42/42` doc, `545/545` campi, `0` errori bloccanti): tradotte tutte le tabelle casuali con conversione metrica completa, rimosse 24 tabelle obsolete non presenti in dnd5e 6.0.6, aggiunte eccezioni allowlist mirate per nomi propri canonici di Piani/creature/specie e documentate anomalie sorgente.
