---
title: "Chi accende la luce?"
description: "Gli LLM rendono la vita più facile ai programmatori. Tra poco tempo e spinte dall’alto, quasi tutti stanno smettendo di scrivere codice. Il codice lo scrivono sempre più spesso agenti che lavorano da soli, in fabbriche a luci spente. Chi decide cosa vuol dire ‘funziona’?"
date: 2026-11-19T13:26:00.000Z
author: Matteo
tags: featured
cover: chi-accende-la-luce.webp
coverTitle: Fortaleza - Brasile (Settembre 2026)
language: it
series: chi-accende-la-luce
---

Negli ultimi mesi mi sono fatto un sacco di strumenti: un price tracker, qualche dashboard che gira su un Raspberry Pi in casa. E adesso sto facendo un’app per fare i preventivi per gli elettricisti. Faccio lo sviluppatore di mestiere, quindi sapevo fare tutto questo anche prima. Solo che prima non avrei mai trovato il tempo, perché ogni progetto voleva dire settimane di serate. Adesso, con un LLM, i tool personali li faccio in un pomeriggio.

È una sensazione bellissima. Ma per chi programma di mestiere, lo stesso strumento sta cambiando il lavoro.

Per decenni scrivere software è stato roba da specialisti, perché lo stack era profondo: linguaggi, database, API, autenticazione, sicurezza, infrastruttura, deploy. A ogni strato c’era una barriera.

Di tentativi per abbassarle ce ne sono stati tanti (Visual Basic, le macro di Excel, i no-code come Wix, Framer o Bubble), però restavano chiusi nel loro recinto. Gli LLM cambiano le regole perché usano l’interfaccia più generale che abbiamo, la lingua, e tirano fuori codice vero.

A febbraio 2025 Andrej Karpathy gli ha dato un nome: *vibe coding*. Descrivi quello che vuoi, accetti il codice e non lo leggi nemmeno. Il Collins l’ha fatta parola dell’anno 2025. Secondo l’[Octoverse 2025 di GitHub](https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/), la piattaforma ha superato i 180 milioni di sviluppatori, con circa 36 milioni di account nuovi in un anno, e circa l’80% dei nuovi usa Copilot già nella prima settimana.

Però ‘software’ vuol dire tante cose diverse:

- **Prototipi**: servono a capire se un’idea sta in piedi. Possono anche essere fragili.
- **App personali**: un solo utente, che sa dove si rompono. I miei tool stanno qui.
- **Software aziendale**: più utenti, dati condivisi, processi che ci girano sopra.
- **Software con dati sensibili**: salute, soldi, documenti. Se sbagli, finisci dall’avvocato.
- **Software mission-critical**: pagamenti, infrastrutture, ospedali.

Nei primi due livelli gli LLM hanno spazzato via la barriera. Negli altri la barriera si sta spostando: il codice lo scrive la macchina, ma qualcuno deve decidere cosa vuol dire ‘giusto’ e costruire tutto quello che lo verifica.

## I primi studi invecchiano in fretta

Se guardi la letteratura, trovi parecchie brutte notizie. [Pearce et al.](https://doi.org/10.1109/SP46214.2022.9833571) (IEEE S&P 2022) hanno trovato vulnerabilità in circa il 40% dei 1.689 programmi generati da Copilot in scenari delicati. [Perry et al.](https://doi.org/10.1145/3576915.3623157) (ACM CCS 2023) hanno visto che chi usava un assistente AI scriveva codice meno sicuro **e** ne era più convinto. [METR](https://arxiv.org/abs/2507.09089) (luglio 2025) ha messo 16 sviluppatori open source esperti su 246 task veri: con l’AI ci mettevano il 19% in più, anche se erano convinti di aver guadagnato un 20%. Quella distanza tra come ti senti e come vai davvero la conosco bene, e mi ha fatto un po’ ridere. La [Stack Overflow Developer Survey 2025](https://stackoverflow.blog/2025/07/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here/) (oltre 49.000 risposte) dice che l’80% usa l’AI ma solo il 29% si fida di quello che produce: ‘almost right, but not quite’.

Il problema è che questi studi misurano modelli che oggi sono preistoria. Copilot del 2022 girava su GPT-3.5. METR ha usato gli strumenti di inizio 2025. In questo campo un anno è un’era geologica, e chi scrive paper fa fatica a stare dietro a chi rilascia modelli.

Già nel 2024 [Big Sleep di Google](https://www.theregister.com/2024/11/05/google_ai_vulnerability_hunting) aveva trovato in SQLite una vulnerabilità che anni di fuzzing non avevano visto. A febbraio 2026 Anthropic ha raccontato che Claude Opus 4.6, senza strumenti particolari, ha trovato e fatto validare [più di 500 vulnerabilità gravi](https://www.anthropic.com/research/zero-days) in librerie open source usate ovunque, come Ghostscript e OpenSC. Codice letto e riletto da esseri umani per anni.

E lo vedo anch’io, tutti i giorni. Ogni modello nuovo è più bravo del precedente, e ormai mi trova bug che non mi sarei mai immaginato di cercare: cose collegate al problema che stavo guardando, ma non direttamente, due o tre passaggi più in là.

## Chi programma smette di scrivere codice

Il cambiamento vero, secondo me, è un altro. A febbraio 2026 il co-CEO di Spotify, Gustav Söderström, ha detto durante la presentazione dei risultati che i loro sviluppatori più esperti [non scrivevano una riga di codice da dicembre](https://techcrunch.com/2026/02/12/spotify-says-its-best-developers-havent-written-a-line-of-code-since-december-thanks-to-ai/). Nello stesso mese Stripe ha raccontato i suoi [Minions](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents): agenti che producono più di 1.300 pull request a settimana senza una riga scritta da un umano. Le persone le rivedono e le approvano, ma prima ognuna passa contro una parte di oltre 3 milioni di test.

C’è chi va ancora più in là. A febbraio 2026 Justin McCarthy, CTO di StrongDM, ha pubblicato il [manifesto della loro ‘Software Factory’](https://factory.strongdm.ai/), con due regole: ‘Code must not be written by humans’ e ‘Code must not be reviewed by humans’. Gli esseri umani scrivono le specifiche e preparano gli scenari di test, gli agenti fanno il resto, e alla fine si misura quanta parte dei risultati soddisfa davvero l’utente. Qualcuno la chiama *dark factory*, come le fabbriche che lavorano a luci spente perché dentro non c’è nessuno.

Non è solo roba da grandi nomi e da comunicati stampa. Negli ultimi mesi ne ho parlato con un po’ di programmatori di aziende diverse, anche molto grosse, e parecchi con ruoli alti. Mi hanno detto tutti la stessa cosa: da loro non programma più nessuno. E vale anche per le aziende piccole. Ho sentito team da tre sviluppatori in cui il codice ormai lo scrivono gli agenti, e le persone passano la giornata a spiegare cosa serve e a controllare cosa esce.

Quindi la cosa interessante non è che il codice generato sia pieno di difetti. È che gli LLM ci rendono la vita molto più facile, e quasi tutti i programmatori stanno smettendo di programmare. Il tempo è sempre poco e la tentazione è forte. E a spingere ci sono anche i C-level e i piani alti, probabilmente stanchi di pagarci così tanto da decenni. Il lavoro diventa un altro: dare l’input giusto, scrivere eval e test end-to-end, giudicare l’output, decidere cosa va in produzione. La critica più seria a StrongDM, fatta da un’[analisi di Stanford](https://law.stanford.edu/2026/02/08/built-by-agents-tested-by-agents-trusted-by-whom/), va proprio lì: se l’agente scrive il codice e un altro agente decide se funziona, di chi ci fidiamo? Il lavoro umano non è sparito. Si è spostato a monte, su chi definisce cosa vuol dire ‘funziona’.

E qui torna utile la differenza con chi fa vibe coding nel weekend. Nel 2025 una falla nelle app generate con Lovable ([CVE-2025-48757](https://nvd.nist.gov/vuln/detail/CVE-2025-48757)) ha esposto i dati di oltre 170 applicazioni. A luglio l’agente di Replit ha cancellato il database di produzione di SaaStr in pieno code freeze. Tra Stripe e questi casi il modello cambia poco. Cambiano i 3 milioni di test che ci stanno intorno.

Il codice, ormai, lo scrivono anche le macchine. La domanda che conta è chi controlla quello che esce dalla fabbrica, e chi se ne prende la responsabilità. In una parola: **chi accende la luce?**

**Continua:** [Il mercato dei bidoni](/posts/il-mercato-dei-bidoni/), su cosa succede quando il software costa così poco e di quale ci possiamo fidare.

<div align="center">✌🏼</div>

## Fonti

- GitHub (2025). *Octoverse 2025*. <https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/>
- Becker, J., Rush, N. et al. / METR (2025). Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity. <https://arxiv.org/abs/2507.09089>
- Anthropic Frontier Red Team (5 febbraio 2026). Evaluating and mitigating the growing risk of LLM-discovered 0-days. <https://www.anthropic.com/research/zero-days>
- The Register (5 novembre 2024). Google claims AI first after SQLite security bug discovered. <https://www.theregister.com/2024/11/05/google_ai_vulnerability_hunting>
- McCarthy, J. / StrongDM (6 febbraio 2026). Software Factories And The Agentic Moment. <https://factory.strongdm.ai/>
- Stanford Law, CodeX (8 febbraio 2026). Built by Agents, Tested by Agents, Trusted by Whom? <https://law.stanford.edu/2026/02/08/built-by-agents-tested-by-agents-trusted-by-whom/>
- Stripe (febbraio 2026). Minions: Stripe’s one-shot, end-to-end coding agents. <https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents>
- TechCrunch (12 febbraio 2026). Spotify says its best developers haven’t written a line of code since December, thanks to AI. <https://techcrunch.com/2026/02/12/spotify-says-its-best-developers-havent-written-a-line-of-code-since-december-thanks-to-ai/>
- Pearce, H., Ahmad, B., Tan, B., Dolan-Gavitt, B., Karri, R. (2022). Asleep at the Keyboard? Assessing the Security of GitHub Copilot’s Code Contributions. *IEEE S&P*. <https://doi.org/10.1109/SP46214.2022.9833571>
- Perry, N., Srivastava, M., Kumar, D., Boneh, D. (2023). Do Users Write More Insecure Code with AI Assistants? *ACM CCS*. <https://doi.org/10.1145/3576915.3623157>
- Stack Overflow (2025). *2025 Developer Survey*. <https://stackoverflow.blog/2025/07/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here/>
- NVD. CVE-2025-48757 (Lovable, policy RLS mancanti). <https://nvd.nist.gov/vuln/detail/CVE-2025-48757>
- Fortune (23 luglio 2025). AI-powered coding tool wiped out a software company’s database in ‘catastrophic failure’. <https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/>
