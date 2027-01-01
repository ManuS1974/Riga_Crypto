import {
  DictionaryEntry,
  FooterPlate,
  LiteraryConceptEntry,
  LiteraryOpinion,
} from '../types';
import portraitImg from '../assets/images/ion_barbu_portrait_1798266358688.jpg';
import coverEnigelImg from '../assets/images/cover_enigel_reindeer_1798271482605.jpg';
import coverCryptoImg from '../assets/images/cover_crypto_glade_1798271482946.jpg';
import solarImg from '../assets/images/poetic_solar_wheel_1798266359061.jpg';
import forestImg from '../assets/images/poetic_forest_fountain_1798266359159.jpg';
import auroraImg from '../assets/images/poetic_polar_aurora_lamp_1798266358437.jpg';
import dualImg from '../assets/images/poetic_dual_worlds_1798266360728.jpg';
import prismImg from '../assets/images/poetic_geometry_prism_1798270471458.jpg';
import couplesImg from '../assets/images/titlul_three_couples_1798274113624.jpg';
import temaImg from '../assets/images/tema_duality_path_1798274112992.jpg';
import minstrelImg from '../assets/images/structura_frame_minstrel_1798274115080.jpg';
import sealsImg from '../assets/images/limbaj_ten_seals_sun_1798274115837.jpg';
import salonImg from '../assets/images/opinii_literary_salon_1798274114419.jpg';
import geometryImg from '../assets/images/eseu_quill_geometry_1798274114831.jpg';

export const COVER_PORTRAIT_SRC = portraitImg;
export const COVER_VISUAL_ENIGEL_SRC = coverEnigelImg;
export const COVER_VISUAL_CRYPTO_SRC = coverCryptoImg;

export const FOOTER_PLATES: Record<FooterPlate['id'], FooterPlate> = {
  solar: {
    id: 'solar',
    src: solarImg,
    alt: 'Ilustrație poetică reprezentând soarele ca un inel de aur deasupra fiordurilor nordice înghețate',
    caption: '„Iar soarele acuma sta / Svârlit în sus, ca un inel.”',
  },
  forest: {
    id: 'forest',
    src: forestImg,
    alt: 'Ilustrație botanică a poienii umbroase cu bureți de pădure lângă firul unui pârâu',
    caption: '„În pat de râu și-n humă unsă, / Împărățea peste bureți / Crai Crypto, inimă ascunsă.”',
  },
  aurora: {
    id: 'aurora',
    src: auroraImg,
    alt: 'Ilustrație poetică cu lămpi de gheață sub zăpezi polare și reni profilați spre discul solar',
    caption: '„La lămpi de gheață, supt zăpezi, / Tot polul meu un vis visează.”',
  },
  dual: {
    id: 'dual',
    src: dualImg,
    alt: 'Diptic artistic ce pune în contrast lumina cristalină polară și umbra pădurii cu ciuperci și măsălariță',
    caption: '„La soare, roata se mărește; / La umbră, numai carnea crește.”',
  },
  prism: {
    id: 'prism',
    src: prismImg,
    alt: 'Gravură simbolică cu prisme cristaline și raze solare reflectate în apă',
    caption: 'Poezia și geometria',
  },
  couples: {
    id: 'couples',
    src: couplesImg,
    alt: 'Triptic ilustrat prezentând trei cupluri literare: Tristan și Isolda, Romeo și Julieta, lapona Enigel și regele-ciupercă Crypto',
    caption: 'Tristan și Isolda · Romeo și Julieta · Enigel și Crypto',
  },
  tema: {
    id: 'tema',
    src: temaImg,
    alt: 'Ilustrație simbolică a hotarului dintre creasta polară luminată de soarele-inel și pădurea umedă cu ciuperci',
    caption: 'Două lumi incompatibile',
  },
  minstrel: {
    id: 'minstrel',
    src: minstrelImg,
    alt: 'Ilustrație cu menestrelul cântând încet la lăută în cămară, cu fereastra deschisă spre lumea poveștii',
    caption: '„Azi zi-mi-l stins, încetinel, / La spartul nunții, în cămară.”',
  },
  seals: {
    id: 'seals',
    src: sealsImg,
    alt: 'Gravură simbolică a discului solar aprins oglindindu-se asupra pălăriei unei ciuperci cu picături roșii',
    caption: '„De zece ori, fără sfială, / Se oglindi în pielea-i cheală.”',
  },
  salon: {
    id: 'salon',
    src: salonImg,
    alt: 'Birou literar interbelic cu volume deschise, compas de alamă, călimară și lampă cu lumină caldă',
    caption: 'Critica literară interbelică',
  },
  geometry: {
    id: 'geometry',
    src: geometryImg,
    alt: 'Stilou, riglă și caiet deschis cu cercuri concentrice alături de o frunză de ferigă',
    caption: 'Geometrie și poezie',
  },
};

export const INTRODUCERE_CONTENT = {
  title: 'Introducere',
  subtitle: 'Profilul autorului și coordonatele genezei operei',
  intro:
    'Dincolo de riguroasa ecuație a matematicianului se ascunde sensibilitatea unui poet fascinat de tainele luminii; câteva repere biografice luminează geneza acestei balade singulare.',
  paragraphs: [
    'Ion Barbu este pseudonimul literar al lui Dan Barbilian (1895–1961), personalitate singulară în cultura română prin îmbinarea rigoarei matematice cu rafinamentul lirismului modern. Născut la Câmpulung-Muscel, fiu al unui judecător, și-a desăvârșit studiile la Facultatea de Științe din București, specializându-se apoi în Germania (Göttingen, Berlin, Tübingen). Ca om de știință, s-a afirmat în algebră și geometrie — numele său rămânând legat de spațiile Barbilian.',
    'Debutul literar s-a produs în anul 1919, în paginile revistei „Sburătorul”, condusă de Eugen Lovinescu, la recomandarea căruia a adoptat numele bunicului său drept semnătură artistică. În celebrul crez formulat mai târziu, scriitorul mărturisea unitatea profundă dintre cele două vocații: „Pentru mine, poezia este o prelungire a geometriei, așa că, rămânând poet, n-am părăsit niciodată domeniul divin al geometriei”.',
    'Monografia fundamentală semnată de Tudor Vianu — „Introducere în poezia lui Ion Barbu” (1935) — a consacrat împărțirea operei în trei etape estetice: parnasiană (1919–1920, lirism obiectiv, mineralizat, forme fixe), baladică și orientală (1921–1925, deschidere narativă, pitoresc balcanic și alegorii inițiatice) și ermetică (culminând în volumul „Joc secund”, apărut în 1930, definit prin abstracție și esențializare lingvistică).',
    'Balada „Riga Crypto și lapona Enigel” a văzut lumina tiparului mai întâi în mai 1924, în primul număr al „Revistei române”, fiind reluată ulterior în volumul programatic „Joc secund” (1930). Anterior tipăririi, textul fusese citit în cadrul cenaclului „Sburătorul”. Încadrat în etapa baladică și orientală, poemul depășește simplitatea epică aparentă, preschimbând o poveste de dragoste imposibilă într-o alegorie filozofică a cunoașterii.',
  ],
  timeline: [
    { year: '1895', label: 'Nașterea lui Dan Barbilian la Câmpulung-Muscel.' },
    { year: '1919', label: 'Debutul liric în revista „Sburătorul”, condusă de Eugen Lovinescu.' },
    { year: '1924', label: 'Publicarea operei în primul număr al „Revistei române” (luna mai).' },
    { year: '1930', label: 'Includerea textului în volumul reprezentativ „Joc secund”.' },
    { year: '1961', label: 'Sfârșitul vieții poetului și matematicianului la București.' },
  ],
};

export const CRT_LITERAR_GENERAL_CONTENT = {
  title: 'Curentul literar — date generale',
  subtitle: 'Teoria modernismului poetic în lucrări de autoritate',
  intro:
    'Sub zodia înnoirii interbelice, modernismul desprinde poezia de confesiunea sentimentală și o îndrumă spre luciditate, sugestie rafinată și armonii inedite.',
  overview: [
    'În spațiul românesc, direcția modernistă interbelică a fost teoretizată și susținută de Eugen Lovinescu prin cenaclul și revista „Sburătorul” (începând din 1919). În lucrarea sa capitală, „Istoria literaturii române contemporane” (1926–1929), criticul formulează două principii fundamentale: sincronismul (adaptarea culturii autohtone la ritmul civilizației europene moderne) și mutația valorilor estetice (schimbarea treptată a criteriilor gustului artistic). Pe plan concret, programul urmărește citadinizarea și intelectualizarea literaturii, trecerea de la epic la liric, respingerea clișeelor tradiționale ori idilice și valorificarea sugestiei metaforice.',
    'La nivel european, poetica modernă a fost sistematizată de romanistul german Hugo Friedrich în studiul de referință „Structura liricii moderne” (1956). El demonstrează că poezia secolului al XX-lea se îndepărtează de confesiunea sentimentală și de imitația fidelă a realității, mizând pe depersonalizare, tensiune intelectuală, disonanță, ambiguitate semantică și libertate imaginativă. Cititorul nu mai primește un mesaj didactic ușor de descifrat, ci este invitat să participe activ la reconstituirea sensurilor.',
  ],
  authorities: [
    {
      author: 'Eugen Lovinescu',
      work: 'Istoria literaturii române contemporane (1926–1929)',
      text: 'Stabilește temeiul teoretic al modernismului românesc: sincronizarea cu Occidentul, intelectualizarea emoției, depășirea semănătorismului ori a poporanismului și afirmarea poeziei pure, concentrate asupra esențelor.',
    },
    {
      author: 'Tudor Vianu',
      work: 'Estetica (1934–1936) · Introducere în poezia lui Ion Barbu (1935)',
      text: 'Subliniază că lirica modernă cultivă o expresivitate autonomă, în care muzicalitatea cuvântului și simbolul nu mai descriu lumea exterioară, ci o transfigurează într-o ordine spirituală nouă.',
    },
    {
      author: 'George Călinescu',
      work: 'Principii de estetică (1939) · Istoria literaturii române... (1941)',
      text: 'Observă că poezia autentică a modernității refuză retorica sentimentală și banalitatea cotidiană, aspirând spre rigoare formală, viziune mitică și corespondențe oculte între imagini.',
    },
    {
      author: 'Hugo Friedrich',
      work: 'Structura liricii moderne (1956)',
      text: 'Definește poeticitatea modernă prin trei piloni: tensiunea intelect–imaginație, obscuritatea fertilă (sugestia care stimulează interpretarea) și autonomia limbajului față de obiectul concret.',
    },
    {
      author: 'Matei Călinescu',
      work: 'Conceptul modern de poezie (1972) · Cinci fețe ale modernității (1987)',
      text: 'Analizează ruptura estetică dintre tradiție și modernitate, arătând că poetul modern își problematizează propriul meșteșug, cultivă reflexivitatea lucidă și experimentează neîncetat la nivelul formei.',
    },
    {
      author: 'Nicolae Manolescu',
      work: 'Metamorfozele poeziei (1968) · Istoria critică a literaturii române (2008)',
      text: 'Evidențiază trecerea de la lirismul confesiv la poezia-idee și la conștiința critică a limbajului, arătând că în spațiul interbelic Ion Barbu reprezintă vârful abstracțiunii și al purității lirice.',
    },
  ],
  traits: [
    {
      heading: 'Intelectualizarea și poezia-idee',
      text: 'Meditația filozofică și problema cunoașterii înlocuiesc confesiunea directă și sentimentalismul ușor.',
    },
    {
      heading: 'Ambiguitatea metaforică și ermetismul',
      text: 'Metaforele neobișnuite, asocierea contrastantă a termenilor și sintaxa eliptică sporesc densitatea sugestivă.',
    },
    {
      heading: 'Depășirea convențiilor clasice',
      text: 'Speciile tradiționale sunt reinterpretate ironic, apar antieroul, grotescul și punerea în abis, iar estetica urâtului intră firesc în literatură.',
    },
    {
      heading: 'Înnoirea prozodiei',
      text: 'Strofele inegale, versul variabil, rima necanonică și rimele interioare se adaptează fidel mișcării ideii.',
    },
  ],
};

export const CRT_LITERAR_ARG_CONTENT = {
  title: 'Curentul literar — argumente',
  subtitle: 'Aplicarea trăsăturilor moderniste asupra baladei „Riga Crypto și lapona Enigel”',
  intro:
    'În țesătura aparent limpede a cântecului de menestrel pulsează neliniștile modernității; versurile de mai jos dezvăluie felul în care spiritul epocii modelează viziunea, personajele și limbajul.',
  arguments: [
    {
      number: '1',
      heading: 'Dimensiunea filozofică și alegoria cunoașterii',
      explanation:
        'Spre deosebire de lirica tradițională centrată pe sentimentalism, natură idilică sau pitoresc folcloric, poezia modernistă devine reflexivă și problematizează condiția umană ori aspirația către absolut. Povestea iubirii neîmplinite se convertește într-o alegorie filozofică despre incompatibilitatea dintre două principii existențiale opuse: instinctul și materia (principiul dionisiac, întruchipat de Crypto) față de rațiune și spirit (principiul apolinic, întruchipat de Enigel).',
      increatNote: {
        heading: 'Semnificația „increatului” în viziunea nunții',
        text: 'Alături de motivul oniric, exegeza subliniază centralitatea motivului nunții raportat la conceptul lui Ion Barbu al „increatului”. Momentul sublim și efemer al nunții simbolizează perfecțiunea pură — echilibrul dintre principiul masculin și cel feminin — cât timp cuplul rămâne în plan ideal, neconsumat. Odată cu nașterea existenței concrete începe degradarea; de aceea, la sfârșitul unei petreceri reale, nuntașul invocă nostalgica amintire a unei uniri imposibile, păstrate în puritatea ei teoretică.',
      },
      examples: [
        {
          label: 'Antiteza umbră (instinct) – soare (cunoaștere)',
          quote: '„La soare, roata se mărește; / La umbră, numai carnea crește / Și somn e carnea, se dezumflă, / Dar vânt și umbră iar o umflă...”',
          note: 'Enigel delimitează limpede viața limitată biologic de elevația spirituală.',
        },
        {
          label: 'Aspirația spre cunoașterea solară',
          quote: '„Din umbra deasă, desfăcută, / Mă-nchin la soarele-nțelept.” · „Că sufletu-i fântână-n piept, / Și roata albă mi-e stăpână...”',
          note: 'Deși provine din nordul înghețat, lapona își depășește condiția prin lumina intelectului.',
        },
        {
          label: 'Teama de absolut a ființei inferioare',
          quote: '„...dar vezi, de soare, / Visuri sute, de măcel, / Mă despart. [...] Lasă-l, uită-l, Enigel, / În somn fraged și răcoare.”',
          note: 'Pentru Crypto, absolutul solar nu aduce înălțare, ci primejdie de distrugere.',
        },
        {
          label: 'Reflecția filozofică din final',
          quote: '„Că sufletul nu e fântână / Decât la om, fiară bătrână, / Iar la făptură mai firavă / Pahar e gândul, cu otravă...”',
          note: 'Sentința finală fixează limitele ontologice: gândirea este rodnică doar omului, nu și făpturilor vegetative.',
        },
      ],
    },
    {
      number: '2',
      heading: 'Grotescul, antieroul și „punerea în abis”',
      explanation:
        'Modernismul respinge clișeele romantice și folclorice. Deși subintitulată „baladă cultă”, opera răstoarnă orizontul de așteptare al speciei — inclusiv tiparul eminescian din „Luceafărul”, unde ființa superioară era cea masculină. Aici, bărbatul aparține regnului inferior, neputând accede la nivelul spiritual al eroinei. În plus, intervin estetica urâtului (grotescul), ironia amară și tehnica narativă a povestirii în ramă folosită paradoxal.',
      examples: [
        {
          label: 'Tehnica „punerii în abis” și caracterul paradoxal',
          quote: '„La spartul nunții, în cămară.” · „Ospățul tău limba mi-a fript-o...” · „Zi-mi de lapona Enigel / Și Crypto, regele-ciupearcă!”',
          note: 'În cadrul unei petreceri nupțiale reale și vesele, nuntașul solicită cântecul despre o altă „nuntă”, însă eșuată și tragică.',
        },
        {
          label: 'Antieroul și portretul grotesc',
          quote: '„Crai Crypto, inimă ascunsă” · „un rigă spân, / Cu eunucul lui bătrân” · „Sterp îl făceau și nărăvaș, / Că nu voia să înflorească.”',
          note: 'Departe de idealul basmului, Crypto este o ciupercă sterilă, lipsită de autoritate și batjocorită chiar de supușii săi.',
        },
        {
          label: 'Degradarea finală și ironia tragică',
          quote: '„...în pielea-i cheală” · „Ascunsa-i inimă plesnește” · „Venin și roșu untdelemn / Mustesc din funduri de blestem” · „Cu măsălarița-mireasă” · „Cu Laurul-Balaurul”',
          note: 'Metamorfoza este violentă și grotescă; nebunia îl condamnă la o cununie parodică alături de plante toxice.',
        },
        {
          label: 'Cinismul replicii moderne',
          quote: '„Te-aș culege, rigă blând... [...] Lasă. — Așteaptă de te coace.”',
          note: 'Urarea laponei poartă o ironie amară, deoarece pentru o ciupercă „coacerea” echivalează cu moartea.',
        },
      ],
    },
    {
      number: '3',
      heading: 'Limbajul inovator și prozodia necanonică',
      explanation:
        'Discursul lui Ion Barbu cultivă un ermetism moderat, concentrat și polisemantic, îndepărtându-se de vorbirea transparentă. Textul asociază registre lexicale contrastante, propune figuri semantice surprinzătoare și abandonează rigoarea metrică clasică în favoarea unei versificații oscilante, adaptate mișcărilor lăuntrice ale ideii.',
      examples: [
        {
          label: 'Metafore geometrice și ermetice (abstracte, circulare și încifrate)',
          quote: '„Greu taler scump cu margini verzi / De aur” · „Svârlit în sus, ca un inel” · „aprins inel” · „roata albă” · „sufletul-fântână” · „lămpi de gheață, supt zăpezi”',
          note: 'Soarele, conștiința, cerul boreal și condiția umană („fiară bătrână”) capătă transfigurări concentrate.',
        },
        {
          label: 'Asocieri metaforice neobișnuite și imagini contrastante',
          quote: '„Azi zi-mi-l stins, încetinel” · „Ca o lamă de blestem / Vorba-n inimă-ai înfipt-o!” · „în somn fraged și răcoare”',
          note: 'Alăturarea termenilor concreți cu noțiuni abstracte (iar cuvântul „stins” are aici sensul de „spus încet”, cu glas potolit) sporește tensiunea sugestivă a versurilor.',
        },
        {
          label: 'Amestecul registrelor stilistice',
          quote: 'Arhaisme și regionalisme („rigă”, „puiacă”, „mânătarcă”, „măsălariță”, „beteli cu funtă”, „pre”, „vecinic”) lângă lexic filozofic („suflet”, „carne”, „soarele-nțelept”, „făptură”).',
          note: 'Contrastele lexicale amplifică expresivitatea alegoriei și individualizează cele două lumi.',
        },
        {
          label: 'Prozodia oscilantă și muzicalitatea modernă',
          quote: '27 de str. inegale (4–7 versuri: str. 1 are 4 versuri, str. 9 are 5, str. 22 are 6, str. 15 are 7); rime interioare („Nuntaș fruntaș!”) și versuri scurte expresive („De Enigel”).',
          note: 'Variația bruscă a măsurii marchează afectiv momente-cheie, precum desprinderea dureroasă a rigăi de laponă.',
        },
      ],
    },
  ],
};

export const STRUCTURA_CONTENT = {
  title: 'Structura: secvențe și idei poetice',
  subtitle: 'Construcția narativă în ramă și cele cinci tablouri ale baladei',
  intro:
    'Opera este un text narativ în ramă alcătuit din 27 de str. inegale, având între 4 și 7 versuri fiecare, cu rimă oscilantă, încrucișată și uneori împerecheată. La nivel compozițional, urmând planurile diegezei, balada cuprinde cinci secvențe principale. Remarcabil este faptul că rama inițială nu mai revine la sfârșit: vocea nuntașului și cadrul petrecerii dispar, iar finalul cântecului se confundă cu încheierea întregului poem.',
  sequences: [
    {
      roman: 'Secvența I',
      stanzaLabel: 'str. 1–4',
      stanzaRange: [1, 4] as [number, number],
      label: 'Rama și „punerea în abis”',
      paragraphs: [
        'Primele patru str. fixează atmosfera crepusculară și prezintă protagoniștii cadrului exterior: menestrelul — echivalentul trubadurului medieval, cântăreț chemat să delecteze mesenii — și nuntașul „fruntaș”, care solicită relatarea poveștii: „Zi-mi de lapona Enigel / Și Crypto, regele-ciupearcă!”.',
        'Solicitarea are loc „la spartul nunții, în cămară”, iar cântecul cerut „stins, încetinel” evocă, în mod paradoxal, în mijlocul unei petreceri reale, eșecul unui cuplu simbolic. Se realizează astfel procedeul „punerii în abis”, prin care o ceremonie concretă adăpostește amintirea unei uniuni neîmplinite.',
      ],
    },
    {
      roman: 'Secvența II',
      stanzaLabel: 'str. 5–9',
      stanzaRange: [5, 9] as [number, number],
      label: 'Portretele paralele în antiteză',
      paragraphs: [
        'Cu str. a cincea începe balada propriu-zisă, interiorul ramei. Menestrelul conturează succesiv portretele celor doi protagoniști, anticipând prin contrast deznodământul tragic. Craiul Crypto, ironizat prin titlul formal de „rigă”, poartă trăsături grotești și nu beneficiază de autoritatea cuvenită unui suveran: este bârfit de bureți, ocărât de ghioci și toporași, considerat „sterp” și „nărăvaș” fiindcă refuză să înflorească. Ființă a regnului fungilor, el viețuiește în mediul umed al umbrei („în pat de râu”, „la vecinic tron, de rouă parcă”).',
        'În opoziție, lapona Enigel („mică, liniștită”) aparține lumii umane și caută căldura astrului diurn în plin proces de transhumanță, călătorind cu renii dinspre nord spre sud. Migrația ei periodică capătă valoarea unui drum inițiatic de maturizare spirituală, de la care eroina nu se va abate.',
      ],
    },
    {
      roman: 'Tabloul III',
      stanzaLabel: 'str. 10–20',
      stanzaRange: [10, 20] as [number, number],
      label: 'Visul laponei, dialogul și proba ispitelor',
      paragraphs: [
        'Cel mai amplu tablou al poemului plasează întâlnirea și dialogul dramatic al celor două ființe în plan oniric: poposind în poiana rigăi, Enigel adoarme („Lin adormi, torcând verdeață”). Întâlnirea devine un joc al ispitelor și al refuzului. Chemarea repetată („Enigel, Enigel”), însoțită de dulceață și fragi, exprimă dorința de autodepășire a lui Crypto. A „culege” ciuperca simbolizează atracția spre lumea caldă a sentimentelor, dar totodată renunțarea laponei la propriul drum solar.',
        'Răspunsul fetei se întemeiază pe înțelepciune și prudență: ea își mărturisește aspirația neabătută către „soarele-nțelept”, metaforă a cunoașterii obiective. În antiteză, suveranul poienii respinge ideea „coacerii” — care pentru o criptogamă înseamnă pieire — și se teme de astrul incandescent („Visuri sute, de măcel”). Cântecul culminează cu distincția limpede trasată de Enigel: „roata albă” reprezintă conștiința în expansiune sub lumină, pe când umbra hrănește doar existența biologică, trecătoare („carnea”).',
      ],
    },
    {
      roman: 'Secvența IV',
      stanzaLabel: 'str. 21–23',
      stanzaRange: [21, 23] as [number, number],
      label: 'Lumina la zenit și neputința retragerii',
      paragraphs: [
        'Revenită exclusiv în vocea naratorului, această parte înregistrează clipa fatală. Distras de prezența laponei, Crypto a rămas prea mult sub puterea razelor diurne. Timpul nu mai îngăduie amânare, iar soarele se află acum la zenit („Svârlit în sus, ca un inel”).',
        'Menestrelul manifestă empatie sinceră față de sacrificiul involuntar al ciupercii („Lumina iute cum să-i placă?”), iar Enigel îl compătimește („Plângi, preacuminte Enigel!”). Încercarea de retragere spre „partea umbrei moi” este însă tardivă: razele fierbinți se oglindesc „de zece ori, fără sfială” în „pielea-i cheală”, declanșând dezagregarea.',
      ],
    },
    {
      roman: 'Tabloul final (V)',
      stanzaLabel: 'str. 24–27',
      stanzaRange: [24, 27] as [number, number],
      label: 'Metamorfoza tragică și nunta parodică',
      paragraphs: [
        'Ultimele patru str. confirmă temerile exprimate anterior de Crypto. Contactul prelungit cu soarele îi aduce pieirea ființei comestibile („Ascunsa-i inimă plesnește”), sucul dulce se înăcrește, iar din interior mustește otrava. Metamorfoza într-o ciupercă toxică și pierderea minții reprezintă o moarte simbolică.',
        'Împărăția vegetală ia forma unei caricaturi: lipsit de unirea visată cu lapona „preacuminte”, craiul rătăcește „cu altă față, mai crăiască”, sortit unei nunți parodice cu măsălarița — plantă toxică — în tovărășia „Laurului-Balaurul”. Poemul capătă sensul unei legende etiologice fantastice despre originea ciupercilor otrăvitoare și despre asumarea consecințelor propriilor aspirații. În timp ce Crypto decade neîntrerupt, tenacitatea și demnitatea fetei rămân repere morale exemplare.',
      ],
    },
  ],
};

export const TITLUL_CONTENT = {
  title: 'Titlul',
  subtitle: 'Rezonanțe literare, ironie arhaică și anticipare tematică',
  intro:
    'Încă din pragul operei, două nume stranii deschid o fereastră către o lume de contraste, prevestind o întâlnire sortită neîmplinirii.',
  paragraphs: [
    'Alăturarea „Riga Crypto și lapona Enigel” trezește rezonanțe stranii, fiind un intertext literar subtil prin evocarea altor perechi celebre din literatura universală, precum „Tristan și Isolda”¹ sau „Romeo și Julieta”². Prin această asociere a două nume proprii, poemul avertizează asupra dimensiunii narative și asupra conflictului erotic desfășurat în cântecul menestrelului.',
    'Originalitatea izbitoare constă în îmbinarea paradoxală dintre un personaj personificat al regnului vegetal inferior și o ființă umană venită din tărâmurile înghețate ale nordului. Cuvântul arhaic „rigă” (împrumutat din vechea limbă română cu sensul de „rege, suveran”) primește o nuanță ironică și parodică atunci când desemnează un stăpân al bureților lipsit de autoritate.',
    'Substantivul „Crypto” trimite pe plan denotativ la termenul botanic „criptogame” (plante inferioare fără flori, dintre care fac parte și ciupercile), iar pe plan conotativ la ideea de taină, ascundere și interioritate închisă (în corelație cu sintagma „inimă ascunsă”). În schimb, „Enigel” — creație lexicală a lui Ion Barbu inspirată, potrivit exegezelor ulterioare, din limba suedeză — semnifică „înger, îngeresc”, sugerând puritatea, elevația spirituală și orientarea luminoasă.',
    'Prin întreaga sa alcătuire, formula titulară fixează nucleul tematic al operei: incompatibilitatea radicală dintre două lumi opuse și imposibilitatea „nuntirii” lor, cauzată de aspirații și destine ireconciliabile.',
  ],
  footnotes: [
    {
      marker: '¹',
      text: '„Tristan și Isolda” — legendă medievală celtică despre iubirea interzisă dintre cavalerul Tristan și prințesa Isolda (sortită regelui Marc). Licoarea magică îi leagă fără voie; cei doi caută refugiul în pădure și își trimit semne tainice în încercarea de a rămâne împreună. Sfârșitul este profund tragic: rănit mortal cu o armă otrăvită, Tristan o așteaptă pe Isolda să îl vindece, însă vestea mincinoasă că pânzele corăbiei sunt negre (semnul refuzului), și nu albe, îi frânge inima și îl ucide de durere; sosind prea târziu și găsindu-l neînsuflețit, Isolda moare și ea lângă el, răpusă de jale — prefigurând uniunea imposibilă dintre Crypto și Enigel.',
    },
    {
      marker: '²',
      text: '„Romeo și Julieta” — celebră tragedie de William Shakespeare despre doi tineri din familii vrăjmașe din Verona (Montague și Capulet). Ei încearcă să își depășească barierele prin întâlniri tainice la balcon și prin cununia secretă, dar ura lumii din jur și neînțelegerea unui mesaj transformă speranța într-un sfârșit cumplit: pentru a evita căsătoria impusă, Julieta bea o poțiune ce îi provoacă un somn asemănător morții; cum scrisoarea călugărului nu ajunge la Romeo, acesta o crede moartă și bea otravă lângă trupul ei în cavou; trezindu-se și văzându-l fără suflare, Julieta își curmă viața cu pumnalul lui — ilustrând, asemenea baladei lui Ion Barbu, destinul zadarnic al unei iubiri care sfidează limitele lumii.',
    },
  ],
};

export const TEMA_CONTENT = {
  title: 'Tema literară',
  subtitle: 'Iubirea imposibilă și problematica cunoașterii absolute',
  intro:
    'Dincolo de vraja unei iubiri refuzate, balada înalță o întrebare veche cât omul: cât de departe poate urca o făptură spre lumina cunoașterii fără a se pierde pe sine?',
  paragraphs: [
    'Tema o constituie iubirea imposibilă dintre două ființe aparținând unor lumi și regnuri incompatibile — omul (Enigel) și planta personificată (Crypto). În plan profund, însă, această istorie eșuată devine o alegorie despre problematica cunoașterii și aspirația spiritului către absolut.',
    'Spre deosebire de viziunea romantică din „Luceafărul” eminescian, unde incompatibilitatea separa geniul nemuritor de fata de împărat, Ion Barbu răstoarnă perspectivele: de această dată, ființa masculină aparține regnului inferior, teluric și instinctual, lipsit de puterea de a se înălța la nivelul rațiunii. Astfel, opera nu evocă doar suferința sentimentală, ci și asumarea lucidă a propriilor limite ontologice.',
  ],
  axes: [
    {
      heading: 'Iubirea imposibilă (incompatibilitatea celor două regnuri)',
      quote: '„— Enigel, Enigel, / Ți-am adus dulceață, iacă.” · „— Rigă spân, de la sân, / Mulțumesc dumitale.”',
      explanation: 'Întâlnirea dintre Crypto și Enigel se desfășoară numai în spațiul visului, fiind irealizabilă în plan real. Chemările repetate ale ciupercii simbolizează încercarea de a atrage ființa umană într-o existență senzorială și umbroasă, însă lapona refuză cu blândețe și fermitate, înțelegând că o asemenea unire ar abate-o de la propria menire.',
    },
    {
      heading: 'Cunoașterea superioară și aspirația spre absolut',
      quote: '„Din umbra deasă, desfăcută, / Mă-nchin la soarele-nțelept.” · „La soare, roata se mărește; / La umbră, numai carnea crește”',
      explanation: 'Transhumanța laponei dinspre nordul înghețat către sud devine o călătorie inițiatică spre lumina intelectului. În opoziție cu Crypto, pentru care soarele reprezintă o primejdie mortală („visuri sute, de măcel”), Enigel privește astrul ca pe un principiu al înțelepciunii și al expansiunii conștiinței („roata albă”).',
    },
    {
      heading: 'Încălcarea limitelor firești și pedeapsa (hybrisul)',
      quote: '„Că sufletul nu e fântână / Decât la om, fiară bătrână, / Iar la făptură mai firavă / Pahar e gândul, cu otravă”',
      explanation: 'Sentința finală rostește adevărul filozofic al baladei: lumina cunoașterii este rodnică numai pentru om, singura făptură înzestrată cu profunzime spirituală. Încercând să își depășească condiția de ciupercă a umbrei, Crypto este distrus de razele solare și osândit la o existență toxică și nebună.',
    },
  ],
};

export const SPECIA_CONTENT = {
  title: 'Specia literară: baladă cultă',
  intro:
    'Veche precum cântecele spuse la ceas de taină, balada primește în mâinile lui Ion Barbu o strălucire nouă, unind farmecul poveștii cu rigoarea reflecției moderne.',
  definitionHeading: 'Baladă-specie literară',
  definitionParagraphs: [
    'Balada este o specie literară narativă în versuri, cu rădăcini adânci în creația folclorică (cântecul bătrânesc), preluată ulterior de scriitori în literatura cultă. Ea îmbină epicul — o întâmplare memorabilă, adesea fabulativă sau legendară, cu personaje implicate într-un conflict tensionat — cu resursele liricului și ale dramaticului (atmosferă sugestivă, dialog, muzicalitate).',
    'În forma sa clasică ori populară, balada înfățișează eroi excepționali confruntați cu încercări ale destinului, adesea într-un cadru natural expresiv, păstrând o morală subtilă ori o emoție durabilă.',
  ],
  specificsHeading: 'Specificul baladei „Riga Crypto și lapona Enigel”',
  specifics: [
    {
      heading: '1. Caracterul narativ-fabulativ și construcția în ramă',
      text: 'Textul aparține autorului cunoscut Ion Barbu și dezvoltă un fir epic limpede, așezat în interiorul unei rame care evocă atmosfera petrecerii nupțiale. Menestrelul, invitat de nuntașul „fruntaș” să rostească o poveste veche, devine vocea care mediază întâmplarea și îi conferă aură legendară.',
      quote: '„Zi-mi de lapona Enigel / Și Crypto, regele-ciupearcă!” · „Azi zi-mi-l stins, încetinel, / La spartul nunții, în cămară.”',
    },
    {
      heading: '2. Personajele, dialogul dramatic și conflictul',
      text: 'Personajele sunt implicate într-o confruntare ireconciliabilă: regele-ciupercă Crypto întruchipează lumea umedă și instinctuală a umbrei, iar lapona Enigel reprezintă conștiința umană atrasă de lumina solară. Întâlnirea lor din vis se desfășoară prin replici alternate cu tensiune baladescă, culminând cu refuzul ferm al fetei.',
      quote: '„— Enigel, Enigel, / Scade noaptea, ies lumine, / Dacă pleci să culegi, / Începi, rogu-te, cu mine.” · „— Rigă Crypto, rigă Crypto, / Ca o lamă de blestem / Vorba-n inimă-ai înfipt-o!”',
    },
    {
      heading: '3. Figurația naturală și dimensiunea de legendă etiologică fantastică',
      text: 'Balada valorifică o bogată figurație naturală — plante personificate, peisaje polare și poieni silvestre —, împrumutând totodată tiparul unei legende etiologice fantastice. Ea oferă o explicație poetică apariției ciupercilor otrăvitoare din cele comestibile: metamorfoza devine pedeapsa declanșată de îndrăzneala nemăsurată de a aspira la o condiție superioară, inaccesibilă propriului regn.',
      quote: '„Și răi ghioci și toporași / Din gropi ieșeau să-l ocărască” · „Venin și roșu untdelemn / Mustesc din funduri de blestem”',
    },
    {
      heading: '4. Modernizarea speciei: un „Luceafăr întors”',
      text: 'Deși își trage rădăcinile din cântecul epic tradițional, creația lui Ion Barbu își transcende modelul prin profunzime filozofică și inovație formală. Ea răstoarnă tiparul romantic eminescian: dacă în „Luceafărul” ființa superioară masculină nu se putea coborî durabil la condiția terestră, aici ființa inferioară masculină nu izbutește să se ridice la înălțimea spirituală a laponei. Sintetizând epica veche, ironia amară și strofele variabile, opera dobândește un statut exemplar în literatura interbelică.',
      quote: '„Că sufletul nu e fântână / Decât la om, fiară bătrână, / Iar la făptură mai firavă / Pahar e gândul, cu otravă”',
    },
  ],
};

export const LIMBAJ_CONTENT = {
  title: 'Limbaj artistic',
  subtitle: 'Simboluri, figuri de stil semantice, motive literare și elemente de prozodie',
  intro:
    'Cuvântul lui Ion Barbu nu povestește doar, ci sculptează în lumină și sunet: simboluri dense, figuri surprinzătoare și ritmuri schimbătoare dau glas confruntării dintre umbră și soare.',
  categories: [
    {
      heading: 'Simboluri centrale',
      items: [
        {
          name: 'Soarele („soarele-nțelept”, „roata albă”)',
          quote: '„Mă-nchin la soarele-nțelept, / Că sufletu-i fântână-n piept, / Și roata albă mi-e stăpână”',
          interpretation: 'Soarele depășește simpla valoare de astru natural și devine simbolul suprem al cunoașterii obiective, al rațiunii limpezi și al principiului apolinic. Epitetul „nțelept” îl asociază direct cu gândirea lucidă, iar „roata albă” sugerează conștiința pură, aflată în continuă lărgire și desăvârșire sub lumina spiritului. Pentru Enigel, închinarea la soare reprezintă asumarea curajoasă a unui ideal greu de atins, ce îi dă sens drumului dinspre nord spre sud.',
        },
        {
          name: 'Umbra și răcoarea',
          quote: '„Eu de umbră mult mă tem” · „La umbră, numai carnea crește” · „De partea umbrei moi, să treacă...”',
          interpretation: 'Umbra întruchipează tărâmul inferior al instinctului, al materiei perisabile și al stagnării spirituale. Pentru Crypto, „răcoarea” și „umbra moale” reprezintă mediul ocrotitor în care viața lui vegetală se simte în siguranță, ferită de exigențele arzătoare ale adevărului. Pentru Enigel însă, aceeași umbră constituie o primejdie de rătăcire și plafonare, deoarece ea hrănește numai latura trupească („carnea”), împiedicând elevația minții.',
        },
        {
          name: 'Sufletul-fântână',
          quote: '„Că sufletul nu e fântână / Decât la om, fiară bătrână”',
          interpretation: 'Imaginea fântânii trimite la adâncimea lăuntrică, la limpezimea cugetului și la puterea de a reflecta în sine lumina solară fără a se mistui. În această sentință filozofică, sufletul-fântână devine semnul distinctiv al omului — numit paradoxal „fiară bătrână” pentru vechimea și rezistența sa vitală —, fiind singura ființă capabilă să transforme cunoașterea în izvor de viață, nu în otravă.',
        },
        {
          name: 'Călătoria (transhumanța)',
          quote: '„De la iernat, la pășunat, / În noul an, să-și ducă renii, / Prin aer ud, tot mai la sud”',
          interpretation: 'Deplasarea periodică a laponei alături de renii ei capătă semnificația unui traseu inițiatic, de maturizare și autodepășire. Fiecare etapă a drumului „tot mai la sud” ilustrează voința neabătută de a părăsi frigul inerției nordice în căutarea căldurii spirituale. Spre deosebire de nemișcarea ciupercii legate de huma umedă, călătoria exprimă libertatea și dinamismul conștiinței umane.',
        },
        {
          name: 'Otrava și pecețile',
          quote: '„Spre zece vii peceți de semn, / Venin și roșu untdelemn / Mustesc din funduri de blestem”',
          interpretation: 'Otrava și „roșul untdelemn” concretizează pedepsirea îndrăznelii nemăsurate (hybrisul): expusă unei lumini pe care nu o poate îndura, ciuperca comestibilă se preschimbă în ființă toxică. Pecețile — stigmate vii întipărite pe pălăria rigăi — fixează vizual și ireversibil marca acestei metamorfoze dureroase, dând poemului aerul unei legende fantastice despre originea ciupercilor otrăvitoare.',
        },
      ],
    },
    {
      heading: 'Figuri de stil semantice',
      items: [
        {
          name: 'Metafore geometrice și ermetice (cu forme circulare/abstracte, încifrate și cu sens ascuns)',
          quote: '„Greu taler scump cu margini verzi / De aur” · „aprins inel” · „roata albă” · „sufletul-fântână”',
          interpretation: 'Prin aceste metafore concentrate, poetul-matematician transpune realitățile naturii și ale conștiinței în figuri perfecte — cercul, discul, inelul, oglinda adâncă. „Talerul scump cu margini verzi / De aur” prefigurează măreția prețioasă și rece a astrului nordic, iar „aprins inel” îi concentrează forța incandescentă la zenit. Ermetismul moderat cere cititorului un efort de descifrare care unește intuiția artistică cu rigoarea geometrică.',
        },
        {
          name: 'Metafore antropologice și cosmice (referitoare la condiția omului și la ordinea universului)',
          quote: '„om, fiară bătrână” · „Pahar e gândul, cu otravă” · „lămpi de gheață, supt zăpezi”',
          interpretation: 'Metafora „fiară bătrână” subliniază rădăcina adâncă și forța dobândită de ființa umană în confruntarea cu natura și cu timpul. „Pahar e gândul, cu otravă” exprimă limpede ideea că reflecția și ideea devin fatale pentru făpturile firave, incapabile să le suporte greutatea. Pe plan cosmic, „lămpi de gheață, supt zăpezi” preschimbă cerul polar și luminile nordice într-un spațiu fascinant, dar ostil și rece, din care sufletul visează să evadeze.',
        },
        {
          name: 'Comparația',
          quote: '„Menestrel trist, mai aburit / Ca vinul vechi ciocnit la nuntă” · „Ca o lamă de blestem / Vorba-n inimă-ai înfipt-o!” · „Svârlit în sus, ca un inel”',
          interpretation: 'Comparațiile leagă subtil planuri diferite pentru a spori expresivitatea. Menestrelul „aburit ca vinul vechi” sugerează starea de melancolie și visare de la sfârșitul ospățului. „Vorba” laponei, asemănată unei „lame de blestem”, face tangibilă durerea pricinuită de adevărul spus limpede. În fine, imaginea soarelui „svârlit în sus, ca un inel” marchează clipa apogeului astral, când timpul nu mai îngăduie retragerea.',
        },
        {
          name: 'Epitetul (cromatic, moral, personificator, metaforic)',
          quote: '„soarele-nțelept” · „Crai Crypto, inimă ascunsă” · „ciupercă crudă” · „somn fraged și răcoare” · „preacuminte Enigel” · „pielea-i cheală”',
          interpretation: 'Epitetele trasează portretele opuse ale protagoniștilor: „preacuminte” pune în lumină echilibrul, înțelepciunea și demnitatea laponei, în timp ce „inimă ascunsă”, „crudă” și „pielea-i cheală” dezvăluie vulnerabilitatea, firea închisă și degradarea grotescă a rigăi. Alăturări precum „somn fraged” imprimă atmosferei o blândețe aparentă, care contrastează puternic cu sfârșitul tragic.',
        },
        {
          name: 'Personificarea',
          quote: '„Și răi ghioci și toporași / Din gropi ieșeau să-l ocărască” · „bârfeau bureții” · „Zorile încep să joace”',
          interpretation: 'Personificările dau viață regnului vegetal și fenomenelor firii, transformând poiana într-o curte regală parodică. Florile și bureții capătă voci răutăcioase, bârfesc și mustră falsul suveran, accentuând izolarea și ridicolul lui Crypto. În replica laponei, „zorile încep să joace” vestește dinamismul dimineții și apropierea luminii care îi va hotărî destinul.',
        },
        {
          name: 'Alegoria',
          quote: 'Întreaga întâlnire dintre Crypto (ciuperca iubitoare de umbră) și Enigel (lapona solară).',
          interpretation: 'Balada funcționează în ansamblu ca o alegorie coerentă: sub aparența unei povești fantastice despre o ciupercă și o fată din nord se ascunde o meditație profundă despre conflictul dintre instinct (principiul dionisiac) și rațiune (principiul apolinic). Fiecare gest concret — oferta fragilor, popasul în somn, refuzul „culegerii”, arderea sub soare — poartă un tâlc filozofic precis.',
        },
        {
          name: 'Antiteza',
          quote: '„La soare, roata se mărește; / La umbră, numai carnea crește” · „Din umbra deasă, desfăcută, / Mă-nchin la soarele-nțelept.”',
          interpretation: 'Antiteza constituie principiul de construcție al întregului text, despărțind limpede cele două regimuri de existență. Opoziția dintre creșterea spirituală („roata se mărește”) și simpla vegetare trupească („numai carnea crește”) sintetizează drama incompatibilității: ceea ce pe Enigel o înalță, pe Crypto îl destramă și îl împinge spre nebunie.',
        },
        {
          name: 'Oximoronul',
          quote: '„lămpi de gheață”',
          interpretation: 'Această alăturare neașteptată dintre doi termeni contradictorii — „lămpi” (sursă de lumină, căldură și veghe) și „gheață” (frig absolut, încremenire și opacitate) — creează o imagine de o rară intensitate poetică. Ea evocă simultan luminile polare strălucitoare, dar lipsite de dogoare, și natura paradoxală a aspirației laponei: idealul intelectual către care năzuiește Enigel presupune o luciditate tăioasă, o puritate cristalină și o disciplină rece a spiritului, departe de căldura senzorială și comodă a umbrei. În contrast cu întunericul cald al pădurii lui Crypto, „lămpile de gheață” devin emblema unui ținut aspru, unde singurul vis luminos care se poate naște este dorul neabătut de soare și cunoaștere.',
        },
        {
          name: 'Metonimia',
          quote: '„Tot polul meu un vis visează.” · „...roata albă mi-e stăpână”',
          interpretation: 'Substituirea locuitorilor prin întregul spațiu („tot polul meu”) conferă aspirației laponei o dimensiune colectivă și cosmică: dorul de soare nu este un capriciu izolat, ci năzuința întreagă a lumii înghețate. La rândul ei, „roata albă” concentrează prin figură atât discul luminos, cât și legea rațiunii ce guvernează spiritul eroinei.',
        },
        {
          name: 'Hiperbola',
          quote: '„Visuri sute, de măcel” · „De zece ori, fără sfială, / Se oglindi în pielea-i cheală.”',
          interpretation: 'Exagerarea expresivă amplifică atât spaima obsesivă a ciupercii față de lumina ucigătoare („sute, de măcel”), cât și intensitatea nemiloasă a pedepsei solare. Repetarea copleșitoare a oglindirii accentuează caracterul inevitabil și total al arderii care frânge definitiv ființa lui Crypto.',
        },
      ],
    },
    {
      heading: 'Motive literare, ton și tehnici compoziționale',
      items: [
        {
          name: 'Motivul nunții și al „increatului”',
          quote: '„La spartul nunții, în cămară.” · „Cu măsălarița-mireasă”',
          interpretation: 'Poemul suprapune trei ipostaze ale nunții: ospățul real din ramă, uniunea ideală visată dar imposibilă dintre Crypto și Enigel și nunta parodică, toxică, alături de măsălariță în final. În perspectiva lui Ion Barbu, perfecțiunea pură a nunții se păstrează doar în „increat” — cât timp întâlnirea rămâne în plan ideal, neatinsă de degradarea existenței concrete.',
        },
        {
          name: 'Motivul visului (oniric)',
          quote: '„Lin adormi, torcând verdeață” · „Tot polul meu un vis visează”',
          interpretation: 'Planul oniric creează spațiul privilegiat al miraculosului, îngăduind dialogul dintre ființa umană și planta personificată. Totodată, visul deschide două sensuri complementare: somnul adânc în poiana umedă — ispită a odihnei trupești — și „visul” colectiv al polului, adică idealul neabătut de lumină și cunoaștere.',
        },
        {
          name: 'Motivul oglinzii',
          quote: '„Se oglindi adânc în el; [...] / Se oglindi în pielea-i cheală.”',
          interpretation: 'Oglindirea soarelui în trupul vulnerabil al ciupercii marchează confruntarea directă, fără apărare, dintre făptura inferioară și adevărul absolut. Spre deosebire de sufletul-fântână al omului, care reflectă lumina cu limpezime și rodnicie, „pielea cheală” a lui Crypto nu poate păstra măreția solară și se mistuie sub ea.',
        },
        {
          name: 'Motivul numărului zece',
          quote: '„De zece ori, fără sfială” · „Spre zece vii peceți de semn”',
          interpretation: 'Revenirea cifrei zece dobândește o puternică valoare simbolică: numărul totalității, al măsurii depline și al încheierii unui ciclu. Reluarea sa în două strofe consecutive sugerează caracterul complet, copleșitor și ireversibil al arderii solare; expunerea nu este trecătoare sau parțială, ci îl pecetluiește definitiv pe Crypto și îl trece iremediabil din regnul comestibil în cel otrăvitor.',
        },
        {
          name: 'Motivul ironiei',
          quote: '„Lasă. — Așteaptă de te coace.” · „Cu măsălarița-mireasă, / Să-i ție de împărăteasă.”',
          interpretation: 'Ironia — uneori amară și reținută, alteori grotescă și parodică — menține luciditatea vocii poetice și împiedică căderea în sentimentalism. Urarea laponei („așteaptă de te coace”) are o nuanță dureroasă pentru o ciupercă ce nu poate înflori fără să piară, iar încoronarea finală alături de plante veninoase subliniază prăbușirea tragicomică a falsului rege.',
        },
      ],
    },
    {
      heading: 'Registre lexicale și prozodie',
      items: [
        {
          name: 'Îmbinarea registrelor stilistice și nuanțele lexicale',
          quote: '„Azi zi-mi-l stins, încetinel” · arhaisme/regionalisme („rigă”, „puiacă”, „mânătarcă”, „beteli”, „funtă”, „vecinic”, „pre”) vs. termeni reflexivi („suflet”, „carne”, „făptură”, „soarele-nțelept”).',
          interpretation: 'Originalitatea discursului rezultă din alăturarea cuvintelor populare, vechi ori regionale cu termenii abstracți ai reflecției filozofice. Nuanța contextuală este esențială: în cântecul cerut de nuntaș, cuvântul „stins” înseamnă „spus încet”, cu glas potolit și reținut, creând încă din incipit atmosfera intimă și melancolică a baladei.',
        },
        {
          name: 'Versificație variabilă',
          quote: 'Str. de 4, 5, 6 sau 7 versuri; rime încrucișate, împerecheate și rime interioare („Nuntaș fruntaș!”, „sân / spân / bătrân”).',
          interpretation: 'Renunțarea la tiparul fix al catrenului permite versului să urmeze fidel mișcarea afectivă și dramatică a poveștii. Rupturile bruște de ritm și măsură — precum versul izolat „De Enigel” — adâncesc emoția și sugerează grafic și sonor fisura iremediabilă dintre cei doi protagoniști.',
        },
      ],
    },
  ],
};

export const OPINII_CRITICE: LiteraryOpinion[] = [
  {
    critic: 'Eugen Lovinescu',
    workWithYear: 'Istoria literaturii române contemporane (1926–1929)',
    summary:
      'Mentorul cenaclului „Sburătorul” — unde Ion Barbu și-a citit balada în 1924 — a evidențiat rolul decisiv al poetului în sincronizarea liricii românești cu spiritul modern european. Prin intelectualizare, densitate metaforică și refuzul sentimentalismului facil, creația lui Ion Barbu marchează o mutație estetică profundă față de tradiționalism.',
  },
  {
    critic: 'Tudor Vianu',
    workWithYear: 'Introducere în poezia lui Ion Barbu (1935)',
    summary:
      'Prieten din tinerețe și autor al primei mari monografii dedicate poetului, Tudor Vianu a stabilit periodizarea clasică a operei (parnasiană, baladică și orientală, ermetică), situând „Riga Crypto și lapona Enigel” în etapa a doua. Criticul pune în evidență traseul inițiatic al personajelor și paralela simetrică, în opoziție, față de „Luceafărul” eminescian.',
  },
  {
    critic: 'George Călinescu',
    workWithYear: 'Istoria literaturii române de la origini până în prezent (1941)',
    summary:
      'Criticul încadrează poemul într-o linie naturistă pornită din „După melci” și definește esența creației lui Ion Barbu prin sintagma celebră a „pitagorismului poetic”, în care simbolurile devin chei de inițiere într-o ordine tainică a universului.',
    quote:
      '„Iată dar sensul temperamentului mai mult decât esteticei lui I. Barbu: pitagorismul poetic, sublimarea obiectului până unde îngăduie arta, restabilirea unei ordini pe planul al doilea, a unei corespondențe oculte între simboluri...”',
  },
  {
    critic: 'Nicolae Manolescu',
    workWithYear: 'Metamorfozele poeziei (1968) · Istoria critică a literaturii române (2008)',
    summary:
      'Una dintre cele mai influente interpretări definește balada drept o inversare ingenioasă a mitului romantic eminescian, ilustrând totodată treptele cunoașterii în spirală și opoziția dintre teluric și solar.',
    quote:
      '„Riga Crypto și lapona Enigel ar fi un «Luceafărul cu rolurile inversate». Cele două entități ale cuplului imposibil nu mai țin de opoziția ontologică dintre umanul excepțional («preafrumoasa fată») și suprauman (Luceafărul), ci de opoziția dintre umanul modest (lapona Enigel) și infraumanul excepțional (Crypto, «regele ciupearcă»)...”',
  },
  {
    critic: 'Mircea Scarlat',
    workWithYear: 'Istoria poeziei românești (1984)',
    summary:
      'Criticul privește balada prin prisma sintezei dintre epic și liric, subliniind că textul depășește simpla feerie folclorică pentru a configura o adevărată dramă a conștiinței. În timp ce Enigel posedă capacitatea de evoluție spirituală sub rigoarea luminii solare, Crypto rămâne captiv unei condiții sterile și somnolente.',
  },
  {
    critic: 'Eugen Simion',
    workWithYear: 'Dimineața poeților (1980) · Scriitori români de azi (1974–1989)',
    summary:
      'Exegetul evidențiază dimensiunea mitică și umanistă a operei, demonstrând că poetul-matematician stăpânește desăvârșit resorturile baladescului românesc. Tentativa rigăi de a „nunti” în afara limitelor firii sale constituie un hybris pedepsit printr-o metamorfoză degradantă.',
  },
  {
    critic: 'Ion Pop',
    workWithYear: 'Dicționar analitic de opere literare românești (1998–2003)',
    summary:
      'Analizând mecanismele limbajului poetic, Ion Pop subliniază dubla ipostază a textului: povestea accesibilă a menestrelului și substratul alegoric profund. Contrastul cromatic și geografic dintre fiordurile gheții și lumina meridională revelează incompatibilitatea ființelor situate pe trepte ontologice diferite.',
  },
];

export const OPOZITII_SIMETRII_CONTENT = {
  title: 'Relații de opoziție și de simetrie',
  subtitle: 'Arhitectura contrastelor și a corespondențelor care susțin semnificația poemului',
  intro:
    'Construcția baladei lui Ion Barbu se sprijină pe o riguroasă rețea de antiteze și ecouri simetrice. Prin contrastul permanent dintre cele două lumi și prin reluarea echilibrată a unor imagini și formule, textul relevă limpede imposibilitatea unirii dintre materie și spirit.',
  oppositions: [
    {
      pair: 'Regnul vegetal (infrauman) / regnul uman',
      quote: '„Împărățea peste bureți / Crai Crypto” vs. „Laponă mică, liniștită, / Cu piei, pre nume Enigel.”',
      explanation: 'Crypto aparține unei existențe inferioare, lipsite de mobilitate și de conștiință reflexivă; Enigel reprezintă ființa umană aflată în căutare spirituală.',
    },
    {
      pair: 'Umbra și umezeala / lumina solară',
      quote: '„În pat de râu și-n humă unsă” · „În somn fraged și răcoare” vs. „Mă-nchin la soarele-nțelept.” · „Lumina iute”',
      explanation: 'Spațiul umed al umbrei apără existența biologică a ciupercii, dar împiedică evoluția; soarele simbolizează adevărul, rațiunea și desăvârșirea interioară.',
    },
    {
      pair: 'Sudul poienii / nordul înghețat',
      quote: '„Ea poposi pe mușchiul crud” vs. „În țări de gheață urgisită” · „La lămpi de gheață, supt zăpezi”',
      explanation: 'În mod paradoxal, ființa născută în frigul polar aspiră spre căldura astrului diurn, în timp ce locuitorul poienii se ferește de lumină.',
    },
    {
      pair: 'Carnea (instinctul) / roata albă (spiritul)',
      quote: '„La umbră, numai carnea crește / Și somn e carnea, se dezumflă” vs. „La soare, roata se mărește”',
      explanation: 'Antiteza sintetizează nucleul filozofic al operei: viața pur biologică stagnează, pe când spiritul iluminat se extinde continuu.',
    },
    {
      pair: 'Sterilitate și rătăcire / Statornicie și demnitate',
      quote: '„Sterp îl făceau și nărăvaș” · „De a rămas să rătăcească” vs. „Lapona dreaptă, Enigel” · „preacuminte Enigel”',
      explanation: 'În timp ce Crypto este instabil, respins de supușii săi și apoi distrus de propriul hybris, lapona rămâne fidelă chemării sale.',
    },
    {
      pair: 'Nunta reală / Nunta visată / Nunta parodică',
      quote: '„La spartul nunții, în cămară.” vs. „Începi, rogu-te, cu mine.” vs. „Cu măsălarița-mireasă”',
      explanation: 'Cele trei ipostaze ale nunții pun în contrast ceremonia umană firească, aspirația imposibilă către o uniune ideală și caricatura toxică din final.',
    },
  ],
  symmetries: [
    {
      label: 'Structura simetrică a chemărilor lui Crypto',
      quote: 'Str. 11: „— Enigel, Enigel, / Ți-am adus dulceață, iacă...” · Str. 13: „— Enigel, Enigel, / Scade noaptea, ies lumine...”',
      explanation: 'Vocativul dublat deschide identic ambele ispite, accentuând stăruința și tonalitatea incantatorie a rigăi.',
    },
    {
      label: 'Răspunsurile simetrice ale laponei',
      quote: 'Str. 12: „— Rigă spân, de la sân...” · Str. 16: „— Rigă Crypto, rigă Crypto...”',
      explanation: 'Reluarea formulei de adresare echilibrează dialogul, marcând trecerea de la politețea reținută la respingerea fermă și dureroasă.',
    },
    {
      label: 'Revenirea imaginii sufletului-fântână',
      quote: 'Str. 19: „Că sufletu-i fântână-n piept” · Str. 25: „Că sufletul nu e fântână / Decât la om, fiară bătrână”',
      explanation: 'Ideea rostită întâi de Enigel în dialog este confirmată sentențios de menestrel după prăbușirea lui Crypto.',
    },
    {
      label: 'Ecourile oglindirii solare',
      quote: 'Str. 21: „Svârlit în sus, ca un inel.” · Str. 23: „Dar soarele, aprins inel, / Se oglindi adânc în el; / [...] Se oglindi în pielea-i cheală.”',
      explanation: 'Simetria lexicală pregătește și subliniază momentul culminant al arderii ireversibile.',
    },
    {
      label: 'Rama deschisă (asimetrie semnificativă)',
      quote: 'Str. 1–4 (cadrul nunții reale) vs. str. 27 (încheierea directă în universul legendar)',
      explanation: 'Neînchiderea ramei sporește impresia de vrajă și lasă în memorie destinul tragic al personajelor din cântec.',
    },
  ],
};

export const RECURENTA_CONTENT = {
  title: 'Elemente de recurență',
  subtitle: 'Cuvinte, imagini și idei reluate în text, cu rolul și semnificația lor contextuală',
  intro:
    'Reluarea deliberată a unor lexeme, sintagme și motive conferă baladei unitate muzicală și coerență alegorică. Frecvența acestor elemente evidențiază obsesiile centrale ale operei: aspirația solară, teama de umbră, rânduiala nunții și fragilitatea ființei neinițiate.',
  items: [
    {
      element: '„Enigel, Enigel” / „Rigă Crypto, rigă Crypto”',
      occurrences: 'Str. 11, 13, 16',
      role: 'Repetiție incantatorie și dramatică',
      meaning: 'Dublele vocative fixează ritmul baladesc al dialogului și intensifică emoția: mai întâi rugămintea insistentă a rigăi, apoi refuzul tulburat al laponei.',
    },
    {
      element: '„soare” / „soarele-nțelept” / „inel”',
      occurrences: 'Str. 15, 17, 19, 20, 21, 23, 25',
      role: 'Cuvânt-cheie al cunoașterii absolute',
      meaning: 'Reluarea obsesivă a motivului solar schimbă perspectivele: amenințare sângeroasă pentru Crypto („visuri sute, de măcel”), ghid rațional pentru Enigel („soarele-nțelept”) și judecător incandescent în final („aprins inel”).',
    },
    {
      element: '„umbră” / „răcoare” / „somn”',
      occurrences: 'Str. 10, 15, 16, 17, 20, 22',
      role: 'Câmp lexical al regnului inferior',
      meaning: 'Definește mediul de refugiu al ciupercii și condiția stagnării biologice; pentru Crypto înseamnă ocrotire, iar pentru Enigel devine un pericol spiritual („Eu de umbră mult mă tem”).',
    },
    {
      element: '„sufletul-fântână”',
      occurrences: 'Str. 19 și 25',
      role: 'Idee filozofică reluată în crescendo',
      meaning: 'Apare întâi ca mărturisire personală a laponei, apoi ca lege universală formulată de menestrel, legitimând limitele dintre regnul uman și cel vegetal.',
    },
    {
      element: '„inimă ascunsă” / „inimă”',
      occurrences: 'Str. 5, 16, 24, 26',
      role: 'Axă afectivă și tragică a personajului Crypto',
      meaning: 'Marchează etapele dramei interioare: firea închisă la început („inimă ascunsă”), rana cuvintelor laponei („vorba-n inimă-ai înfipt-o”), distrugerea fizică („ascunsa-i inimă plesnește”) și pierderea rațiunii („focul inima i-a fript-o”).',
    },
    {
      element: '„nuntă” / „mire” / „mireasă”',
      occurrences: 'Str. 1, 4, 9, 27',
      role: 'Fir tematic al uniunii',
      meaning: 'Unește cele trei planuri ale textului: nunta reală din ramă, statutul ironic de „mire al poienii” și căsătoria grotescă din încheiere cu „măsălarița-mireasă”.',
    },
    {
      element: '„blestem”',
      occurrences: 'Str. 16 și 24',
      role: 'Semn al fatalității',
      meaning: 'Prefigurează și apoi împlinește osânda tragică: cuvântul adevărului rănește „ca o lamă de blestem”, iar otrava finală izvorăște „din funduri de blestem”.',
    },
    {
      element: '„zece”',
      occurrences: 'Str. 23 și 24',
      role: 'Simbol al totalității și al arderii depline',
      meaning: 'Oglindirea „de zece ori” și cele „zece vii peceți de semn” subliniază caracterul complet și ireversibil al metamorfozei lui Crypto.',
    },
    {
      element: '„cântec” / „menestrel”',
      occurrences: 'Str. 1, 2, 3, 4',
      role: 'Semnal al convenției narative',
      meaning: 'Insistența asupra cântecului subliniază distanța epică și caracterul de poveste veche, memorabilă, rostită pe un ton stins, meditativ.',
    },
  ],
};

export const CONCEPTIA_POEZIE_CONTENT = {
  title: 'Concepția despre poezie',
  subtitle: 'Viziunea estetică a lui Ion Barbu, etapele creației și legătura dintre poezie și matematică',
  intro:
    'Asemeni unui geometru care desenează în cerul pur al ideilor, Ion Barbu vede poezia ca pe o oglindă limpede a spiritului, unde lumea trecătoare se preschimbă în armonie durabilă.',
  paragraphs: [
    'Opera lui Ion Barbu (Dan Barbilian) nu constituie un jurnal al emoțiilor cotidiene ori o simplă imitație pitorească a realității. Dimpotrivă, ea este o disciplină severă menită să esențializeze lumea sensibilă și să extragă structuri pure, durabile.',
    'În celebra sa mărturisire despre înrudirea dintre lirică și știință, autorul definea poezia drept o formă superioară de geometrie: așa cum aceasta cercetează spații și raporturi abstracte dincolo de aparențele imediate, cuvântul artistic construiește un univers paralel, ordonat după legi proprii.',
    'În volumul „Joc secund” (1930) — în special în arta poetică omonimă — scriitorul fixează noțiunea de „joc secund”: lumea concretă, trecătoare, este filtrată și reflectată într-o oglindă superioară a spiritului, unde capătă puritate și sens absolut. Astfel, creația devine o reflectare esențializată, eliberată de balastul sentimental și anecdotic.',
    'Deși „Riga Crypto și lapona Enigel” păstrează aparența narativă a unei balade culte, această concepție se vede limpede: întâmplarea este structurată în antiteze precise (nord/sud, umbră/soare, materie/spirit), astrul diurn devine un cerc ori un inel perfect, iar finalul formulează o lege despre cunoaștere accesibilă doar conștiinței omenești.',
  ],
  stages: [
    {
      name: 'Etapa parnasiană',
      years: '1919–1920',
      description:
        'Stabilită de Tudor Vianu în „Introducere în poezia lui Ion Barbu” (1935), această primă perioadă (numită și etapa „Sburătorului”) se remarcă prin lirism obiectiv, impersonal și contemplativ, forme fixe (în special sonetul), ton solemn și imagini ale forței cosmice ori minerale.',
      poems: '„Lava”, „Munții”, „Copacul”, „Banchizele”, „Panteism”, „Pythagora”',
    },
    {
      name: 'Etapa baladică și orientală',
      years: '1921–1925',
      description:
        'Poezia se deschide către epic, pitoresc balcanic, mister folcloric și alegorie inițiatică. Lirismul se îmbină armonios cu narațiunea în versuri și cu ironia fină, pregătind saltul către abstracția pură.',
      poems: '„După melci” (1921), „Riga Crypto și lapona Enigel” (1924), „Domnișoara Hus”, „Isarlâk”, „Nastratin Hogea la Isarlâk”',
    },
    {
      name: 'Etapa ermetică',
      years: '1925–1930 (vol. „Joc secund”)',
      description:
        'Marchează apogeul concentrației expresive: sintaxă eliptică, limbaj cifrat, abstracțiune filozofică și aspirație spre poezia pură. Realitatea concretă este transfigurată în simboluri absolute ale spiritului.',
      poems: '„Joc secund” („Din ceas, dedus...”), „Oul dogmatic”, „Timbru”, „Ritmuri pentru nunțile necesare”, „Uvedenrode”',
    },
  ],
  declarations: [
    {
      quote: '„Ca și în geometrie, înțeleg prin poezie o anumită simbolică pentru reprezentarea formelor posibile de existență.”',
      context: 'Declarație celebră privind esența simbolică și riguroasă a artei poetice.',
    },
    {
      quote: '„Pentru mine, poezia este o prelungire a geometriei, așa că, rămânând poet, n-am părăsit niciodată domeniul divin al geometriei.”',
      context: 'Afirmație definitorie despre unitatea dintre vocația matematică și cea lirică.',
    },
    {
      quote: '„Joc secund, mai pur”',
      context: 'Formula programatică din poezia „Joc secund” (1930), sugerând transfigurarea realului contingent într-o ordine ideală a artei.',
    },
  ],
  pillars: [
    {
      heading: 'Rigoarea matematică a formei',
      text: 'Chiar când str. variază ca număr de versuri, compoziția păstrează o arhitectură lucidă: simetrii calculate, relații ferme de opoziție și economie expresivă.',
    },
    {
      heading: 'Esențializarea și ermetismul',
      text: 'Autorul comprimă idei complexe în metafore dense („roata albă”, „sufletul-fântână”, „taler scump”), cerând cititorului o lectură atentă și reflexivă.',
    },
    {
      heading: 'Cunoașterea prin simbol',
      text: 'Arta autentică nu explică didactic realitatea, ci o revelează prin corespondențe ascunse — ceea ce George Călinescu a numit „pitagorism poetic”.',
    },
  ],
};

export const LITERARY_CONCEPTS: LiteraryConceptEntry[] = [
  {
    term: 'alegorie',
    definition: 'Procedeu artistic amplu prin care o idee abstractă (precum conflictul dintre instinct și rațiune) este exprimată printr-o povestire concretă cu personaje și simboluri coerente.',
    application: 'Întreaga baladă „Riga Crypto și lapona Enigel” este o alegorie a cunoașterii și a incompatibilității dintre două regnuri.',
  },
  {
    term: 'antierou',
    definition: 'Personaj lipsit de însușirile nobile, exemplare ori curajoase ale eroului tradițional din basm sau din balada clasică.',
    application: 'Crypto este un fals suveran: „rigă spân”, bârfit de bureți, sterp și lipsit de autoritate.',
  },
  {
    term: 'apolinic / dionisiac',
    definition: 'Cuplu de principii filozofice consacrat de Friedrich Nietzsche: apolinicul exprimă măsura, lumina, rațiunea și armonia; dionisiacul reprezintă instinctul, vitalitatea telurică și pasiunea oarbă.',
    application: 'Enigel întruchipează principiul apolinic (aspirația solară), iar Crypto principiul dionisiac (atașamentul față de umbră și răcoare).',
  },
  {
    term: 'baladă cultă',
    definition: 'Specie a genului epic în versuri, cu autor cunoscut și caracter narativ-fabulativ, ce prelucrează motive folclorice ori legendare printr-o viziune artistică originală.',
    application: 'Ion Barbu îmbină tiparul baladesc cu profunzimea filozofică și limbajul modernist.',
  },
  {
    term: 'denotativ / conotativ',
    definition: 'Sensul denotativ este înțelesul propriu, de bază, înregistrat în dicționar; sensul conotativ reunește valorile figurate, afective și simbolice dobândite în context.',
    application: 'Numele „Crypto” trimite denotativ la criptogame (plante fără flori) și conotativ la ceea ce este ascuns, tainic.',
  },
  {
    term: 'ermetism',
    definition: 'Orientare a poeziei moderne caracterizată prin cifrare, concentrare maximă a sensului, sintaxă eliptică, simboluri abstracte și accesibilitate care solicită efort intelectual din partea cititorului.',
    application: 'Balada prezintă un ermetism moderat, ilustrat prin imagini concentrate precum „roata albă” sau „fiară bătrână”.',
  },
  {
    term: 'estetica urâtului (grotesc)',
    definition: 'Categorie estetică modernă care valorifică diformul, caricatura, morbidul ori comicul amar pentru a submina idealul clasic de frumusețe.',
    application: 'Apare în portretul lui Crypto și în degradarea finală: „pielea-i cheală”, „ascunsa-i inimă plesnește”, nunta cu „măsălarița-mireasă”.',
  },
  {
    term: 'etapă baladică și orientală',
    definition: 'A doua perioadă din evoluția poetică a lui Ion Barbu (stabilită de Tudor Vianu), caracterizată prin narațiune în versuri, pitoresc, alegorii inițiatice și îmbinarea elementelor folclorice cu reflecția modernistă.',
    application: 'Include capodopera „Riga Crypto și lapona Enigel” (1924), alături de „După melci” și ciclul „Isarlâk”.',
  },
  {
    term: 'hybris',
    definition: 'Îndrăzneală nemăsurată, trufie sau tentativă de a încălca limitele firești ale propriei condiții, sancționată tragic.',
    application: 'Dorința rigăi de a „nunti” cu o ființă superioară, aparținând unui alt regn, declanșează pierirea și nebunia lui.',
  },
  {
    term: 'incompatibilitate ontologică',
    definition: 'Imposibilitatea armonizării dintre două ființe situate pe niveluri fundamentale diferite ale existenței.',
    application: 'Ruptura dintre lumea vegetală a lui Crypto și conștiința umană a laponei face imposibilă unirea.',
  },
  {
    term: 'increat',
    definition: 'În poetica lui Ion Barbu, starea pură, virtuală și nealterată de concretizarea în existența materială; perfecțiunea clipei dinaintea începerii vieții efective.',
    application: 'Nunta evocată la sfârșitul unei petreceri reale își păstrează puritatea doar în măsura în care rămâne neîmplinită în plan terestru.',
  },
  {
    term: 'legendă etiologică',
    definition: 'Narațiune fantastică având scopul de a explica poetic originea unui fenomen, a unei plante, a unei ființe ori a unui obicei.',
    application: 'Balada oferă o explicație imaginară a apariției ciupercilor otrăvitoare din cele comestibile.',
  },
  {
    term: 'menestrel',
    definition: 'Poet, cântăreț și povestitor ambulant din Evul Mediu occidental, chemat să delecteze curtenii sau mesenii la sărbători.',
    application: 'Este naratorul-personaj invocat de nuntaș în prima secvență pentru a rosti povestea lui Crypto și a laponei.',
  },
  {
    term: 'modernism',
    definition: 'Mișcare culturală și literară interbelică ce promovează sincronizarea cu literatura europeană, intelectualizarea poeziei, înnoirea limbajului și depășirea tradiționalismului.',
    application: 'În România, curentul a fost teoretizat și susținut de Eugen Lovinescu prin cenaclul și revista „Sburătorul”.',
  },
  {
    term: 'motiv literar',
    definition: 'Element tematic minimal și recurent (obiect, imagine, situație, număr) care contribuie la structurarea semnificației unei opere.',
    application: 'Motive centrale în baladă: nunta, visul (oniric), soarele, oglinda, drumul inițiatic și numărul zece.',
  },
  {
    term: 'oniric',
    definition: 'Care aparține visului ori se desfășoară în planul imaginar al somnului.',
    application: 'Întâlnirea și dialogul dintre Crypto și Enigel au loc în visul laponei adormite pe „trei covoare de răcoare”.',
  },
  {
    term: 'parodic',
    definition: 'Care reia ironic un tipar solemn ori consacrat, deformându-i trăsăturile cu efect satiric sau tragicomic.',
    application: 'Titlul arhaic „rigă” și nunta finală cu „măsălarița-mireasă” parodiază ceremonialul regal.',
  },
  {
    term: 'pitagorism poetic',
    definition: 'Formulă critică propusă de George Călinescu pentru viziunea lui Ion Barbu: convingerea într-o ordine armonică ascunsă a lumii, exprimabilă prin simboluri, proporții și muzicalitate.',
    application: 'Explicația modului în care formele geometrice (inel, roată, taler) revelează înțelesuri profunde.',
  },
  {
    term: 'poezie-idee',
    definition: 'Tip de lirică reflexivă și intelectualizată în care problema filozofică primează asupra confesiunii sentimentale.',
    application: 'Dialogul dintre Crypto și Enigel dezbate două concepții opuse despre viață și cunoaștere.',
  },
  {
    term: 'povestire în ramă',
    definition: 'Tehnică compozițională prin care o narațiune principală (rama) încadrează o altă povestire (nucleul epic interior).',
    application: 'Strofele 1–4 alcătuiesc rama nunții reale în care se inserează cântecul despre Crypto și Enigel.',
  },
  {
    term: 'punere în abis',
    definition: 'Procedeu (în franceză „mise en abyme”) prin care o operă inserează în interiorul ei o altă narațiune ce oglindește, uneori în contrast ironic, situația principală.',
    application: 'În timpul unei nunți vesele se cere cântecul despre o altă „nuntă”, însă eșuată și tragică.',
  },
];

export const INCHEIERE_CONTENT = {
  title: 'Încheiere',
  subtitle: 'Sinteza valorii estetice și filozofice a operei · Eseul structurat',
  intro:
    'Când cântecul menestrelului se stinge, rămâne ecoul unei întrebări despre demnitate, măsură și lumină; aceste rânduri adună esența operei și deschid drumul către construcția eseului.',
  paragraphs: [
    '„Riga Crypto și lapona Enigel” rămâne una dintre cele mai originale creații ale literaturii române interbelice, realizând o sinteză desăvârșită între rădăcinile baladei tradiționale și profunzimea filozofică a modernismului. Aparent simplu în alcătuirea epică, poemul deschide un amplu spațiu de reflecție asupra cunoașterii, iubirii și asumării propriei condiții.',
    'Prin rigoarea construcției în ramă, densitatea simbolurilor solare și vegetale, amestecul inovator al registrelor lexicale și rafinamentul prozodic, Ion Barbu dovedește că rigoarea geometrică a spiritului poate da naștere unei muzicalități poetice inconfundabile. Eșecul tragic al rigăi Crypto și statornicia luminoasă a laponei Enigel alcătuiesc împreună o lecție perenă despre echilibrul dintre aspirație și limită.',
  ],
};

export const ESEU_STATEMENT = {
  intro:
    'Redactează un eseu de minimum 400 de cuvinte, în care să prezinți particularităţi ale unui text poetic studiat, aparţinând lui Ion Barbu. În elaborarea eseului, vei avea în vedere următoarele repere:',
  bullets: [
    {
      text: '– evidenţierea a două trăsături care permit încadrarea textului poetic studiat într-o perioadă, într-un curent cultural/literar sau într-o orientare tematică',
      points: '(6 puncte)',
    },
    {
      text: '– comentarea a două imagini/idei poetice relevante pentru tema textului poetic studiat',
      points: '(6 puncte)',
    },
    {
      text: '– analiza a două elemente de compoziţie şi de limbaj, semnificative pentru textul poetic ales (de exemplu: titlu, incipit, relații de opoziție și de simetrie, motive poetice, figuri semantice, elemente de prozodie etc.)',
      points: '(6 puncte)',
    },
  ],
  noteTitle: 'Notă',
  noteSegments: [
    { text: 'Ordinea integrării reperelor în cuprinsul eseului este la alegere. Pentru conţinutul eseului, vei primi ' },
    { text: '18 puncte', isPoint: true },
    { text: ' (câte ' },
    { text: '6 puncte', isPoint: true },
    { text: ' pentru fiecare cerinţă/reper). Pentru redactarea eseului, vei primi ' },
    { text: '12 puncte', isPoint: true },
    { text: ' (existența părților componente – introducere, cuprins, încheiere – ' },
    { text: '1 punct', isPoint: true },
    { text: '; logica înlănțuirii ideilor – ' },
    { text: '1 punct', isPoint: true },
    { text: '; abilități de analiză și de argumentare – ' },
    { text: '3 puncte', isPoint: true },
    { text: '; utilizarea limbii literare – ' },
    { text: '2 puncte', isPoint: true },
    { text: '; ortografia – ' },
    { text: '2 puncte', isPoint: true },
    { text: '; punctuaţia – ' },
    { text: '2 puncte', isPoint: true },
    { text: '; așezarea în pagină, lizibilitatea – ' },
    { text: '1 punct', isPoint: true },
    { text: '). În vederea acordării punctajului pentru redactare, eseul trebuie să aibă minimum 400 de cuvinte şi să dezvolte subiectul propus.' },
  ],
};

export const ESEU_STRUCTURE_SECTIONS = [
  {
    part: 'Introducere',
    pointsLabel: 'contextualizare · autor · operă · teză',
    paragraphs: [
      'Se fixează locul lui Ion Barbu (pseudonimul matematicianului Dan Barbilian) în literatura română interbelică și în direcția modernistă promovată de Eugen Lovinescu prin revista „Sburătorul”. Se menționează încadrarea baladei în etapa baladică și orientală a creației (potrivit clasificării lui Tudor Vianu), publicarea inițială în mai 1924 („Revista română”) și includerea în volumul „Joc secund” (1930). Se formulează teza centrală: poemul îmbină forma accesibilă a baladei culte cu o alegorie filozofică a cunoașterii și a incompatibilității dintre două regnuri.',
    ],
  },
  {
    part: 'Reperul 1 — Încadrarea în perioadă și curent literar',
    pointsBadge: '6 puncte',
    pointsLabel: 'două trăsături moderniste ilustrate pe text',
    paragraphs: [
      'Trăsătura 1: Dimensiunea filozofică și alegoria cunoașterii. Depășind sentimentalismul tradițional, textul propune o poezie-idee structurată pe opoziția dintre principiul dionisiac/instinctual (Crypto, ființă a umbrei) și cel apolinic/rațional (Enigel, căutătoare a „soarelui-nțelept”). Conflictul atinge apogeul în sentința finală despre limitele ontologice: „Că sufletul nu e fântână / Decât la om, fiară bătrână”.',
      'Trăsătura 2: Subminarea convențiilor tradiționale (antieroul, grotescul și inovația formală). Tiparul baladei clasice și cel al „Luceafărului” eminescian sunt inversate: Crypto este un fals suveran, ironic numit „rigă spân”, bârfit și ocărât chiar de supușii săi („Sterp îl făceau și nărăvaș”), iar deznodământul alunecă spre estetica urâtului („pielea-i cheală”, „Venin și roșu untdelemn”, „măsălarița-mireasă”). În același timp, limbajul ermetic moderat și prozodia oscilantă confirmă estetica modernistă.',
    ],
  },
  {
    part: 'Reperul 2 — Comentarea a două imagini / idei poetice relevante pentru temă',
    pointsBadge: '6 puncte',
    pointsLabel: 'tema iubirii imposibile și a cunoașterii',
    paragraphs: [
      'Prima imagine / idee poetică: Visul polar și aspirația spre „soarele-nțelept” (str. 17–20). Aflată în transhumanță, Enigel își mărturisește idealul spiritual prin metafore geometrice și reflexive: „Greu taler scump cu margini verzi / De aur” și „roata albă mi-e stăpână, / Ce zace-n sufletul-fântână”. Distincția „La soare, roata se mărește; / La umbră, numai carnea crește” sintetizează tema incompatibilității dintre evoluția spirituală și stagnarea pur biologică.',
      'A doua imagine / idee poetică: Metamorfoza rigăi Crypto sub soarele la zenit (str. 23–27). Incapabil să suporte oglindirea astrală („De zece ori, fără sfială, / Se oglindi în pielea-i cheală”), sucul dulce al ciupercii se transformă în venin, iar inima îi plesnește. Pierderea minții și nunta parodică alături de „măsălarița-mireasă” și „Laurul-Balaurul” demonstrează tragic că încălcarea limitelor propriului regn conduce la autodistrugere.',
    ],
  },
  {
    part: 'Reperul 3 — Analiza a două elemente de compoziție și de limbaj',
    pointsBadge: '6 puncte',
    pointsLabel: 'titlu · construcție în ramă · opoziții · limbaj și prozodie',
    paragraphs: [
      'Elementul 1: Titlul și relațiile de opoziție. Titlul „Riga Crypto și lapona Enigel” amintește de cuplurile celebre din literatura universală, dar alătură paradoxal o ființă vegetală ironizată arhaic („rigă”, trimițând prin „Crypto” la criptogame și taină) și o prezență umană angelică (numele „Enigel” sugerând în suedeză „înger”). Întreaga construcție funcționează pe simetrii și antiteze: nord/sud, gheață/humă, soare/umbră, suflet/carne.',
      'Elementul 2: Structura în ramă, limbajul inovator și prozodia. Textul se organizează ca o povestire în ramă (str. 1–4 introduc menestrelul și nuntașul prin tehnica „punerii în abis”, însă rama nu se mai închide la final), împărțită în cinci secvențe. La nivelul expresivității, se îmbină arhaismele/regionalismele („puiacă”, „mânătarcă”, „beteli cu funtă”) cu lexicul filozofic, iar str. inegale (4–7 versuri), rima oscilantă și versul scurt „De Enigel” creează o muzicalitate modernă, profund sugestivă.',
    ],
  },
  {
    part: 'Încheiere',
    pointsLabel: 'concluzie sintetică și evaluare estetică',
    paragraphs: [
      'Se reia succint teza demonstrată: „Riga Crypto și lapona Enigel” îmbină farmecul narativ al baladei culte cu profunzimea reflecției moderniste, transformând povestea neîmplinită a două ființe opuse într-o parabolă a cunoașterii și a demnității umane. Valoarea durabilă a operei rezidă în originalitatea viziunii și în rafinamentul limbajului poetic al lui Ion Barbu.',
    ],
  },
];

export const DICTIONARY_ENTRIES: DictionaryEntry[] = [
  // ---------- arhaisme și regionalisme ----------
  {
    term: 'adăsta (a)',
    category: 'arhaisme și regionalisme',
    definition: 'A zăbovi, a sta pe loc, a aștepta; în poem sugerează scurgerea implacabilă a timpului.',
    context: '„Dar timpul, vezi, nu adăsta” (str. 21).',
    linkTarget: { section: 'text', stanza: 21 },
  },
  {
    term: 'bârfi (a)',
    category: 'arhaisme și regionalisme',
    definition: 'A vorbi pe ascuns, a murmura despre cineva, a ponegri sau a colporta zvonuri răutăcioase.',
    context: '„Dar printre ei bârfeau bureții / De-o vrăjitoare mânătarcă” (str. 6).',
    linkTarget: { section: 'text', stanza: 6 },
  },
  {
    term: 'beteli',
    category: 'arhaisme și regionalisme',
    definition: 'Panglici înguste, șnururi ornamentale sau fire strălucitoare folosite la împodobirea pălăriilor ori a straielor festive de nuntă.',
    context: '„Cu pungi, panglici, beteli cu funtă” (str. 1).',
    linkTarget: { section: 'text', stanza: 1 },
  },
  {
    term: 'crai',
    category: 'arhaisme și regionalisme',
    definition: 'Rege, principe, domnitor; folosit în poem alături de „rigă” pentru a accentua contrastul ironic dintre titulatura măreață și neputința personajului.',
    context: '„Crai Crypto, inimă ascunsă” (str. 5).',
    linkTarget: { section: 'text', stanza: 5 },
  },
  {
    term: 'eunuc',
    category: 'arhaisme și regionalisme',
    definition: 'Slujitor de curte aflat în preajma suveranului; simbolizează în poem sterilitatea și decrepitudinea împărăției lui Crypto.',
    context: '„Cu eunucul lui bătrân” (str. 10).',
    linkTarget: { section: 'text', stanza: 10 },
  },
  {
    term: 'funtă',
    category: 'arhaisme și regionalisme',
    definition: 'Fundă (variantă arhaică sau regională), nod decorativ de panglică dăruit lăutarului la nuntă.',
    context: '„beteli cu funtă” (str. 1).',
    linkTarget: { section: 'text', stanza: 1 },
  },
  {
    term: 'îndărătnic',
    category: 'arhaisme și regionalisme',
    definition: 'Încăpățânat, greu de înduplecat, reticent în a răspunde unei cereri.',
    context: '„Mult îndărătnic menestrel” (str. 2).',
    linkTarget: { section: 'text', stanza: 2 },
  },
  {
    term: 'menestrel',
    category: 'arhaisme și regionalisme',
    definition: 'Cântăreț și poet rătăcitor din Evul Mediu occidental, invitat la ospețe nobiliare; în baladă este povestitorul liric îndemnat să cânte legenda lui Crypto.',
    context: '„Menestrel trist, mai aburit” (str. 1).',
    linkTarget: { section: 'text', stanza: 1 },
  },
  {
    term: 'nărăvaș',
    category: 'arhaisme și regionalisme',
    definition: 'Capricios, încăpățânat, cu apucături rele, potrivnic rânduielii firești.',
    context: '„Sterp îl făceau și nărăvaș” (str. 7).',
    linkTarget: { section: 'text', stanza: 7 },
  },
  {
    term: 'ocărî (a)',
    category: 'arhaisme și regionalisme',
    definition: 'A certa aspru, a mustra, a batjocori sau a insulta pe cineva.',
    context: '„Din gropi ieșeau să-l ocărască” (str. 7).',
    linkTarget: { section: 'text', stanza: 7 },
  },
  {
    term: 'pădureț',
    category: 'arhaisme și regionalisme',
    definition: 'Sălbatic, crescut liber în pădure; desemnează aici viețuitoarele mărunte ale codrului care cercetează poiana rigăi.',
    context: '„Des cercetat de pădureți” (str. 5).',
    linkTarget: { section: 'text', stanza: 5 },
  },
  {
    term: 'pecete',
    category: 'arhaisme și regionalisme',
    definition: 'Sigiliu, semn întipărit; în str. 24 sugerează stigmatele arzătoare ale soarelui care sparg pălăria ciupercii.',
    context: '„Spre zece vii peceți de semn” (str. 24).',
    linkTarget: { section: 'text', stanza: 24 },
  },
  {
    term: 'pre',
    category: 'arhaisme și regionalisme',
    definition: 'Formă veche a prepoziției „pe”, păstrată în vorbirea arhaică ori solemnă.',
    context: '„Laponă mică, liniștită, / Cu piei, pre nume Enigel.” (str. 8).',
    linkTarget: { section: 'text', stanza: 8 },
  },
  {
    term: 'preacuminte',
    category: 'arhaisme și regionalisme',
    definition: 'Foarte înțeleaptă, chibzuită, stăpână pe sine; epitet moral arhaic atribuit laponei Enigel.',
    context: '„— Plângi, preacuminte Enigel!” (str. 22).',
    linkTarget: { section: 'text', stanza: 22 },
  },
  {
    term: 'puiacă',
    category: 'arhaisme și regionalisme',
    definition: 'Termen regional sau creație poetică desemnând un săculeț, o traistă ori un vas în care se culeg fructe de pădure.',
    context: '„Ia-i și toarnă-i în puiacă.” (str. 11).',
    linkTarget: { section: 'text', stanza: 11 },
  },
  {
    term: 'rigă',
    category: 'arhaisme și regionalisme',
    definition: 'Rege, suveran, cârmuitor; cuvânt cu valoare ironică în poem, aplicat unui conducător neputincios al ciupercilor.',
    context: '„Cu Enigel și riga Crypto.” (str. 3).',
    linkTarget: { section: 'text', stanza: 3 },
  },
  {
    term: 'spân',
    category: 'arhaisme și regionalisme',
    definition: 'Lipsit de barbă și mustață; în folclorul românesc adesea purtător al unor trăsături echivoce sau rău-prevestitoare.',
    context: '„Când lângă sân, un rigă spân” (str. 10).',
    linkTarget: { section: 'text', stanza: 10 },
  },
  {
    term: 'sterp',
    category: 'arhaisme și regionalisme',
    definition: 'Neroditor, lipsit de rod și de putere creatoare.',
    context: '„Sterp îl făceau și nărăvaș, / Că nu voia să înflorească.” (str. 7).',
    linkTarget: { section: 'text', stanza: 7 },
  },
  {
    term: 'taler',
    category: 'arhaisme și regionalisme',
    definition: 'Monedă veche din argint sau aur, cu formă rotundă și plată; metaforă geometrică a discului solar.',
    context: '„Greu taler scump cu margini verzi / De aur” (str. 18).',
    linkTarget: { section: 'text', stanza: 18 },
  },
  {
    term: 'urgisit',
    category: 'arhaisme și regionalisme',
    definition: 'Năpăstuit, nedreptățit, condamnat la o existență aspră și neprielnică.',
    context: '„În țări de gheață urgisită” (str. 8).',
    linkTarget: { section: 'text', stanza: 8 },
  },
  {
    term: 'vecinic',
    category: 'arhaisme și regionalisme',
    definition: 'Formă arhaică pentru „veșnic, etern”.',
    context: '„La vecinic tron, de rouă parcă!” (str. 6).',
    linkTarget: { section: 'text', stanza: 6 },
  },

  // ---------- elemente din natură ----------
  {
    term: 'burete',
    category: 'elemente din natură',
    definition: 'Denumire populară pentru ciupercile de pădure; în baladă desemnează supușii regnului inferior condus de Crypto.',
    context: '„Împărățea peste bureți” (str. 5).',
    linkTarget: { section: 'text', stanza: 5 },
  },
  {
    term: 'criptogame',
    category: 'elemente din natură',
    definition: 'Plante inferioare fără flori și semințe adevărate (ciuperci, alge, ferigi, mușchi), care se înmulțesc prin spori. Cuvântul a inspirat numele lui Crypto.',
    linkTarget: { section: 'titlul', highlight: 'criptogame' },
  },
  {
    term: 'fragi',
    category: 'elemente din natură',
    definition: 'Fructe mici de pădure, dulci și aromate, folosite de Crypto drept ofrandă și ispită senzorială pentru Enigel.',
    context: '„Uite fragi, ție dragi” (str. 11).',
    linkTarget: { section: 'text', stanza: 11 },
  },
  {
    term: 'ghioci și toporași',
    category: 'elemente din natură',
    definition: 'Flori timpurii de primăvară; spre deosebire de ciupercă, acestea înfloresc și au rolul de a-l mustra pe Crypto pentru sterilitatea lui.',
    context: '„Și răi ghioci și toporași / Din gropi ieșeau să-l ocărască” (str. 7).',
    linkTarget: { section: 'text', stanza: 7 },
  },
  {
    term: 'humă',
    category: 'elemente din natură',
    definition: 'Pământ lutos, argilos, umed și alunecos, caracteristic locurilor umbroase unde trăiesc ciupercile.',
    context: '„În pat de râu și-n humă unsă” (str. 5).',
    linkTarget: { section: 'text', stanza: 5 },
  },
  {
    term: 'Laurul-Balaurul',
    category: 'elemente din natură',
    definition: 'Denumire populară a ciumăfaiei (Datura stramonium), plantă sălbatică foarte otrăvitoare, cu efecte halucinogene; însoțitor al rigăi în nebunie.',
    context: '„Cu Laurul-Balaurul, / Să toarne-n lume aurul” (str. 27).',
    linkTarget: { section: 'text', stanza: 27 },
  },
  {
    term: 'mânătarcă',
    category: 'elemente din natură',
    definition: 'Hrib, ciupercă mare de pădure; în poem este personificată ironic ca „vrăjitoare” a „fântânii tinereții”.',
    context: '„De-o vrăjitoare mânătarcă” (str. 6).',
    linkTarget: { section: 'text', stanza: 6 },
  },
  {
    term: 'măsălariță',
    category: 'elemente din natură',
    definition: 'Plantă ierboasă toxică (Hyoscyamus niger), asociată popular cu nebunia și vrăjitoria; mireasa parodică a lui Crypto.',
    context: '„Cu măsălarița-mireasă, / Să-i ție de împărăteasă.” (str. 27).',
    linkTarget: { section: 'text', stanza: 27 },
  },
  {
    term: 'mușchi (crud)',
    category: 'elemente din natură',
    definition: 'Plantă criptogamă mică, verde și catifelată, care formează un covor moale pe solul umed al pădurii; loc de popas pentru Enigel și turmele ei.',
    context: '„Ea poposi pe mușchiul crud” (str. 9).',
    linkTarget: { section: 'text', stanza: 9 },
  },
  {
    term: 'ren',
    category: 'elemente din natură',
    definition: 'Mamifer rumegător adaptat zonelor polare reci, cu coarne ramificate; însoțitor al laponei în drumul transhumanței spre sud.',
    context: '„În noul an, să-și ducă renii” (str. 9).',
    linkTarget: { section: 'text', stanza: 9 },
  },
  {
    term: 'transhumanță',
    category: 'elemente din natură',
    definition: 'Migrație sezonieră a păstorilor și a turmelor între zonele de iernat și cele de pășunat; simbolizează în baladă drumul inițiatic al laponei spre sud.',
    context: '„De la iernat, la pășunat” (str. 9 · Structura).',
    linkTarget: { section: 'structura', highlight: 'transhumanță' },
  },
  {
    term: 'ursul alb',
    category: 'elemente din natură',
    definition: 'Animal emblematic al ținuturilor polare înghețate; invocat de Enigel ca dovadă a originii ei nordice.',
    context: '„Și ursul alb mi-e vărul drept” (str. 17).',
    linkTarget: { section: 'text', stanza: 17 },
  },

  // ---------- cuv. cu sens figurat ----------
  {
    term: 'aburit',
    category: 'cuv. cu sens figurat',
    definition: 'La propriu, acoperit de abur; cu sens figurat în poem înseamnă cu privirea încețoșată, ușor amețit de vin și de atmosfera melancolică de la finalul nunții.',
    context: '„Menestrel trist, mai aburit / Ca vinul vechi ciocnit la nuntă” (str. 1).',
    linkTarget: { section: 'text', stanza: 1 },
  },
  {
    term: 'alchimie (lexicală)',
    category: 'cuv. cu sens figurat',
    definition: 'Sensul propriu trimite la știința străveche de a preschimba metalele în aur; folosit figurat, desemnează meșteșugul subtil al poetului de a concentra și transfigura cuvintele în imagini sugestive.',
    linkTarget: { section: 'analiza', highlight: 'alchimia' },
  },
  {
    term: 'aprins (inel)',
    category: 'cuv. cu sens figurat',
    definition: 'Nu desemnează doar focul material, ci intensitatea incandescentă a cunoașterii solare care devine fatală pentru făptura nepregătită.',
    context: '„Dar soarele, aprins inel, / Se oglindi adânc în el” (str. 23).',
    linkTarget: { section: 'text', stanza: 23 },
  },
  {
    term: 'coace (a se)',
    category: 'cuv. cu sens figurat',
    definition: 'Pentru fructe înseamnă maturizare; folosit figurat și ironic de Enigel față de o ciupercă, sugerează imposibilitatea evoluției și echivalează cu pieirea.',
    context: '„Lasă. — Așteaptă de te coace.” (str. 14).',
    linkTarget: { section: 'text', stanza: 14 },
  },
  {
    term: 'culege (a)',
    category: 'cuv. cu sens figurat',
    definition: 'La sens propriu, a strânge plante sau fructe; cu sens figurat exprimă atracția sentimentală, ispita de a accepta iubirea lui Crypto și de a renunța la idealul solar.',
    context: '„Dacă pleci să culegi, / Începi, rogu-te, cu mine.” (str. 13).',
    linkTarget: { section: 'text', stanza: 13 },
  },
  {
    term: 'fiară (bătrână)',
    category: 'cuv. cu sens figurat',
    definition: 'Sugerează vechimea, forța interioară și rezistența omului pe scara evoluției — singura ființă în stare să îndure lumina necruțătoare a rațiunii.',
    context: '„Decât la om, fiară bătrână” (str. 25).',
    linkTarget: { section: 'text', stanza: 25 },
  },
  {
    term: 'fraged (somn)',
    category: 'cuv. cu sens figurat',
    definition: 'Sensul propriu (tânăr, moale) este transferat asupra stării de somn, sugerând refugiul vulnerabil și lipsit de efort al ciupercii în umbră.',
    context: '„În somn fraged și răcoare.” (str. 15).',
    linkTarget: { section: 'text', stanza: 15 },
  },
  {
    term: 'fântână (sufletul)',
    category: 'cuv. cu sens figurat',
    definition: 'Depășește înțelesul obișnuit de izvor de apă și desemnează adâncimea conștiinței omenești, capabilă să reflecte lumina cunoașterii fără a se distruge.',
    context: '„Că sufletu-i fântână-n piept” (str. 19).',
    linkTarget: { section: 'text', stanza: 19 },
  },
  {
    term: 'înflori (a)',
    category: 'cuv. cu sens figurat',
    definition: 'Pentru Crypto, verbul capătă valoare figurată de desăvârșire, rodire biologică și afirmare plenară a vieții.',
    context: '„Sterp îl făceau și nărăvaș, / Că nu voia să înflorească.” (str. 7).',
    linkTarget: { section: 'text', stanza: 7 },
  },
  {
    term: 'roată (albă)',
    category: 'cuv. cu sens figurat',
    definition: 'Reprezintă metaforic rațiunea pură, spiritul lucid și conștiința umană aflată în continuă expansiune sub lumina soarelui.',
    context: '„Și roata albă mi-e stăpână, / Ce zace-n sufletul-fântână.” (str. 19).',
    linkTarget: { section: 'text', stanza: 19 },
  },
  {
    term: 'spartul (nunții)',
    category: 'cuv. cu sens figurat',
    definition: 'Sensul propriu evocă spargerea unui obiect; în expresia „la spartul nunții” capătă înțelesul de sfârșit al petrecerii, când oaspeții se retrag în tihnă.',
    context: '„La spartul nunții, în cămară.” (str. 4).',
    linkTarget: { section: 'text', stanza: 4 },
  },
  {
    term: 'stins (cântec)',
    category: 'cuv. cu sens figurat',
    definition: 'În acest context, „stins” înseamnă „spus încet”, cu glas potolit, domol și melancolic, fără avântul vesel al petrecerii de odinioară.',
    context: '„Azi zi-mi-l stins, încetinel” (str. 4).',
    linkTarget: { section: 'text', stanza: 4 },
  },
  {
    term: 'torcând (verdeață)',
    category: 'cuv. cu sens figurat',
    definition: 'A toarce nu trimite aici la firul de lână, ci la murmurul continuu al visului în care lapona absoarbe liniștea și prospețimea poienii.',
    context: '„Lin adormi, torcând verdeață” (str. 10).',
    linkTarget: { section: 'text', stanza: 10 },
  },
  {
    term: 'umbră',
    category: 'cuv. cu sens figurat',
    definition: 'Dincolo de lipsa luminii fizice, desemnează existența instinctuală, limitată la materie și lipsită de aspirație spirituală.',
    context: '„La umbră, numai carnea crește” (str. 20).',
    linkTarget: { section: 'text', stanza: 20 },
  },

  // ---------- neologisme (termeni din cadrul teoretic, analiză și interpretare) ----------
  {
    term: 'ambiguitate',
    category: 'neologisme',
    definition: 'Posibilitatea unui cuvânt ori a unui enunț de a primi mai multe interpretări simultane; în teoria modernismului sporește densitatea sugestivă a versurilor.',
    linkTarget: { section: 'crt-lit-general', highlight: 'ambiguitate' },
  },
  {
    term: 'apolinic',
    category: 'neologisme',
    definition: 'Principiu estetic și filozofic asociat rațiunii, ordinii, măsurii și luminii solare (de la zeul Apollo); în analiză o caracterizează pe Enigel.',
    linkTarget: { section: 'crt-lit-arg', highlight: 'apolinic' },
  },
  {
    term: 'baladesc',
    category: 'neologisme',
    definition: 'Care ține de structura, tonul narativ și tensiunea dramatică specifice baladei.',
    linkTarget: { section: 'opinii', highlight: 'baladescului' },
  },
  {
    term: 'contingent',
    category: 'neologisme',
    definition: 'Care ține de întâmplător, efemer și concret; în concepția lui Ion Barbu, realul contingent este transfigurat de artă într-o ordine ideală.',
    linkTarget: { section: 'conceptia', highlight: 'contingent' },
  },
  {
    term: 'decrepitudine',
    category: 'neologisme',
    definition: 'Stare avansată de slăbiciune, degradare fizică ori declin; ilustrează în interpretare neputința împărăției vegetale a lui Crypto.',
    linkTarget: { section: 'crt-lit-arg', highlight: 'antieroul' },
  },
  {
    term: 'depersonalizare',
    category: 'neologisme',
    definition: 'Îndepărtarea eului poetic de confesiunea sentimentală personală, pentru a exprima idei obiective și universale.',
    linkTarget: { section: 'crt-lit-general', highlight: 'depersonalizare' },
  },
  {
    term: 'diegeză',
    category: 'neologisme',
    definition: 'Universul narativ construit într-o operă, cu evenimentele, spațiile și planurile ei temporale; organizează cele cinci secvențe ale baladei.',
    linkTarget: { section: 'structura', highlight: 'diegezei' },
  },
  {
    term: 'dionisiac',
    category: 'neologisme',
    definition: 'Principiu filozofic legat de instinct, vitalitate telurică și impuls irațional (de la zeul Dionysos); îl definește în analiză pe Crypto.',
    linkTarget: { section: 'crt-lit-arg', highlight: 'dionisiac' },
  },
  {
    term: 'disonanță',
    category: 'neologisme',
    definition: 'Asociere neașteptată, tensionată și nearmonioasă de sunete, imagini ori sensuri, specifică poeticii moderne descrise de Hugo Friedrich.',
    linkTarget: { section: 'crt-lit-general', highlight: 'disonanță' },
  },
  {
    term: 'elevație',
    category: 'neologisme',
    definition: 'Ridicare spirituală, noblețe a cugetului și aspirație către idealuri înalte; definește atitudinea laponei față de cunoaștere.',
    linkTarget: { section: 'titlul', highlight: 'elevația' },
  },
  {
    term: 'eliptic',
    category: 'neologisme',
    definition: 'Concentrat prin omiterea unor cuvinte subînțelese; definește sintaxa densă din etapa ermetică a lui Ion Barbu.',
    linkTarget: { section: 'conceptia', highlight: 'eliptică' },
  },
  {
    term: 'ermetism',
    category: 'neologisme',
    definition: 'Orientare a liricii moderne ce mizează pe cifrare, abstracție, concizie maximă și sensuri ascunse accesibile prin reflecție atentă.',
    linkTarget: { section: 'conceptia', highlight: 'ermetică' },
  },
  {
    term: 'etiologic',
    category: 'neologisme',
    definition: 'Care explică originea ori cauza unui fenomen; în baladă trimite la explicația poetică a apariției ciupercilor otrăvitoare.',
    linkTarget: { section: 'specia', highlight: 'etiologice' },
  },
  {
    term: 'exegeză',
    category: 'neologisme',
    definition: 'Interpretare riguroasă, critică și documentată a unui text literar; exegetul este cercetătorul care îl comentează avizat.',
    linkTarget: { section: 'opinii', highlight: 'Exegetul' },
  },
  {
    term: 'fabulativ',
    category: 'neologisme',
    definition: 'Care cuprinde o întâmplare imaginară, cu caracter de poveste sau legendă; trăsătură definitorie a baladei culte.',
    linkTarget: { section: 'specia', highlight: 'fabulativ' },
  },
  {
    term: 'frontispiciu',
    category: 'neologisme',
    definition: 'Partea de deschidere a unei cărți ori a unei clădiri; cu sens literar, desemnează titlul și formulele inițiale care anunță tema unei opere.',
    linkTarget: { section: 'analiza', highlight: 'frontispiciu' },
  },
  {
    term: 'hybris',
    category: 'neologisme',
    definition: 'Îndrăzneală nemăsurată, trufie de a depăși limitele firești ale propriei condiții, pedepsită tragic; explică eșecul lui Crypto.',
    linkTarget: { section: 'tema', highlight: 'hybrisul' },
  },
  {
    term: 'incandescent',
    category: 'neologisme',
    definition: 'Aprins la o temperatură foarte înaltă, strălucitor și arzător; caracterizează în analiză soarele la zenit.',
    linkTarget: { section: 'limbaj', highlight: 'incandescentă' },
  },
  {
    term: 'incompatibilitate',
    category: 'neologisme',
    definition: 'Imposibilitatea ca două ființe ori principii opuse să coexiste armonios; axa conflictului dintre lumea lui Crypto și cea a lui Enigel.',
    linkTarget: { section: 'tema', highlight: 'incompatibilitatea' },
  },
  {
    term: 'intertext',
    category: 'neologisme',
    definition: 'Dialog implicit ori aluzie la alte opere literare anterioare (precum „Tristan și Isolda” sau „Romeo și Julieta”).',
    linkTarget: { section: 'titlul', highlight: 'intertext' },
  },
  {
    term: 'lexic / lexical',
    category: 'neologisme',
    definition: 'Totalitatea cuvintelor unei limbi ori ale unui text literar; modul în care poetul îmbină arhaismele cu neologismele și termenii rari.',
    linkTarget: { section: 'crt-lit-arg', highlight: 'lexicale' },
  },
  {
    term: 'metamorfoză',
    category: 'neologisme',
    definition: 'Transformare profundă de formă și natură; în finalul baladei desemnează preschimbarea ciupercii comestibile în ciupercă toxică.',
    linkTarget: { section: 'structura', highlight: 'Metamorfoza' },
  },
  {
    term: 'ocult',
    category: 'neologisme',
    definition: 'Ascuns, tainic, accesibil doar privirii inițiate; folosit de George Călinescu pentru corespondențele secrete dintre simboluri.',
    linkTarget: { section: 'opinii', highlight: 'oculte' },
  },
  {
    term: 'ontologic',
    category: 'neologisme',
    definition: 'Care privește natura profundă a existenței și treptele ființării; în analiză separă regnul vegetal de cel uman.',
    linkTarget: { section: 'tema', highlight: 'ontologice' },
  },
  {
    term: 'oximoron',
    category: 'neologisme',
    definition: 'Figură de stil constând în alăturarea a doi termeni cu sensuri contradictorii, pentru a crea o imagine poetică surprinzătoare (de ex., „lămpi de gheață”).',
    linkTarget: { section: 'limbaj', highlight: 'Oximoronul' },
  },
  {
    term: 'parnasian',
    category: 'neologisme',
    definition: 'Care aparține orientării estetice a impersonalității, rigoarei formale și frumuseții plastice reci; desemnează prima etapă a liricii lui Ion Barbu.',
    linkTarget: { section: 'conceptia', highlight: 'parnasiană' },
  },
  {
    term: 'pitagorism',
    category: 'neologisme',
    definition: 'Viziune inspirată de filozoful și matematicianul Pitagora, potrivit căreia universul este guvernat de număr, armonie și proporție.',
    linkTarget: { section: 'opinii', highlight: 'pitagorismul' },
  },
  {
    term: 'polisemantic',
    category: 'neologisme',
    definition: 'Care reunește mai multe înțelesuri suprapuse în același cuvânt ori imagine poetică.',
    linkTarget: { section: 'crt-lit-arg', highlight: 'polisemantic' },
  },
  {
    term: 'prozodie',
    category: 'neologisme',
    definition: 'Totalitatea regulilor privind măsura versurilor, ritmul, rima și organizarea strofică a unei poezii.',
    linkTarget: { section: 'crt-lit-general', highlight: 'prozodiei' },
  },
  {
    term: 'sincronism',
    category: 'neologisme',
    definition: 'Principiu teoretic formulat de Eugen Lovinescu privind alinierea literaturii române la tendințele europene ale vremii.',
    linkTarget: { section: 'crt-lit-general', highlight: 'sincronismul' },
  },
  {
    term: 'teluric',
    category: 'neologisme',
    definition: 'Legat de pământ, de lumea materială și de instinctele inferioare; în opoziție cu idealul solar, îl caracterizează pe Crypto.',
    linkTarget: { section: 'tema', highlight: 'teluric' },
  },
  {
    term: 'zenit',
    category: 'neologisme',
    definition: 'Punctul cel mai înalt atins de soare pe bolta cerească, în amiază; marchează clipa fatală a arderii rigăi.',
    linkTarget: { section: 'structura', highlight: 'zenit' },
  },
];
