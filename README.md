# Archívum 1903

Az interaktív időutazást [Gabor Fodor eredeti Facebook-bejegyzése](https://www.facebook.com/share/p/1JRgquCg7K/) és az alatta kibontakozó vita ihlette. Köszönjük az ötletet és a hozzászólásokat!

Mit írtak volna a pesti bérkocsisok az automobilról, ha 1905-ben már lett volna Facebook? A képzeletbeli csoportfal mellé odaállíthatod a 2026-os AI-vitát, majd megnézheted, mit értenek félre mindebből 2147 muzeológusai.

A csoportfalak és a múzeumi tárlat szatirikus feldolgozások. A szereplők szövegeit a játék kedvéért írtuk. A vita témáit saját szavainkkal foglaljuk össze.

Az ötfordulós kalandjátékban egy pesti bérkocsis sorsáról döntesz. A végén névre szóló, fiktív újságkivágást tölthetsz le.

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
node --import tsx --test src/utils/archiveLogic.test.ts src/utils/gameLogic.test.ts
npm run build
```

A kész weboldalt a Vite a `dist` könyvtárba írja.
