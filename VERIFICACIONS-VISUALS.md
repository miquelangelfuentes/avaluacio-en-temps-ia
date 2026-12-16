# Verificació visual en Chromium (lot 10)

Data: 16 de desembre de 2026. HEAD públic inicial: `bd196aace7e3a51d1cee33505bc3bcb57331955c`.

## Entorn i reproducció

L'accés al web desplegat i la descàrrega directa dels fitxers a l'entorn local han fallat per problemes de resolució DNS o d'accés de l'eina. S'ha creat una branca de proves, sense modificar els fitxers públics, per executar Chromium amb Playwright 1.58.2 i un servidor HTTP local al runner de GitHub Actions. El primer intent amb Ubuntu 26.04 va fallar en instal·lar les dependències del navegador; s'ha fixat Ubuntu 24.04 i el segon intent ha finalitzat correctament.

- [Execució correcta i artefacte amb les captures](https://github.com/miquelangelfuentes/avaluacio-en-temps-ia/actions/runs/49851125786).
- [Codi de les proves](https://github.com/miquelangelfuentes/avaluacio-en-temps-ia/blob/4460077e1033f229488d339375a0240a0cfc3e6a/audit-visual.mjs).
- [Configuració del runner](https://github.com/miquelangelfuentes/avaluacio-en-temps-ia/blob/4460077e1033f229488d339375a0240a0cfc3e6a/.github/workflows/audit-visual.yml).
- Branca de proves: audit/lot-10. El workflow només s'executa amb pushes a aquesta branca.
- L'artefacte auditoria-visual (ID 17025176645, 4.925.790 bytes) inclou el JSON de resultats i 44 captures del viewport a 390 i 1.440 píxels, en ambdós temes. Caduca el 23 de desembre de 2026 segons les metadades de GitHub.

## Matriu de proves

S'han carregat les onze pàgines completes, amb la preferència de lectura en text complet, en sis resolucions i els dos temes. S'han comprovat errors JavaScript, respostes HTTP locals amb error, desbordament horitzontal del document, elements de contingut fora del viewport (excloses les taules amb desplaçament deliberat), visibilitat de l'apartat actiu del menú, tema aplicat, disposició de l'índex lateral i format de la graella d'Austin.

| Resolució (píxels CSS) | Clar | Fosc | Incidències |
| --- | ---: | ---: | ---: |
| 320 × 700 | 11/11 | 11/11 | 0 |
| 390 × 844 | 11/11 | 11/11 | 0 |
| 768 × 1024 | 11/11 | 11/11 | 0 |
| 1024 × 768 | 11/11 | 11/11 | 0 |
| 1440 × 900 | 11/11 | 11/11 | 0 |
| 1723 × 1000 | 11/11 | 11/11 | 0 |
| Total | 66/66 | 66/66 | 0 |

## Resultats per pàgina

| Pàgina | Combinacions sense incidències | Índex lateral |
| --- | ---: | --- |
| index.html | 12/12 | No |
| missatges.html | 12/12 | No |
| fonaments.html | 12/12 | No |
| reptes.html | 12/12 | Sí; plegable en pantalles estretes |
| control.html | 12/12 | Sí; plegable en pantalles estretes |
| redisseny.html | 12/12 | Sí; plegable en pantalles estretes |
| centre.html | 12/12 | Sí; plegable en pantalles estretes |
| connexions.html | 12/12 | Sí; plegable en pantalles estretes |
| practica.html | 12/12 | Sí; plegable en pantalles estretes |
| informe.html | 12/12 | No |
| fonts.html | 12/12 | No |

El desbordament horitzontal màxim del document ha estat de 0 píxels. Tots els apartats actius del menú han estat visibles i els sis índexs locals han adoptat la disposició prevista. Els colors calculats del cos són rgb(23, 45, 50) sobre rgb(255, 255, 255) en tema clar i rgb(237, 245, 243) sobre rgb(26, 48, 54) en tema fosc. Això no constitueix una auditoria de contrast de tots els elements.

### Graella d'Austin

| Amplada de viewport | Amplada de graella | Presentació | Files | Etiquetes mòbils visibles |
| ---: | ---: | --- | ---: | ---: |
| 320 | 288 | Camps apilats | 7 | 28 |
| 390 | 358 | Camps apilats | 7 | 28 |
| 768 | 722 | Camps apilats | 7 | 28 |
| 1024 | 743 | Camps apilats | 7 | 28 |
| 1440 | 1093 | Cinc columnes | 7 | 0 |
| 1723 | 1120 | Cinc columnes | 7 | 0 |

Els resultats de la graella són idèntics en els dos temes. La graella aprofita l'amplada disponible sense superar el contenidor: s'apila a 1.024 píxels quan hi ha índex lateral, i manté les cinc columnes a 1.440 i 1.723 píxels.

## Decisions i limitacions

No s'ha identificat cap incidència que justifiqui un canvi de CSS o del contingut públic en aquest lot. Es publica el registre, no una modificació especulativa del web. Els criteris automatitzats mesuren geometria i estat dels elements renderitzats; no equivalen a una inspecció visual humana de les 44 captures, que no s'han pogut obrir en aquest entorn. No s'han provat Firefox, Safari ni dispositius físics; tampoc el web desplegat, les interaccions amb teclat, el contrast de tots els elements, lectors de pantalla, impressió efectiva o descàrrega PNG. Aquestes comprovacions continuen pendents segons l'abast dels lots 11–12. La branca temporal no es fusiona amb main.
