import { GameId } from '../types';
import vamaImg from '../assets/images/game_vama_ciupercilor_1798554514409.jpg';
import detectivImg from '../assets/images/game_detectiv_cuvinte_1798554516782.jpg';
import menestrelImg from '../assets/images/game_ghicitoarea_menestrel_1798554515686.jpg';
import cronologicImg from '../assets/images/game_balciul_cronologic_1798554516591.jpg';
import fugaImg from '../assets/images/game_fuga_ciupercutelor_1798555866658.jpg';

export interface GameMeta {
  id: GameId;
  shortTitle: string;
  funnyTitle: string;
  imageSrc: string;
  imageAlt: string;
  instructions: string;
  scoring: string[];
  maxScore: number;
}

export const GAMES_META: GameMeta[] = [
  {
    id: 'vama',
    shortTitle: 'Vama ciupercilor',
    funnyTitle: 'Vama ciupercilor vesele',
    imageSrc: vamaImg,
    imageAlt: 'Desen literar reprezentând o vamă de pădure păzită de ciuperci vesele între umbră și lumină',
    instructions:
      'Citește cuvântul, simbolul sau versul afișat și alege rapid cărui univers îi aparține: „Țara lui Crypto (umbra)”, „Drumul lui Enigel (lumina)” sau „Rama nunții (menestrelul)”. Imediat după răspuns apare explicația pentru itemul anterior și se încarcă automat următorul. O rundă cuprinde 8 probe extrase aleatoriu din banca de 36; apasă „(Re)începe” oricând dorești să regenerezi întrebările.',
    scoring: [
      'Răspuns corect fără indiciu: +10 p.',
      'Răspuns corect cu indiciu (punctaj parțial): +5 p.',
      'Răspuns greșit: 0 p. (fără penalizare; se afișează explicația).',
      'Punctaj maxim pe rundă: 80 p.',
    ],
    maxScore: 80,
  },
  {
    id: 'detectiv',
    shortTitle: 'Detectivul de cuvinte',
    funnyTitle: 'Detectivul de cuvinte bătrâne',
    imageSrc: detectivImg,
    imageAlt: 'Desen literar cu o lupă de alamă deasupra unui manuscris vechi, pană de scris și frunze uscate',
    instructions:
      'Fiecare „probă” aduce un cuvânt real din poezie sau din comentariul critic. Alege definiția exactă dintre cele 4 variante. Dacă eziți, apasă „Indiciu”: se elimină două variante greșite și apare categoria cuvântului. După fiecare răspuns primești feedback imediat și se deschide automat următorul cuvânt. O rundă are 8 cuvinte alese aleatoriu; butonul „(Re)începe” regenerează runda.',
    scoring: [
      'Răspuns corect fără indiciu: +10 p.',
      'Răspuns corect cu indiciu (eliminare 2 variante, punctaj parțial): +6 p.',
      'Răspuns greșit: 0 p. (se afișează definiția corectă).',
      'Punctaj maxim pe rundă: 80 p.',
    ],
    maxScore: 80,
  },
  {
    id: 'menestrel',
    shortTitle: 'Ghicitoarea menestrelului',
    funnyTitle: 'Ghicitoarea menestrelului',
    imageSrc: menestrelImg,
    imageAlt: 'Desen literar cu o lăută de menestrel, panglici, cupe de nuntă și un sul de pergament',
    instructions:
      'Completează spațiul liber din versul afișat alegând cuvântul exact din cele 4 variante propuse. Poți apăsa „Indiciu” ca să afli strofa și un reper de sens sau de imagine. Feedback-ul (cu versul complet original) se afișează instant, iar următoarea ghicitoare intră automat în joc. O rundă conține 7 versuri din baza de 24; apasă „(Re)începe” pentru a regenera provocările.',
    scoring: [
      'Răspuns corect fără indiciu: +12 p.',
      'Răspuns corect cu indiciu (punctaj parțial): +7 p.',
      'Răspuns greșit: 0 p. (se afișează versul exact).',
      'Punctaj maxim pe rundă: 84 p.',
    ],
    maxScore: 84,
  },
  {
    id: 'cronologic',
    shortTitle: 'Bâlciul cronologic',
    funnyTitle: 'Bâlciul cronologic: unde s-a rătăcit Crypto?',
    imageSrc: cronologicImg,
    imageAlt: 'Desen literar cu o cărare sinuoasă dinspre pădurea polară cu reni spre poiana cu ciuperca încoronată, soare și clepsidră',
    instructions:
      'Mută cele 6 momente în ordinea cronologică a poemului cu ajutorul săgeților de urcare și coborâre. Poți folosi butonul „Indiciu” (de cel mult 2 ori): îți fixează un eveniment direct la locul lui corect, arătându-i strofa. Apasă „Verifică ordinea” la final; pentru alt set, folosește „(Re)începe” sau „Alt set”.',
    scoring: [
      'Fiecare eveniment așezat corect fără indiciu: +10 p.',
      'Eveniment fixat cu ajutorul unui indiciu (punctaj parțial): +5 p.',
      'Bonus pentru ordine 100% corectă fără niciun indiciu: +15 p.',
      'Punctaj maxim pe rundă: 75 p. (6 × 10 p. + bonus 15 p.).',
    ],
    maxScore: 75,
  },
  {
    id: 'fuga',
    shortTitle: 'Fuga ciupercuțelor',
    funnyTitle: 'Fuga lui Crypto de renii nărăvași',
    imageSrc: fugaImg,
    imageAlt: 'Desen literar cu două ciupercuțe vesele alergând printre ferigi în fața unor reni pătați',
    instructions:
      'Ghidează ciupercuța prin poiană ca să evite renii jucăuși, folosind săgețile de pe tastatură, butoanele direcționale ori atingerea direcției dorite pe ecran. Adună picăturile de rouă din iarbă pentru puncte! Dacă un ren atinge ciupercuța, aceasta ia foc cu o mică vâlvătaie și pierzi una dintre cele 3 vieți. La nevoie, poți folosi butonul „Scut de rouă (indiciu)” (de cel mult 2 ori): încetinește renii pentru 4 secunde și îți arată drumul sigur spre picătura de rouă. Runda durează 45 de secunde sau până la 10 picături adunate; apasă „(Re)începe” pentru un nou set.',
    scoring: [
      'Picătură de rouă adunată fără indiciu: +15 p.',
      'Picătură de rouă adunată în timpul „Scutului de rouă” (indiciu — punctaj parțial): +8 p.',
      'Întâlnire cu un ren: ciupercuța ia foc și se pierde 1 viață (din cele 3 vieți inițiale).',
      'Bonus la final pentru fiecare viață păstrată: +5 p. (punctaj maxim: 165 p.).',
    ],
    maxScore: 165,
  },
];

export type CustomsRealm = 'crypto' | 'enigel' | 'rama';

export interface CustomsItem {
  id: string;
  label: string;
  realm: CustomsRealm;
  hint: string;
  explanation: string;
}

export const VAMA_ITEMS: CustomsItem[] = [
  {
    id: 'v1',
    label: '„pat de râu și-n humă unsă”',
    realm: 'crypto',
    hint: 'Este un spațiu umed, lipit de pământ, din str. 5.',
    explanation: 'Fixează mediul teluric, răcoros și întunecat în care împărățește regele-ciupearcă Crypto (str. 5).',
  },
  {
    id: 'v2',
    label: '„Menestrel trist, mai aburit”',
    realm: 'rama',
    hint: 'Apare chiar în primul vers al baladei.',
    explanation: 'Menestrelul este povestitorul invitat să cânte la spartul nunții — vocea cadrului-ramă (str. 1).',
  },
  {
    id: 'v3',
    label: '„Mă-nchin la soarele-nțelept”',
    realm: 'enigel',
    hint: 'Mărturisirea de credință a ființei care caută lumina.',
    explanation: 'Exprimă opțiunea apolinică și spirituală a laponei Enigel pentru rațiune și cunoaștere (str. 17, 19).',
  },
  {
    id: 'v4',
    label: '„Sterp îl făceau și nărăvaș”',
    realm: 'crypto',
    hint: 'Reproșul răutăcios al supușilor împărăției.',
    explanation: 'Ghiocii și toporașii îl ocărăsc pe Crypto fiindcă rămâne în increat și refuză înflorirea (str. 7).',
  },
  {
    id: 'v5',
    label: '„beteli cu funtă”',
    realm: 'rama',
    hint: 'Podobă strălucitoare de la petrecere, dăruită de cuscrul mare.',
    explanation: 'Reprezintă darurile primite de menestrel la nuntă, parte din atmosfera ceremonială a ramei (str. 1).',
  },
  {
    id: 'v6',
    label: '„ursul alb mi-e vărul drept”',
    realm: 'enigel',
    hint: 'Legătură de neam cu nordul înghețat.',
    explanation: 'Confirmă originea polară, pură și neîntinată a laponei Enigel (str. 17).',
  },
  {
    id: 'v7',
    label: '„rigă spân” cu „eunucul lui bătrân”',
    realm: 'crypto',
    hint: 'Portret grotesc al falsului suveran.',
    explanation: 'Accentuează sterilitatea și condiția de antierou a lui Crypto când vine în visul fetei (str. 10).',
  },
  {
    id: 'v8',
    label: '„La spartul nunții, în cămară”',
    realm: 'rama',
    hint: 'Momentul și locul în care cântecul trebuie zis „stins, încetinel”.',
    explanation: 'Încadrează povestea într-un spațiu retras, după petrecerea nupțială (str. 4).',
  },
  {
    id: 'v9',
    label: '„De la iernat, la pășunat”',
    realm: 'enigel',
    hint: 'Traseul transhumanței spre sud.',
    explanation: 'Definește mișcarea ascendentă, de căutare a luminii, care o poartă pe Enigel cu renii (str. 9).',
  },
  {
    id: 'v10',
    label: '„fragi, ție dragi” în „puiacă”',
    realm: 'crypto',
    hint: 'Daruri ale umezelii folosite drept ispită în prima chemare.',
    explanation: 'Sunt ofrandele biologice prin care Crypto încearcă s-o oprească pe Enigel din drum (str. 11).',
  },
  {
    id: 'v11',
    label: '„Nuntaș fruntaș!”',
    realm: 'rama',
    hint: 'Formula de adresare a menestrelului în dialogul inițial.',
    explanation: 'Face parte din dialogul de deschidere al ramei dintre nuntaș și menestrel (str. 3).',
  },
  {
    id: 'v12',
    label: '„sufletul-fântână” și „roata albă”',
    realm: 'enigel',
    hint: 'Metafore ale interiorității spirituale care crește la soare.',
    explanation: 'Definește conștiința superioară a omului, pe care Enigel o așază deasupra materiei (str. 19–20).',
  },
  {
    id: 'v13',
    label: '„vrăjitoare mânătarcă”',
    realm: 'crypto',
    hint: 'Bârfă răspândită printre bureți.',
    explanation: 'Sugerează zvonurile din regnul ciupercilor despre o vrajă legată de neputința lui Crypto (str. 6).',
  },
  {
    id: 'v14',
    label: '„Ospățul tău limba mi-a fript-o”',
    realm: 'rama',
    hint: 'Replică de început rostită cu șovăială de cântăreț.',
    explanation: 'Pregătește motivarea spusului „stins, încetinel” din rama petrecerii (str. 3).',
  },
  {
    id: 'v15',
    label: '„La lămpi de gheață, supt zăpezi”',
    realm: 'enigel',
    hint: 'Oximoron celebru legat de lumea nordică.',
    explanation: 'Redă frumusețea rece și lucidă a polului de unde vine Enigel (str. 18).',
  },
  {
    id: 'v16',
    label: '„măsălarița-mireasă”',
    realm: 'crypto',
    hint: 'Plantă toxică din deznodământul baladei.',
    explanation: 'Este soarta degradată, grotescă, pe care o primește Crypto după arderea solară (str. 27).',
  },
  {
    id: 'v17',
    label: '„Cu foc l-ai zis acum o vară”',
    realm: 'rama',
    hint: 'Comparație între două rostiri ale aceluiași cântec.',
    explanation: 'Arată că legenda lui Crypto și Enigel circulă oral de la un an la altul în cadrul nunții (str. 4).',
  },
  {
    id: 'v18',
    label: '„Lapona dreaptă” și „preacuminte”',
    realm: 'enigel',
    hint: 'Epitete morale asociate cu echilibrul și rațiunea.',
    explanation: 'Consfințesc superioritatea etică și luciditatea eroinei în fața tentației (str. 21–22).',
  },
  {
    id: 'v19',
    label: '„Laurul-Balaurul”',
    realm: 'crypto',
    hint: 'Plantă veninoasă care îl însoțește pe regele înnebunit.',
    explanation: 'Simbolizează degradarea finală și pierderea echilibrului în rătăcirea lui Crypto (str. 27).',
  },
  {
    id: 'v20',
    label: '„De cuscrul mare dăruit”',
    realm: 'rama',
    hint: 'Detaliu de ceremonial nupțial.',
    explanation: 'Întărește culoarea etnografică a petrecerii care adăpostește balada interioară (str. 1).',
  },
  {
    id: 'v21',
    label: '„Greu taler scump cu margini verzi”',
    realm: 'enigel',
    hint: 'Imaginea prețioasă a visului polar.',
    explanation: 'Sugerează aspirația pură și strălucitoare către soare a întregii lumi nordice (str. 18).',
  },
  {
    id: 'v22',
    label: '„Visuri sute, de măcel”',
    realm: 'crypto',
    hint: 'Frică față de soare mărturisită în ultima chemare.',
    explanation: 'Trădează spaima viscerală a lui Crypto că lumina solară îi va distruge ființa firavă (str. 15).',
  },
  {
    id: 'v23',
    label: '„Un cântec larg tot mai încearcă”',
    realm: 'rama',
    hint: 'Vers din str. 2 înaintea cererii nuntașului.',
    explanation: 'Marchează preludiul muzical prin care menestrelul își acordă vocea în cadrul ramei (str. 2).',
  },
  {
    id: 'v24',
    label: '„Așteaptă de te coace”',
    realm: 'enigel',
    hint: 'Îndemn plin de compasiune și prudență.',
    explanation: 'Este răspunsul matur al lui Enigel, care îl avertizează pe Crypto că încă nu e pregătit (str. 14).',
  },
  {
    id: 'v25',
    label: '„Venin și roșu untdelemn”',
    realm: 'crypto',
    hint: 'Substanțe ieșite din „ascunsa-i inimă”.',
    explanation: 'Ilustrează transformarea crudă și otrăvitoare a lui Crypto sub razele solare (str. 24).',
  },
  {
    id: 'v26',
    label: '„Zi-mi de lapona Enigel / Și Crypto, regele-ciupearcă!”',
    realm: 'rama',
    hint: 'Invocația directă care declanșează povestea.',
    explanation: 'Anunță tema și protagoniștii baladei interioare chiar din strofa a doua a ramei (str. 2).',
  },
  {
    id: 'v27',
    label: '„Eu de umbră mult mă tem”',
    realm: 'enigel',
    hint: 'Spovedania sinceră după replica „ca o lamă de blestem”.',
    explanation: 'Arată că stagnarea în obscuritate și în instinct reprezintă adevărata primejdie pentru Enigel (str. 16).',
  },
  {
    id: 'v28',
    label: '„în pielea-i cheală”',
    realm: 'crypto',
    hint: 'Locul în care soarele se oglindește „de zece ori”.',
    explanation: 'Detaliu anti-eroic și grotesc al suferinței lui Crypto lovit de lumină (str. 23).',
  },
  {
    id: 'v29',
    label: '„Ca vinul vechi ciocnit la nuntă”',
    realm: 'rama',
    hint: 'Comparație folosită pentru starea menestrelului.',
    explanation: 'Creează atmosfera de sărbătoare stinsă, visătoare și puțin îmbătată din prolog (str. 1).',
  },
  {
    id: 'v30',
    label: '„Fragii fragezi, mai la vale”',
    realm: 'enigel',
    hint: 'Prima eschivare politicoasă a fetei.',
    explanation: 'Enigel refuză delicat ispita imediată, alegând să-și continue drumul spre sud (str. 12).',
  },
  {
    id: 'v31',
    label: '„La vecinic tron, de rouă parcă!”',
    realm: 'crypto',
    hint: 'Imaginea poetică a domniei umede și efemere.',
    explanation: 'Înfățișează stăpânirea lui Crypto, întemeiată pe răcoare, umezeală și nemișcare (str. 6).',
  },
  {
    id: 'v32',
    label: '„Dar, cântecul, tot zice-l-aș”',
    realm: 'rama',
    hint: 'Răspunsul prin care povestitorul acceptă provocarea.',
    explanation: 'Asigură legătura epică dintre rugămintea nuntașului și declanșarea cântecului propriu-zis (str. 3).',
  },
  {
    id: 'v33',
    label: '„Pe trei covoare de răcoare”',
    realm: 'enigel',
    hint: 'Locul în care fata adoarme torcând verdeață.',
    explanation: 'Marchează popasul fetei pe mușchiul crud, cadrul visului în care se produce întâlnirea (str. 10).',
  },
  {
    id: 'v34',
    label: '„Ciupearcă crudă de pădure”',
    realm: 'crypto',
    hint: 'Sinteza naratorului despre limita sa biologică.',
    explanation: 'Explică de ce Crypto nu poate îndura „mult soare” fără să se destrame (str. 25).',
  },
  {
    id: 'v35',
    label: '„Mult îndărătnic menestrel”',
    realm: 'rama',
    hint: 'Epitetul celui greu de convins să cânte.',
    explanation: 'Conturează portretul menestrelului din prima secvență a ramei (str. 2).',
  },
  {
    id: 'v36',
    label: '„La soare, roata se mărește”',
    realm: 'enigel',
    hint: 'Aforism rostit în finalul secvenței a III-a.',
    explanation: 'Consacră superioritatea spiritului solar față de creșterea oarbă a cărnii în umbră (str. 20).',
  },
];

export interface VerseChallenge {
  id: string;
  stanza: number;
  before: string;
  after: string;
  answer: string;
  options: [string, string, string, string];
  hint: string;
  fullVerse: string;
}

export const VERSE_CHALLENGES: VerseChallenge[] = [
  {
    id: 'm1',
    stanza: 1,
    before: 'De cuscrul mare dăruit / Cu pungi, panglici, beteli cu ',
    after: ',',
    answer: 'funtă',
    options: ['funtă', 'luntre', 'nuntă', 'cruntă'],
    hint: 'Un cuvânt vechi care desemnează o fundă sau panglică legată.',
    fullVerse: 'De cuscrul mare dăruit / Cu pungi, panglici, beteli cu funtă,',
  },
  {
    id: 'm2',
    stanza: 2,
    before: 'Mult ',
    after: ' menestrel, / Un cântec larg tot mai încearcă,',
    answer: 'îndărătnic',
    options: ['îndărătnic', 'neprihănit', 'posomorât', 'încrezător'],
    hint: 'Arată încăpățânarea și șovăiala celui greu de înduplecat.',
    fullVerse: 'Mult îndărătnic menestrel, / Un cântec larg tot mai încearcă,',
  },
  {
    id: 'm3',
    stanza: 4,
    before: 'Azi zi-mi-l stins, încetinel, / La spartul nunții, în ',
    after: '.',
    answer: 'cămară',
    options: ['cămară', 'poiană', 'fântână', 'ogradă'],
    hint: 'Încăpere retrasă și tăcută, potrivită pentru confesiuni după ospăț.',
    fullVerse: 'Azi zi-mi-l stins, încetinel, / La spartul nunții, în cămară.',
  },
  {
    id: 'm4',
    stanza: 5,
    before: 'În pat de râu și-n ',
    after: ' unsă, / Împărățea peste bureți',
    answer: 'humă',
    options: ['humă', 'spumă', 'brumă', 'urmă'],
    hint: 'Lut, pământ argilos și umed în care trăiesc ciupercile.',
    fullVerse: 'În pat de râu și-n humă unsă, / Împărățea peste bureți',
  },
  {
    id: 'm5',
    stanza: 6,
    before: 'Dar printre ei bârfeau bureții / De-o vrăjitoare ',
    after: ',',
    answer: 'mânătarcă',
    options: ['mânătarcă', 'ciupearcă', 'măsălariță', 'nevestică'],
    hint: 'Specie de ciupercă comestibilă mare, de pădure (începe cu „m”).',
    fullVerse: 'Dar printre ei bârfeau bureții / De-o vrăjitoare mânătarcă,',
  },
  {
    id: 'm6',
    stanza: 7,
    before: 'Sterp îl făceau și ',
    after: ', / Că nu voia să înflorească.',
    answer: 'nărăvaș',
    options: ['nărăvaș', 'sfios', 'pătimaș', 'drăgălaș'],
    hint: 'Încăpățânat, cu toane greu de stăpânit.',
    fullVerse: 'Sterp îl făceau și nărăvaș, / Că nu voia să înflorească.',
  },
  {
    id: 'm7',
    stanza: 8,
    before: 'În țări de gheață ',
    after: ', / Pe-același timp trăia cu el,',
    answer: 'urgisită',
    options: ['urgisită', 'înflorită', 'zăvorâtă', 'liniștită'],
    hint: 'Năpăstuită, supusă unui climat aspru.',
    fullVerse: 'În țări de gheață urgisită, / Pe-același timp trăia cu el,',
  },
  {
    id: 'm8',
    stanza: 9,
    before: 'Prin aer ud, tot mai la sud, / Ea poposi pe mușchiul ',
    after: '',
    answer: 'crud',
    options: ['crud', 'mut', 'surd', 'ud'],
    hint: 'Rimează cu „ud” și cu „sud” și arată frăgezimea verdeții.',
    fullVerse: 'Prin aer ud, tot mai la sud, / Ea poposi pe mușchiul crud',
  },
  {
    id: 'm9',
    stanza: 10,
    before: 'Pe trei covoare de ',
    after: ' / Lin adormi, torcând verdeață:',
    answer: 'răcoare',
    options: ['răcoare', 'soare', 'culoare', 'ninsoare'],
    hint: 'Calitatea principală a umbrei de pădure înainte de vis.',
    fullVerse: 'Pe trei covoare de răcoare / Lin adormi, torcând verdeață:',
  },
  {
    id: 'm10',
    stanza: 11,
    before: 'Uite fragi, ție dragi, / Ia-i și toarnă-i în ',
    after: '.',
    answer: 'puiacă',
    options: ['puiacă', 'desagă', 'traistă', 'ciupercă'],
    hint: 'Regionalism pentru poala șorțului sau buzunar mare.',
    fullVerse: 'Uite fragi, ție dragi, / Ia-i și toarnă-i în puiacă.',
  },
  {
    id: 'm11',
    stanza: 13,
    before: 'Scade noaptea, ies ',
    after: ', / Dacă pleci să culegi,',
    answer: 'lumine',
    options: ['lumine', 'cărare', 'zorile', 'stelele'],
    hint: 'Formă poetică arhaică la plural, rimează cu „mine”.',
    fullVerse: 'Scade noaptea, ies lumine, / Dacă pleci să culegi,',
  },
  {
    id: 'm12',
    stanza: 14,
    before: 'Teamă mi-e, te frângi curând, / Lasă. — Așteaptă de te ',
    after: '.',
    answer: 'coace',
    options: ['coace', 'toarce', 'întoarce', 'roade'],
    hint: 'Sugerează maturizarea care îi lipsește încă lui Crypto.',
    fullVerse: 'Teamă mi-e, te frângi curând, / Lasă. — Așteaptă de te coace.',
  },
  {
    id: 'm13',
    stanza: 15,
    before: 'Mult aș vrea, dar vezi, de soare, / Visuri sute, de ',
    after: ', / Mă despart.',
    answer: 'măcel',
    options: ['măcel', 'oțel', 'inel', 'blestem'],
    hint: 'Imagine puternică a distrugerii, rimează cu „Enigel”.',
    fullVerse: 'Mult aș vrea, dar vezi, de soare, / Visuri sute, de măcel, / Mă despart.',
  },
  {
    id: 'm14',
    stanza: 16,
    before: 'Ca o lamă de ',
    after: ' / Vorba-n inimă-ai înfipt-o!',
    answer: 'blestem',
    options: ['blestem', 'oțel', 'cuțit', 'venin'],
    hint: 'Rimează cu „tem” din ultimul vers al strofei.',
    fullVerse: 'Ca o lamă de blestem / Vorba-n inimă-ai înfipt-o!',
  },
  {
    id: 'm15',
    stanza: 17,
    before: 'Din umbra deasă, desfăcută, / Mă-nchin la soarele-',
    after: '.',
    answer: 'nțelept',
    options: ['nțelept', 'aprins', 'deplin', 'vechi'],
    hint: 'Epitetul definitoriu al principiului apolinic, rimează cu „drept”.',
    fullVerse: 'Din umbra deasă, desfăcută, / Mă-nchin la soarele-nțelept.',
  },
  {
    id: 'm16',
    stanza: 18,
    before: 'La lămpi de ',
    after: ', supt zăpezi, / Tot polul meu un vis visează.',
    answer: 'gheață',
    options: ['gheață', 'ceară', 'brumă', 'stea'],
    hint: 'Alcătuiește celebrul oximoron din descrierea polului nordic.',
    fullVerse: 'La lămpi de gheață, supt zăpezi, / Tot polul meu un vis visează.',
  },
  {
    id: 'm17',
    stanza: 18,
    before: 'Greu ',
    after: ' scump cu margini verzi / De aur, visu-i cercetează.',
    answer: 'taler',
    options: ['taler', 'potir', 'inel', 'ban'],
    hint: 'Metaforă a discului solar ca o monedă sau farfurie prețioasă.',
    fullVerse: 'Greu taler scump cu margini verzi / De aur, visu-i cercetează.',
  },
  {
    id: 'm18',
    stanza: 19,
    before: 'Că sufletu-i ',
    after: '-n piept, / Și roata albă mi-e stăpână,',
    answer: 'fântână',
    options: ['fântână', 'cărbune', 'făclie', 'cunună'],
    hint: 'Metafora adâncimii și limpezimii interioare.',
    fullVerse: 'Că sufletu-i fântână-n piept, / Și roata albă mi-e stăpână,',
  },
  {
    id: 'm19',
    stanza: 20,
    before: 'La soare, roata se mărește; / La umbră, numai ',
    after: ' crește',
    answer: 'carnea',
    options: ['carnea', 'teama', 'iarba', 'umbra'],
    hint: 'Desemnează latura pur materială, biologică și perisabilă.',
    fullVerse: 'La soare, roata se mărește; / La umbră, numai carnea crește',
  },
  {
    id: 'm20',
    stanza: 21,
    before: 'Iar soarele acuma sta / Svârlit în sus, ca un ',
    after: '.',
    answer: 'inel',
    options: ['inel', 'taler', 'făclie', 'cerc'],
    hint: 'Rimează cu „subțirel” și „Enigel”.',
    fullVerse: 'Iar soarele acuma sta / Svârlit în sus, ca un inel.',
  },
  {
    id: 'm21',
    stanza: 23,
    before: 'De zece ori, fără sfială, / Se oglindi în pielea-i ',
    after: '.',
    answer: 'cheală',
    options: ['cheală', 'goală', 'albă', 'moale'],
    hint: 'Detaliu grotesc care rimează cu „sfială”.',
    fullVerse: 'De zece ori, fără sfială, / Se oglindi în pielea-i cheală.',
  },
  {
    id: 'm22',
    stanza: 24,
    before: 'Spre zece vii ',
    after: ' de semn, / Venin și roșu untdelemn',
    answer: 'peceți',
    options: ['peceți', 'scântei', 'fântâni', 'mărgele'],
    hint: 'Urme adânci, ca niște sigilii arse pe pălăria ciupercii.',
    fullVerse: 'Spre zece vii peceți de semn, / Venin și roșu untdelemn',
  },
  {
    id: 'm23',
    stanza: 25,
    before: 'Iar la făptură mai firavă / Pahar e gândul, cu ',
    after: ',',
    answer: 'otravă',
    options: ['otravă', 'miere', 'rouă', 'gheață'],
    hint: 'Rimează cu „firavă” și subliniază riscul cunoașterii nepotrivite.',
    fullVerse: 'Iar la făptură mai firavă / Pahar e gândul, cu otravă,',
  },
  {
    id: 'm24',
    stanza: 27,
    before: 'Cu ',
    after: '-Balaurul, / Să toarne-n lume aurul,',
    answer: 'Laurul',
    options: ['Laurul', 'Regele', 'Soarele', 'Fratele'],
    hint: 'Plantă otrăvitoare asociată cu rătăcirea finală a lui Crypto.',
    fullVerse: 'Cu Laurul-Balaurul, / Să toarne-n lume aurul,',
  },
];

export interface TimelineEvent {
  id: string;
  orderKey: number; // stanza number (tie-broken by decimals)
  stanzaLabel: string;
  text: string;
}

export const TIMELINE_POOL: TimelineEvent[] = [
  {
    id: 't1',
    orderKey: 1,
    stanzaLabel: 'str. 1',
    text: 'Menestrelul trist, dăruit de cuscrul mare, este înfățișat la nuntă.',
  },
  {
    id: 't2',
    orderKey: 2,
    stanzaLabel: 'str. 2',
    text: 'Nuntașul îi cere menestrelului cântecul despre Enigel și regele-ciupearcă.',
  },
  {
    id: 't3',
    orderKey: 4,
    stanzaLabel: 'str. 4',
    text: 'Povestirea este cerută „stins, încetinel”, la spartul nunții, în cămară.',
  },
  {
    id: 't4',
    orderKey: 5,
    stanzaLabel: 'str. 5',
    text: 'Crypto împărățește peste bureți, în pat de râu și-n humă unsă.',
  },
  {
    id: 't5',
    orderKey: 7,
    stanzaLabel: 'str. 7',
    text: 'Ghiocii și toporașii îl ocărăsc pe Crypto, numindu-l sterp și nărăvaș.',
  },
  {
    id: 't6',
    orderKey: 8,
    stanzaLabel: 'str. 8',
    text: 'Lapona Enigel trăiește în țări de gheață urgisită, în același timp cu el.',
  },
  {
    id: 't7',
    orderKey: 9,
    stanzaLabel: 'str. 9',
    text: 'Ducându-și renii spre sud, Enigel poposește pe mușchiul crud.',
  },
  {
    id: 't8',
    orderKey: 10,
    stanzaLabel: 'str. 10',
    text: 'Adormită pe trei covoare de răcoare, fata îl întâlnește în vis pe rigă.',
  },
  {
    id: 't9',
    orderKey: 11,
    stanzaLabel: 'str. 11',
    text: 'În prima chemare, Crypto o îmbie pe Enigel cu dulceață și fragi.',
  },
  {
    id: 't10',
    orderKey: 12,
    stanzaLabel: 'str. 12',
    text: 'Enigel mulțumește cu blândețe și alege fragii fragezi, mai la vale.',
  },
  {
    id: 't11',
    orderKey: 13,
    stanzaLabel: 'str. 13',
    text: 'În a doua chemare, Crypto îi cere să înceapă culesul chiar cu el.',
  },
  {
    id: 't12',
    orderKey: 14,
    stanzaLabel: 'str. 14',
    text: 'Fata îl avertizează că este umed și plăpând și îl îndeamnă să se coacă.',
  },
  {
    id: 't13',
    orderKey: 15,
    stanzaLabel: 'str. 15',
    text: 'În a treia chemare, Crypto mărturisește că se teme de visurile de măcel ale soarelui.',
  },
  {
    id: 't14',
    orderKey: 17,
    stanzaLabel: 'str. 17',
    text: 'Enigel rostește mărturisirea ei: se închină la „soarele-nțelept”.',
  },
  {
    id: 't15',
    orderKey: 20,
    stanzaLabel: 'str. 20',
    text: 'Enigel formulează opoziția dintre roata sufletului la soare și carnea din umbră.',
  },
  {
    id: 't16',
    orderKey: 23,
    stanzaLabel: 'str. 23',
    text: 'Soarele, aprins inel, se oglindește de zece ori în pielea cheală a lui Crypto.',
  },
  {
    id: 't17',
    orderKey: 24,
    stanzaLabel: 'str. 24',
    text: 'Inima ascunsă a rigăi plesnește, mustind venin și roșu untdelemn.',
  },
  {
    id: 't18',
    orderKey: 27,
    stanzaLabel: 'str. 27',
    text: 'Crypto rămâne să rătăcească nebun cu Laurul-Balaurul și măsălarița-mireasă.',
  },
];

export const TIMELINE_SET_PRESETS: Array<{ title: string; ids: string[] }> = [
  {
    title: 'Setul I — de la nuntă la primul vis',
    ids: ['t1', 't3', 't4', 't5', 't7', 't9'],
  },
  {
    title: 'Setul II — cele trei chemări și lumina',
    ids: ['t8', 't9', 't10', 't11', 't12', 't14'],
  },
  {
    title: 'Setul III — înfruntarea cu soarele și finalul',
    ids: ['t12', 't13', 't14', 't15', 't16', 't18'],
  },
];
