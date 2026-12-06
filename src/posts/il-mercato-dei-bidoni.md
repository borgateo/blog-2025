---
title: "Il mercato dei bidoni"
description: "Con un LLM un’app si fa in un pomeriggio, e chiunque può farne una. Ma a quale affideresti i dati della tua azienda? Quando creare costa poco, il valore passa a chi sa verificare, mantenere e garantire."
date: 2026-11-19T13:28:00.000Z
author: Matteo
tags: featured
cover: il-mercato-dei-bidoni.webp
coverTitle: Io con il mio price tracker e il mio generatore di fatture
language: it
series: chi-accende-la-luce
---

Con un LLM, ormai, i tool personali li faccio in un pomeriggio: un price tracker, qualche dashboard su un Raspberry Pi in casa, un’app per i preventivi degli elettricisti.

Se posso farlo io, può farlo un milione di altre persone. E a quel punto la domanda cambia: **a quale di quelle app affideresti i dati della tua azienda?**

Secondo me questa storia l’abbiamo già vista, con le parole al posto del codice (ne parlo in [Tutti parlano, chi ascolta?](/posts/tutti-parlano-chi-ascolta/)). Vale la pena metterle una accanto all’altra, perché dicono parecchio su cosa potrebbe succedere adesso, e anche su cosa probabilmente non succederà.

## L’analogia regge, fino a un certo punto

| Comunicazione | Software |
|---|---|
| Tutti possono pubblicare | Tutti possono creare app |
| Crollano le barriere editoriali | Crollano le barriere tecniche |
| Esplodono i contenuti | Esplodono le applicazioni |
| Difficile distinguere l’informazione affidabile | Potrebbe diventare difficile distinguere il software affidabile |
| La risorsa scarsa è l’attenzione | La risorsa scarsa potrebbe essere la fiducia |
| Nuovi gatekeeper: algoritmi, piattaforme | Possibili nuovi gatekeeper: store, certificazioni, piattaforme gestite |
| Il danno tipico è informativo | Il danno tipico è operativo |
| Un contenuto si consuma e si dimentica | Un software si usa, si accumula e va mantenuto |

È un’ipotesi, mica una legge. E secondo me si rompe in almeno tre punti.

**Il danno.** Un contenuto falso disinforma, e può fare male sul serio. Un’app difettosa invece fa delle cose: perde dati, li espone, blocca una fattura. Un post sbagliato deve convincerti per fare danni, un’app sbagliata li fa da sola.

**Il tempo.** Un post dopo due giorni è sparito dal feed. Un’app che usi diventa infrastruttura: qualcuno ci costruisce sopra un processo, e da lì in poi, se si rompe, costa.

**La verificabilità.** E qui c’è un paradosso: il software si verifica meglio dei contenuti. Lo testi, lo analizzi, lo guardi girare in produzione. Un’affermazione politica una test suite non ce l’ha. Quindi la selezione del software può essere molto più oggettiva di quella delle notizie. Stripe, per esempio, fa passare ogni pull request scritta dai suoi agenti contro una parte di oltre 3 milioni di test: un filtro che per le notizie non esiste.

## Il paradosso dell’abbondanza

L’ipotesi è questa: quando creare costa poco, il valore passa da chi sa produrre a chi sa **scegliere, verificare, mantenere e garantire**.

### Micro-app ovunque

Il commercialista che si fa lo strumento per riconciliare gli estratti conto. La palestra con il suo gestionale per gli abbonamenti. Io con il mio price tracker. Robin Sloan l’ha chiamato ‘a home-cooked meal’: software fatto per poche persone, che non ha nessuna intenzione di scalare.

I vantaggi si vedono subito: è cucito su di te, è rapido, costa poco, copre nicchie che nessun prodotto avrebbe mai coperto. I rischi pure: strumenti sparsi ovunque, documentazione zero, API esterne che cambiano, buchi di sicurezza che nessuno guarda. E soprattutto dipende tutto da chi l’ha fatto. Quando quella persona cambia lavoro, lo strumento diventa un oggetto misterioso che nessuno osa toccare.

### La manutenzione

Qui l’analogia con i contenuti va proprio in pezzi.

Già nel 1980 Meir Lehman scriveva le sue [leggi dell’evoluzione del software](https://doi.org/10.1109/PROC.1980.11805): un programma usato nel mondo reale deve cambiare di continuo o diventa inutile, e cambiando si complica, a meno che qualcuno non si metta lì a semplificarlo. La letteratura dice da decenni che la manutenzione è la parte più costosa di un sistema, spesso tra il 40% e l’80% del totale ([Glass, *IEEE Software*, 2001](https://doi.org/10.1109/MS.2001.922739)).

Aggiornamenti, backup, compatibilità, migrazione dei dati, supporto, il server che cade alle tre di notte: nessuna di queste cose sparisce perché la prima versione l’ha scritta un modello. Anzi. Se accetti il codice senza capirlo e senza test intorno, chi deve mantenerlo riparte da zero. Le [software factory](/posts/chi-accende-la-luce/) rispondono facendo fare anche la manutenzione agli agenti, ma funziona solo perché qualcuno ha investito tantissimo in specifiche, test e osservabilità. Il costo non sparisce, si sposta lì.

Lo vedo con i miei tool. Farli è stato un pomeriggio. Tenerli in piedi, tra aggiornamenti, API che cambiano e piccole rotture, è un lavoro che non finisce mai, e ogni tanto mi rompe i coglioni.

Il caso [xz Utils](https://en.wikipedia.org/wiki/XZ_Utils_backdoor) (2024) fa vedere dove si arriva anche senza AI: una libreria usata da mezzo mondo Linux, mantenuta di fatto da una persona sola e stanca, in cui un attaccante ha infilato una backdoor dopo anni passati a guadagnarsi la sua fiducia. Nadia Eghbal in [*Working in Public*](https://press.stripe.com/working-in-public) (2020) l’aveva detto chiaro: nell’open source il collo di bottiglia è l’attenzione dei maintainer, il codice si trova. È il paradosso di Herbert Simon (tanta informazione, poca attenzione), applicato al software.

### Akerlof e le auto usate

Nel 1970 George Akerlof pubblica [*The Market for Lemons*](https://doi.org/10.2307/1879431). Se chi compra un’auto usata non riesce a distinguere quella buona dal bidone, il prezzo si allinea alla qualità media. Chi ha auto buone se ne va dal mercato, e la qualità media scende ancora.

Nel software questa asimmetria c’è sempre stata, perché chi compra il codice non lo legge quasi mai. Però il costo di produzione faceva da filtro: se ci avevi messo mesi, avevi tutto l’interesse a farlo funzionare. Se il costo crolla, quel filtro si indebolisce. Un’app fatta in un weekend e una fatta in due anni possono avere la stessa identica landing page.

Come si esce dai mercati dei bidoni lo sappiamo già: garanzie, marchi, certificazioni, reputazione. Michael Spence lo chiamava *signaling*. Nel software vuol dire SLA, audit, certificazioni tipo SOC 2, store con revisione, piattaforme gestite che ti danno già fatta tutta la parte noiosa (auth, backup, compliance) e tu ci costruisci sopra.

Per questo, in modo un po’ controintuitivo, abbassare il costo di creare potrebbe **aumentare** il valore di chi garantisce affidabilità. Il CRM me lo posso fare. Occuparmi di cifratura, GDPR e disaster recovery, onestamente, non ne ho nessuna voglia.

Ma non è scritto da nessuna parte. Se anche verificare diventa economico (test generati, analisi automatiche, agenti che controllano altri agenti), il paradosso si scioglie da solo.

### E il bazar?

Prima di concludere che produzione diffusa vuol dire caos, conviene ripassare Eric S. Raymond. In [*The Cathedral and the Bazaar*](http://www.catb.org/~esr/writings/cathedral-bazaar/) (1997) sosteneva che un processo aperto e decentralizzato può fare software migliore di quello centralizzato. Linux, PostgreSQL e Python gli hanno dato ragione. [Hoffmann, Nagle e Zhou](https://papers.ssrn.com/abstract=4693148) (HBS, 2024) stimano che senza open source le aziende spenderebbero circa 3,5 volte di più in software.

Però il bazar funziona perché c’è qualcuno che decide quali pull request entrano: review, maintainer, reputazione. Che possano scrivere tutti è solo metà della storia. La democratizzazione dà roba eccellente quando ci sono istituzioni che selezionano. La backdoor in xz Utils, di cui parlavo prima, fa vedere cosa succede quando queste istituzioni sono troppo sottili: un solo maintainer, stanco, e nessuno che controlla.

## Tre scenari, che probabilmente arriveranno insieme

**1. Il software diventa commodity.** Le app semplici non costano più niente, e il valore va a chi controlla modelli, cloud e distribuzione. Il rischio è lo stesso dei social: tutti producono, ma l’infrastruttura è in mano a pochissimi. Gli sviluppatori smettono di scrivere codice e passano a definire, verificare e decidere. I SaaS ‘sottili’, cioè un CRUD con un bel marketing, sono quelli messi peggio.

**2. Esplodono le micro-app personali.** Ognuno si fa gli strumenti che gli servono e il software generalista perde le nicchie. Perché funzioni, le piattaforme devono gestire hosting e sicurezza di default. Il rischio è uno shadow IT gigantesco, con i dati sparsi in decine di tool che non si parlano. Per gli sviluppatori si apre un mercato nuovo: aggiustare e mettere in sicurezza quello che hanno fatto gli altri. Per le aziende il valore va ai mattoncini: auth, pagamenti, storage.

**3. Torna la fiducia.** Dopo la proliferazione e qualche incidente grosso, si torna a prodotti certificati e supportati. La spinta può arrivare dalle regole (il [Cyber Resilience Act](https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act) europeo, in vigore da dicembre 2024 e pienamente applicabile da dicembre 2027, va già in quella direzione), dalle assicurazioni, dalla responsabilità legale. Il rischio sono nuovi oligopoli e una compliance che schiaccia i piccoli. Vince chi sa di sicurezza e affidabilità, e chi vende uptime, audit e supporto può alzare i prezzi.

Secondo me non si escludono. La cosa più probabile è che convivano a seconda del rischio: commodity per i prototipi, micro-app per gli strumenti personali e dei team piccoli, fiducia e standard per tutto quello che tocca dati sensibili. Un po’ come TikTok e il *Financial Times*, che convivono tranquillamente perché servono a cose diverse.

## La tesi, con i piedi di piombo

Quando tutti possono creare, saper costruire diventa meno raro. Il valore si sposta su quello che resta difficile: capire cosa è buono, farsi dare fiducia, garantire che funzioni, tenerlo in piedi nel tempo.

- **Social**: dalla scarsità della parola alla scarsità dell’attenzione.
- **AI e software**: dalla scarsità di chi sa programmare alla possibile scarsità di qualità e fiducia.

Non è una legge, è un modo di guardare le cose. I dati in parte la confermano (manutenzione, fiducia degli sviluppatori, incidenti di chi lavora senza test) e in parte la complicano: i modelli migliorano così in fretta che ormai trovano bug sfuggiti a tutti, il software si verifica meglio dei contenuti, e l’open source dimostra che la produzione diffusa può essere eccellente.

Una cosa però i social ce l’hanno insegnata bene: aspettare che il mercato selezioni la qualità da solo non ha funzionato. I sistemi di selezione nati spontaneamente hanno ottimizzato per l’engagement, e la verità è finita in fondo alla lista. Con il software abbiamo l’occasione di accorgercene prima.

## Che cosa sappiamo, che cosa ipotizziamo e che cosa potrebbe succedere

**Sappiamo** che i social hanno spostato la scarsità dal produrre all’attenzione, e che il falso è corso più veloce del vero, almeno su Twitter tra il 2006 e il 2017. Sappiamo che un algoritmo che sbaglia più da una parte che dall’altra può finire in tribunale nel mezzo di un’elezione, come in Brasile nel 2026. Sappiamo che quasi tutti gli sviluppatori usano l’AI ma pochi se ne fidano, che i primi studi trovavano parecchi buchi nel codice generato, e che i modelli recenti invece trovano vulnerabilità sfuggite per anni a chiunque. Sappiamo che aziende come Spotify e Stripe hanno già spostato una parte dei loro sviluppatori dallo scrivere codice al definire e verificare. E sappiamo che la manutenzione è da sempre la parte più cara del software.

**Ipotizziamo** che, se creare costa meno, il valore si sposti su verifica, manutenzione e fiducia. Che il software rischi di diventare un mercato dei bidoni alla Akerlof, se la gente non riesce a distinguere il solido dal fragile. Che nascano nuovi gatekeeper: piattaforme gestite, certificazioni, assicurazioni.

**Potrebbe succedere** che i tre scenari convivano, divisi per livello di rischio. Che la verifica diventi così automatica da rendere l’abbondanza un vantaggio e basta. Che ‘programmatore’ finisca per voler dire chi scrive specifiche e test, e quasi mai chi scrive codice. Oppure che un incidente grosso, causato da software generato e mai mantenuto, faccia scattare regole molto più strette.

La domanda dell’inizio resta aperta, e va bene così. Forse però va riformulata. Un’app a cui affidare i dati della tua azienda, tra poco, la saprà fare quasi chiunque. Quella che conta è un’altra: chi la verifica, chi la tiene in piedi, e chi se ne prende la responsabilità quando si rompe?

<div align="center">✌🏼</div>

## Fonti

### Libri e saggi

- Akerlof, G. A. (1970). The Market for ‘Lemons’: Quality Uncertainty and the Market Mechanism. *Quarterly Journal of Economics*, 84(3), 488-500. <https://doi.org/10.2307/1879431>
- Eghbal, N. (2020). *Working in Public: The Making and Maintenance of Open Source Software*. Stripe Press. <https://press.stripe.com/working-in-public>
- Glass, R. L. (2001). Frequently Forgotten Fundamental Facts about Software Engineering. *IEEE Software*, 18(3). <https://doi.org/10.1109/MS.2001.922739>
- Lehman, M. M. (1980). Programs, Life Cycles, and Laws of Software Evolution. *Proceedings of the IEEE*, 68(9), 1060-1076. <https://doi.org/10.1109/PROC.1980.11805>
- Raymond, E. S. (1999). *The Cathedral and the Bazaar*. O’Reilly. <http://www.catb.org/~esr/writings/cathedral-bazaar/>
- Simon, H. A. (1971). Designing Organizations for an Information-Rich World. In M. Greenberger (a cura di), *Computers, Communications, and the Public Interest* (pp. 37-72). Johns Hopkins Press.
- Spence, M. (1973). Job Market Signaling. *Quarterly Journal of Economics*, 87(3), 355-374. <https://doi.org/10.2307/1882010>

### Studi

- Hoffmann, M., Nagle, F., Zhou, Y. (2024). The Value of Open Source Software. HBS Working Paper 24-038. <https://papers.ssrn.com/abstract=4693148>

### Regolazione

- Regolamento (UE) 2024/2847 (Cyber Resilience Act). <https://eur-lex.europa.eu/eli/reg/2024/2847/oj>

### Incidenti citati

- Cox, R. (2024). Timeline of the xz open source attack. <https://research.swtch.com/xz-timeline>
