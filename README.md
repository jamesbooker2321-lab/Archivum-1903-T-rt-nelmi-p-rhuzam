# Archívum 1903

Az Archívum 1903 [Gabor Fodor eredeti Facebook-bejegyzésének](https://www.facebook.com/share/p/1JRgquCg7K/) interaktív feldolgozása. A fogathajtók története, a kitalált szereplők, a párbeszédek és a poénok egy része, valamint több képzeletbeli reakciószám is Gábor bejegyzéséből származik.

Mit írtak volna a pesti bérkocsisok az automobilról, ha 1905-ben már lett volna Facebook? A képzeletbeli csoportfal mellé odaállíthatod a 2026-os AI-vitát, majd megnézheted, mit értenek félre mindebből 2147 muzeológusai.

A webalkalmazásban válthatsz a korszakok között, és egymás mellett olvashatod az érveket. A csoportfalak szatirikus jelenetek. Az eredeti poszt alatti vitából is feldolgoztunk néhány gondolatot.

Az ötfordulós kalandjátékban egy pesti bérkocsis sorsáról döntesz. A végén névre szóló, fiktív újságkivágást tölthetsz le.

## Fejlesszük tovább együtt!

Gábor, ha van kedved, írjunk együtt egy új jelenetet! Elég egy helyzet és egy kérdés is. Például mit mond a bérkocsis, ha az első autós fuvarja épp a régi törzsutasához viszi?

- Ötletet vagy szövegjavítást [itt javasolhatsz](https://github.com/jamesbooker2321-lab/Archivum-1903-T-rt-nelmi-p-rhuzam/issues/new).
- Ha saját változaton dolgoznál, [készíts egy másolatot a GitHubon](https://github.com/jamesbooker2321-lab/Archivum-1903-T-rt-nelmi-p-rhuzam/fork). A közös verzióba pull requesttel küldheted vissza a módosításaidat.
- Átvett történetnél tüntesd fel a szerzőt és a forrást. A hozzászólók valódi neve helyett használj kitalált szereplőneveket.

| Mit változtatnál? | Hol találod? |
| --- | --- |
| A két csoportfal és a szavazás | [archiveData.ts](src/data/archiveData.ts) |
| A 2147-es tárlat | [future2147Data.ts](src/data/future2147Data.ts) |
| Jelenetek, döntések és befejezések | [gameData.ts](src/data/gameData.ts) |
| Pontozás és a befejezés kiválasztása | [gameLogic.ts](src/utils/gameLogic.ts) |

## Helyi futtatás

Node.js 24 és npm használatával a projekt gyökeréből futtasd a következő parancsokat.

```sh
npm install
npm run dev
```

Nyisd meg a [helyi alkalmazást](http://localhost:3000). A játékhoz nem kell API-kulcs. A böngésző helyben tárolja a játékállást.

## Ellenőrzés és build

```sh
npm run lint
npm test
npm run build
```

A kész weboldalt a Vite a `dist` könyvtárba írja.
