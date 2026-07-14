// phrases.js
// Banca dati delle frasi usate dal generatore di risposte.
// Ogni tipologia ha 10 aperture x 10 corpi = 100 combinazioni possibili.
// Per aggiungere una tipologia: crea una nuova chiave in RESPONSE_BANK con
// "label" (nome mostrato sul pulsante), "open" (10 aperture) e "body" (10 corpi).
// I placeholder {nome} e {azienda} vengono sostituiti automaticamente.

const RESPONSE_BANK = {
  burocratico: {
    label: "Burocratico",
    open: [
      "Gentile {nome},", "La informiamo, {nome}, che", "Ai sensi delle procedure interne,",
      "In relazione alla sua richiesta,", "La pratica risulta aperta e", "Si comunica che",
      "Come da regolamento di {azienda},", "La presente per confermare che", "Facendo seguito alla sua istanza,",
      "In assenza di ulteriori elementi,"
    ],
    body: [
      "la richiesta è stata inoltrata al reparto competente.",
      "non è prevista una procedura per casi ipotetici.",
      "verrà valutata secondo i tempi tecnici standard.",
      "il ticket resta in attesa di autorizzazione superiore.",
      "occorre attendere l'esito della verifica interna.",
      "la questione non rientra tra le casistiche gestibili in questa sede.",
      "si rimanda a quanto previsto dal contratto con {azienda}.",
      "la pratica sarà riesaminata in sede di revisione periodica.",
      "non è possibile fornire un riscontro definitivo allo stato attuale.",
      "si invita a presentare la richiesta tramite modulo apposito."
    ]
  },

  inconcludente: {
    label: "Inconcludente",
    open: [
      "Boh, {nome},", "Sinceramente,", "Diciamo che,", "Mah,", "Non saprei dirle, {nome}, ma",
      "Vedremo,", "Forse,", "In un certo senso,", "Onestamente,", "Chi lo sa,"
    ],
    body: [
      "dipende da troppi fattori.",
      "potrebbe essere così o anche no.",
      "non abbiamo elementi per dirlo.",
      "è difficile dare una risposta netta.",
      "{azienda} non si è ancora espressa su questo.",
      "resta tutto un po' in sospeso.",
      "non è detto che accada davvero.",
      "è complicato spiegarlo in poche parole.",
      "meglio non sbilanciarsi troppo.",
      "la situazione è ancora poco chiara."
    ]
  },

  passivo: {
    label: "Passivo aggressivo",
    open: [
      "Che bella domanda, {nome},", "Certo, {nome}, come no,", "Interessante che si preoccupi di questo,",
      "Wow, che originalità,", "Con tutto l'affetto, {nome},", "Ma certo,",
      "Capisco la sua ansia, {nome}, ma", "Che pazienza che abbiamo,", "Non si preoccupi, {nome},",
      "Ammiro la sua fantasia,"
    ],
    body: [
      "peccato che {azienda} non abbia tempo per le ipotesi.",
      "magari risolviamo prima i problemi veri.",
      "nessuno l'aveva mai chiesto prima, davvero.",
      "forse potrebbe aspettare che accada per davvero.",
      "qui trattiamo fatti, non fantasie.",
      "{azienda} apprezza la creatività, ma non risponde a domande immaginarie.",
      "risolviamo prima le urgenze reali, se non le dispiace.",
      "la pazienza ha un limite, sa.",
      "magari un giorno le risponderemo con calma.",
      "intanto continuiamo a lavorare su cose concrete."
    ]
  },

  tecnico: {
    label: "Tecnico incomprensibile",
    open: [
      "Analizzando i log,", "Dal punto di vista architetturale,", "In termini di roadmap,",
      "Sul piano infrastrutturale,", "Guardando le metriche,", "Dal lato backend,",
      "In ottica di scalabilità,", "Considerando il throughput,", "Da una prospettiva DevOps,",
      "Rivedendo la pipeline,"
    ],
    body: [
      "il caso rientra in un edge case non ancora triagato.",
      "serve un allineamento cross-team prima di rispondere.",
      "il ticket è in coda dietro altre priorità P1.",
      "non abbiamo ancora dati sufficienti per una root cause.",
      "la questione va discussa in un daily dedicato.",
      "il sistema non è progettato per gestire scenari ipotetici.",
      "serve uno spike per validare la fattibilità.",
      "il team sta ancora facendo discovery sul tema.",
      "non è nel backlog del prossimo sprint.",
      "meglio aprire un RFC prima di procedere."
    ]
  },

  entusiasta: {
    label: "Entusiasta vuoto",
    open: [
      "Che bello che me lo chieda, {nome}!", "Adoriamo le sue domande, {nome}!", "Fantastico spunto!",
      "Wow, che energia positiva!", "Siamo super felici di sentirla, {nome}!", "Che meraviglia questa curiosità!",
      "Amiamo il suo entusiasmo!", "Che gioia leggerla, {nome}!", "Bellissima domanda, davvero!",
      "Che belle vibrazioni!"
    ],
    body: [
      "purtroppo però non abbiamo una risposta concreta da darle.",
      "ma non possiamo confermare nulla al momento.",
      "anche se non sappiamo come aiutarla su questo.",
      "peccato che non cambi la sostanza: non lo sappiamo.",
      "ma resta comunque tutto da verificare.",
      "anche se {azienda} non ha informazioni da condividere ora.",
      "ma questo non si traduce in una risposta vera.",
      "anche se qui non possiamo darle certezze.",
      "ma il punto resta senza soluzione.",
      "anche se non risolve affatto il suo dubbio."
    ]
  },

  filosofico: {
    label: "Filosofico",
    open: [
      "In fondo, {nome}, cos'è davvero una risposta?", "Ogni domanda porta con sé altre domande,",
      "Chi può dire cosa sarebbe successo,", "Il tempo dirà, {nome},", "Come diceva qualcuno,",
      "Nella vastità delle possibilità,", "Forse la vera domanda è un'altra,",
      "Il dubbio è il motore della conoscenza,", "Tra ciò che è e ciò che potrebbe essere,",
      "Se ci pensa bene, {nome},"
    ],
    body: [
      "forse non tutte le domande meritano una risposta.",
      "l'incertezza fa parte della condizione umana.",
      "{azienda} preferisce non pronunciarsi sull'ipotetico.",
      "meglio vivere il presente che immaginare il futuro.",
      "non tutto ciò che è pensabile è anche risolvibile.",
      "la certezza è un lusso che non possiamo permetterci.",
      "forse la risposta è già dentro di lei.",
      "non sempre ciò che chiediamo è ciò che vogliamo sapere.",
      "il non sapere è già una forma di sapere.",
      "restiamo aperti a ogni possibilità, senza deciderne nessuna."
    ]
  }
};
