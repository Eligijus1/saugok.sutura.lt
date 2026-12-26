# saugok.sutura.lt

Daiktų saugojimo Šiauliuose (Daukanto g. 4) statinis tinklapis [saugok.sutura.lt](https://saugok.sutura.lt), talpinamas GitHub Pages.

- `index.html`: pradinis puslapis lietuvių kalba.
- `EN/index.html`, `RU/index.html`, `UA/index.html`: tas pats puslapis anglų, rusų ir ukrainiečių kalbomis. Katalogų pavadinimai didžiosiomis raidėmis, kad veiktų senosios nuorodos `/EN` ir `/RU`. Ukrainietiško puslapio kalbos kodas yra `uk`, katalogas `UA/`.
- `LT/index.html`: nukreipimas iš senojo adreso `/LT` į pradinį puslapį.
- `404.html`: klaidos puslapis. Adresus mažosiomis raidėmis (`/en`, `/ru`, `/lt`) nukreipia į teisingus.
- `css/style.css`: stiliai.
- `js/analytics.js`: Google Analytics (GA4) ir slapukų sutikimo juosta. Kol lankytojas nesutiko, Analytics veikia be slapukų; pasirinkimą galima pakeisti nuoroda poraštėje.
- `img/`: logotipas (`logo-96.png`, `logo-192.png`, naudojamas ir kaip piktograma), dalijimosi paveikslėliai (`og-lt.png`, `og-en.png`, `og-ru.png`, 1200 × 630) ir `apple-touch-icon.png`. Paveikslėliai sugeneruoti skriptu, rankomis neredaguojami.
- `robots.txt`, `sitemap.xml`: paieškos sistemoms.
- `.nojekyll`: išjungia Jekyll, failai atiduodami tokie, kokie yra.

Diegimas: kiekvienas `push` į šaką `main` automatiškai atnaujina tinklapį (GitHub Pages, „Deploy from a branch“, `main`, šakninis katalogas). Kompiliavimo žingsnio nėra.

Keičiant tekstą ar kainas reikia pakeisti visus tris kalbų failus. Keičiant CSS ar `js/analytics.js` reikia padidinti versijos numerį nuorodoje (`css/style.css?v=3`, `js/analytics.js?v=1`) visuose HTML failuose.

Peržiūra kompiuteryje: atidaryti `index.html` naršyklėje. Sutikimo juosta ir Analytics veikia tik per serverį, pvz. `python -m http.server --directory .`.
