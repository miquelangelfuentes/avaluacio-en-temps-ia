# Tancament de l'auditoria (lot 12)

Data: 16 de desembre de 2026. HEAD inicial: `533b68d745e73ca25f3eab5575c3c620407bf81d`. Versió de proves definitiva: `723f2a5086a5af49e95a20d1dcbf56e884abcbc4`.

## Resultat final

S'han executat els dotze lots del pla. El tancament correspon a l'abast de les comprovacions descrites, no a una certificació absoluta d'accessibilitat, exactitud de les fonts o disponibilitat externa. Les incidències residuals queden registrades.

| Comprovació | Resultat de la versió definitiva |
| --- | --- |
| Visualització habitual | 132/132 combinacions, cap incidència automatitzada |
| Redistribució amb text al 200 % | 44/44 combinacions, cap desbordament detectat |
| Axe-core | 44/44 anàlisis sense infraccions detectades |
| Interaccions | 42/42 proves funcionals superades |
| Contrast calculat de les categories examinades | 294 mesures en 22 combinacions, cap valor inferior a 4,5:1 |
| Impressió | Dos PDF generats amb signatura vàlida; inspecció visual pendent |
| Enllaços interns | 430 amb destinació existent, cap ID duplicat (lot 11; contingut i destinacions conservats) |
| Destinacions externes | 97, incloses 80 adreces base i 17 fragments |
| Bibliografia original i complementària | 50 + 20 referències conservades |

## Regressió i correccions

S'ha repetit la matriu visual del lot 10 i la matriu d'accessibilitat i interaccions del lot 11 amb Playwright 1.58.2, Chromium i axe-core 4.10.3. Addicionalment, s'han provat les onze pàgines amb una mida d'arrel del text del 200 %, viewports de 320 i 640 píxels i els dos temes (44 combinacions). Aquesta prova de redistribució amb text ampliat no és equivalent a verificar tots els criteris de zoom del navegador al 400 %.

| Execució | Redistribució | Observacions |
| --- | ---: | --- |
| [Inicial](https://github.com/miquelangelfuentes/avaluacio-en-temps-ia/actions/runs/49856803498) | 32/44 | Desbordaments a sis pàgines, a 320 px en els dos temes. |
| [Primera correcció](https://github.com/miquelangelfuentes/avaluacio-en-temps-ia/actions/runs/49857164524) | 42/44 | Encapçalaments i referències complementàries corregits; resta un desbordament a practica.html. |
| [Definitiva](https://github.com/miquelangelfuentes/avaluacio-en-temps-ia/actions/runs/49857447131) | 44/44 | Botons d'acció adaptables; cap desbordament detectat. |

Es permet la contracció dels encapçalaments dins dels contenidors flexibles, el salt de paraula en amplades extremes, l'adaptació de les referències complementàries i la redistribució de les accions. No s'oculta contingut. S'actualitza la versió del CSS a les onze pàgines. Els fitxers públics publicats corresponen exactament als de la versió definitiva de proves.

[Codi de regressió](https://github.com/miquelangelfuentes/avaluacio-en-temps-ia/blob/723f2a5086a5af49e95a20d1dcbf56e884abcbc4/audit-final.mjs). La branca audit/lot-12 conserva els scripts i el workflow, que no es fusionen a main. Els artefactes tenen una retenció de set dies.

## Desplegament públic

A la primera execució, abans de les darreres correccions CSS, les onze pàgines i els quatre recursos públics (style.css, app.js, infografia.js i favicon.svg) han retornat HTTP 200 i coincidència exacta de contingut amb el HEAD inicial. Això resol el bloqueig de comprovació del web públic dels lots anteriors. La versió corregida s'ha validat localment al runner; la comprovació de la propagació posterior a GitHub Pages s'ha completat (vegeu la confirmació final).

## Contrast i impressió

S'han mesurat els colors calculats del text i el primer fons no transparent dels elements del menú, les fletxes dels mòduls i les cel·les i els enllaços de la taula d'evidències, a 390 px i en ambdós temes. Relació mínima: 6,36:1. Es complementen així les 174 ocurrències que axe-core havia marcat per revisar (134 elements parcialment ocults i 40 símbols gràfics), però no s'acredita una revisió visual exhaustiva de tots els estats i fons. Les anàlisis d'axe-core mantenen avisos de comprovació manual de contrast, no infraccions confirmades.

Els PDF d'impressió de redisseny.html i practica.html s'han generat en format A4 amb Chromium, amb el tema fosc activat abans d'imprimir. Signatura binària vàlida; no s'han inspeccionat visualment les pàgines impreses. La descàrrega PNG continua superant les proves amb teclat i signatura binària.

## Comprovació HTTP de les fonts

El runner ha fet peticions GET a les 80 adreces base, seguint redireccions, amb límit de 12 segons per adreça. Els 17 fragments remeten a pàgines existents dels quatre PDF segons el lot 4. No s'ha verificat automàticament el salt de pàgina al visor PDF.

| Estat | Nombre |
| --- | ---: |
| 200 | 49 |
| 403 | 29 |
| 405 | 2 |
| 404 | 0 |

Una resposta 200 no acredita per si sola la identitat del contingut ni l'accés al text complet. Les respostes 403 i 405 no acrediten un enllaç trencat: molts DOI redirigeixen a l'editorial esperada, que restringeix les peticions automatitzades. Es conserven els enllaços i els registres bibliogràfics verificats als lots 3–5.

### Registre HTTP individual

| Adreça base | HTTP | Destinació final |
| --- | ---: | --- |
| https://www.oecd.org/en/publications/assessing-students-in-an-age-of-ai_880142bc-en.html | 403 | https://www.oecd.org/en/publications/assessing-students-in-an-age-of-ai_880142bc-en.html |
| https://www.gnu.org/licenses/gpl-3.0.html | 200 | https://www.gnu.org/licenses/gpl-3.0.html |
| https://creativecommons.org/licenses/by/4.0/deed.ca | 200 | https://creativecommons.org/licenses/by/4.0/deed.ca |
| https://lucide.dev/icons/clipboard-check | 200 | https://lucide.dev/icons/clipboard-check |
| https://github.com/miquelangelfuentes/avaluacio-en-temps-ia | 200 | https://github.com/miquelangelfuentes/avaluacio-en-temps-ia |
| https://xtec.gencat.cat/web/.content/alfresco/d/d/workspace/SpacesStore/0024/fc53024f-626e-423b-877a-932148c56075/avaluar_per_aprendre.pdf | 200 | https://xtec.gencat.cat/web/.content/alfresco/d/d/workspace/SpacesStore/0024/fc53024f-626e-423b-877a-932148c56075/avaluar_per_aprendre.pdf |
| https://educacio.gencat.cat/web/.content/home/departament/publicacions/colleccions/competencies-basiques/eso/avaluar-aprendre.pdf | 200 | https://educacio.gencat.cat/web/.content/home/departament/publicacions/colleccions/competencies-basiques/eso/avaluar-aprendre.pdf |
| https://repositori.educacio.gencat.cat/bitstream/handle/20.500.12694/7886/Refor%C3%A7_dels_aprenentatges_fonamentals.pdf | 200 | https://repositori.educacio.gencat.cat/bitstream/handle/20.500.12694/7886/Refor%C3%A7_dels_aprenentatges_fonamentals.pdf |
| https://repositori.educacio.gencat.cat/bitstream/handle/20.500.12694/8043/TREBALL_DE_RECERCA_IA_DEF.pdf | 200 | https://repositori.educacio.gencat.cat/bitstream/handle/20.500.12694/8043/TREBALL_DE_RECERCA_IA_DEF.pdf |
| https://www.oecd.org/en/publications/assessing-students-in-an-age-of-ai_880142bc-en/full-report.html | 403 | https://www.oecd.org/en/publications/assessing-students-in-an-age-of-ai_880142bc-en/full-report.html |
| https://tinaaustin.substack.com/p/why-just-redesign-your-assessments | 403 | https://tinaaustin.substack.com/p/why-just-redesign-your-assessments |
| https://www.insidehighered.com/opinion/career-advice/teaching/2026/05/29/5-tips-assignment-design-agentic-ai-age-opinion | 200 | https://www.insidehighered.com/opinion/career-advice/teaching/2026/05/29/5-tips-assignment-design-agentic-ai-age-opinion |
| https://educational-innovation.sydney.edu.au/teaching%40sydney/embracing-the-future-of-assessment-at-the-university-of-sydney/ | 200 | https://educational-innovation.sydney.edu.au/teaching@sydney/embracing-the-future-of-assessment-at-the-university-of-sydney/ |
| https://aiassessmentscale.com/ | 200 | https://aiassessmentscale.com/ |
| https://doi.org/10.53761/q3azde36 | 200 | http://open-publishing.org/journals/index.php/jutlp/article/view/810 |
| https://doi.org/10.1080/02602938.2025.2503964 | 403 | https://www.tandfonline.com/doi/full/10.1080/02602938.2025.2503964 |
| https://doi.org/10.1080/02602938.2024.2335321 | 403 | https://www.tandfonline.com/doi/full/10.1080/02602938.2024.2335321 |
| https://digitalcommons.lindenwood.edu/ijedie/vol4/iss1/7/ | 200 | https://digitalcommons.lindenwood.edu/ijedie/vol4/iss1/7/ |
| https://tinaaustin.substack.com/p/everything-wrong-with-oversimplified | 403 | https://tinaaustin.substack.com/p/everything-wrong-with-oversimplified |
| https://doi.org/10.1080/02602938.2024.2386662 | 403 | https://www.tandfonline.com/doi/full/10.1080/02602938.2024.2386662 |
| https://www.teqsa.gov.au/guides-resources/resources/corporate-publications/assessment-reform-age-artificial-intelligence | 200 | https://www.teqsa.gov.au/guides-resources/resources/corporate-publications/assessment-reform-age-artificial-intelligence |
| https://educational-innovation.sydney.edu.au/teaching%40sydney/program-level-assessment-two-lane/ | 200 | https://educational-innovation.sydney.edu.au/teaching@sydney/program-level-assessment-two-lane/ |
| https://doi.org/10.1080/07294360.2025.2476516 | 403 | https://www.tandfonline.com/doi/full/10.1080/07294360.2025.2476516 |
| https://open-publishing.org/journals/index.php/jalt/article/view/6060 | 200 | https://open-publishing.org/journals/index.php/jalt/article/view/6060 |
| https://doi.org/10.1007/s10734-017-0220-3 | 200 | https://link.springer.com/10.1007/s10734-017-0220-3 |
| https://joidat.scholasticahq.com/article/164952-when-ai-agents-can-complete-the-assignment-practical-strategies-for-designing-tasks-that-still-require-human-thinking | 200 | https://joidat.scholasticahq.com/article/164952-when-ai-agents-can-complete-the-assignment-practical-strategies-for-designing-tasks-that-still-require-human-thinking |
| https://doi.org/10.1007/s42438-026-00721-w | 200 | https://link.springer.com/article/10.1007/s42438-026-00721-w |
| https://doi.org/10.1111/bjet.13544 | 403 | https://bera-journals.onlinelibrary.wiley.com/doi/10.1111/bjet.13544 |
| https://doi.org/10.1080/02602938.2024.2415654 | 403 | https://www.tandfonline.com/doi/full/10.1080/02602938.2024.2415654 |
| https://doi.org/10.1080/02602938.2026.2777845 | 403 | https://www.tandfonline.com/doi/full/10.1080/02602938.2026.2777845 |
| https://creativecommons.org/licenses/by/4.0/ | 200 | https://creativecommons.org/licenses/by/4.0/ |
| https://github.com/miquelangelfuentes/avaluacio-en-temps-ia/blob/main/LICENSE-LUCIDE.txt | 200 | https://github.com/miquelangelfuentes/avaluacio-en-temps-ia/blob/main/LICENSE-LUCIDE.txt |
| https://www.oupress.com/9780806194967/the-opposite-of-cheating/ | 200 | https://www.oupress.com/9780806194967/the-opposite-of-cheating/ |
| https://doi.org/10.1787/35dbd439-en | 403 | https://www.oecd.org/en/publications/the-assessment-of-students-creative-and-critical-thinking-skills-in-higher-education-across-oecd-countries_35dbd439-en.html |
| https://doi.org/10.3390/informatics13040056 | 200 | https://www.mdpi.com/2227-9709/13/4/56 |
| https://educational-innovation.sydney.edu.au/teaching@sydney/program-level-assessment-two-lane/ | 200 | https://educational-innovation.sydney.edu.au/teaching@sydney/program-level-assessment-two-lane/ |
| https://doi.org/10.1080/07294360.2024.2364094 | 403 | https://www.tandfonline.com/doi/full/10.1080/07294360.2024.2364094 |
| https://doi.org/10.1126/science.aec5115 | 403 | https://www.science.org/doi/10.1126/science.aec5115 |
| https://doi.org/10.1016/j.caeo.2026.100347 | 200 | https://linkinghub.elsevier.com/retrieve/pii/S2666557326000182 |
| https://doi.org/10.1080/02602938.2025.2553340 | 403 | https://www.tandfonline.com/doi/full/10.1080/02602938.2025.2553340 |
| https://doi.org/10.1080/02602938.2025.2456207 | 403 | https://www.tandfonline.com/doi/full/10.1080/02602938.2025.2456207 |
| https://doi.org/10.1080/02602938.2026.2661367 | 403 | https://www.tandfonline.com/doi/full/10.1080/02602938.2026.2661367 |
| https://doi.org/10.1080/00131857.2025.2572802 | 403 | https://www.tandfonline.com/doi/full/10.1080/00131857.2025.2572802 |
| https://adriancotterell.com/2023/06/05/focus-on-the-assessment-construct/ | 200 | https://adriancotterell.com/2023/06/05/focus-on-the-assessment-construct/ |
| https://doi.org/10.1108/aiie-03-2025-0036 | 403 | https://www.emerald.com/aiie/article/2/2/75/1317167/A-systematic-review-on-the-future-of-educational |
| https://www.unesco.org/en/articles/whats-worth-measuring-future-assessment-ai-age | 200 | https://www.unesco.org/en/articles/whats-worth-measuring-future-assessment-ai-age |
| https://doi.org/10.4337/9781035337873.00014 | 405 | https://www.elgaronline.com/view/book/9781035337873/chapter10.xml |
| https://doi.org/10.55016/ojs/cpai.v9i1/82885 | 200 | https://journalhosting.ucalgary.ca/index.php/ai/article/view/82885 |
| https://doi.org/10.1080/02602938.2026.2620053 | 403 | https://www.tandfonline.com/doi/full/10.1080/02602938.2026.2620053 |
| https://www.theguardian.com/education/2025/jun/15/thousands-of-uk-university-students-caught-cheating-using-ai-artificial-intelligence-survey | 403 | https://www.theguardian.com/education/2025/jun/15/thousands-of-uk-university-students-caught-cheating-using-ai-artificial-intelligence-survey |
| https://doi.org/10.35542/osf.io/bsx47_v2 | 200 | https://osf.io/bsx47_v2 |
| https://claude.ai/artifact/CLNnEiG436xSyvMhwG998j | 200 | https://claude.ai/artifact/CLNnEiG436xSyvMhwG998j |
| https://www.weforum.org/stories/artificial-intelligence/education-ai-human-connection | 200 | https://www.weforum.org/stories/artificial-intelligence/education-ai-human-connection |
| https://doi.org/10.5040/9781350535824 | 200 | https://www.bloomsburycollections.com/monograph?docid=b-9781350535824 |
| https://www.ipsos.com/fr-fr/les-etudiants-face-lia-un-usage-generalise-devenu-difficile-contourner | 200 | https://www.ipsos.com/fr-fr/les-etudiants-face-lia-un-usage-generalise-devenu-difficile-contourner |
| https://doi.org/10.1111/bjet.13585 | 403 | https://bera-journals.onlinelibrary.wiley.com/doi/10.1111/bjet.13585 |
| https://www.khrono.no/okning-i-fuskesaker-ki-er-tema-i-halvparten-av-dem/1045295 | 200 | https://www.khrono.no/okning-i-fuskesaker-ki-er-tema-i-halvparten-av-dem/1045295 |
| https://doi.org/10.1016/j.caeai.2026.100571 | 200 | https://linkinghub.elsevier.com/retrieve/pii/S2666920X26000330 |
| https://educational-innovation.sydney.edu.au/teaching@sydney/menus-not-traffic-lights-a-different-way-to-think-about-ai-and-assessments/ | 200 | https://educational-innovation.sydney.edu.au/teaching@sydney/menus-not-traffic-lights-a-different-way-to-think-about-ai-and-assessments/ |
| https://doi.org/10.53761/887m5346 | 200 | https://open-publishing.org/journals/index.php/jutlp/article/view/2640 |
| https://doi.org/10.1080/23322969.2026.2726842 | 403 | https://www.tandfonline.com/doi/full/10.1080/23322969.2026.2726842 |
| https://doi.org/10.1007/s10734-026-01773-4 | 200 | https://link.springer.com/10.1007/s10734-026-01773-4 |
| https://doi.org/10.1080/02602938.2026.2653886 | 403 | https://www.tandfonline.com/doi/full/10.1080/02602938.2026.2653886 |
| https://doi.org/10.1787/062a7394-en | 403 | https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html |
| https://doi.org/10.1787/c4e5621f-en | 403 | https://www.oecd.org/en/publications/policies-supporting-responsible-and-systematic-genai-adoption-in-higher-education_c4e5621f-en.html |
| https://doi.org/10.3390/computers15020111 | 200 | https://www.mdpi.com/2073-431X/15/2/111 |
| https://doi.org/10.37074/jalt.2025.8.2.15 | 200 | https://open-publishing.org/journals/index.php/jalt/article/view/5963 |
| https://doi.org/10.53761/rrm4y757 | 200 | https://open-publishing.org/journals/index.php/jutlp/article/view/1707 |
| https://www.qaa.ac.uk/docs/qaa/news/the-perfect-storm-ai-assessment-and-a-sector-under-pressure.pdf | 200 | https://www.qaa.ac.uk/docs/qaa/news/the-perfect-storm-ai-assessment-and-a-sector-under-pressure.pdf |
| https://doi.org/10.11575/PRISM/52282 | 200 | https://ucalgary.scholaris.ca/handle/1880/126578 |
| https://ojs.cumbria.ac.uk/index.php/prhe/article/view/799 | 200 | https://ojs.cumbria.ac.uk/index.php/prhe/article/view/799 |
| https://doi.org/10.4337/9781789903775.00014 | 405 | https://elgaronline.com/view/edcoll/9781789903768/9781789903768.00014.xml |
| https://doi.org/10.3389/feduc.2026.1878665 | 200 | https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2026.1878665/full |
| https://doi.org/10.1080/13603108.2025.2601741 | 403 | https://www.tandfonline.com/doi/full/10.1080/13603108.2025.2601741 |
| https://www.tekna.no/aktuelt/studentundersokelse-stor-usikkerhet-om-regler-for-ki/ | 200 | https://www.tekna.no/aktuelt/studentundersokelse-stor-usikkerhet-om-regler-for-ki/ |
| https://www.uka.se/om-oss/aktuellt/nyheter/nyhetsartiklar/2026-04-14-ai-fusk-toppar-larosatenas-disciplinarenden-2025 | 200 | https://www.uka.se/om-oss/aktuellt/nyheter/nyhetsartiklar/2026-04-14-ai-fusk-toppar-larosatenas-disciplinarenden-2025 |
| https://doi.org/10.3109/0142159x.2012.652239 | 403 | https://www.tandfonline.com/doi/full/10.3109/0142159X.2012.652239 |
| https://www.jisc.ac.uk/reports/trends-in-assessment-in-higher-education-considerations-for-policy-and-practice | 403 | https://www.jisc.ac.uk/reports/trends-in-assessment-in-higher-education-considerations-for-policy-and-practice |
| https://doi.org/10.31235/osf.io/f6hz7_v2 | 200 | https://osf.io/f6hz7_v2 |
| https://www.forschung-und-lehre.de/forschung/warum-ki-agenten-das-ende-klassischer-onlinetests-einleiten-7715 | 200 | https://www.forschung-und-lehre.de/forschung/warum-ki-agenten-das-ende-klassischer-onlinetests-einleiten-7715 |

## Incidències residuals i manteniment

- Accés automatitzat restringit a 31 adreces base. Les corroboracions i discrepàncies bibliogràfiques queden als registres dels lots 3–5. No s'han canviat més URL sense evidència d'error.
- Revisió amb lector de pantalla, inspecció visual completa de captures i PDF, contrast en tots els estats, zoom real al 400 %, navegadors Firefox i Safari i dispositius físics: no executats.
- Contrast terminològic i fidelitat: es mantenen les limitacions dels lots 1–9, inclosos els conceptes sense fitxa terminològica inequívoca i la verificació empírica independent de les fonts.
- Desplegament final verificat; cal repetir les proves pertinents en actualitzacions futures.

El pla d'auditoria es tanca amb els 12 lots executats, amb les limitacions explícites anteriors. Els percentatges del pla mesuren lots executats, no una garantia del 100 % de totes les verificacions.


### Confirmació del desplegament final

Després de publicar el commit `66e1775e892528644f40449fdd35d9c8ca8af3f9`, s'ha comprovat la propagació a GitHub Pages amb una petició GET independent per a cadascun dels 15 fitxers públics (11 pàgines HTML, style.css, app.js, infografia.js i favicon.svg). Resultat: 15/15 respostes HTTP 200 i coincidència exacta dels bytes amb la versió de proves publicada. [Execució de verificació](https://github.com/miquelangelfuentes/avaluacio-en-temps-ia/actions/runs/49858273178). Aquesta actualització documental no modifica els fitxers públics verificats.
