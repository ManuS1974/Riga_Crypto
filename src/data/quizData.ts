import { QuizLinkTarget, QuizQuestion } from '../types';

/**
 * 40 verified items: 20 reading/verses ('lectura') + 20 theory/analysis ('teorie').
 * Each item has exactly 5 options ('a'..'e'), 1 or max 2 correct answers,
 * and exact `correctLinks` pointing to the supporting stanza/passage in the app.
 */
export const QUIZ_BANK: QuizQuestion[] = [
  // ==================== LECTURĂ / VERSURI (20) ====================
  {
    id: 'L01',
    category: 'lectura',
    question: 'Cine îi cere menestrelului să spună cântecul despre Crypto și Enigel în secvența de ramă?',
    options: [
      'Nuntașul fruntaș',
      'Cuscrul mare',
      'Vrăjitoarea mânătarcă',
      'Eunucul cel bătrân',
      'Mireasa împărătească',
    ],
    correctIndices: [0],
    correctLinks: {
      0: { section: 'text', stanza: 3 },
    },
    explanation: 'În strofele 2–4, nuntașul fruntaș îi cere menestrelului cântecul: „Zi-mi de lapona Enigel / Și Crypto, regele-ciupearcă!”.',
  },
  {
    id: 'L02',
    category: 'lectura',
    question: 'Ce obiecte și podoabe primește menestrelul în dar de la cuscrul mare?',
    options: [
      'Pungi, panglici și beteli cu funtă',
      'Un inel de aur și un taler',
      'Piei de ren și fragi fragezi',
      'Un pahar de vin vechi',
      'Trei covoare de răcoare',
    ],
    correctIndices: [0],
    correctLinks: {
      0: { section: 'text', stanza: 1 },
    },
    explanation: 'Strofa 1 precizează darurile: „De cuscrul mare dăruit / Cu pungi, panglici, beteli cu funtă”.',
  },
  {
    id: 'L03',
    category: 'lectura',
    question: 'Unde și în ce moment al petrecerii este rostit cântecul cerut de nuntaș?',
    options: [
      'În mijlocul pădurii, la lăsarea nopții',
      'La spartul nunții, în cămară',
      'Pe țărmul înghețat al nordului',
      'În zori, la răsăritul soarelui',
      'În poiana cu mușchi crud',
    ],
    correctIndices: [1],
    correctLinks: {
      1: { section: 'text', stanza: 4 },
    },
    explanation: 'Strofa 4 fixează cadrul: „Azi zi-mi-l stins, încetinel, / La spartul nunții, în cămară.”',
  },
  {
    id: 'L04',
    category: 'lectura',
    question: 'Care două flori ies din gropi pentru a-l ocărî pe craiul Crypto?',
    options: [
      'Ghiocii',
      'Toporașii',
      'Lăcrămioarele',
      'Crinii',
      'Viorelele',
    ],
    correctIndices: [0, 1],
    correctLinks: {
      0: { section: 'text', stanza: 7 },
      1: { section: 'text', stanza: 7 },
    },
    explanation: 'Strofa 7 consemnează: „Și răi ghioci și toporași / Din gropi ieșeau să-l ocărască”.',
  },
  {
    id: 'L05',
    category: 'lectura',
    question: 'Care sunt motivele pentru care florile și bureții îl batjocoresc pe Crypto?',
    options: [
      'Îl numesc sterp pentru că nu voia să înflorească',
      'Îl acuză că a furat aurul din munte',
      'Îl consideră nărăvaș',
      'Îl disprețuiesc pentru că se închină la soare',
      'Îl alungă din pricina prieteniei cu ursul alb',
    ],
    correctIndices: [0, 2],
    correctLinks: {
      0: { section: 'text', stanza: 7 },
      2: { section: 'text', stanza: 7 },
    },
    explanation: 'În strofa 7 se spune explicit: „Sterp îl făceau și nărăvaș, / Că nu voia să înflorească.”',
  },
  {
    id: 'L06',
    category: 'lectura',
    question: 'În ce spațiu își duce împărăția craiul Crypto, potrivit strofei a cincea?',
    options: [
      'În pat de râu și-n humă unsă',
      'Pe crestele înalte de gheață',
      'În inima deșertului arzător',
      'Sub coroana unui stejar bătrân',
      'Într-o peșteră luminată de făclii',
    ],
    correctIndices: [0],
    correctLinks: {
      0: { section: 'text', stanza: 5 },
    },
    explanation: 'Strofa 5 situează regatul vegetal: „În pat de râu și-n humă unsă, / Împărățea peste bureți”.',
  },
  {
    id: 'L07',
    category: 'lectura',
    question: 'Cum este caracterizată lapona Enigel în momentul apariției sale (strofa 8)?',
    options: [
      'Mică și liniștită',
      'Împodobită cu aur și mătase',
      'Trăitoare în țări de gheață, îmbrăcată cu piei',
      'Neînduplecată și ostilă cu animalele',
      'Plină de mânie împotriva soarelui',
    ],
    correctIndices: [0, 2],
    correctLinks: {
      0: { section: 'text', stanza: 8 },
      2: { section: 'text', stanza: 8 },
    },
    explanation: 'Strofa 8 o descrie ca „În țări de gheață urgisită”, „Laponă mică, liniștită, / Cu piei, pre nume Enigel.”',
  },
  {
    id: 'L08',
    category: 'lectura',
    question: 'Ce îi oferă riga Crypto laponei drept primă ispită când se apropie de ea în poiană?',
    options: [
      'Vin vechi și pungi cu galbeni',
      'Dulceață și fragi',
      'Un taler cu margini verzi de aur',
      'Lămpi de gheață aprinse',
      'Veșminte cusute din flori',
    ],
    correctIndices: [1],
    correctLinks: {
      1: { section: 'text', stanza: 11 },
    },
    explanation: 'Strofa 11 redă chemarea: „Ți-am adus dulceață, iacă. / Uite fragi, ție dragi, / Ia-i și toarnă-i în puiacă.”',
  },
  {
    id: 'L09',
    category: 'lectura',
    question: 'Cine îl însoțește pe Crypto când vine să o îmbie pe laponă în somn?',
    options: [
      'Eunucul lui bătrân',
      'Laurul-Balaurul',
      'Măsălarița-mireasă',
      'Cuscrul mare',
      'Ursul alb din nord',
    ],
    correctIndices: [0],
    correctLinks: {
      0: { section: 'text', stanza: 10 },
    },
    explanation: 'Strofa 10 precizează: „Când lângă sân, un rigă spân, / Cu eunucul lui bătrân, / Veni s-o-mbie, cu dulceață”.',
  },
  {
    id: 'L10',
    category: 'lectura',
    question: 'Ce îi recomandă lapona Enigel lui Crypto atunci când acesta i se oferă pe sine?',
    options: [
      'Să plece cu renii spre miazănoapte',
      'Să aștepte până se va coace',
      'Să ceară sfatul mânătărcilor',
      'Să își ascundă inima sub pământ',
      'Să se închine la vânt și la rouă',
    ],
    correctIndices: [1],
    correctLinks: {
      1: { section: 'text', stanza: 14 },
    },
    explanation: 'În strofa 14, Enigel încheie cu replica ironică: „Lasă. — Așteaptă de te coace.”',
  },
  {
    id: 'L11',
    category: 'lectura',
    question: 'Ce mărturisește Crypto că îl desparte de soare în strofa a cincisprezecea?',
    options: [
      'Dragostea pentru măsălariță',
      'Visuri sute, de măcel',
      'Frica de renii laponei',
      'Zăpezile adânci ale polului',
      'Lipsa unui tron de aur',
    ],
    correctIndices: [1],
    correctLinks: {
      1: { section: 'text', stanza: 15 },
    },
    explanation: 'Strofa 15 exprimă spaima de astru: „...dar vezi, de soare, / Visuri sute, de măcel, / Mă despart.”',
  },
  {
    id: 'L12',
    category: 'lectura',
    question: 'Cum descrie Crypto soarele în aceeași strofă (15)?',
    options: [
      'Roșu, mare',
      'Cu pete fel de fel',
      'Verde și înghețat',
      'Palid și liniștit',
      'Blând și răcoros',
    ],
    correctIndices: [0, 1],
    correctLinks: {
      0: { section: 'text', stanza: 15 },
      1: { section: 'text', stanza: 15 },
    },
    explanation: 'Crypto percepe astrul ca pe un dușman sângeros: „E roșu, mare, / Pete are fel de fel”.',
  },
  {
    id: 'L13',
    category: 'lectura',
    question: 'Pe cine îl numește Enigel „vărul drept” al ei, pentru a-și sublinia originea nordică?',
    options: [
      'Cerbul polar',
      'Ursul alb',
      'Renul cel mare',
      'Lupul argintiu',
      'Vântul de miazănoapte',
    ],
    correctIndices: [1],
    correctLinks: {
      1: { section: 'text', stanza: 17 },
    },
    explanation: 'În strofa 17, lapona mărturisește: „Că dacă-n iarnă sunt făcută, / Și ursul alb mi-e vărul drept”.',
  },
  {
    id: 'L14',
    category: 'lectura',
    question: 'Care este efectul soarelui asupra „roții albe” și ce se întâmplă la umbră, potrivit strofei 20?',
    options: [
      'La soare, roata se mărește',
      'La umbră, numai carnea crește',
      'La soare, carnea adoarme veșnic',
      'La umbră, sufletul devine fântână limpede',
      'La soare, vântul dezumflă roata albă',
    ],
    correctIndices: [0, 1],
    correctLinks: {
      0: { section: 'text', stanza: 20 },
      1: { section: 'text', stanza: 20 },
    },
    explanation: 'Strofa 20 opune explicit cele două principii: „La soare, roata se mărește; / La umbră, numai carnea crește”.',
  },
  {
    id: 'L15',
    category: 'lectura',
    question: 'De câte ori se oglindește soarele în „pielea-i cheală” a lui Crypto?',
    options: [
      'De trei ori',
      'De șapte ori',
      'De zece ori',
      'De o sută de ori',
      'O singură dată',
    ],
    correctIndices: [2],
    correctLinks: {
      2: { section: 'text', stanza: 23 },
    },
    explanation: 'Strofa 23 menționează cifra simbolică: „De zece ori, fără sfială, / Se oglindi în pielea-i cheală.”',
  },
  {
    id: 'L16',
    category: 'lectura',
    question: 'Ce cuvânt descrie ceea ce mustește din „funduri de blestem” după ce inima lui Crypto plesnește?',
    options: [
      'Apă de izvor și miere',
      'Venin și roșu untdelemn',
      'Rouă rece și cenușă',
      'Aur topit și argint',
      'Vin vechi de nuntă',
    ],
    correctIndices: [1],
    correctLinks: {
      1: { section: 'text', stanza: 24 },
    },
    explanation: 'Strofa 24 ilustrează transformarea toxică: „Venin și roșu untdelemn / Mustesc din funduri de blestem”.',
  },
  {
    id: 'L17',
    category: 'lectura',
    question: 'Care este definiția omului formulată în versurile strofei a douăzeci și cincea?',
    options: [
      'Fiară bătrână',
      'Înger căzut',
      'Crai al pădurii',
      'Făptură firavă',
      'Pelerin fără umbră',
    ],
    correctIndices: [0],
    correctLinks: {
      0: { section: 'text', stanza: 25 },
    },
    explanation: 'Sentința filozofică spune: „Că sufletul nu e fântână / Decât la om, fiară bătrână”.',
  },
  {
    id: 'L18',
    category: 'lectura',
    question: 'Care două plante/personaje îl însoțesc pe Crypto în rătăcirea sa nebună din ultima strofă?',
    options: [
      'Laurul-Balaurul',
      'Măsălarița-mireasă',
      'Toporașii din gropi',
      'Ghiocii cei răi',
      'Mânătărca vrăjitoare',
    ],
    correctIndices: [0, 1],
    correctLinks: {
      0: { section: 'text', stanza: 27 },
      1: { section: 'text', stanza: 27 },
    },
    explanation: 'Strofa finală (27) fixează nunta parodică alături de „Laurul-Balaurul” și „măsălarița-mireasă”.',
  },
  {
    id: 'L19',
    category: 'lectura',
    question: 'Cum este calificată lapona de către menestrel în momentul compătimirii din strofa 22?',
    options: [
      'Preacuminte Enigel',
      'Aspra Enigel',
      'Neîndurătoarea laponă',
      'Copila neștiutoare',
      'Cea pierdută-n vise',
    ],
    correctIndices: [0],
    correctLinks: {
      0: { section: 'text', stanza: 22 },
    },
    explanation: 'Versul de deschidere al strofei 22 conține apelativul „— Plângi, preacuminte Enigel!”.',
  },
  {
    id: 'L20',
    category: 'lectura',
    question: 'Ce face Crypto imediat după ce soarele a urcat „ca un inel”, potrivit strofei 22?',
    options: [
      'Aleargă alături de reni spre nord',
      'Se desface ușurel de Enigel, vrând să treacă spre umbră',
      'Îi cere laponei un taler de aur',
      'Îi imploră pe bureți să-l apere',
      'Înflorește sub razele calde',
    ],
    correctIndices: [1],
    correctLinks: {
      1: { section: 'text', stanza: 22 },
    },
    explanation: 'Strofa 22 descrie tentativa tardivă de retragere: „El se desface ușurel / De Enigel, / De partea umbrei moi, să treacă...”',
  },

  // ==================== TEORIE / ANALIZĂ (20) ====================
  {
    id: 'T01',
    category: 'teorie',
    question: 'În ce an a apărut inițial poemul în „Revista română” și în ce an a fost reluat în volumul „Joc secund”?',
    options: [
      '1924 în revistă',
      '1930 în volum',
      '1919 în revistă',
      '1935 în volum',
      '1921 în revistă',
    ],
    correctIndices: [0, 1],
    correctLinks: {
      0: { section: 'introducere', highlight: 'Publicarea operei în primul număr al „Revistei române”' },
      1: { section: 'introducere', highlight: 'Includerea textului în volumul reprezentativ „Joc secund”.' },
    },
    explanation: 'Poemul a apărut prima dată în mai 1924 în numărul 1 al „Revistei române” și a fost inclus în volumul „Joc secund” în 1930.',
  },
  {
    id: 'T02',
    category: 'teorie',
    question: 'În ce etapă a creației lui Ion Barbu (conform periodizării lui Tudor Vianu) se încadrează opera?',
    options: [
      'Etapa parnasiană',
      'Etapa baladică și orientală',
      'Etapa ermetică pură',
      'Etapa romantică de tinerețe',
      'Etapa neoclasică',
    ],
    correctIndices: [1],
    correctLinks: {
      1: { section: 'conceptia', highlight: 'Etapa baladică și orientală' },
    },
    explanation: 'Tudor Vianu încadrează balada „Riga Crypto și lapona Enigel” în etapa a doua, baladică și orientală.',
  },
  {
    id: 'T03',
    category: 'teorie',
    question: 'Ce critic literar a susținut formula celebră conform căreia poemul este un „Luceafărul cu rolurile inversate”?',
    options: [
      'Tudor Vianu',
      'Nicolae Manolescu',
      'Eugen Lovinescu',
      'Titu Maiorescu',
      'G. Ibrăileanu',
    ],
    correctIndices: [1],
    correctLinks: {
      1: { section: 'opinii', highlight: 'Luceafărul cu rolurile inversate' },
    },
    explanation: 'Nicolae Manolescu a consacrat această caracterizare, opunând cuplul eminescian (uman–suprauman) celui al lui Ion Barbu (infrauman–uman).',
  },
  {
    id: 'T04',
    category: 'teorie',
    question: 'Ce semnificație dobândește numele „Enigel” potrivit exegezelor privind originea sa suedeză?',
    options: [
      'Gheață veșnică',
      'Înger, îngeresc',
      'Fată de pădure',
      'Floare polară',
      'Stea rătăcitoare',
    ],
    correctIndices: [1],
    correctLinks: {
      1: { section: 'titlul', highlight: 'înger, îngeresc' },
    },
    explanation: 'Numele inventat de Ion Barbu trimite, conform exegezelor ulterioare, la un cuvânt suedez însemnând „înger, îngeresc”.',
  },
  {
    id: 'T05',
    category: 'teorie',
    question: 'Câte strofe alcătuiesc poemul și între ce limite variază numărul lor de versuri?',
    options: [
      '27 de strofe, între 4 și 7 versuri fiecare',
      '20 de strofe fixe de câte 4 versuri',
      '30 de strofe, între 4 și 8 versuri fiecare',
      '24 de strofe fixe de câte 5 versuri',
      '25 de strofe, între 2 și 6 versuri fiecare',
    ],
    correctIndices: [0],
    correctLinks: {
      0: { section: 'structura', highlight: 'alcătuit din 27 de str. inegale' },
    },
    explanation: 'Balada are 27 de strofe inegale, cu între 4 și 7 versuri (de exemplu, strofa 1 are 4 versuri, strofa 9 are 5, strofa 22 are 6, iar strofa 15 are 7).',
  },
  {
    id: 'T06',
    category: 'teorie',
    question: 'Care două procedee ilustrează subminarea convențiilor tradiționale și modernismul baladei?',
    options: [
      'Tehnica „punerii în abis” folosită paradoxal',
      'Construirea unui antierou cu trăsături grotești',
      'Exaltarea sentimentalismului rustic idilic',
      'Menținerea strictă a catrenului cu rimă constantă',
      'Eliminarea totală a simbolurilor și metaforelor',
    ],
    correctIndices: [0, 1],
    correctLinks: {
      0: { section: 'crt-lit-arg', highlight: 'Tehnica „punerii în abis”' },
      1: { section: 'crt-lit-arg', highlight: 'Antieroul și portretul grotesc' },
    },
    explanation: 'Modernismul operei se vădește prin „punerea în abis” (cântec de nuntă eșuată la o nuntă veselă) și portretul grotesc al falsului rege.',
  },
  {
    id: 'T07',
    category: 'teorie',
    question: 'Ce simbolizează arhaismul „rigă” asociat substantivului „Crypto” în titlu?',
    options: [
      'Un omagiu solemn adus monarhiei medievale',
      'Un titlu ironic și parodic aplicat unei ființe din regnul criptogamelor',
      'Un zeu antic al mărilor sudice',
      'O aluzie la tradiția folclorică a colindului',
      'Un simbol al înțelepciunii solare supreme',
    ],
    correctIndices: [1],
    correctLinks: {
      1: { section: 'titlul', highlight: 'nuanță ironică și parodică' },
    },
    explanation: '„Rigă” are valoare ironică și parodică, iar „Crypto” trimite denotativ la criptogame (ciuperci) și conotativ la ceea ce este ascuns.',
  },
  {
    id: 'T08',
    category: 'teorie',
    question: 'Care sunt cele două principii existențiale aflate în antiteză în alegoria filozofică a baladei?',
    options: [
      'Instinctul / materia (principiul dionisiac — Crypto)',
      'Rațiunea / spiritul (principiul apolinic — Enigel)',
      'Bogăția materială și sărăcia rurală',
      'Tinerețea veșnică și bătrânețea senină',
      'Tehnologia citadină și viața pastorală',
    ],
    correctIndices: [0, 1],
    correctLinks: {
      0: { section: 'crt-lit-arg', highlight: 'principiul dionisiac, întruchipat de Crypto' },
      1: { section: 'crt-lit-arg', highlight: 'principiul apolinic, întruchipat de Enigel' },
    },
    explanation: 'Poemul opune principiul dionisiac, teluric (Crypto), principiului apolinic, rațional și luminos (Enigel).',
  },
  {
    id: 'T09',
    category: 'teorie',
    question: 'Ce rol compozițional îndeplinește „Secvența I” (strofele 1–4) în arhitectura baladei?',
    options: [
      'Concluzionează drama metamorfozei lui Crypto',
      'Fixează rama narativă și introduce menestrelul și nuntașul',
      'Descrie dialogul din vis dintre protagoniști',
      'Narează călătoria de iernat a renilor',
      'Prezintă nunta finală cu măsălarița',
    ],
    correctIndices: [1],
    correctLinks: {
      1: { section: 'structura', highlight: 'protagoniștii cadrului exterior' },
    },
    explanation: 'Primele patru strofe alcătuiesc rama exterioară, contextualizând cântecul cerut de nuntaș menestrelului.',
  },
  {
    id: 'T10',
    category: 'teorie',
    question: 'Care secvență a textului include exclusiv vocea menestrelului, surprinzând oglindirea soarelui la zenit?',
    options: [
      'Secvența I (strofele 1–4)',
      'Secvența II (strofele 5–9)',
      'Tabloul III (strofele 10–20)',
      'Secvența IV (strofele 21–23)',
      'Tabloul final V (strofele 24–27)',
    ],
    correctIndices: [3],
    correctLinks: {
      3: { section: 'structura', highlight: 'Revenită exclusiv în vocea naratorului' },
    },
    explanation: 'Secvența a IV-a (strofele 21–23) redă vocea empatică a menestrelului și momentul fatal în care soarele se oglindește în pielea rigăi.',
  },
  {
    id: 'T11',
    category: 'teorie',
    question: 'De ce este considerat textul o legendă etiologică fantastică?',
    options: [
      'Pentru că evocă bătălii istorice atestate',
      'Pentru că explică poetic apariția ciupercilor otrăvitoare din cele comestibile',
      'Pentru că relatează viața reală a unui rege nordic',
      'Pentru că reproduce fidel o doină de jale',
      'Pentru că descrie obiceiurile agricole ale vremii',
    ],
    correctIndices: [1],
    correctLinks: {
      1: { section: 'specia', highlight: 'legende etiologice fantastice' },
    },
    explanation: 'Metamorfoza lui Crypto după expunerea la soare oferă o explicație fantastică privind originea ciupercilor otrăvitoare.',
  },
  {
    id: 'T12',
    category: 'teorie',
    question: 'Ce semnificație simbolică are motivul numărului zece în versurile „De zece ori, fără sfială” și „Spre zece vii peceți de semn”?',
    options: [
      'Arderea completă, măsura deplină și ireversibilitatea transformării lui Crypto',
      'Numărul exact al anilor petrecuți de Enigel în poiană',
      'Bilanțul darurilor primite de menestrel de la cuscrul mare',
      'Vârsta simbolică a eunucului bătrân',
      'Numărul total al strofelor din prima secvență a baladei',
    ],
    correctIndices: [0],
    correctLinks: {
      0: { section: 'limbaj', highlight: 'Motivul numărului zece' },
    },
    explanation: 'Numărul zece simbolizează totalitatea, desăvârșirea și caracterul ireversibil al arderii solare care îl preschimbă definitiv pe Crypto într-o ciupercă otrăvitoare.',
  },
  {
    id: 'T13',
    category: 'teorie',
    question: 'Care sintagme reprezintă metafore ale soarelui în discursul poetic al lui Ion Barbu?',
    options: [
      '„Greu taler scump cu margini verzi / De aur”',
      '„aprins inel”',
      '„fântâna tinereții”',
      '„pat de râu și-n humă unsă”',
      '„somn fraged și răcoare”',
    ],
    correctIndices: [0, 1],
    correctLinks: {
      0: { section: 'text', stanza: 18 },
      1: { section: 'text', stanza: 23 },
    },
    explanation: 'Atât „Greu taler scump cu margini verzi / De aur” cât și „aprins inel” transfigurează geometric astrul solar.',
  },
  {
    id: 'T14',
    category: 'teorie',
    question: 'Cum se numește conceptul critic folosit de George Călinescu pentru a defini esența esteticii lui Ion Barbu?',
    options: [
      'Poporanism liric',
      'Pitagorism poetic',
      'Realism magic',
      'Sămănătorism estetic',
      'Naturalism simbolist',
    ],
    correctIndices: [1],
    correctLinks: {
      1: { section: 'opinii', highlight: 'pitagorismul poetic' },
    },
    explanation: 'În „Istoria literaturii române de la origini până în prezent”, G. Călinescu definește lirica lui Ion Barbu prin „pitagorismul poetic”.',
  },
  {
    id: 'T15',
    category: 'teorie',
    question: 'Ce înseamnă conceptul lui Ion Barbu al „increatului” în legătură cu motivul nunții?',
    options: [
      'Degradarea inevitabilă a căsătoriei de-a lungul istoriei',
      'Perfecțiunea pură a clipei ideale de nuntă, înainte de concretizarea în existență',
      'Absența totală a personajelor feminine din baladă',
      'Refuzul oricărei teme erotice în modernism',
      'Nerespectarea regulilor bisericești medievale',
    ],
    correctIndices: [1],
    correctLinks: {
      1: { section: 'crt-lit-arg', highlight: 'Semnificația „increatului” în viziunea nunții' },
    },
    explanation: 'Nunta în „increat” desemnează echilibrul ideal al principiilor masculin și feminin cât timp rămâne în plan pur, virtual.',
  },
  {
    id: 'T16',
    category: 'teorie',
    question: 'Care este efectul expresiv al versului scurt izolat „De Enigel” din strofa a 22-a?',
    options: [
      'Accentuează caracterul vesel al nunții',
      'Sugerează desprinderea dureroasă a rigăi de laponă',
      'Marchează intrarea în scenă a eunucului',
      'Imită ritmul uniform al renilor',
      'Semnalează o eroare de tipar din ediția de revistă',
    ],
    correctIndices: [1],
    correctLinks: {
      1: { section: 'crt-lit-arg', highlight: 'desprinderea dureroasă a rigăi de laponă' },
    },
    explanation: 'Ruperea bruscă a măsurii prin versul „De Enigel” subliniază dramatic despărțirea ireversibilă dintre cei doi.',
  },
  {
    id: 'T17',
    category: 'teorie',
    question: 'Ce elemente lexicale atestă amestecul inovator al registrelor stilistice în poem?',
    options: [
      'Arhaisme și regionalisme („rigă”, „puiacă”, „beteli cu funtă”)',
      'Termeni filozofici și abstracți („suflet”, „carne”, „soarele-nțelept”)',
      'Neologisme exclusiv tehnice din informatică',
      'Exclusiv argou urban contemporan',
      'Numai expresii latinești medievale',
    ],
    correctIndices: [0, 1],
    correctLinks: {
      0: { section: 'limbaj', highlight: 'Îmbinarea registrelor stilistice' },
      1: { section: 'crt-lit-arg', highlight: 'Amestecul registrelor stilistice' },
    },
    explanation: 'Originalitatea stilistică a textului decurge din coexistența vocabularului arhaic-regional cu cel elevat, reflexiv.',
  },
  {
    id: 'T18',
    category: 'teorie',
    question: 'Ce semnificație capătă transhumanța laponei în economia alegorică a operei?',
    options: [
      'O fugă lipsită de scop în fața frigului',
      'Un drum inițiatic de maturizare spirituală spre lumina cunoașterii',
      'O simplă descriere etnografică a nordului',
      'Dorința de a cuceri împărăția ciupercilor',
      'Întoarcerea nostalgică în lumea umbrei',
    ],
    correctIndices: [1],
    correctLinks: {
      1: { section: 'limbaj', highlight: 'Călătoria (transhumanța)' },
    },
    explanation: 'Călătoria periodică a lui Enigel spre sud devine un parcurs inițiatic către idealul solar, de la care eroina nu se abate.',
  },
  {
    id: 'T19',
    category: 'teorie',
    question: 'Care afirmație redă exact particularitatea închiderii ramei narative a baladei?',
    options: [
      'Rama revine identic în ultimele două strofe',
      'Nuntașul și petrecerea inițială nu mai reapar la finalul textului',
      'Cuscrul mare îl premiază din nou pe menestrel',
      'Strofa 27 redă o nouă rugăminte a nuntașului fruntaș',
      'Poemul se încheie prin trezirea bruscă a menestrelului',
    ],
    correctIndices: [1],
    correctLinks: {
      1: { section: 'structura', highlight: 'rama inițială nu mai revine la sfârșit' },
    },
    explanation: 'În mod original, cadrul inițial al nunții reale și personajele sale (nuntașul, menestrelul) nu mai sunt reluate la sfârșit.',
  },
  {
    id: 'T20',
    category: 'teorie',
    question: 'Cine este autorul monografiei „Introducere în poezia lui Ion Barbu” (1935)?',
    options: [
      'George Călinescu',
      'Eugen Lovinescu',
      'Tudor Vianu',
      'Șerban Cioculescu',
      'Vladimir Streinu',
    ],
    correctIndices: [2],
    correctLinks: {
      2: { section: 'opinii', highlight: 'primei mari monografii dedicate poetului' },
    },
    explanation: 'Monografia fundamentală din 1935 îi aparține criticului Tudor Vianu, prieten apropiat al poetului.',
  },
];

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Generates an 18-item quiz balanced strictly:
 * 9 reading/verse items + 9 theory/analysis items, shuffled together,
 * and shuffles options order while preserving exact correctIndices and correctLinks.
 */
export function generateQuizSet(): QuizQuestion[] {
  const lecturaPool = shuffleArray(QUIZ_BANK.filter((q) => q.category === 'lectura')).slice(0, 9);
  const teoriePool = shuffleArray(QUIZ_BANK.filter((q) => q.category === 'teorie')).slice(0, 9);
  const combined = shuffleArray([...lecturaPool, ...teoriePool]);

  return combined.map((q) => {
    const indexedOptions = q.options.map((text, idx) => ({
      text,
      isCorrect: q.correctIndices.includes(idx),
      linkTarget: q.correctLinks[idx],
    }));
    const shuffledOptions = shuffleArray(indexedOptions);
    const newCorrectIndices: number[] = [];
    const newCorrectLinks: Record<number, QuizLinkTarget> = {};

    shuffledOptions.forEach((opt, newIdx) => {
      if (opt.isCorrect) {
        newCorrectIndices.push(newIdx);
        if (opt.linkTarget) {
          newCorrectLinks[newIdx] = opt.linkTarget;
        }
      }
    });

    return {
      ...q,
      options: shuffledOptions.map((o) => o.text) as [string, string, string, string, string],
      correctIndices: newCorrectIndices,
      correctLinks: newCorrectLinks,
    };
  });
}

export interface QuizTimeEstimate {
  minutes: number;
  totalSeconds: number;
  readingSeconds: number;
  thinkingSeconds: number;
  checkingSeconds: number;
  revisionSeconds: number;
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/**
 * Dynamically estimates the maximum allowed time in minutes for a quiz set
 * based on reading time, thinking/reaction time, option selection, and
 * explicit revision/reconsideration/final-check buffers.
 */
export function estimateQuizTime(questions: QuizQuestion[]): QuizTimeEstimate {
  let readingSeconds = 0;
  let thinkingSeconds = 0;
  let checkingSeconds = 0;
  let revisionSeconds = 90; // ~1.5 min final full-test verification pass

  for (const q of questions) {
    const words =
      countWords(q.question) +
      q.options.reduce((sum, opt) => sum + countWords(opt), 0);
    // ~133 cuvinte/minut (0,45 s / cuvânt) pentru lectură atentă a enunțului și a celor 5 variante
    readingSeconds += Math.round(words * 0.45);

    const isDual = q.correctIndices.length > 1;
    if (q.category === 'lectura') {
      thinkingSeconds += isDual ? 28 : 20;
    } else {
      thinkingSeconds += isDual ? 35 : 26;
    }

    checkingSeconds += isDual ? 18 : 12;
    // Timp dedicat ezitării, răzgândirii (debifare/rebifare) și recitirii comparative
    revisionSeconds += isDual ? 18 : 12;
  }

  const totalSeconds =
    readingSeconds + thinkingSeconds + checkingSeconds + revisionSeconds;
  const minutes = Math.max(12, Math.ceil(totalSeconds / 60));

  return {
    minutes,
    totalSeconds,
    readingSeconds,
    thinkingSeconds,
    checkingSeconds,
    revisionSeconds,
  };
}

/**
 * Transparent scoring per item out of 5.00 pts:
 * 18 * 5.00 = 90.00 pts + 10.00 pts din oficiu = 100.00 pts.
 * Nota finală = (puncte din oficiu + punctaj itemi) / 10 (între 1,00 și 10,00).
 * - Single-answer item (1 correct): 5.00 if exact match, else 0.
 * - Dual-answer item (2 correct):
 *     each right choice = +2.50; each wrong choice = -2.50; clamped to [0, 5.00].
 */
export const QUIZ_ITEM_MAX_POINTS = 5;
export const QUIZ_OFFICE_POINTS = 10;
export const QUIZ_TOTAL_MAX_POINTS = 100;

export function scoreQuizItem(question: QuizQuestion, selectedIndices: number[]): number {
  const uniqueSelected = Array.from(new Set(selectedIndices));
  if (uniqueSelected.length === 0) return 0;

  if (question.correctIndices.length === 1) {
    return uniqueSelected.length === 1 && uniqueSelected[0] === question.correctIndices[0] ? 5 : 0;
  }

  let rightCount = 0;
  let wrongCount = 0;
  for (const idx of uniqueSelected) {
    if (question.correctIndices.includes(idx)) {
      rightCount += 1;
    } else {
      wrongCount += 1;
    }
  }
  const raw = rightCount * 2.5 - wrongCount * 2.5;
  return Math.max(0, Math.min(5, Number(raw.toFixed(2))));
}
