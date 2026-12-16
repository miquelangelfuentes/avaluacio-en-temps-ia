# Auditoria de coherència

Data: 16 de desembre de 2026. Punt de partida: `13dd3a62532d5b4a895cc3d7b1ee33c1fca830d2`.

## Abast i resultats

Revisió transversal de les onze pàgines HTML, els recursos compartits i els documents de manteniment. El contingut principal de l'OCDE es manté diferenciat de la lectura comparada i de les aportacions d'Austin.

| Comprovació | Resultat després dels ajustos |
| --- | --- |
| Pàgines i menús | 11 pàgines; ordre i apartat actiu coherents. |
| Enllaços interns entre pàgines i fragments | 430 ocurrències comprovades, sense destinacions inexistents. |
| Identificadors HTML | Sense duplicats dins de cada pàgina. |
| Referències de l'OCDE | 50 entrades intactes; totes citades i amb numeració coherent. |
| Referències de la secció pràctica | 20 entrades. |
| Graella d'Austin | 5 columnes i 7 files; títols idèntics a la graella, el desenvolupament i el README. |
| Adreces externes | 97 destinacions úniques en els enllaços HTML; atributs d'obertura i seguretat comprovats. No equival a una verificació de disponibilitat. |
| Fragments antics des de la portada | 135 destinacions existents al codi. |
| Descàrrega PNG | El codi manté la generació des del text de la graella, l'atribució, les cinc columnes i l'absència de l'adreça de la guia i del text redundant. |
| Criteris ortogràfics | Sense majúscules indegudes després de les etiquetes Utilitat i Limitacions, ni punt volat usat com a separador a les pàgines o a l'exportació. |

## Ajustos introduïts

- Identificació explícita de les set consideracions de l'OCDE i els set enfocaments d'Austin, també en les descripcions de les pàgines.
- Distinció entre validesa i fiabilitat en una pregunta de la graella. Precisió del risc de delegar les tasques cognitives necessàries per aprendre.
- Descripció de l'AIAS 2.1 segons la [pàgina oficial](https://aiassessmentscale.com/) i títol complet de l'[article de 2024](https://doi.org/10.53761/q3azde36).
- Correspondència dels objectius i proximitat temporal de les tasques aparellades, d'acord amb [Roe, Perkins i Giray (2026)](https://open-publishing.org/journals/index.php/jalt/article/view/6060).
- Coherència de la terminologia de retroacció i dels encapçalaments del seguiment metacognitiu. Les aportacions conceptuals no es presenten com a efectes garantits.
- Versions comunes dels recursos compartits, ampliació de la compatibilitat dels fragments, ajust de l'índex al final de la pàgina i colors d'impressió independents del tema fosc. Alternativa amb desplaçament horitzontal per a navegadors sense consultes de contenidor CSS.

## Comprovacions pendents

- El web desplegat a GitHub Pages no ha estat accessible amb l'eina de consulta emprada durant aquesta revisió. No s'ha completat una inspecció visual de totes les pàgines ni una prova funcional en navegador dels ajustos.
- El contrast extern ha estat selectiu (AIAS, Assessment Twins, validesa, dues vies i altres marcs prioritaris). No s'han verificat individualment les 97 destinacions externes, ni la totalitat de les pàgines citades dels documents originals. L'accés directe a alguns articles ha estat limitat.
- Resta pendent una comparació completa de la traducció amb l'informe original, una auditoria terminològica exhaustiva amb el TERMCAT i una prova d'accessibilitat amb lector de pantalla.

Les comprovacions estructurals corresponen al codi font. No constitueixen una certificació WCAG ni una validació empírica dels exemples didàctics.

## Seguiment dels 12 lots

| Lot | Estat | Resultat |
| --- | --- | --- |
| 1. Contrast terminològic | Executat amb limitacions documentades | [TERMINOLOGIA.md](TERMINOLOGIA.md): 23 entrades o grups. |
| 2. Aplicació terminològica | Executat | Equivalències, glosses i criteris aplicats a sis pàgines; integritat estructural comprovada. |
| 3. Bibliografia OCDE | Executat amb limitacions | [VERIFICACIONS-OCDE.md](VERIFICACIONS-OCDE.md): 50 consultes directes; 15 pàgines recuperades, 31 alternatives, 1 suport secundari feble i 3 pendents de confirmació independent. |
| 4. Fonts complementàries | Executat amb limitacions | [VERIFICACIONS-COMPLEMENTARIES.md](VERIFICACIONS-COMPLEMENTARIES.md): 47 URL inventariades, 30 adreces base i 17 fragments. |
| 5. Incidències d'enllaços | Executat amb limitacions | [INCIDENCIES-ENLLACOS.md](INCIDENCIES-ENLLACOS.md): dues destinacions actualitzades i incidències residuals documentades. |
| 6. Missatges clau i fonaments | Executat | [FIDELITAT-OCDE.md](FIDELITAT-OCDE.md): contrast amb el PDF original, p. 1–2; 14 ajustos. |
| 7. Reptes i límits del control | Executat | [FIDELITAT-OCDE.md](FIDELITAT-OCDE.md): p. 2–5; 23 ajustos i contrast de les xifres del requadre 1. |
| 8. Redisseny de l'avaluació | Executat | [FIDELITAT-OCDE.md](FIDELITAT-OCDE.md): p. 5–8; 20 ajustos i contrast de les set consideracions. |
| 9. Consideracions institucionals | Executat | [FIDELITAT-OCDE.md](FIDELITAT-OCDE.md): p. 8–9, bibliografia i crèdits; 19 ajustos i revisió transversal. |
| 10. Visualització en navegador | Executat amb limitacions | [VERIFICACIONS-VISUALS.md](VERIFICACIONS-VISUALS.md): 132/132 combinacions sense incidències en les comprovacions automatitzades. |
| 11. Accessibilitat i interacció | Executat amb limitacions | [VERIFICACIONS-ACCESSIBILITAT.md](VERIFICACIONS-ACCESSIBILITAT.md): 44/44 anàlisis sense infraccions i 42/42 proves funcionals superades després dels ajustos. |
| 12. Tancament | Executat amb limitacions | [TANCAMENT-AUDITORIA.md](TANCAMENT-AUDITORIA.md): regressió final, comprovació HTTP i correccions de redistribució. |

Progrés del pla: 12/12 lots executats (100 %); no és un percentatge de verificacions resoltes.

### Lot 2. Aplicació terminològica

Punt de partida: `d6895997ed9bded738a9bc4de31ce8432bc69cdf`. S'apliquen les decisions de TERMINOLOGIA.md sobre avaluació qualificadora, carpeta d'aprenentatge, dispositius portables, IA agentiva i equivalents anglesos dels conceptes emergents. Es conserven la terminologia de Sanmartí, els títols dels set enfocaments, les citacions i l'estructura del web. No s'incorporen noves destinacions externes a les pàgines HTML. Els lots 3–12 i les limitacions documentades al lot 1 continuen pendents.

### Lot 3. Bibliografia de l'OCDE

Punt de partida: `efa18c857a9411eb3dd437e55ab413ffe4c1e44b`. S'han intentat obrir les 50 destinacions i s'han fet cerques alternatives per a les no recuperades. Resultats: 15 pàgines originals recuperades, 31 registres alternatius identificats, 1 referència secundària feble i 3 casos sense confirmació independent. S'ha substituït l'URL de la referència 20 per una adreça del mateix article de The Guardian recuperada. La resta de referències i la numeració es mantenen. Vegeu [VERIFICACIONS-OCDE.md](VERIFICACIONS-OCDE.md). No es disposa de codis HTTP verificats per a tots els enllaços.

### Lot 4. Fonts complementàries i altres enllaços

Punt de partida: `d4a1a8719d7fe03f2ab2d7791119c1e458779f6d`. Les 47 adreces restants tenen un resultat individual: 14 bases recuperades, 15 bases identificades amb fonts alternatives, 1 base amb confirmació secundària i 17 fragments de PDF amb rang comprovat. Els dos documents de Sanmartí s'han recuperat per web i els dos documents de 2026 s'han contrastat amb les còpies aportades pel propietari; no s'ha acreditat l'accés HTTP als PDF de 2026. No s'han modificat les pàgines públiques. Vegeu [VERIFICACIONS-COMPLEMENTARIES.md](VERIFICACIONS-COMPLEMENTARIES.md). Els 97 URL tenen registre, no necessàriament verificació d'accés en temps real.

### Lot 5. Incidències residuals d'enllaços

Punt de partida: `65ccbeb22fc320d6a9c72483862e9ee895a73dbb`. S'actualitzen l'enllaç de la referència 4 (PDF QAA) i l'enllaç de l'informe original (fitxa oficial OCDE) en tres pàgines. Es documenten corroboracions bibliogràfiques i limitacions d'accés a [INCIDENCIES-ENLLACOS.md](INCIDENCIES-ENLLACOS.md). Es mantenen 97 destinacions úniques i 50 referències OCDE, sense modificar-ne el text ni la numeració. El contrast HTTP en navegador, els PDF de 2026 i les altres incidències no resoltes continuen pendents. La fase 2 s'ha executat amb limitacions; la següent tasca és el lot 6, fidelitat a l'original.

### Lot 6. Fidelitat dels missatges clau i els fonaments

Punt de partida: `d4ee8de68f25d19e1c15feca3de66dedac553b34`. Contrast dels quatre missatges clau i la introducció amb les pàgines 1 i 2 del PDF original aportat. S'han aplicat 14 ajustos textuals, recuperant matisos de significat i el caràcter orientatiu de les recomanacions, i distingint el glossari complementari del text original. Vegeu [FIDELITAT-OCDE.md](FIDELITAT-OCDE.md). No s'han canviat enllaços ni identificadors. La revisió dels apartats següents i les proves visuals continuen pendents.

### Lot 7. Fidelitat dels reptes i els límits del control

Punt de partida: `ec0aea43308f279f6afb2ce8dfaabf2808655580`. Contrast amb les p. 2–5 del PDF original. S'han aplicat 23 ajustos textuals per recuperar el grau de certesa, l'abast de les afirmacions sobre el control i els matisos de les dades autodeclarades. Les xifres del requadre 1 coincideixen amb l'original i es mantenen. Vegeu [FIDELITAT-OCDE.md](FIDELITAT-OCDE.md). No s'han modificat els enllaços ni els identificadors. Resta pendent la verificació empírica independent de les dades i la inspecció visual.

### Lot 8. Fidelitat de les set consideracions per redissenyar l'avaluació

Punt de partida: `7358a303e888b44259f5f79d14a712fdf956c525`. Contrast amb les p. 5–8 del PDF original. S'han aplicat 20 ajustos textuals a redisseny.html, preservant els matisos de les recomanacions, el judici acadèmic col·lectiu, les condicions d'avaluació i la revisió humana efectiva de les evidències. Es mantenen les set consideracions, l'exemple de l'original i els requadres complementaris. Vegeu [FIDELITAT-OCDE.md](FIDELITAT-OCDE.md). No s'han modificat els identificadors ni els enllaços. El contrast institucional i les proves visuals continuen pendents.

### Lot 9. Fidelitat institucional i revisió transversal

Punt de partida: `28888b968e7ab05981674a6b3523a0af25277c24`. Contrast de les quatre consideracions institucionals, la metodologia i els crèdits amb el PDF original. S'han aplicat 19 ajustos textuals en vuit pàgines i s'ha comprovat la correspondència de les 50 descripcions bibliogràfiques i els 34 DOI amb el PDF. Es mantenen els 430 enllaços interns, les 97 destinacions externes i les 50 referències de l'OCDE. La fase 3 queda executada amb l'abast i les limitacions descrits a [FIDELITAT-OCDE.md](FIDELITAT-OCDE.md). Els lots 10–12 de visualització i accessibilitat i les incidències d'accés extern continuen pendents.

### Lot 10. Visualització en navegador

Punt de partida: `bd196aace7e3a51d1cee33505bc3bcb57331955c`. L'accés directe a GitHub Pages i la descàrrega des de l'entorn local continuen bloquejats. S'ha executat Chromium amb Playwright 1.58.2 en Ubuntu 24.04 mitjançant una branca temporal de GitHub Actions que conserva els fitxers públics del HEAD inicial. Resultat: 132 combinacions (11 pàgines, 6 resolucions i 2 temes) sense incidències en els criteris automatitzats de visualització. S'han generat 44 captures de pantalla a dues resolucions i dos temes, però no s'ha pogut completar una inspecció humana de les imatges. No es modifica el web públic en absència d'una incidència demostrada. Vegeu [VERIFICACIONS-VISUALS.md](VERIFICACIONS-VISUALS.md). La branca audit/lot-10 conserva el codi de les proves i l'execució; no s'incorpora el workflow temporal a main. Les proves d'accessibilitat, interacció, altres navegadors i desplegament públic continuen pendents.

### Lot 11. Accessibilitat i interacció

Punt de partida: `13f510adb85b939be8c4d48bf348fba4bc8cff41`. Tres execucions de Chromium i axe-core en una branca de proves. Correccions: 13 notes semàntiques, 36 encapçalaments, focus de l'índex mòbil i dos rols de grup. Versió final: 44/44 anàlisis sense infraccions detectades i 42/42 proves funcionals superades. Es manté pendent la comprovació manual dels 174 avisos de contrast, la prova amb lector de pantalla i el desplegament públic. Vegeu [VERIFICACIONS-ACCESSIBILITAT.md](VERIFICACIONS-ACCESSIBILITAT.md). La validació d'impressió comprova estils i estat, no un PDF final. Les proves de regressió es faran al lot 12.

### Lot 12. Regressió final i tancament

Punt de partida: `533b68d745e73ca25f3eab5575c3c620407bf81d`. Es comprova el desplegament inicial (15/15 fitxers amb HTTP 200 i coincidència exacta), les 80 adreces base externes (49 respostes 200, 29 respostes 403 i 2 respostes 405) i la regressió local. Es corregeixen els desbordaments amb text ampliat. Versió definitiva: 132/132 comprovacions visuals, 44/44 de redistribució amb text al 200 %, 44/44 anàlisis axe-core sense infraccions i 42/42 proves funcionals. [TANCAMENT-AUDITORIA.md](TANCAMENT-AUDITORIA.md) recull els resultats, el registre HTTP i les limitacions residuals. Es tanca el pla de dotze lots amb limitacions documentades.


### Confirmació del desplegament final

Després de publicar el commit `66e1775e892528644f40449fdd35d9c8ca8af3f9`, s'ha comprovat la propagació a GitHub Pages amb una petició GET independent per a cadascun dels 15 fitxers públics (11 pàgines HTML, style.css, app.js, infografia.js i favicon.svg). Resultat: 15/15 respostes HTTP 200 i coincidència exacta dels bytes amb la versió de proves publicada. [Execució de verificació](https://github.com/miquelangelfuentes/avaluacio-en-temps-ia/actions/runs/49858273178). Aquesta actualització documental no modifica els fitxers públics verificats.

## Revisió editorial posterior a l'auditoria

Data: 16 de desembre de 2026. Punt de partida: `f1e36656309cd3d1ceab8298a993e00af40f1c43`. Revisió contextual amb Declauding del text públic de les onze pàgines. 65 substitucions textuals: index.html: 1; missatges.html: 2; fonaments.html: 3; reptes.html: 12; control.html: 4; redisseny.html: 10; centre.html: 6; connexions.html: 6; practica.html: 17; informe.html: 3; fonts.html: 1. S'han conservat el marcatge HTML, els atributs, els enllaços, els identificadors, els valors numèrics i les entrades bibliogràfiques. No s'han modificat els fitxers CSS o JavaScript ni les citacions literals. La revisió prioritza la claredat i la naturalitat del català, sense modificar deliberadament l'abast o el grau de certesa de les fonts. Les preguntes orientadores i les enumeracions substantives es mantenen. No s'ha executat el linter local del complement ni s'ha repetit en aquest pas la matriu de proves en navegador; la revisió és contextual i no independent.
