# codex-humanitas

## B10–B15 · Képes műhelyek

[Építészet](https://jtdevzero.github.io/codex-humanitas/#lab-10) · [Mechanika](https://jtdevzero.github.io/codex-humanitas/#lab-11) · [Energia](https://jtdevzero.github.io/codex-humanitas/#lab-12) · [Mesterségek](https://jtdevzero.github.io/codex-humanitas/#lab-13) · [Civilizáció](https://jtdevzero.github.io/codex-humanitas/#lab-14) · [Tárgymutató](https://jtdevzero.github.io/codex-humanitas/#lab-15)

Angol változat a cím végén az -en jelöléssel. A műhelyek az index.html fájlban offline is elérhetők. A vízimalomhoz a mill.html kerüljön mellé.

[Kertmetszet](https://jtdevzero.github.io/codex-humanitas/#garden-122) · [Vízmérleg](https://jtdevzero.github.io/codex-humanitas/#garden-135) · [Garden](https://jtdevzero.github.io/codex-humanitas/#garden-122-en)

[A pék asztala](https://jtdevzero.github.io/codex-humanitas/#bread-120) · [The baker’s bench](https://jtdevzero.github.io/codex-humanitas/#bread-120-en) · [Kemence](https://jtdevzero.github.io/codex-humanitas/#heat-oven-86) · [Téli ház](https://jtdevzero.github.io/codex-humanitas/#heat-house-93)

A B9 fejlesztői kiadás használatát és a szoftverpróbákat az [UPGRADE.md](UPGRADE.md) foglalja össze. A további szerkesztési feladatok a [HANDOFF.md](HANDOFF.md) fájlban olvashatók.

[Élő atlasz](https://jtdevzero.github.io/codex-humanitas/) · [Esetkönyv](https://jtdevzero.github.io/codex-humanitas/#cases) · [Casebook](https://jtdevzero.github.io/codex-humanitas/#cases-en)

Magyarul és angolul is offline olvasható civilizációs atlasz. Nyisd meg az index.html fájlt böngészőben. A saját jegyzeteidet fájlcsere előtt exportáld a Saját menüben, majd az új változatban importáld a JSON-fájlt. A profilok helyiek, jelszavas védelem nélkül.

## Fejlesztés

A src könyvtárban futtasd a python bind.py parancsot. A régebbi HTML-fájlok az összeállítás és a migráció tesztjének bemenetei. Az index.html önállóan működik. A .github/workflows/check.yml tartalmazza a tesztparancsokat. A tests mappában a helyi Chromium futás naplói találhatók.

## Földrajzi idővonal

Az öt térséghez és a helyszín nélküli gyűjteményhez tartozó sávok azonos éveket igazítanak egymás alá. A 300 eseményhez 301 forráslink tartozik, mert az aacheni bejegyzés külön építéstörténeti hivatkozást is kapott.

## Nyitott kiadási feltételek

- A 38 terepnapló és a 378 esettanulmány állításainak egyedi lektorálása.
- Teljes angol szöveg és kezelőfelület. Az angol olvasó jelenleg kivonatos.
- Egyedi ábrák és kérdések szakmai ellenőrzése. A 614 megjelenítés és 1856 kvíz közös szerkezeteket is használ.
- További történeti időintervallumok, földrajzi adatok az eddig besorolatlan 147 számítástörténeti tételhez.
- Valódi iOS és Safari, teljes kontrasztvizsgálat és billentyűzetes bejárás.

A csomag nem tartalmaz automatikus közzétételt.

## Víz • terepnapló

A CH-065–CH-083 lapokon 19 magyar és angol esettanulmány található. A csúszka az adott példa egyetlen változóját módosítja. A grafikon a bemenet és az eredmény kapcsolatát mutatja. Nyelvváltásnál a beállított érték megmarad az aktuális munkamenetben. A példák feltételezett adatokat használnak. A 19 kiegészítő szemléltetést külön kezeljük a Műhely 80 modelljétől.

Az új water.py teszt a 19 alapértéket előre kiszámított eredményekhez hasonlítja, a két szélsőértéknél megjelenítési hibákat keres, majd visszaállítja a csúszkát. Mindkét nyelven, három szélességen fut. A további 378 lapon kétnyelvű eset és külön megnyitható magyarázat található.

## Hő és megosztható lapok

A CH-084–CH-102 tartományban 19 további kétnyelvű, változtatható példát találsz. A Keresés nézet Terepnapló szűrője a Víz és a Hő fejezet összesen 38 példáját mutatja. A vízfejezet tesztje most mindkét fejezetre kiterjed.

- [A hűlő kávé](https://jtdevzero.github.io/codex-humanitas/#CH-099)
- [Cooling time](https://jtdevzero.github.io/codex-humanitas/#CH-099-en)
- [Offline HTML](https://github.com/jtdevzero/codex-humanitas/raw/refs/heads/main/index.html)

A lapazonosító az állandó CH-kód. Az angol olvasóhoz az azonosító végére az -en jelölés kerül. A címből megnyitott lap olvasottnak számít. Az illusztratív számításokhoz az OpenStax College Physics 13–15. fejezete ad hátteret.

A main ágon lefutó tesztek siker esetén Pages-csomagot állítanak elő. Az éles verziót a gh-pages ág index.html fájlja adja. Kiadáskor a tesztelt fájl Git-azonosítójának egyeznie kell az éles fájléval.

## Esettanulmányok

A CH-103–CH-480 lapokhoz egyenként magyar és angol kérdés és kifejtett válasz tartozik. A négy kötet 76, 100, 88 és 114 esetet tartalmaz. A Keresés nézetben az Esettanulmány szűrővel érhetők el. A példákban használt próbaadatok szemléltető értékek. Az ellenőrzés a megjelenítésre, a forrásadatok egyezésére, az egyediségre és a megoldások megnyitására vonatkozik. A fejezetek háttérirodalma nem helyettesíti a tételes szakmai ellenőrzést.

A src/cases.txt sorrendje a CH-azonosítókat követi. A sorok négy mezője a magyar kérdés, a magyar magyarázat, az angol kérdés és az angol magyarázat. A példák szerkesztése után a src mappában futtasd a python bind.py és python cases.py parancsokat.

## Esetkönyv

Az Esetkönyv az olvasóteremből és a láblécből nyitható meg. Egy kör öt különböző feladatból áll. A kérdések mind a 22 érintett fejezetből, vagy egy kiválasztott fejezetből érkezhetnek. A magyarázat megnyitása után jelöld meg, melyik feladatot szeretnéd újra megoldani. A kör végi lista visszavezet a kapcsolódó lapokra. Az önértékelés profilonként külön működik az aktuális munkamenetben, és nem írja felül az olvasási vagy kvízeredményeket.

## Képes atlasz · A patak mentén

[Magyar panoráma](https://jtdevzero.github.io/codex-humanitas/#village) · [English plate](https://jtdevzero.github.io/codex-humanitas/#village-en)

Az első önálló, eredeti, mesterséges intelligenciával illusztrált táblán hat helyszín, kétnyelvű magyarázatok és feladatok találhatók. A számok vagy a kép alatti feliratok választanak állomást. A nyílgombokkal is lehet lapozni. A nagyítóval egérrel vagy érintéssel járható be a kép. A kép a HTML része, nincs szükség külső képbetöltésre. A tájkép képzeletbeli, nem méretarányos műszaki rajz.

## [Vízikerék](https://jtdevzero.github.io/codex-humanitas/mill.html)

A malomhoz kapcsolódó szemléltető modell külön is letölthető (mill.html). WebGL szükséges. A Blenderben létrehozott geometria a src/wheel.json fájlban található. A src könyvtárban a python buildmill.py készíti el az önálló HTML-t. A Three.js licencét a src/THREE-LICENSE.txt és a HTML is tartalmazza.
