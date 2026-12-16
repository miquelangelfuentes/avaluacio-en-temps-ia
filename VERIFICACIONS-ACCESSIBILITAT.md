# Verificació d'accessibilitat i interacció (lot 11)

Data: 16 de desembre de 2026. HEAD públic inicial: `13f510adb85b939be8c4d48bf348fba4bc8cff41`.

## Entorn i resultats

Chromium, Playwright 1.58.2 i axe-core 4.10.3, Ubuntu 24.04, servidor HTTP local al runner de GitHub Actions. Onze pàgines, viewports de 390 × 844 i 1.440 × 900 píxels, temes clar i fosc i mode de lectura complet per a axe-core. Regles WCAG 2 A/AA, 2.1 A/AA, 2.2 AA i bones pràctiques disponibles a axe-core. Proves funcionals a les dues resolucions.

| Execució | Anàlisis sense infraccions | Proves funcionals superades |
| --- | ---: | ---: |
| [Inicial](https://github.com/miquelangelfuentes/avaluacio-en-temps-ia/actions/runs/49852708424) | 24/44 | 41/42 |
| [Correccions principals](https://github.com/miquelangelfuentes/avaluacio-en-temps-ia/actions/runs/49855578551) | 44/44 | 42/42 |
| [Versió final](https://github.com/miquelangelfuentes/avaluacio-en-temps-ia/actions/runs/49855966041) | 44/44 | 42/42 |

Versió final provada: `4dc7f5d806cfda49d6c1f8efd197099343755265`. Es publiquen a main els mateixos fitxers públics, sense fusionar el workflow temporal. [Codi de les proves](https://github.com/miquelangelfuentes/avaluacio-en-temps-ia/blob/4dc7f5d806cfda49d6c1f8efd197099343755265/audit-access.mjs). Els artefactes tenen una retenció de set dies.

## Correccions

- 13 requadres de quatre pàgines: role="note" per evitar regions complementàries de navegació imbricades dins del contingut principal.
- 36 encapçalaments de la primera secció de connexions.html: jerarquia h2/h3 en comptes de h3/h4; CSS específic per conservar la mida editorial.
- Índex local mòbil: en activar un enllaç es plega l'índex, es conserva el fragment i es trasllada el focus a la destinació. Es respecten els clics amb modificadors.
- Dos diagrames de fonaments.html i redisseny.html: role="group" per donar suport semàntic a aria-label.
- Versions CSS i JS actualitzades a totes les pàgines. No es canvien els textos, les citacions ni les destinacions dels enllaços.

## Proves funcionals finals

| Prova | Resultat |
| --- | --- |
| skip-index-390 | Correcte; "skip to main" |
| skip-missatges-390 | Correcte; "skip to main" |
| skip-fonaments-390 | Correcte; "skip to main" |
| skip-reptes-390 | Correcte; "skip to main" |
| skip-control-390 | Correcte; "skip to main" |
| skip-redisseny-390 | Correcte; "skip to main" |
| skip-centre-390 | Correcte; "skip to main" |
| skip-connexions-390 | Correcte; "skip to main" |
| skip-practica-390 | Correcte; "skip to main" |
| skip-informe-390 | Correcte; "skip to main" |
| skip-fonts-390 | Correcte; "skip to main" |
| theme-390 | Correcte; "keyboard and persistence" |
| filter-390 | Correcte; {"matches":4,"reset":50} |
| reading-reptes-390 | Correcte; {"count":7} |
| reading-control-390 | Correcte; {"count":4} |
| reading-redisseny-390 | Correcte; {"count":7} |
| reading-centre-390 | Correcte; {"count":4} |
| mobile-toc-390 | Correcte; "local navigation" |
| legacy-390 | Correcte; "old hash redirect" |
| print-390 | Correcte; "print state and styles" |
| png-390 | Correcte; {"filename":"set-enfocaments-avaluacio-ia.png","width":4800,"height":3736,"bytes":2204964} |
| skip-index-1440 | Correcte; "skip to main" |
| skip-missatges-1440 | Correcte; "skip to main" |
| skip-fonaments-1440 | Correcte; "skip to main" |
| skip-reptes-1440 | Correcte; "skip to main" |
| skip-control-1440 | Correcte; "skip to main" |
| skip-redisseny-1440 | Correcte; "skip to main" |
| skip-centre-1440 | Correcte; "skip to main" |
| skip-connexions-1440 | Correcte; "skip to main" |
| skip-practica-1440 | Correcte; "skip to main" |
| skip-informe-1440 | Correcte; "skip to main" |
| skip-fonts-1440 | Correcte; "skip to main" |
| theme-1440 | Correcte; "keyboard and persistence" |
| filter-1440 | Correcte; {"matches":4,"reset":50} |
| reading-reptes-1440 | Correcte; {"count":7} |
| reading-control-1440 | Correcte; {"count":4} |
| reading-redisseny-1440 | Correcte; {"count":7} |
| reading-centre-1440 | Correcte; {"count":4} |
| mobile-toc-1440 | Correcte; "local navigation" |
| legacy-1440 | Correcte; "old hash redirect" |
| print-1440 | Correcte; "print state and styles" |
| png-1440 | Correcte; {"filename":"set-enfocaments-avaluacio-ia.png","width":4800,"height":3736,"bytes":2204964} |

La prova d'impressió comprova l'obertura dels detalls, els estils d'impressió de l'índex i la restauració de l'estat de lectura amb esdeveniments simulats; no inspecciona el PDF imprès. La descàrrega es verifica mitjançant la signatura binària PNG i les dimensions, no una inspecció visual del contingut.

## Contrast de la paleta

Relacions mínimes calculades amb la luminància relativa sRGB, sobre els tres fons principals (paper, bg i soft):

| Element | Clar | Fosc | Llindar de referència |
| --- | ---: | ---: | ---: |
| Text principal | 12,35:1 | 10,17:1 | 4,5:1 |
| Text secundari | 6,15:1 | 6,59:1 | 4,5:1 |
| Enllaços | 6,36:1 | 8,01:1 | 4,5:1 |
| Indicador de focus | 5,19:1 | 8,77:1 | 3:1 |
| Contorn de controls | 3,74:1 | 4,32:1 | 3:1 |

Text sobre el botó principal: 7,42:1 en clar i 9,48:1 en fosc.

Axe-core retorna 174 ocurrències de comprovació manual de contrast a la matriu final (no són infraccions confirmades): 134 per elements parcialment ocults, 40 per símbols gràfics. No queden avisos aria-prohibited-attr. Cal revisar manualment els elements en els estats i fons corresponents, incloses les taules amb desplaçament i el menú horitzontal.

## Integritat i limitacions

430 enllaços interns amb destinació existent, 97 URL externes conservades, 50 referències OCDE, 20 referències complementàries i cap identificador duplicat. La validació correspon als fitxers del repositori, no al desplegament públic. No s'ha fet una prova amb lector de pantalla, revisió humana completa de contrast i focus, prova de zoom al 200/400 %, impressió visual de PDF ni proves en Firefox, Safari o dispositius físics. El resultat automatitzat no és una certificació de conformitat WCAG. Les proves de regressió finals i les incidències residuals d'accés extern continuen pendents del lot 12 o d'una revisió posterior.
