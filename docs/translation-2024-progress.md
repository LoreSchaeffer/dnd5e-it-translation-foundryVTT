# Stato di avanzamento — Traduzione italiana D&D 5e 2024 (dnd5e 6.0.6)

Questo file traccia lo stato autorevole del completamento della traduzione italiana dei contenuti D&D 5e 2024 (modern) e delle chiavi UI mancanti in `lang/it.json` sul repository `dnd5e-it-translation-foundryVTT`.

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

## Avanzamento complessivo (Baseline iniziale)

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
| `feats24` | 17 | 6 | 0 | 11 | 0 | 34 / 49 | 69,4% | 20 | In attesa |
| `origins24` | 63 | 0 | 17 | 46 | 0 | 92 / 287 | 32,1% | 248 | In attesa |
| `tables24` | 42 | 5 | 0 | 37 | 0 | 459 / 545 | 84,2% | 727 | In attesa |
| `spells24` | 341 | 41 | 0 | 300 | 0 | 682 / 1.548 | 44,1% | 992 | In attesa |
| `equipment24` | 633 | 238 | 6 | 389 | 0 | 1.201 / 2.162 | 55,6% | 1.055 | In attesa |
| `classes24` | 276 | 12 | 6 | 258 | 2 | 539 / 1.370 | 39,3% | 1.591 | In attesa |
| `monsterfeatures24` | 391 | 2 | 0 | 389 | 0 | 782 / 1.293 | 60,5% | 1.392 | In attesa |
| `content24` | 43 | 0 | 0 | 43 | 0 | 883 / 1.767 | 50,0% | 1.821 | In attesa |
| `actors24` | 436 | 0 | 51 | 385 | 5 | 2.191 / 19.933 | 11,0% | 7.470 | In attesa |
| **TOTALE 2024** | **2.242** | **304** | **80** | **1.858** | **7** | **6.863 / 28.954** | **23,7%** | **15.316** | **Avviato** |

---

## Piano operativo ordinato

1. [x] **Setup branch, tooling 2024 e baseline** — Estesi `config.mjs`, `visible-fields.mjs`, `coverage.mjs`, `field-overrides.mjs`, `audit-translations.mjs`, `sync-translations.mjs`, `apply-embedded-canonical.mjs`, `apply-exact-memory.mjs`, aggiunti test 2024 (`npm test` 151/151), verificato audit 2014 a 0 errori, generato `reports/translation-audit-2024.{json,md}`.
2. [x] **Completamento `lang/it.json`** — Tradotte tutte le 65 chiavi UI mancanti di dnd5e 6.0.6, risolto il cambio strutturale di `DND5E.Feature.Species` e corretti 7 residui/refusi esistenti (`4.105 / 4.105`, 100%).
3. [ ] **Pre-passaggi automatici sicuri sui 9 pack 2024** — Aggiornare i `mapping` Babele 2.9, eseguire `sync-translations --scope 2024 --apply`, `apply-exact-memory --scope 2024`, termini canonici attività/effetti/avanzamenti/unidentified e risolvere alias/extra-entry.
4. [ ] **Completamento `feats24` (17 doc)** → 100% / 0 errori bloccanti.
5. [ ] **Completamento `origins24` (63 doc)** → 100% / 0 errori bloccanti.
6. [ ] **Completamento `tables24` (42 doc)** → 100% / 0 errori bloccanti.
7. [ ] **Completamento `spells24` (341 doc)** → 100% / 0 errori bloccanti.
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
