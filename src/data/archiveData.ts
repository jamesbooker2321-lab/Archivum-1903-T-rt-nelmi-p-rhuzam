import type {
  ArchivePoll,
  ArchivePost,
  HorizonMilestone,
  ParallelRow,
  SponsoredAd,
} from '../types/archive';

export const HERO_IMAGES = {
  era1905: '/src/assets/images/hero_budapest_1905_1798628816805.jpg',
  era2026: '/src/assets/images/hero_ai_2026_1798628816851.jpg',
};

export const GROUP_META = {
  era1905: {
    title: 'Az automobil elveszi a fogathajtók munkáját?',
    privacy: 'Privát Facebook-csoport',
    memberCount: 14872,
    location: 'Osztrák–Magyar Monarchia',
    founded: 'Alapítva 1903. március 12.',
    introLead:
      'Sikerült megszereznem ennek a titkos zárt csoportnak a beszélgetését. Szerintem a történelem ismétli önmagát!',
    about:
      'A csoport azért jött létre, hogy a tisztességes munkából élő fuvarosok, kocsisok, konflishajtók, bérkocsisok, fogathajtók, lótenyésztők, patkolókovácsok és kerékgyártók közösen léphessenek fel az egyre terjedő automobilok jelentette veszélyekkel szemben. Osszuk meg tapasztalatainkat, és segítsük egymást ezekben a bizonytalan időkben!',
    rules: [
      'Az automobilok reklámozása tilos!',
      'A lovak képességeinek becsmérlése azonnali kizárással jár.',
      'Benzinkereskedők csak adminisztrátori engedéllyel posztolhatnak.',
      'A „tanulj meg automobilozni” jellegű hozzászólásokat töröljük.',
      'Politizálni csak a közlekedési rendeletekkel kapcsolatban szabad.',
    ],
  },
  era2026: {
    title: 'A mesterséges intelligencia elveszi a munkánkat?',
    privacy: 'Privát Facebook-csoport',
    memberCount: 148720,
    location: 'Kárpát-medence és globális hálózat',
    founded: 'Alapítva 2023. március 12.',
    introLead:
      'És akkor ugorjunk több mint 120 évet… A képzeletbeli csoport mai megfelelője könnyen lehetne pontosan ugyanez a beszélgetés.',
    about:
      'A csoport azért jött létre, hogy a tisztességes munkából élő szövegírók, grafikusok, programozók, fordítók, elemzők, ügyintézők és tanácsadók közösen léphessenek fel az egyre terjedő mesterséges intelligencia jelentette veszélyekkel szemben. Osszuk meg tapasztalatainkat, és segítsük egymást ezekben a bizonytalan időkben!',
    rules: [
      'Az AI-eszközök reklámozása tilos!',
      'Az emberi szakértelem képességeinek becsmérlése azonnali kizárással jár.',
      'GPU- és tokenkereskedők csak adminisztrátori engedéllyel posztolhatnak.',
      'A „tanulj meg promptolni” jellegű hozzászólásokat töröljük.',
      'Politizálni csak az AI-szabályozási rendeletekkel kapcsolatban szabad.',
    ],
  },
};

export const ARCHIVE_POSTS: ArchivePost[] = [
  {
    id: 'post-1905-kovacs',
    year: 1905,
    category: 'post',
    accessionCode: 'IRAT 1905/05-14',
    reactions: { angry: 342, like: 218, sad: 87 },
    commentCountBase: 146,
    mirrorHeadline: '„12 éve én viszem az ügyfelet — majd megnézzük, amikor hallucinál.”',
    mirrorNote:
      'Az elvesztett törzsügyfél miatti felháborodás és a „csak divathóbort, pár év és elmúlik” jóslat több mint 120 év elteltével szinte szóról szóra ugyanígy hangzik el szakmai fórumokon.',
    era1905: {
      author: 'Kovács József',
      role: 'bérkocsis',
      dateLabel: '1905. május 14.',
      location: 'Budapest',
      paragraphs: [
        'Ma elvesztettem egy 12 éve meglévő megrendelőmet. Azt mondta, hogy ezentúl automobillal fog járni, mert gyorsabb.',
        '12 ÉVE ÉN VISZEM MINDEN REGGEL!',
        'Kíváncsi leszek, amikor az a szerkezet télen nem indul el, akkor kihez fog majd könyörögni.',
      ],
      image: '/src/assets/images/post_coachman_motorcar_1798628817322.jpg',
      imageAlt:
        '1905-ös budapesti bérkocsis a lova mellett állva szkeptikusan néz egy elhaladó automobilra',
      imageCaption: '1. ábra — Budapesti konflishajtó és az első bérautomobilok egyike, 1905 tavasza.',
      comments: [
        {
          id: 'c-1905-1',
          author: 'Nagy István',
          role: 'fuvaros',
          text: 'Nyugalom, Jóska! Ez csak egy divathóbort. Két-három év, és mindenki visszatér a lovakhoz.',
        },
        {
          id: 'c-1905-2',
          author: 'Szabó Ferenc',
          role: 'patkolókovács',
          text: 'Pontosan! Az én nagyapám is ebből élt, az apám is, én is, és a fiam is ebből fog!',
        },
        {
          id: 'c-1905-3',
          author: 'Varga Béla',
          role: 'istállótulajdonos',
          text: 'Azt azért megnézném, hogy az automobil hogyan talál haza magától, amikor a gazdája részegen alszik a bakon.',
        },
        {
          id: 'c-1905-4',
          author: 'Tóth Lajos',
          role: 'automobilvezető',
          text: 'Én tavaly átképeztem magam. Most háromszor annyit keresek.',
        },
        {
          id: 'c-1905-5',
          author: 'Adminisztrátor',
          text: 'Tóth Lajos eltávolítva a csoportból.',
          isAdminAction: true,
        },
      ],
    },
    era2026: {
      author: 'Kovács József',
      role: 'szabadúszó tanácsadó',
      dateLabel: '2026. május 14.',
      location: 'Budapest',
      paragraphs: [
        'Ma elvesztettem egy 12 éve meglévő megrendelőmet. Azt mondta, hogy ezentúl AI-val fogja megoldani az első körös munkákat, mert gyorsabb.',
        '12 ÉVE ÉN CSINÁLOM NEKIK MINDEN HÉTEN!',
        'Kíváncsi leszek, amikor az a modell éles helyzetben összevissza hallucinál, akkor kihez fog majd könyörögni.',
      ],
      image: '/src/assets/images/post_coachman_motorcar_1798628817322.jpg',
      imageAlt:
        'Történelmi párhuzam: bérkocsis és korai automobil 1905-ös budapesti utcán',
      imageCaption: '1. ábra — Több mint 120 évvel ezelőtt ugyanezt a pillanatot már lefényképezték.',
      comments: [
        {
          id: 'c-2026-1',
          author: 'Nagy István',
          role: 'projektmenedzser',
          text: 'Nyugalom, Jóska! Ez csak egy hype-hullám. Két-három év, és mindenki visszatér a rendes szakemberekhez.',
        },
        {
          id: 'c-2026-2',
          author: 'Szabó Ferenc',
          role: 'senior szakértő',
          text: 'Pontosan! Az én mentorom is ebből élt, én is ebből élek, és húsz év múlva is ugyanerre lesz igény!',
        },
        {
          id: 'c-2026-3',
          author: 'Varga Béla',
          role: 'ügynökségi partner',
          text: 'Azt azért megnézném, hogy az AI hogyan kéri bocsánatra a dühös ügyfelet péntek este hatkor.',
        },
        {
          id: 'c-2026-4',
          author: 'Tóth Lajos',
          role: 'AI-rendszermérnök',
          text: 'Én tavaly átképeztem magam. Most háromszor annyit számlázok.',
        },
        {
          id: 'c-2026-5',
          author: 'Adminisztrátor',
          text: 'Tóth Lajos eltávolítva a csoportból.',
          isAdminAction: true,
        },
      ],
    },
  },
  {
    id: 'post-1906-almassy',
    year: 1906,
    category: 'post',
    accessionCode: 'IRAT 1906/02-08',
    reactions: { love: 1200, like: 876 },
    commentCountBase: 94,
    mirrorHeadline: '„Egy automobilnak nincs lelke” ↔ „Az AI-nak nincs valódi kreativitása.”',
    mirrorNote:
      'A technológiai áttörésekre az egyik legmaradandóbb emberi válasz az érzelmi és lelki egyediség hangsúlyozása — még akkor is, ha a piac végül mást mér.',
    era1905: {
      author: 'Gróf Almássy Károly',
      role: 'hintótulajdonos',
      dateLabel: '1906. február 8.',
      headline: 'Unpopular opinion.',
      paragraphs: [
        'Az automobil soha nem fogja tudni helyettesíteni azt az érzelmi kapcsolatot, amely egy ember és a lova között kialakul.',
        'Egy automobilnak nincs lelke.',
      ],
      comments: [
        {
          id: 'c-1906-1',
          author: 'Kiss Antal',
          text: 'Megkérdeztem az automobil tulajdonosát, hogy szereti-e őt a járműve. Csak nézett rám. Ennyit erről.',
        },
      ],
    },
    era2026: {
      author: 'Almássy Károly',
      role: 'kreatív igazgató',
      dateLabel: '2026. február 8.',
      headline: 'Népszerűtlen vélemény.',
      paragraphs: [
        'A mesterséges intelligencia soha nem fogja tudni helyettesíteni azt a belső megélést és ízlést, amelyből az emberi alkotás születik.',
        'Egy nyelvi modellnek nincs lelke.',
      ],
      comments: [
        {
          id: 'c-2026-1',
          author: 'Kiss Antal',
          text: 'Megkérdeztem a chatbotot, hogy mit érzett írás közben. Csak generált egy udvarias bekezdést. Ennyit erről.',
        },
      ],
    },
  },
  {
    id: 'post-1907-balogh',
    year: 1907,
    category: 'post',
    accessionCode: 'IRAT 1907/06-21',
    reactions: { like: 3400, love: 947 },
    commentCountBase: 284,
    mirrorHeadline: '10 ok, amiért az automobil (vagy az AI) „soha nem fog elterjedni”.',
    mirrorNote:
      'Balogh Mihály listájának majdnem minden pontja az 1907-es pillanatképet vetítette ki örökre — és kapudrogként a mérnöki érvet a tapasztalat hiányával utasította el.',
    era1905: {
      author: 'Balogh Mihály',
      role: '32 éve fogathajtó',
      dateLabel: '1907. június 21.',
      headline: 'Az automobil 10 okból sem fog elterjedni!',
      paragraphs: [],
      numberedList: [
        'Túl drága.',
        'Nincs elegendő benzinkút.',
        'Nincsenek megfelelő utak.',
        'Állandóan meghibásodik.',
        'Büdös és hangos.',
        'Veszélyes a gyalogosokra.',
        'Nem képes önállóan táplálkozni.',
        'Nem képes szaporodni.',
        'Külön szakember kell a javításához.',
        'Az emberek alapvetően szeretnek lovagolni.',
      ],
      closingLine: 'Aki szerint tévedek, az írja meg kommentben!',
      shares: 1800,
      comments: [
        {
          id: 'c-1907-1',
          author: 'Farkas Jenő',
          role: 'gépészmérnök',
          text: 'A felsorolt problémák jelentős része műszakilag megoldható.',
        },
        {
          id: 'c-1907-2',
          author: 'Balogh Mihály',
          role: 'szerző',
          text: 'Hány éve hajtasz fogat, Jenő?',
          isAuthorReply: true,
        },
        {
          id: 'c-1907-3',
          author: 'Farkas Jenő',
          role: 'gépészmérnök',
          text: 'Soha nem hajtottam.',
        },
        {
          id: 'c-1907-4',
          author: 'Balogh Mihály',
          role: 'szerző',
          text: 'Akkor szerintem ezt megbeszéltük.',
          isAuthorReply: true,
        },
      ],
    },
    era2026: {
      author: 'Balogh Mihály',
      role: '32 éve a szakmában',
      dateLabel: '2026. június 21.',
      headline: 'Az AI 10 okból sem fog elterjedni a munkában!',
      paragraphs: [],
      numberedList: [
        'Túl drága az infrastruktúrája és az energiaigénye.',
        'Nincs elég számítási kapacitás.',
        'Nincsenek rendezett vállalati adatok.',
        'Állandóan hallucinál és téved.',
        'Zavaros és művi a stílusa.',
        'Veszélyes a társadalomra és a szerzői jogokra.',
        'Nem képes valódi világképet alkotni.',
        'Nem képes önálló felelősséget vállalni.',
        'Külön szakember kell az üzemeltetéséhez és ellenőrzéséhez.',
        'Az emberek alapvetően emberekkel szeretnek együtt dolgozni.',
      ],
      closingLine: 'Aki szerint tévedek, az írja meg kommentben!',
      shares: 1800,
      comments: [
        {
          id: 'c-2026-1',
          author: 'Farkas Jenő',
          role: 'gépi tanulási kutató',
          text: 'A felsorolt korlátok jelentős része skálázással és mérnöki munkával áthidalható.',
        },
        {
          id: 'c-2026-2',
          author: 'Balogh Mihály',
          role: 'szerző',
          text: 'Hány évet dolgoztál éles ügyfélprojektben, Jenő?',
          isAuthorReply: true,
        },
        {
          id: 'c-2026-3',
          author: 'Farkas Jenő',
          role: 'gépi tanulási kutató',
          text: 'Soha nem dolgoztam azon a területen.',
        },
        {
          id: 'c-2026-4',
          author: 'Balogh Mihály',
          role: 'szerző',
          text: 'Akkor szerintem ezt megbeszéltük.',
          isAuthorReply: true,
        },
      ],
    },
  },
  {
    id: 'post-1909-molnar',
    year: 1909,
    category: 'post',
    accessionCode: 'IRAT 1909/09-17',
    reactions: { laugh: 4700, like: 1100 },
    commentCountBase: 192,
    mirrorHeadline: '„Minden ház mellé garázs?!” ↔ „Mindenkinek saját AI-ügynöke?!”',
    mirrorNote:
      'Ami egy adott pillanatban abszurd viccnek hangzik (aszfaltozott ország, garázs minden ház mellett, benzinkút minden sarkon), gyakran épp a következő két évtized alapinfrastruktúrájává válik.',
    era1905: {
      author: 'Molnár Géza',
      role: 'kerékgyártó',
      dateLabel: '1909. szeptember 17.',
      paragraphs: [
        'Most olvastam, hogy Amerikában valami Ford nevű ember olyan automobilt akar gyártani, amit az egyszerű munkásember is megengedhet magának.',
        'Ezek tényleg azt hiszik, hogy minden családnak saját automobilja lesz?',
      ],
      comments: [
        {
          id: 'c-1909-1',
          author: 'Papp Dezső',
          text: 'Persze, aztán majd minden ház mellé külön épületet építenek, amiben az automobilt tartják.',
        },
        {
          id: 'c-1909-2',
          author: 'Lakatos Imre',
          text: 'Meg majd az egész országot leburkolják, hogy tudjanak rajta közlekedni.',
        },
        {
          id: 'c-1909-3',
          author: 'Boros János',
          text: 'És majd minden utcasarkon benzint árulnak.',
        },
      ],
    },
    era2026: {
      author: 'Molnár Géza',
      role: 'szoftverarchitekt',
      dateLabel: '2026. szeptember 17.',
      paragraphs: [
        'Most olvastam, hogy Amerikában egy startup olyan személyes AI-ügynököt ígér, amit minden háztartás megengedhet magának.',
        'Ezek tényleg azt hiszik, hogy mindenkinek saját digitális asszisztens-csapata lesz?',
      ],
      comments: [
        {
          id: 'c-2026-1',
          author: 'Papp Dezső',
          text: 'Persze, aztán majd minden nappaliba külön szerverszekrényt építenek neki.',
        },
        {
          id: 'c-2026-2',
          author: 'Lakatos Imre',
          text: 'Meg majd az egész hálózatot újrahúzzák, hogy bírja a forgalmat.',
        },
        {
          id: 'c-2026-3',
          author: 'Boros János',
          text: 'És majd minden előfizetés mellé járni fog ingyen.',
        },
      ],
    },
  },
  {
    id: 'post-1910-anon',
    year: 1910,
    category: 'post',
    accessionCode: 'IRAT 1910/04-11',
    isAnonymous: true,
    reactions: { angry: 487, sad: 214, like: 32 },
    commentCountBase: 63,
    mirrorHeadline: 'A névtelen vallomás: „3 órás munka 45 perc alatt.”',
    mirrorNote:
      'Az első valódi sebesség- és kényelemélmény gyakran nem lelkesedést, hanem félelmet vált ki a közösségben — és csendes elzárkózáshoz vezet.',
    era1905: {
      author: 'Névtelen résztvevő',
      dateLabel: '1910. április 11.',
      paragraphs: [
        'Sziasztok!',
        'Ne kövezzetek meg, de tegnap kipróbáltam egy automobilt.',
        'Ami eddig háromórás fuvar volt, azt 45 perc alatt megtettem. Nem kellett pihentetnem, megetetnem, megitatnom.',
        'Kicsit megijedtem attól, hogy mi lesz velünk.',
        'Van itt olyan, aki már elkezdett gépészetet tanulni?',
      ],
      commentsLockedReason:
        'Adminisztrátor: A hozzászólási lehetőséget kikapcsoltuk, mert a beszélgetés kulturálatlan irányba ment el.',
      comments: [
        {
          id: 'c-1910-1',
          author: 'Kerekes József',
          text: 'Pont az ilyen emberek miatt fog megszűnni a szakmánk!',
        },
        {
          id: 'c-1910-2',
          author: 'Barta László',
          text: 'Ha senki nem használná, nem lenne probléma.',
        },
      ],
    },
    era2026: {
      author: 'Névtelen résztvevő',
      dateLabel: '2026. április 11.',
      paragraphs: [
        'Sziasztok!',
        'Ne kövezzetek meg, de tegnap kipróbáltam egy új AI-munkafolyamatot.',
        'Ami eddig háromórás munka volt, azt 45 perc alatt összeraktam. Nem fáradt el, nem kért kávészünetet.',
        'Kicsit megijedtem attól, hogy mi lesz velünk.',
        'Van itt olyan, aki már elkezdett automatizálást tanulni?',
      ],
      commentsLockedReason:
        'Adminisztrátor: A hozzászólási lehetőséget kikapcsoltuk, mert a beszélgetés kulturálatlan irányba ment el.',
      comments: [
        {
          id: 'c-2026-1',
          author: 'Kerekes József',
          text: 'Pont az ilyen emberek miatt értéktelenedik el a szakmánk!',
        },
        {
          id: 'c-2026-2',
          author: 'Barta László',
          text: 'Ha senki nem használná, nem lenne probléma.',
        },
      ],
    },
  },
  {
    id: 'post-1912-admin',
    year: 1912,
    category: 'pinned',
    accessionCode: 'IRAT 1912/11-06',
    isPinned: true,
    reactions: { love: 5600, like: 3200 },
    commentCountBase: 418,
    mirrorHeadline: '„Csak egy eszköz. Mindig szükség lesz az emberre, aki irányítja.”',
    mirrorNote:
      'A nyugtató konszenzusmondat szóról szóra öröklődik minden technológiai forradalomnál — a valódi kérdés az, hogy mennyien és milyen szerepben maradnak az irányítók között.',
    era1905: {
      author: 'Csoportadminisztrátor',
      role: 'Kiemelt bejegyzés',
      dateLabel: '1912. november 6.',
      headline: 'Kedves Csoporttagok!',
      paragraphs: [
        'Egyre többen kérdezitek, hogy érdemes-e a gyermeketeket még fogathajtónak taníttatni.',
        'A válaszom egyértelműen IGEN!',
        'A jó szakemberre mindig szükség lesz.',
        'Az automobil legfeljebb az egyszerűbb, ismétlődő fuvarokat fogja átvenni. A komolyabb, nagy szakértelmet, helyismeretet és emberi döntést igénylő feladatokat továbbra is kizárólag tapasztalt fogathajtók tudják majd ellátni.',
        'Az automobil csak egy eszköz. Mindig szükség lesz az emberre, aki irányítja.',
      ],
      comments: [],
    },
    era2026: {
      author: 'Csoportadminisztrátor',
      role: 'Kiemelt bejegyzés',
      dateLabel: '2026. november 6.',
      headline: 'Kedves Csoporttagok!',
      paragraphs: [
        'Egyre többen kérdezitek, hogy érdemes-e a gyermeketeket még erre a szakmára taníttatni.',
        'A válaszom egyértelműen IGEN!',
        'A jó szakemberre mindig szükség lesz.',
        'Az AI legfeljebb a monoton, ismétlődő feladatokat fogja átvenni. A komolyabb, nagy szakértelmet, kontextusismeretet és emberi döntést igénylő feladatokat továbbra is kizárólag tapasztalt szakemberek tudják majd ellátni.',
        'Az AI csak egy eszköz. Mindig szükség lesz az emberre, aki irányítja.',
      ],
      comments: [],
    },
  },
  {
    id: 'post-1911-lampagyujtogato',
    year: 1908,
    category: 'post',
    accessionCode: 'IRAT 1908/10-22',
    reactions: { laugh: 2150, like: 640, angry: 98 },
    commentCountBase: 112,
    mirrorHeadline: '„Újabb AI-generált poszt!” ↔ „Újabb levél, amit automobillal hoztak!”',
    mirrorNote:
      'A technológiai viták egyik legviccesebb pillanata, amikor a szkeptikus hozzászólók épp az új technológián keresztül üzenik meg, hogy a régi volt az igazi.',
    era1905: {
      author: 'Fodor Gábor',
      role: 'krónikás',
      dateLabel: '1908. október 22.',
      headline: 'Gondoltátok volna, mi történt a lámpagyújtogatókkal?',
      paragraphs: [
        'Tegnap este a körúton sétáltam, és feltűnt, hogy már sehol nem látom Ödön bácsit a hosszú rúddal.',
        'Valaki a gázlámpák helyére dróton érkező villanyt kötött — és senki nem alapított ellene Facebook-csoportot.',
      ],
      comments: [
        {
          id: 'c-lamp-1905-1',
          author: 'Práger Péter',
          role: 'postamester',
          text: 'Újabb gépelt körlevél! Látszik, hogy nem lúdtollal írtad.',
        },
        {
          id: 'c-lamp-1905-2',
          author: 'Székely Zoltán',
          text: 'Péter, neked meg automobillal hozták a reggeli újságot lovas kocsi helyett…',
        },
        {
          id: 'c-lamp-1905-3',
          author: 'Ujvári Ferenc',
          text: 'A villanyáram tette munkanélkülivé a lámpagyújtogatókat. És láss csodát, azóta is este világít az utca.',
        },
        {
          id: 'c-lamp-1905-4',
          author: 'Nagy Tibor',
          text: 'Mondjuk ahogy végigolvastam, kedvem támadt gyertyát venni villanykörte helyett.',
        },
      ],
    },
    era2026: {
      author: 'Fodor Gábor',
      role: 'tartalomkészítő',
      dateLabel: '2026. december 30.',
      headline: 'Készül a lámpagyújtogatós verzió is!',
      paragraphs: [
        'Szóltak kommentben, hogy az elektromos áram munkanélkülivé tette a lámpagyújtogatókat — pedig azt hittem, az autó volt a csúcs!',
        'Közben pedig érkezett a kedvenc visszajelzésem: „Újabb AI-generált poszt!”',
        'Igen, valóban — pont ebben a csoportban, egy algoritmus által kiszolgált idővonalon olvasva.',
      ],
      comments: [
        {
          id: 'c-lamp-2026-1',
          author: 'Práger Péter',
          text: 'Újabb AI-generált poszt.',
        },
        {
          id: 'c-lamp-2026-2',
          author: 'Székely Zoltán',
          text: 'Újabb levél, amit automobillal hoztak lovas kocsi helyett…',
        },
        {
          id: 'c-lamp-2026-3',
          author: 'Ábel István',
          text: 'Luddisták! A tűztől az atomenergiáig minden újdonságtól megijedtünk, aztán megtanultuk használni — és jöhet a következő, amitől megint félhetünk.',
        },
        {
          id: 'c-lamp-2026-4',
          author: 'Nagy Tibor',
          text: 'Mondjuk ahogy végigolvastam, kedvem támadt lovat venni kocsi helyett.',
        },
      ],
    },
  },
  {
    id: 'post-1911-lo-vs-hajto',
    year: 1911,
    category: 'post',
    accessionCode: 'IRAT 1911/03-19',
    reactions: { angry: 620, like: 890, sad: 315 },
    commentCountBase: 178,
    mirrorHeadline: '„Nem a lovat cserélik le, hanem a hajtót — és ma mind hajtók vagyunk.”',
    mirrorNote:
      'Ez a legfontosabb ellenérv a teljes vitában: a lépték és a tempó kérdése. Attól még, hogy a félelmek egy része túlzás, a valódi átrendeződés mérete nagyon is jogos vita.',
    era1905: {
      author: 'Németh Előd',
      role: 'fuvarszervező',
      dateLabel: '1911. március 19.',
      headline: 'Egy kényelmetlen különbség',
      paragraphs: [
        'Bár tetszik a párhuzam, tegyük hozzá őszintén: nálunk most hét fogathajtóból négy-öt ember munkáját elvinné két teherautomobil.',
        'És a vállalatvezető kénytelen lesz bevezetni őket — különben a konkurencia elviszi az összes megrendelést.',
      ],
      comments: [
        {
          id: 'c-lvh-1905-1',
          author: 'Székely Zoltán',
          text: 'De az automobilt is kezeli valaki, mint régen a bakot. Csak kevesebb ember kell hozzá.',
        },
        {
          id: 'c-lvh-1905-2',
          author: 'Kovács Sándor',
          text: 'A különbség annyi, hogy a fogatok még évtizedekig megmaradtak vidéken — itt viszont sokkal gyorsabb a sebesség.',
        },
        {
          id: 'c-lvh-1905-3',
          author: 'Szabó Dávid',
          text: 'Ne felejtsd el említeni a 20+ éves kocsihajtói tapasztalatot! Aki 2–3 éve autóval jár, az nem ér semmit.',
        },
      ],
    },
    era2026: {
      author: 'Németh Előd',
      role: 'csapatvezető',
      dateLabel: '2026. december 30.',
      headline: 'Itt nem a lovat cserélik le, hanem a hajtót.',
      paragraphs: [
        'Nagy különbség: 1905-ben egy szűk szakma cserélődött le, és a fogatok vidéken még a hetvenes évekig túléltek.',
        'Nálunk viszont, ha ráfeküdne a cég a mostani technológiára, a hétből négy–öt ember munkáját már ma ki tudná váltani. És kénytelen is lesz ráfeküdni, különben elfogynak a megrendelések.',
      ],
      comments: [
        {
          id: 'c-lvh-2026-1',
          author: 'Faludi Zoltán',
          text: 'Ez nem telefonos csevegőbot, amit 20 dollárért veszel… Adj két évet, és nem lesz kedved humorizálni ezen.',
        },
        {
          id: 'c-lvh-2026-2',
          author: 'Székely Zoltán',
          text: 'Egy fenét. Az AI-t is kezeli valaki, mint anno az autót. Csak gyorsabban ment és több fogatot is kiváltott egy gép.',
        },
        {
          id: 'c-lvh-2026-3',
          author: 'Soukup Lajos',
          text: 'Egy gramm só jobbá teszi az ebédet. Egy kiló só halálos méreg. Az AI-jal nem néhány munkahely megszűnése a gond, hanem ha értéktelenné teszi a tanulást.',
        },
        {
          id: 'c-lvh-2026-4',
          author: 'Szabó Dávid',
          text: 'Ne felejtsd el említeni a több mint 20 éves tapasztalatot: akik 2–3 éve kísérleteznek új eszközökkel, azok nyilván nem értenek semmihez.',
        },
      ],
    },
  },
  {
    id: 'post-1911-robot-so',
    year: 1911,
    category: 'post',
    accessionCode: 'IRAT 1911/09-04',
    reactions: { laugh: 3820, angry: 410, sad: 280 },
    commentCountBase: 239,
    mirrorHeadline: '„Pár hét és a robot már csempéz, glettel, fugáz — jön a digitális ultrakommunizmus!”',
    mirrorNote:
      'Minden technológiai hullámban megszületik a mindent elsöprő világvége-vízió. Néha vicces túlzás, néha valódi szorongás szól belőle — legtöbbször a kettő egyszerre.',
    era1905: {
      author: 'Técsi Bernát',
      role: 'kőművesmester',
      dateLabel: '1911. szeptember 4.',
      headline: 'Ne higgyétek, hogy csak a kocsisokról szól!',
      paragraphs: [
        'Amerikában állítólag már téglarakó gépet tesztelnek! A gép behordja a maltert, kivasalja a falat, lemeszeli a mennyezetet, két hét múlva pedig még gázlámpát is szerel.',
        'A végén az egész városban két mérnök marad, aki a téglarakó gép szerelő gépét javítja — a többiek meg személyi cédulával sorban állnak a pék előtt!',
      ],
      comments: [
        {
          id: 'c-rob-1905-1',
          author: 'Ambrus László',
          text: 'Vonat, autó, léghajó — mindig ugyanez. Az emberek nagy része szkeptikus (ami nem rossz), aztán mikor mindenki használja: „hű, hát én is, mi van?”',
        },
        {
          id: 'c-rob-1905-2',
          author: 'Adminisztrátor',
          text: 'Kérjük, csak a közlekedési rendeletekkel kapcsolatban politizáljatok! (5. csoportszabály.)',
          isAdminAction: true,
        },
      ],
    },
    era2026: {
      author: 'Técsi Bernát',
      role: 'kommentelő',
      dateLabel: '2026. december 30.',
      headline: 'Nem 30 ezer fogathajtó, hanem 2 milliárd ember!',
      paragraphs: [
        'Semmi köze nincs a jelenlegi AI-apokalipszishez! Amerikában már lakásfelújító robotokat tesztelnek: a ház elé lepakolt csempét behordja, előkészíti a felületet, leburkolja a fürdőszobát, fugáz, glettel, csiszol, fest.',
        'Pár hét, és villanyt is szerel! Lesz pár tízezer ember, aki a robotszerelő robotot csinálja, aztán jön a digitális ultrakommunizmus.',
      ],
      comments: [
        {
          id: 'c-rob-2026-1',
          author: 'Ambrus László',
          text: 'Autó, vonat, repülőgép… Az emberek nagy része szkeptikus (ami nem rossz), aztán egyszer csak mindenki használja, mire szüksége van.',
        },
        {
          id: 'c-rob-2026-2',
          author: 'Futár Iván',
          text: 'A lovaknak csak az egyik testrésze maradt meg állandó használatban. Azt kapjuk rendszeresen — fizetésként, jogként, elismerésként.',
        },
        {
          id: 'c-rob-2026-3',
          author: 'Adminisztrátor',
          text: 'Kérjük, csak az AI-szabályozási rendeletekkel kapcsolatban politizáljatok! (5. csoportszabály.)',
          isAdminAction: true,
        },
      ],
    },
  },
];

export const ARCHIVE_POLL: ArchivePoll = {
  id: 'poll-1908-horvath',
  accessionCode: 'IRAT 1908/01-03',
  author1905: 'Horváth Sándor',
  date1905: '1908. január 3.',
  question1905: 'Szerintetek 1920-ban milyen járművek lesznek többségben Budapest utcáin?',
  closingNote1905: 'Horváth Sándor: A számok magukért beszélnek!',
  author2026: 'Horváth Sándor',
  date2026: '2026. január 3.',
  question2026: 'Szerintetek 2038-ban ki végzi a szellemi munka többségét a budapesti irodákban?',
  closingNote2026: 'Horváth Sándor: A számok magukért beszélnek!',
  mirrorHeadline: '„A számok magukért beszélnek!” — de mindig a jelenből szavazunk.',
  mirrorNote:
    'A csoport saját szavazásai megbízhatóan megerősítik a tagok korábbi világképét. Próbálj meg te is időutazóként szavazni!',
  options: [
    {
      id: 'opt-horses',
      label1905: 'Természetesen lovas kocsik',
      label2026: 'Természetesen hagyományos emberi csapatok',
      baseVotes: 6644,
    },
    {
      id: 'opt-improved',
      label1905: 'Továbbfejlesztett lovas kocsik',
      label2026: 'Emberi csapatok minimális szoftveres segítséggel',
      baseVotes: 1224,
    },
    {
      id: 'opt-coexist',
      label1905: 'A kettő békésen megfér egymás mellett',
      label2026: 'A kettő békésen megfér egymás mellett',
      baseVotes: 612,
    },
    {
      id: 'opt-auto',
      label1905: 'Automobilok',
      label2026: 'Többségében AI-rendszerek emberi felügyelettel',
      baseVotes: 262,
    },
  ],
};

export const SPONSORED_AD: SponsoredAd = {
  id: 'ad-academy',
  title1905: 'Félsz, hogy elveszi a munkádat az automobil?',
  subtitle1905: 'Tanulj meg automobilvezetőnek!',
  bullets1905: [
    'Mindössze 6 hetes képzés.',
    'Előképzettség nélkül.',
    'Gyakorlati oktatás.',
    'Kiemelkedő kereseti lehetőség.',
  ],
  org1905: 'Automobil Akadémia',
  tagline1905: 'A jövő szakmája már ma!',
  title2026: 'Félsz, hogy elveszi a munkádat az AI?',
  subtitle2026: 'Tanulj meg AI-t használni!',
  bullets2026: [
    'Mindössze 6 hetes képzés.',
    'Előképzettség nélkül.',
    'Gyakorlati oktatás.',
    'Kiemelkedő kereseti lehetőség.',
  ],
  org2026: 'Prompt Akadémia',
  tagline2026: 'A jövő szakmája már ma!',
  image: '/src/assets/images/ad_automobil_academy_1798628817995.jpg',
  imageAlt: '1912-es szecessziós nyomat egy elegáns korai automobilról budapesti utcán',
};

export const PARALLEL_ROWS: ParallelRow[] = [
  {
    id: 'par-1',
    left1905: 'Túl drága az automobil.',
    right2026: 'Túl drága az AI infrastruktúrája.',
    linkedPostId: 'post-1907-balogh',
    twentyYearsLater:
      'A tömeggyártás és a Ford T-modell egy évtized alatt a tizedére csökkentette az árat — ami luxusjátékként indult, középosztálybeli alapfelszerelés lett.',
    openQuestion2026:
      'Mennyivel lesz olcsóbb ugyanaz a számítási képesség tíz év múlva, és hogyan alakítja át a belépési küszöböt?',
  },
  {
    id: 'par-2',
    left1905: 'Állandóan meghibásodik.',
    right2026: 'Állandóan hallucinál.',
    linkedPostId: 'post-1905-kovacs',
    twentyYearsLater:
      'Az első generációs gyújtás, gumiabroncs és hűtés valóban megbízhatatlan volt — húsz év mérnöki iterációja azonban mindennapi rutinná tette az indítást.',
    openQuestion2026:
      'Ha a megbízhatóság egy nagyságrenddel javul, mely feladatok kerülnek át automatikusan az ellenőrzés alól?',
  },
  {
    id: 'par-3',
    left1905: 'Nincs lelke.',
    right2026: 'Nincs valódi kreativitása.',
    linkedPostId: 'post-1906-almassy',
    twentyYearsLater:
      'Az automobilnak tényleg nem lett lelke — mégis az lett a városi közlekedés alapja, miközben a lovaglás kedvelt szabadidősporttá alakult.',
    openQuestion2026:
      'Hol válik szét a praktikus teljesítmény iránti kereslet és az emberi jelenlét iránti valódi vágy?',
  },
  {
    id: 'par-4',
    left1905: 'Nem ismeri úgy az utakat, mint én.',
    right2026: 'Nem érti úgy a szakmámat, mint én.',
    linkedPostId: 'post-1912-admin',
    twentyYearsLater:
      'A helyismeret valóban értékes maradt egy darabig, amíg a térképek, táblák és később a navigáció mindenki számára hozzáférhetővé nem tették.',
    openQuestion2026:
      'Mennyi belső céges és szakmai tudás marad rejtett, ha a kontextus egyre könnyebben digitalizálható?',
  },
  {
    id: 'par-5',
    left1905: 'Nincs elég benzinkút.',
    right2026: 'Nincs elég számítási kapacitás.',
    linkedPostId: 'post-1909-molnar',
    twentyYearsLater:
      'Az infrastruktúra követte a keresletet: húsz év alatt kiépült az országos benzinkúthálózat és a burkolt útrendszer.',
    openQuestion2026:
      'Milyen ütemben bővül az energiatermelés és az adatközpont-kapacitás a következő húsz évben?',
  },
  {
    id: 'par-6',
    left1905: 'Csak az egyszerű fuvarokat veszi át.',
    right2026: 'Csak a monoton feladatokat veszi át.',
    linkedPostId: 'post-1912-admin',
    twentyYearsLater:
      'Először valóban a legegyszerűbb fuvarok és a teherhordás gépesítődtek, majd éppen ebből nőtt ki a teljesen új logisztika.',
    openQuestion2026:
      'Mi marad „nem monoton” húsz év múlva, amikor a mai összetett lépések is automatizálható rutinná válnak?',
  },
  {
    id: 'par-7',
    left1905: 'Egy jó fogathajtóra mindig szükség lesz.',
    right2026: 'Egy jó szakemberre mindig szükség lesz.',
    linkedPostId: 'post-1912-admin',
    twentyYearsLater:
      'A kiváló fogathajtók ma is léteznek — például díjhajtásban és turizmusban —, de már nem ők szállítják Budapest lakosságát reggelente.',
    openQuestion2026:
      'Megmarad-e a szakma tömeges megélhetésként, vagy szűk, prémium mesterséggé alakul?',
  },
  {
    id: 'par-8',
    left1905: 'Az automobil csak egy eszköz.',
    right2026: 'Az AI csak egy eszköz.',
    linkedPostId: 'post-1912-admin',
    twentyYearsLater:
      'Igaz volt — de egy olyan eszköz, amely nemcsak a sofőrt, hanem a városok térképét, a lakhatást és a szabadidőt is újrarajzolta.',
    openQuestion2026:
      'Ha egy eszköz önállóan is képes összetett lépéseket végrehajtani, miben változik meg az „irányítás” jelentése?',
  },
  {
    id: 'par-9',
    left1905: 'Tanulj meg automobilvezetőnek!',
    right2026: 'Tanulj meg AI-t használni!',
    linkedPostId: 'post-1905-kovacs',
    twentyYearsLater:
      'A jogosítvány valóban kulcskompetencia lett — de ma már nem különálló „automobilvezetői” szakmaként, hanem mindenki által használt alapvető készségként.',
    openQuestion2026:
      'Mik lesznek azok az alapvető készségek, amelyeket tíz év múlva mindenki ugyanilyen természetesen használ?',
  },
];

export const HORIZON_MILESTONES: HorizonMilestone[] = [
  {
    offsetYears: 0,
    year1905: 1905,
    title1905: 'A kételkedés pillanatképe',
    detail1905: 'Kevés autó, drága javítás, hiányzó utak — a lovas fogat tűnik az egyetlen ésszerű jövőnek.',
    year2026: 2026,
    title2026: 'A mai eszközök korlátai',
    detail2026: 'Változó megbízhatóság, magas költség, bizonytalan szabályozás — a legtöbben a mai állapotot vetítik ki.',
    capabilityRatio: 16,
  },
  {
    offsetYears: 5,
    year1905: 1910,
    title1905: 'Első valódi áttörések',
    detail1905: 'Az első bérkocsik és megfizethetőbb modellek feltűnése; egyre több szakember érzi a tempókülönbséget.',
    year2026: 2031,
    title2026: 'Munkafolyamatok átszervezése',
    detail2026: 'A korábban különálló segédeszközök beépülnek a mindennapi munkamenetekbe és szoftverekbe.',
    capabilityRatio: 38,
  },
  {
    offsetYears: 10,
    year1905: 1915,
    title1905: 'Infrastruktúra és tömegesedés',
    detail1905: 'Kiterjedt logisztika, több szerviz, átalakuló oktatás — a régi és az új világ egymás mellett feszül.',
    year2026: 2036,
    title2026: 'Infrastruktúra és új normák',
    detail2026: 'Kialakulnak az energiaellátási, adatkezelési és oktatási sztenderdek — más elvárásokkal a pályakezdők felé.',
    capabilityRatio: 64,
  },
  {
    offsetYears: 20,
    year1905: 1925,
    title1905: 'A húszéves fordulat',
    detail1905: 'A kérdés már nem az, hogy az automobil működik-e — hanem az, hogy milyen lett a város köré építve.',
    year2026: 2046,
    title2026: 'A húszéves látóhatár',
    detail2026: 'A jövőnket nem az határozza meg, mire képes ma a technológia, hanem az, mire lesz képes húsz év múlva.',
    capabilityRatio: 96,
  },
];

export interface CommentEchoItem {
  id: string;
  theme: string;
  quote: string;
  reflection: string;
}

export const REAL_COMMENT_ECHOES: CommentEchoItem[] = [
  {
    id: 'echo-scale',
    theme: 'Lépték és sebesség',
    quote:
      'Ott egyetlen csoport munkája ment átalakulásba évtizedek alatt, itt viszont egyszerre sok szakmát érint — sokkal gyorsabban.',
    reflection:
      'A legfontosabb szakmai ellenérv: a múltbeli párhuzam irányt mutathat, de nem garantálja ugyanazt a tempót.',
  },
  {
    id: 'echo-driver',
    theme: 'Ló vagy hajtó?',
    quote:
      'Itt nem a lovat cserélik motorra, hanem a hajtót — és ma mindannyian hajtók vagyunk valamilyen szinten.',
    reflection:
      'Az igazi dilemma: ha egy gép önállóan is végrehajt részfeladatokat, hány emberre marad szükség a bakon?',
  },
  {
    id: 'echo-salt',
    theme: 'A mérték kérdése',
    quote:
      'Egy gramm só jobbá teszi az ebédet. Egy kiló só halálos méreg.',
    reflection:
      'Amikor egy segédeszköz túl gyorsan túl sok feladatot vesz át, a tanulási pálya és a pályakezdők útja is megváltozik.',
  },
  {
    id: 'echo-lamplighter',
    theme: 'Történelmi láncolat',
    quote:
      'A lámpagyújtogatókat az elektromos áram tette munkanélkülivé.',
    reflection:
      'A tűztől a villanykörtéig és az autótól a repülőgépig minden technológia ugyanazt az emberi ívet járta be: félelem, megszokás, természetes használat.',
  },
  {
    id: 'echo-meta',
    theme: 'Önirónia a kommentszekcióban',
    quote:
      'Újabb AI-generált poszt! — Újabb levél, amit automobillal hoztak lovas kocsi helyett.',
    reflection:
      'A forma bírálata sokszor meglepően hasonló hangnemben történik az új technológiát használó felületen.',
  },
  {
    id: 'echo-horse',
    theme: 'Száraz humor a végére',
    quote:
      'Ahogy végigolvastam, kedvem támadt lovat venni kocsi helyett.',
    reflection:
      'Akárhogy is alakul a következő húsz év, egy kis budapesti önirónia mindig jól jön a nagy viták közben.',
  },
];

