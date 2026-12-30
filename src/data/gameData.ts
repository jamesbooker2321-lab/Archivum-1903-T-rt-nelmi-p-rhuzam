import type { GameEnding, GameScene, GameStats } from '../types/game';

export const INITIAL_GAME_STATS: GameStats = {
  money: 120,
  guildReputation: 65,
  adaptability: 20,
};

export const GAME_SCENES: GameScene[] = [
  {
    id: 'scene-1-andrassy',
    turnNumber: 1,
    year: 1905,
    monthLabel: 'Május 14.',
    location: 'Andrássy út, Opera előtt',
    title: 'A hűtlen törzsutas',
    narrative: [
      'Szitáló reggeli esőben állsz a bérkocsiddal az Opera mellett, Pej türelmesen csoszog a kockakövön. Dr. Kerepesi, akit tizenkét éve minden reggel te vittél a hivatalba, ma elegáns bőrsapkában és pöffögő rézlámpás automobilból int vissza rád.',
      '„Ne haragudjon, József, ez háromszor gyorsabb!” — kiáltja, miközben a benzingőz megcsapja a bajszodat. A szomszéd bakon ülő Nagy István dühösen köp egyet.',
    ],
    choices: [
      {
        id: 'c1-group',
        label: 'Dühös bejegyzést írsz a titkos fogathajtó csoportba, és összetartásra hívod a céhet.',
        stance: 'resist',
        consequence:
          'Háromszáznegyvenkét dühös reakciót és tucatnyi vigasztaló kommentet kapsz. A céhben istenítenek, de a pénztárcád ettől még ugyanakkora maradt.',
        delta: { money: -5, guildReputation: 18, adaptability: -5 },
        journalNote: 'A céh vállon veregetett, bár a reggeli fuvar így is elúszott.',
      },
      {
        id: 'c1-follow',
        label: 'Megkérdezed a sofőrt a sarkon, miből áll a gép és hol tanulta a vezetést.',
        stance: 'adapt',
        consequence:
          'A sofőr először gyanakodva néz, majd elneveti magát: „Nem ördöngösség, bátyám, csak két kar meg egy csöpp türelem.” Ad egy szórólapot a pesti szerelőműhelyből.',
        delta: { money: -10, guildReputation: -14, adaptability: 22 },
        journalNote: 'Megtudtad, hogy az automobilt is hús-vér ember kormányozza.',
        flag: 'spoke_to_driver',
      },
      {
        id: 'c1-winter-bet',
        label: 'Elegáns névjegyet nyújtasz Dr. Kerepesinek: „Télen, hóviharban ugyanitt várom.”',
        stance: 'hybrid',
        consequence:
          'Az doktor jót derül, és zsebre teszi a kártyádat. Decemberre előre lefoglal két biztonsági fuvart — közben István is elismerően bólint.',
        delta: { money: 20, guildReputation: 8, adaptability: 8 },
        journalNote: 'Eladtad a megbízhatóságot ott, ahol a gép még gyenge.',
      },
    ],
  },
  {
    id: 'scene-2-kavehaz',
    turnNumber: 2,
    year: 1906,
    monthLabel: 'Február 8.',
    location: 'New York Kávéház mellékutcája',
    title: 'Balogh Mihály tíz érve',
    narrative: [
      'A kávéház sarkán Balogh Mihály, harminckét éve fogathajtó, hangosan felolvassa a listáját: „Nincs elég benzinkút! Büdös! És nem tud szaporodni!” A körülötte ülők lelkesen bólogatnak.',
      'A hátsó asztalnál egy fiatal gépészmérnök, Farkas Jenő halkan megjegyzi: „A legtöbb pont műszakilag megoldható.” Balogh azonnal feléd fordul: „Ugye, Jóska, te is velünk vagy?!”',
    ],
    choices: [
      {
        id: 'c2-mock',
        label: '„Hány éve hajtasz fogat, Jenő? Na ugye!” — csatlakozol Balogh táborához.',
        stance: 'resist',
        consequence:
          'Hatalmas taps és egy ingyen fröccs jár a pultnál. Balogh büszke rád, de Jenő csendben összecsomagolja a tervrajzait, és távozik.',
        delta: { money: 10, guildReputation: 16, adaptability: -8 },
        journalNote: 'Megnyerted a kávéházi vitát, elvesztettél egy hasznos barátot.',
      },
      {
        id: 'c2-coffee',
        label: 'Leülsz Farkas Jenőhöz egy feketére, és megnézed a tervrajzokat.',
        stance: 'adapt',
        consequence:
          'A kocsisok suttognak a hátad mögött, de Jenő elárulja, hogy a jövő évi motorok már kevesebb gőzzel és egyszerűbb váltóval készülnek. Olyan dolgokat látsz, amit a céh még tagad.',
        delta: { money: -5, guildReputation: -16, adaptability: 25 },
        journalNote: 'Rájöttél, hogy a jövő évi gép nem ugyanaz, mint a mai.',
        flag: 'met_engineer',
      },
      {
        id: 'c2-challenge',
        label: 'Barátságos fogadást kötsz: melyik ér gyorsabban Budára egy esős kedden.',
        stance: 'hybrid',
        consequence:
          'Két héttel később a sáros emelkedőn te nyersz, a száraz rakparton a gép. A hírlapíró is megemlíti a neved, mindkét tábor jókat nevet rajtatok.',
        delta: { money: 35, guildReputation: 10, adaptability: 14 },
        journalNote: 'Mindkét világból tanultál — és még keresni is tudtál rajta.',
      },
    ],
  },
  {
    id: 'scene-3-academy',
    turnNumber: 3,
    year: 1907,
    monthLabel: 'Szeptember 19.',
    location: 'Erzsébet körút, hirdetőoszlop',
    title: 'A gyanús plakát',
    narrative: [
      'A lámpavasra frissen ragasztott, szecessziós betűkkel nyomtatott plakát virít: „Félsz, hogy elveszi a munkádat az automobil? Automobil Akadémia — 6 hetes tanfolyam, előképzettség nélkül! Kiemelkedő kereset!”',
      'Két utcával arrébb a régi kerékgyártó mester épp kedvezményes abroncsot kínál azoknak, akik előre fizetnek egy egész évre.',
    ],
    choices: [
      {
        id: 'c3-enroll',
        label: 'Befizeted a 45 koronás tanfolyamot az Automobil Akadémián.',
        stance: 'adapt',
        consequence:
          'Két hét után még szájhúzás a céhben, de a hatodik hét végén hivatalos jogosítvány lapul a zakód belső zsebében. Két nap alatt többet ért a kezed, mint egész nyáron.',
        delta: { money: -45, guildReputation: -18, adaptability: 30 },
        journalNote: 'Megszerezted az automobilvezetői bizonyítványt.',
        flag: 'has_license',
      },
      {
        id: 'c3-wheelwright',
        label: 'Támogatod a kerékgyártót, és lefoglalod a jövő évi abroncsokat.',
        stance: 'resist',
        consequence:
          'A szolidaritásért cserébe ősi barátságot és egy új rézcsengőt kapsz a bakra. Ha sokáig maradnak a lovak, olcsóbb lesz a karbantartásod.',
        delta: { money: -30, guildReputation: 20, adaptability: -6 },
        journalNote: 'Minden koronádat a régi szakmába fektetted.',
      },
      {
        id: 'c3-evening',
        label: 'Nappal hajtasz, este viszont ingyen besegítesz a szomszéd szerelőnek.',
        stance: 'hybrid',
        consequence:
          'Kimerítő hónap, de nem költesz vagyonokat. Megtanulod a gyertyatisztítást és a váltó alapjait úgy, hogy közben Pej abrakjára is bőven jut.',
        delta: { money: 15, guildReputation: -5, adaptability: 20 },
        journalNote: 'Két világ közt egyensúlyozva szereztél gépészeti rutint.',
      },
    ],
  },
  {
    id: 'scene-4-ford',
    turnNumber: 4,
    year: 1909,
    monthLabel: 'Október 3.',
    location: 'Ferenciek tere, újságosbódé',
    title: 'A híres amerikai ötlet',
    narrative: [
      'A kávéházi lapok egy bizonyos Henry Fordról cikkeznek, aki olyan automobilt akar gyártani, amelyet egy egyszerű munkásember is megengedhet magának. Molnár Géza a tér közepén röhög: „Persze, majd minden ház mellé külön garázst építenek, és minden utcasarkon benzint árulnak!”',
      'Közben egy jómódú pesti szállodaigazgató odalép hozzád egy ajánlattal.',
    ],
    choices: [
      {
        id: 'c4-laugh',
        label: 'Jót nevetsz a cikken, és inkább díszesebb hintót bérelsz a turistáknak.',
        stance: 'resist',
        consequence:
          'A külföldi vendégek imádják a nosztalgikus hintót és a vörös bársonyülést! Rövid távon szép bevétel csurran-cseppen — bár a mindennapi fuvarokat mások viszik el.',
        delta: { money: 45, guildReputation: 15, adaptability: -5 },
        journalNote: 'Rájöttél, hogy a turisták fizetnek a romantikáért.',
        flag: 'luxury_carriage',
      },
      {
        id: 'c4-hotel-auto',
        label: 'Rábólintasz a szállodaigazgató ötletére: vezeted a hotel új vendégszállító automobilját.',
        stance: 'adapt',
        consequence:
          'Fix fizetés, vasárnapi pihenő és száraz fedél az eső ellen! A titkos csoportban néhányan azonnal kiközösítenek, de a pénztárcád évek óta nem volt ilyen vastag.',
        delta: { money: 75, guildReputation: -22, adaptability: 20 },
        journalNote: 'Stabil szállodai sofőri állást kaptál.',
        flag: 'hotel_driver',
      },
      {
        id: 'c4-combo',
        label: 'Javasolsz a hotelnek egy „nosztalgia + gép” csomagot: vonatról autóval, városnézésre fogattal.',
        stance: 'hybrid',
        consequence:
          'A szállodaigazgató el van ragadtatva! Megmarad Pej is, és egy fiatal szerelőt is felvehetsz magad mellé. Új műfajt teremtettél a pesti utcán.',
        delta: { money: 60, guildReputation: 12, adaptability: 18 },
        journalNote: 'Összekötötted a hagyományt a gyorsasággal.',
        flag: 'hybrid_pioneer',
      },
    ],
  },
  {
    id: 'scene-5-admin',
    turnNumber: 5,
    year: 1912,
    monthLabel: 'November 12.',
    location: 'A titkos csoport gyűlése, Józsefváros',
    title: 'Utolsó nagy döntés',
    narrative: [
      'Az esős novemberi estén a csoportadminisztrátor beszédet tart: „Ne féljetek! A jó fogathajtóra mindig szükség lesz! Az automobil csak egy eszköz, és mindig kell ember, aki irányítja!”',
      'Az ajtóban ott áll a fiad is, és halkan megkérdezi: „Édesapa, én minek tanuljak? Fogathajtónak vagy gépésznek?” Minden szempár rád szegeződik.',
    ],
    choices: [
      {
        id: 'c5-tradition',
        label: '„Fiam, a ló mindig megbízhatóbb lesz. Hajtsd tovább a fogatunkat büszkén!”',
        stance: 'resist',
        consequence:
          'A teremben kitör az ováció. A céh örökös tiszteletbeli taggá választ. Húsz év múlva viszont már főleg esküvőkön és parádékon lesz igazán kereslet a mesterségedre.',
        delta: { money: 10, guildReputation: 25, adaptability: -12 },
        journalNote: 'Büszkén továbbadtad a régi szakma lángját.',
      },
      {
        id: 'c5-engineer',
        label: '„Tanulj gépészetet, fiam — de soha ne felejtsd el, hogyan kell bánni az utasokkal.”',
        stance: 'adapt',
        consequence:
          'Néma csend támad a kocsmában, majd ketten is halkan bólintanak a hátsó asztalnál. A fiad mosolyogva szorongatja a kezed: az egyik lába már a jövőben áll.',
        delta: { money: 30, guildReputation: -12, adaptability: 25 },
        journalNote: 'A jövő szakmájára bíztad a fiadat, emberi tartással.',
      },
      {
        id: 'c5-own-fleet',
        label: '„Nyissunk együtt műhelyt, ahol autót szerelünk ÉS ünnepi hintót is bérelhetnek!”',
        stance: 'hybrid',
        consequence:
          'Még az adminisztrátor is elgondolkodik egy pillanatra. Meglepő módon a kerékgyártó fia elsőként jelentkezik inasnak — a múlt és a jövő ugyanazon az udvaron kap helyet.',
        delta: { money: 55, guildReputation: 8, adaptability: 22 },
        journalNote: 'Megszületett Budapest egyik legelső vegyes járműudvara.',
        flag: 'founded_workshop',
      },
    ],
  },
];

export const GAME_ENDINGS: Record<string, GameEnding> = {
  'ending-fleet': {
    id: 'ending-fleet',
    title: 'A pesti mobilitás úttörője',
    yearLabel: '1925 · Budapest',
    summary:
      'Hat bérkocsid helyett ma tizenkét bérautomobilod és egy jól menő szerelőműhelyed működik a Nagykörúton.',
    epilogue:
      'A régi csoportban még 1910-ben törölték a hozzászólásaidat, de ma minden második pesti polgár a te kocsijaiddal siet a Keleti pályaudvarra. Pej békés öregkort kapott egy gödöllői tanyán.',
    moral:
      'Nem azért sikerült, mert minden mai gépet tökéletesnek láttál — hanem mert idejében megértetted, hogy húsz év múlva mire lesz képes.',
  },
  'ending-hybrid': {
    id: 'ending-hybrid',
    title: 'A két korszak hídembere',
    yearLabel: '1925 · Andrássy út',
    summary:
      'A „Kovács és Fia” udvarban békésen megfér egymás mellett az autójavító műhely és a díszhintó-kölcsönző.',
    epilogue:
      'Hétköznap az autók termelik a biztos jövedelmet, hétvégén pedig a menyasszonyok és a külföldi vendégek fizetnek szép összeget a hagyományos pesti fogatokért. Mindkét világból a legjobbat tartottad meg.',
    moral:
      'Az alkalmazkodás nem a múlt megtagadása, hanem annak eldöntése, miből lesz mindennapi munka és miből maradandó élmény.',
  },
  'ending-legend': {
    id: 'ending-legend',
    title: 'A díjhajtók élő legendája',
    yearLabel: '1925 · Városliget',
    summary:
      'A napi fuvarokat elvitték az automobilok, de az elegáns főúri parádék és filmforgatások nélküled elképzelhetetlenek.',
    epilogue:
      'A nevedet tisztelettel emlegetik a céhben, és a fiatalabbak gyakran jönnek hozzád tanácsért a lovak tartásáról. Kevesebb a munkád, mint régen, de az értéke magasabbra szökött.',
    moral:
      'A mesterség valóban túlélheti a technológiai fordulatot — de szűkebb, különlegesebb szerepkörben, mint korábban.',
  },
  'ending-tavern': {
    id: 'ending-tavern',
    title: 'A kocsma örök krónikása',
    yearLabel: '1925 · Józsefváros',
    summary:
      'A fogatodat már eladtad, a benzinkút a régi istálló helyén áll, de még mindig te mondod a legjobb történeteket a sarokasztalnál.',
    epilogue:
      '„Én mondtam már 1907-ben, hogy nincs lelke!” — sóhajtasz, miközben az unokád megmutatja az új rádiókészülékét. Titkon azonban kíváncsi vagy rá, hogyan működik.',
    moral:
      'A szkepticizmus teljesen emberi — de amikor a jelenlegi korlátokat örök érvényű törvénynek hisszük, könnyen lemaradunk a kanyarban.',
  },
};
