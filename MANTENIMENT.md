# Manteniment de la guia

Aquest document recull els criteris per actualitzar el web sense alterar la procedència de les aportacions ni perdre enllaços o funcionalitats.

## Estructura del repositori

| Fitxers | Funció |
| --- | --- |
| `index.html` | Portada i accés als apartats. |
| `missatges.html`, `fonaments.html`, `reptes.html`, `control.html`, `redisseny.html`, `centre.html` | Adaptació de l'informe de l'OCDE. |
| `connexions.html` | Lectura comparada amb els quatre documents del Departament d'Educació. |
| `practica.html` | Graella d'Austin, explicacions, lectura crítica, exemples i referències complementàries. |
| `informe.html` | Crèdits, metodologia i llicències. |
| `fonts.html` | 50 referències originals de l'OCDE, amb cerca local. |
| `style.css`, `app.js` | Estils i comportament compartits: navegació, tema, lectura, cerca i índex local. |
| `infografia.js` | Exportació de la graella comparativa a PNG mitjançant Canvas, a partir de les cel·les HTML. |
| `favicon.svg`, `.nojekyll` | Icona i configuració del web estàtic. |
| `LICENSE`, `LICENSE-LUCIDE.txt` | Textos de les llicències del codi i les icones. |

## Criteris editorials i documentals

- Distingir les afirmacions de l'OCDE, les aportacions d'Austin i les propostes didàctiques pròpies. Conservar les cauteles de les fonts i indicar quan la recerca se centra en educació superior.
- Preservar la numeració original de les 50 referències de l'OCDE i els identificadors `ref-N`. Les fonts de contrast i les referències de la secció pràctica mantenen identificadors independents.
- Mantenir els set enfocaments d'Austin en l'ordre original i els cinc camps de la graella. Fer coincidir els títols de les files, el desenvolupament i el README; diferenciar els enfocaments d'Austin de les set consideracions de l'OCDE. Qualsevol exemple adaptat a l'escola s'ha de distingir de l'original.
- Utilitzar català estàndard i un registre expositiu accessible al professorat. Explicar els termes especialitzats quan apareixen per primera vegada. Evitar preguntes retòriques i repeticions prescindibles. Conservar les preguntes orientadores de la graella perquè formen part del marc original.
- Fer servir *avaluació qualificadora* per a *summative assessment* quan correspongui, d'acord amb l'ús de Neus Sanmartí, i *retroacció* en el text de la guia. Consultar el TERMCAT quan sigui pertinent. No atribuir al TERMCAT la normalització de termes com *miratge de fals domini*, *delegació cognitiva* o *delegació relacional* sense una font terminològica que ho acrediti.
- Seguir les decisions documentades a [TERMINOLOGIA.md](TERMINOLOGIA.md). Mantenir *indicació*, *retroacció*, *monitoratge*, *metacognició*, *validesa*, *fiabilitat* i *biaix*. Introduir *dispositiu portable* amb una explicació quan calgui. Distingir els agents d’IA de la IA agentiva.
- Conservar *carpeta d’aprenentatge* en el context escolar i explicar la correspondència amb *portafolis d’aprenentatge* i *dossier d’aprenentatge*. Identificar les traduccions contextuals dels conceptes emergents amb l’original anglès en la primera definició, sense atribuir-los una normalització no acreditada.
- Prioritzar les fonts originals i enllaçar-les amb DOI o URL oficial quan sigui possible. No presentar una proposta conceptual com una intervenció validada ni inferir resultats que no reculli l'estudi.
- Respectar les llicències i els permisos de tercers. No reproduir el text complet de l'article d'Austin ni documents amb restriccions de transformació; atribuir la graella a l'autora i distingir-la dels exemples originals de la guia.

- Escriure amb minúscula inicial després dels dos punts quan introdueixen una explicació, un exemple o una enumeració dins de la mateixa frase. Mantenir les majúscules que corresponguin a noms propis, sigles, citacions literals i altres casos previstos per la normativa ortogràfica.

- Evitar el punt volat (·) com a separador gràfic entre elements de text. Utilitzar parèntesis, comes o altres signes de puntuació adequats al context. Conservar-lo en la ela geminada (l·l) i en les citacions literals.

## Manteniment tècnic

Les pàgines es poden consultar localment sense compilació. Per provar-les amb un servidor HTTP local:

```bash
git clone https://github.com/miquelangelfuentes/avaluacio-en-temps-ia.git
cd avaluacio-en-temps-ia
python -m http.server 8000
```

Obriu [http://localhost:8000](http://localhost:8000) al navegador. Per publicar, GitHub Pages ha d'utilitzar `main` i `/ (root)`. Si es modifiquen els recursos compartits, reviseu els paràmetres de versió de les URL de CSS i JavaScript de les pàgines afectades per evitar estils antics a la memòria cau.

## Comprovacions abans de publicar

- Verificar que totes les pàgines es carreguen i que els enllaços interns apunten a identificadors existents i únics.
- Comprovar que es conserven les 50 entrades de l'OCDE, les citacions i l'atribució de les fonts complementàries. Si s'afegeixen referències, actualitzar el README quan calgui.
- Comprovar la graella d'Austin: cinc columnes i set files de contingut, amb tots els camps visibles en format vertical quan l'amplada és insuficient. Comprovar que el títol de cada fila coincideix amb l'encapçalament de la seva explicació i amb el README.
- Provar la descàrrega PNG de la graella: comprovar el text de les cinc columnes, les set files, l'atribució, les dimensions i la llegibilitat de la imatge generada. L'enllaç de descàrrega ha de ser visible i el peu de la infografia ha d'incloure l'atribució i la font original, sense l'adreça del web de la guia. L'amplada és de 4.800 píxels; l'alçada s'ajusta al contingut i pot variar amb la tipografia del navegador.
- Inspeccionar la visualització en ordinador, tauleta i mòbil, amb tema clar i fosc. Revisar la navegació amb teclat, el focus, l'índex local, els desplegables, la cerca de referències i la impressió.
- Comprovar els enllaços externs nous o modificats i registrar les fonts d'accés restringit o que no s'hagin pogut verificar.
- Publicar els canvis en un commit i comprovar la branca i el web desplegat. Diferenciar les proves sobre el codi de les proves en navegador.

- Mantenir la jerarquia d'encapçalaments, els rols semàntics de les notes i els grups etiquetats, i traslladar el focus a l'apartat seleccionat quan es plega l'índex mòbil. Repetir les proves amb axe-core i Chromium segons [VERIFICACIONS-ACCESSIBILITAT.md](VERIFICACIONS-ACCESSIBILITAT.md). Les proves automatitzades no substitueixen una revisió manual.
- Provar la redistribució amb mida del text al 200 % en amplades estretes. Repetir les matrius de regressió descrites a [TANCAMENT-AUDITORIA.md](TANCAMENT-AUDITORIA.md), comprovar la propagació del desplegament i registrar les restriccions HTTP sense confondre-les amb enllaços trencats.

Aquesta llista és un procediment de manteniment, no una certificació de conformitat amb WCAG ni un registre de proves ja executades.
