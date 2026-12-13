# Codex Humanitas B7

A Panoráma a hat állomásos kezdőlap. Az öt képes táblához a helyszínek vagy az első tábla gombja vezet. A Pékség két új képe a #heat-oven-86 és a #heat-house-93 címen nyitható meg. Az angol nézethez fűzd hozzá az -en végződést.

A CH-050 és a CH-084–102 témához három szint, számítás és önellenőrző kérdés készült mindkét nyelven. A számláló újratöltéskor nullázódik. A jeleneteket a projekthez generált képek és Blender-modellek szemléltetik. A hőtani példák feltételezett értékeket használnak. A tartalmi lektorálás és a valódi készülékes ellenőrzés még nyitott.

Python 3.12 alatt a src mappában futtasd a python bind.py és python buildmill.py parancsokat. Az index.html önállóan működik. A teljes eredeti tesztet a GitHub Actions futtatja. Node Playwright és Chrome mellett a projekt gyökeréből a node hearth-test.cjs, node foldout-test.cjs és node atlas-test.cjs futtatja a képes nézet próbáit. A CH-099 kávémodellben 30 percnél 27,5 °C a várt érték. A B7 fejlesztői mérföldkő.

## B8 · A pék asztala

A nyitóképről és a pékségből is elérhető a #bread-120 és a #bread-120-en. Öt képrészlethez húsz témát kapcsoltunk. A CH-051 és CH-103–121 lapokon három szint és egy visszatérő gomb nyílik. A src/food.txt sorainak sorrendje azonosító, magyar és angol cím, majd a három szint magyar és angol szövege. A src/art/bread8.webp a projekthez generált szemléltető festmény. A számszerű adatokat a külön megírt mérleg számolja.

A távozó tömeg az összes távozó anyagot együtt jelenti. A példa zárt adaggal indul, menet közben nincs hozzáadás. Rögzíts 1000 g tésztát 120 g veszteséggel, majd állítsd a távozó tömeget 240 g-ra. A 880 g helyett 760 g a várt érték. A különbség −120 g. A két érték és a rögzítés a profil aktuális megnyitásáig marad meg. A src/foodtest.py az eredeti próbák után automatikusan lefut a verify.py részeként, öt szélességen. A számok szemléltető példák. A szakmai felülvizsgálat nyitott.

## B9 · A kert rétegei

A panoráma és a veteményes a #garden-122 lapra vezet. A CH-052, CH-122–140 lapokhoz három szint és két nyelv tartozik, az öt pont egyenként négy témát kapcsol össze. A Következő gomb körbejárja a húsz témát. A táblán az értékek az aktuális profilhoz és megnyitáshoz kötődnek. Újratöltéskor az alapértékek térnek vissza.

A talajminta 200 g száraz ásványi finomföldet szemléltet. A 40, 35 és 25 százalék 80, 70 és 50 grammnak felel meg. A diagram kizárólag érvényes, összesen 100 százalékos mintát mutat. A vízmérleg 8 m², 25 mm igény és 10 mm hasznos csapadék mellett 120 liter nettó hiányt ad. A két modell oktatási példa. Az azonos időszakra vonatkozó egyszerűsített vízmérleg elhanyagolja a tárolást és a kijuttatás veszteségeit.

A src/art/garden9.webp saját projekthez generált MI-illusztráció. A rajz szemléltető jellegű. A külön számolt sáv a beírt értékekből épül fel. Háttéranyag a USDA NRCS Soil Texture Calculator, a FAO Irrigation Water Needs 4. fejezete és az OpenStax Biology 2e 30.5 szakasza. A hivatkozások a kép alatt érhetők el. A független szakmai ellenőrzés nyitott.

A node garden-test.cjs Chrome és Playwright mellett fut a gyökérből. A src/gardentest.py ugyanazt a src/gardencheck.js próbát végzi a verify.py végén. A helyi ellenőrzés 360, 390, 768, 1360 és 1920 px széles ablakokban sikeres volt. A képernyőméret emulált.
