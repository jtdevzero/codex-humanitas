# codex-humanitas

Magyar nyelvű, offline olvasható civilizációs atlasz. Nyisd meg az index.html fájlt böngészőben. A saját jegyzeteidet fájlcsere előtt exportáld a Saját menüben, majd az új változatban importáld a JSON-fájlt. A profilok helyiek, jelszavas védelem nélkül.

## Fejlesztés

A src könyvtárban futtasd a python bind.py parancsot. A régebbi HTML-fájlok az összeállítás és a migráció tesztjének bemenetei. Az index.html önállóan működik. A .github/workflows/check.yml tartalmazza a tesztparancsokat. A tests mappában a helyi Chromium futás naplói találhatók.

## Földrajzi idővonal

Az öt térséghez és a helyszín nélküli gyűjteményhez tartozó sávok azonos éveket igazítanak egymás alá. A 300 eseményhez 301 forráslink tartozik, mert az aacheni bejegyzés külön építéstörténeti hivatkozást is kapott.

## Nyitott kiadási feltételek

- 416 rövid szócikk bővítése, források ellenőrzése állításonként.
- Teljes angol szöveg és kezelőfelület. Az angol olvasó jelenleg kivonatos.
- Egyedi ábrák és kérdések szakmai ellenőrzése. A 614 megjelenítés és 1856 kvíz közös szerkezeteket is használ.
- További történeti időintervallumok, földrajzi adatok az eddig besorolatlan 147 számítástörténeti tételhez.
- Valódi iOS és Safari, teljes kontrasztvizsgálat és billentyűzetes bejárás.

A csomag nem tartalmaz automatikus közzétételt.

## Víz • terepnapló

A CH-065–CH-083 lapokon 19 magyar és angol esettanulmány található. A csúszka az adott példa egyetlen változóját módosítja. A grafikon a bemenet és az eredmény kapcsolatát mutatja. Nyelvváltásnál a beállított érték megmarad az aktuális munkamenetben. A példák feltételezett adatokat használnak. A 19 kiegészítő szemléltetést külön kezeljük a Műhely 80 modelljétől.

Az új water.py teszt a 19 alapértéket előre kiszámított eredményekhez hasonlítja, a két szélsőértéknél megjelenítési hibákat keres, majd visszaállítja a csúszkát. Mindkét nyelven, három szélességen fut. A 416 rövid szócikkből 397 még nem kapott ilyen bővítést.
