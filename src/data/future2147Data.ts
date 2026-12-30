import type { CommentItem } from '../types/archive';

export const FUTURE_2147_HERO =
  '/src/assets/images/hero_archive_2147_1798631172890.jpg';

export const FUTURE_2147_META = {
  eyebrow: 'III. Kiállítás · 2147 · Digitális Régészeti Intézet',
  title: 'A 2026-os promptolók rejtélyes csoportja',
  introLead:
    '2147-ben járunk. A kutatók épp most tárták fel a „Digitális Kőkorszak” egyik legjobban megőrzött Facebook-fórumát — és meglepetve figyelik, mennyire ismerős minden érv.',
  privacy: 'Régészeti tárlat',
  catalogCode: 'Katalógus: KDK-2026/12',
  location: 'Budapest, Duna-parti Archívum',
  founded: 'Helyreállítva: 2147. május 4.',
  caption:
    'Budapesti Digitális Régészeti Intézet, 2147 — Üvegtáblára konzervált 2026-os beszélgetésfolyam a Parlamenttel szemben.',
};

export interface FutureExhibit {
  id: string;
  code: string;
  eraLabel: string;
  title: string;
  artifactQuote: string;
  archaeologistNote: string;
  comments: CommentItem[];
}

export const FUTURE_2147_EXHIBITS: FutureExhibit[] = [
  {
    id: 'exhibit-2147-prompts',
    code: 'LELET 2026/01',
    eraLabel: 'Találat helye: „AI elveszi a munkánkat?” csoport',
    title: 'Kézzel írt szöveges parancsok („promptok”)',
    artifactQuote:
      '„Hihetetlen, hogy ezek az emberek még billentyűzeten, egyesével begépelték a szavakat egy dobozba, hogy megmondják a rendszernek, mit szeretnének.”',
    archaeologistNote:
      'A rétegvizsgálat alapján 2026-ban egyesek 6 hetes tanfolyamokat hirdettek erre a ma már óvodában sem tanított kézi közlésformára. Megmaradt egy szórólap is: „Prompt Akadémia — előképzettség nélkül!”',
    comments: [
      {
        id: 'f-c1',
        author: 'Dr. Kerekes Dóra',
        role: 'főkurátor, 2147',
        text: 'A legkedvesebb részlet, hogy ugyanebben a vitában törölték azt a tagot, aki azt írta: „én már kipróbáltam, és gyorsabb lettem”.',
      },
      {
        id: 'f-c2',
        author: 'Márton Ákos',
        role: 'kognitív történész',
        text: 'Ne nevessünk rajtuk! 1905-ben a fogathajtók ugyanígy csodálkoztak azon, hogy a kocsi nem tud hazamenni részegen a gazdájával.',
      },
      {
        id: 'f-c3',
        author: 'Rendszerfelügyelő (2147)',
        text: 'Szabó Levente eltávolítva a tárlat fórumáról „tanulj meg gondolatban szinkronizálni” jellegű hozzászólás miatt.',
        isAdminAction: true,
      },
    ],
  },
  {
    id: 'exhibit-2147-soul',
    code: 'LELET 2026/02',
    eraLabel: 'Vitatéma: Lélek, kreativitás és a „ki mennyi ideje hajt?”',
    title: 'A tapasztalat és a lélek kételye',
    artifactQuote:
      '„Egy algoritmusnak nincs lelke! Hány éve ülsz az Excel előtt, Jenő? Soha nem ültél. Akkor ezt megbeszéltük.”',
    archaeologistNote:
      'A 2026-os leletek különös érdekessége, hogy a legtöbb kommentelő pontosan olyan önbizalommal védte meg a képernyő előtti rutint, mint 121 évvel korábban a patkolókovácsok a kalapácsot.',
    comments: [
      {
        id: 'f-c4',
        author: 'Bálint Zsófia',
        role: 'digitális etnográfus',
        text: 'Újabb telepatikus generált tárlatvezetés! Látszik, hogy nem kézzel gépelted.',
      },
      {
        id: 'f-c5',
        author: 'Vitéz Gergely',
        role: 'archivista',
        text: 'Zsófia, neked meg kvantumhálón küldték a reggeli kávérendelést futár helyett…',
      },
    ],
  },
  {
    id: 'exhibit-2147-meta',
    code: 'LELET 2026/03',
    eraLabel: 'Kuriózum: „Az interaktív szatíra”',
    title: 'Egy Facebook-vitából épített időgép',
    artifactQuote:
      '„Pár napja még arról vitatkoztak, minek készítenek az emberek felesleges programokat AI segítségével — erre magából a vitából építettek egy webalkalmazást.”',
    archaeologistNote:
      'A régészek szerint ez a ritka, önironikus lelet pontosan az átmeneti korszak csúcsa: amikor az új eszköz egyszerre vált a félelem tárgyává és a társadalmi humor legjobb ecsetjévé.',
    comments: [
      {
        id: 'f-c6',
        author: 'Takács Nóra',
        role: 'múzeumpedagógus',
        text: 'A diákjaim imádták benne az 1905-ös kalandjátékot — főleg amikor egyikük véletlenül megtalálta a 243 útvonalból az egyetlen titkos kocsmai befejezést!',
      },
    ],
  },
];

export const FUTURE_2147_POLL = {
  question: 'A 2147-es látogatók szavazása: 2046-ban vajon minek nézték az akkori emberek a „fő munkaeszközt”?',
  totalLabel: '41 208 szavazat · Múzeumi közönségszavazás',
  options: [
    { id: 'f-o1', label: '„Természetesen hagyományos billentyűzet és Excel”', pct: 76 },
    { id: 'f-o2', label: '„Továbbfejlesztett Excel beépített gombbal”', pct: 14 },
    { id: 'f-o3', label: '„A kettő békésen megfér egymás mellett”', pct: 7 },
    { id: 'f-o4', label: '„Valami teljesen új, amit 2026-ban még nem láttunk”', pct: 3 },
  ],
};

export const FUTURE_2147_CLOSING = {
  label: 'Kurátori zárójegyzet · 242 év íve (1905 → 2026 → 2147)',
  quote:
    'Minden nemzedék azt gondolja, hogy az ő átmenete a történelem utolsó nagy csavarja — pedig legtöbbször csak a szerszám cserélődik, a kávéházi humor ugyanaz marad.',
};
