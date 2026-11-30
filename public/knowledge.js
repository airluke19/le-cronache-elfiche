// Schede basate sui libri. Per aggiungere un personaggio: nuovo oggetto con "nomi" e i temi noti.
// Temi: chi, eta, armi, famiglia, destino.
const PERSONAGGI = [
  {
    nomi: ["frodo"],
    chi: "Frodo Baggins è un Hobbit della Contea, erede di Bilbo. Ricevuto l'Unico Anello, accettò di portarlo fino al Monte Fato perché fosse distrutto.",
    eta: "Frodo nacque il 22 settembre 2968 della Terza Era. Quando lasciò Casa Baggins con l'Anello aveva compiuto cinquant'anni.",
    armi: "Frodo portò Pungolo, la lama elfica avuta da Bilbo, che brilla d'azzurro quando gli Orchi sono vicini. Sotto le vesti indossava la cotta di mithril.",
    famiglia: "Figlio di Drogo Baggins e Primula Brandibuck, rimase orfano da ragazzo. Bilbo, suo parente, lo adottò come erede.",
    destino: "Ferito nel corpo e nell'animo, nel 3021 Frodo salpò dai Porti Grigi verso l'Occidente."
  },
  {
    nomi: ["sam", "samvise", "samwise", "gamgee"],
    chi: "Samvise Gamgee, detto Sam, è il giardiniere di Frodo e il suo compagno più fedele. Senza di lui la Cerca sarebbe fallita.",
    eta: "Sam nacque nell'anno 2980 della Terza Era: partì dalla Contea quando era sulla soglia dei quarant'anni.",
    armi: "Nella tana di Shelob Sam impugnò Pungolo e la fiala di Galadriel. Fuori dalla battaglia, le sue pentole gli erano care quanto una spada.",
    famiglia: "Figlio di Hamfast Gamgee, il Gaffiere, sposò Rosie Cotton ed ebbe tredici figli.",
    destino: "Fu eletto sindaco della Contea per sette volte. Si narra che, rimasto vedovo, abbia infine attraversato il Mare."
  },
  {
    nomi: ["aragorn", "grampasso", "passolungo", "elessar", "estel"],
    chi: "Aragorn, che a Brea chiamavano Grampasso, è un Ramingo del Nord ed erede di Isildur. Dopo la Guerra dell'Anello fu incoronato re col nome di Elessar.",
    eta: "Aragorn nacque il primo marzo 2931 della Terza Era. Durante la Guerra dell'Anello aveva 87 anni, ancora nel pieno vigore dei Númenóreani.",
    armi: "La sua spada è Andúril, Fiamma dell'Occidente, forgiata di nuovo dai frammenti di Narsil.",
    famiglia: "Figlio di Arathorn e Gilraen, crebbe a Gran Burrone nella casa di Elrond. Sposò Arwen, ed ebbero un figlio, Eldarion, e delle figlie.",
    destino: "Regnò a lungo e con saggezza. Nell'anno 120 della Quarta Era, a 210 anni, depose volontariamente la vita."
  },
  {
    nomi: ["legolas"],
    chi: "Legolas è un Elfo del Reame Boscoso, nel Bosco Atro. Fu uno dei nove della Compagnia dell'Anello, arciere dagli occhi acutissimi.",
    eta: "Tolkien non rivelò mai l'età di Legolas. Le cifre che circolano non vengono dai suoi romanzi.",
    armi: "La sua arma prediletta è l'arco. A Lórien ne ricevette uno in dono dai Galadhrim, e porta con sé anche un lungo pugnale.",
    famiglia: "Legolas è figlio di Thranduil, re degli Elfi del Reame Boscoso.",
    destino: "Dopo la morte di re Elessar costruì una nave e salpò oltre il Mare. Si narra che Gimli sia partito con lui."
  },
  {
    nomi: ["gimli"],
    chi: "Gimli è un Nano della stirpe di Durin e membro della Compagnia dell'Anello. La sua amicizia con l'Elfo Legolas divenne leggendaria.",
    eta: "Gimli nacque nel 2879 della Terza Era: durante la Guerra dell'Anello aveva circa 139 anni.",
    armi: "Gimli combatte con l'ascia, e al Fosso di Helm gareggiò con Legolas nel contare i nemici abbattuti.",
    famiglia: "Gimli è figlio di Glóin, uno dei compagni di Bilbo nel viaggio verso la Montagna Solitaria.",
    destino: "Divenne Signore delle Caverne Scintillanti. Si narra che infine abbia attraversato il Mare con Legolas."
  },
  {
    nomi: ["gandalf", "mithrandir"],
    chi: "Gandalf è uno degli Istari, gli stregoni inviati in forma d'uomo per contrastare Sauron. È un Maia. Caduto a Moria lottando col Balrog, tornò come Gandalf il Bianco.",
    eta: "Gandalf giunse nella Terra di Mezzo attorno all'anno 1000 della Terza Era, ma il suo spirito esisteva già prima del mondo.",
    armi: "Porta il bastone e la spada elfica Glamdring. Custodiva in segreto Narya, l'Anello del Fuoco.",
    destino: "Compiuta la sua missione, nel 3021 salpò dai Porti Grigi verso l'Occidente."
  },
  {
    nomi: ["tom bombadil", "bombadil", "tom"],
    chi: "Tom Bombadil vive ai margini della Vecchia Foresta con la sua sposa Baccador. Canta, ride, e l'Unico Anello non ha potere su di lui. Nei film di Peter Jackson non compare.",
    eta: "Tom dice di essere stato qui prima del fiume e degli alberi. La sua vera natura resta un mistero che Tolkien volle lasciare aperto.",
    famiglia: "La sposa di Tom è Baccador, la figlia del Fiume."
  }
];
