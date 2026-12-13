# Humanitas · Átadás

## B10–B15 · Képes műhelyek

[Építészet](https://jtdevzero.github.io/codex-humanitas/#lab-10) · [Mechanika](https://jtdevzero.github.io/codex-humanitas/#lab-11) · [Energia](https://jtdevzero.github.io/codex-humanitas/#lab-12) · [Mesterségek](https://jtdevzero.github.io/codex-humanitas/#lab-13) · [Civilizáció](https://jtdevzero.github.io/codex-humanitas/#lab-14) · [Tárgymutató](https://jtdevzero.github.io/codex-humanitas/#lab-15)

- B10 · Tájolás, két réteg hőellenállása és tetővíz. A robbantott nézet a meglévő fatárolót nyitja meg.
- B11 · Fogaskerékpár, szíjhajtás és forgattyú. A különálló malommodell változatlan.
- B12 · Pillanatnyi teljesítmény víz, szél és napsugárzás esetén. Ezek oktatási modellek, méretezésre nem alkalmasak.
- B13 · Agyagzsugorodás, üveghéj térfogata és szövés.
- B14 · Átkelés és menetidő gázlóval, híddal vagy vasúttal. Szemléltető feltételezések, történeti adatsor nélkül.
- B15 · 480 lap címének és azonosítójának keresése, ékezetfüggetlenül, fejezetenként szűrhetően. A munkameneten belül visszaáll a modell és a keresés. A találat önmagában nem jelenti a lap szakmai ellenőrzését.

A négy új, generált illusztráció forrása a src/art/atlas15.webp. A számítások a src/models15.js fájlban ellenőrizhetők. A helyi node labs-test.cjs teszt mindkét nyelven sikeres volt 360, 390, 768, 1360 és 1920 px szélességen. Ellenőrzi a kezdőértékeket, szélsőértékeket, keresést, visszatérést és a robbantott nézet megnyitását.

A src könyvtárban futtasd sorrendben a python bind.py, python buildmill.py, python verify.py parancsokat a CI környezetében. A gh-pages ágra a tesztelt index.html és mill.html kerül. Ellenőrizd a #lab-15 és #lab-10-en közvetlen hivatkozásokat is.

Következő feladat a történeti példák és településtérkép összehangolása, a kétnyelvű lapok és a szójegyzék ellenőrzése, majd valódi mobileszközös és képernyőolvasós próba. A 3.0 kiadáshoz még szükséges a források és illusztrációk független felülvizsgálata.
