(() => {
  'use strict';
  const root = document.getElementById('portal-reviews');
  if (!root) return;

  // Static snapshot from an external moving comparison portal, in source order. No customer accounts or form submissions.
  // A null service denotes the five entries marked external by the source portal.
  const reviews = [
    {"date": "2025-11-01", "service": "Umzug", "stars": 5, "text": "alles war perfekt", "excerpt": false, "author": "Demitry Z."},
    {"date": "2025-10-24", "service": "Umzug", "stars": 5, "text": "Very nice and friendly staff, great communication, arrived exactly on time and didn’t negotiate anything extra on locati...", "excerpt": true, "author": "Tal A."},
    {"date": "2025-10-06", "service": "Umzug", "stars": 5, "text": "Ich bin rundum zufrieden mit dem Umzugsunternehmen! Die Kommunikation war von Anfang an sehr freundlich und professionel...", "excerpt": true, "author": "Oliver T."},
    {"date": "2025-09-21", "service": "Umzug", "stars": 5, "text": "Waren pünktlich auf die Minute, haben mein E-Piano sogar in Fleece eingepackt, würde sie das nächste mal wieder engagier...", "excerpt": true, "author": "Levin D."},
    {"date": "2025-09-16", "service": "Umzug", "stars": 5, "text": "Sehr empfehlenswert. Quick Umzugsservice war zuverlässig, schnell und freundlich. :)", "excerpt": false, "author": "Leandro N."},
    {"date": "2025-08-30", "service": "Umzug", "stars": 5, "text": "Fast and neat. Spoke English.", "excerpt": false, "author": "Anastasia B."},
    {"date": "2025-08-28", "service": "Umzug", "stars": 5, "text": "Sehr freundlich und zuverlässig. Haben sich innerhalb von 10 Minuten zurückgemeldet […]", "excerpt": true, "author": "Jannis V."},
    {"date": "2025-08-14", "service": "Umzug", "stars": 5, "text": "Wir haben unseren Umzug mit Quick Umzugsservice durchgeführt und sind insgesamt sehr zufrieden. Der vereinbarte Preis is...", "excerpt": true, "author": "Luisa H."},
    {"date": "2025-08-05", "service": "Umzug", "stars": 5, "text": "Die Konttaktaufnahme und die weitere Kommunikation waren sehr freundlich und zielführend. Der Unzug selber wurde vorher...", "excerpt": true, "author": "Markus B."},
    {"date": "2025-07-19", "service": "Umzug", "stars": 5, "text": "Alanini war pünktlich und zuverlässig! Klasse!", "excerpt": false, "author": "Leonardo F."},
    {"date": "2025-07-11", "service": "Umzug", "stars": 5, "text": "Alles verlief absolut reibungslos und zu unserer vollsten Zufriedenheit!!! Das Team von Quick Umzug hat uns einen sehr g...", "excerpt": true, "author": null},
    {"date": "2025-06-14", "service": "Umzug", "stars": 5, "text": "Schnell und zuverlässig, alles kam gut am Ziel an und sehr freundlich!", "excerpt": false, "author": "Christian Z."},
    {"date": "2025-05-20", "service": "Umzug", "stars": 5, "text": "Hat alles prima geklappt. Sie sind sehr freundlich und wir können sie jederzeit weiterempfehlen. Es ist nichts kaputt ge...", "excerpt": true, "author": "Thilo W."},
    {"date": "2025-05-04", "service": "Umzug", "stars": 5, "text": "Hat alles wunderbar geklappt! Sehr nette und zuverlässige Umzugshelfer 😊", "excerpt": false, "author": "Svenja S."},
    {"date": "2025-04-22", "service": "Umzug", "stars": 4, "text": "Sehr freundlicher Chef und sehr freundliche Mitarbeiter, fairer Preis.", "excerpt": false, "author": null},
    {"date": "2025-03-30", "service": "Umzug", "stars": 5, "text": "Die Jungs haben einen super Job gemacht, vielen Dank! Ich war sehr zufrieden mit allem. Kann sie jedem ans Herz legen fü...", "excerpt": true, "author": null},
    {"date": "2025-03-29", "service": "Umzug", "stars": 5, "text": "Absolute Profis! Nur zu empfehlen.", "excerpt": false, "author": "Gabriel Daði H."},
    {"date": "2025-03-20", "service": "Umzug", "stars": 4, "text": "Die Mitarbeiter waren sehr freundlich, sauber, korrekt und fleißig, es hat alles wunderbar geklappt. Immer wieder zu emp...", "excerpt": true, "author": null},
    {"date": "2025-03-15", "service": "Umzug", "stars": 5, "text": "Ich bin rundum zufrieden. Sehr schnell und sehr freundlich.", "excerpt": false, "author": "Heiko W."},
    {"date": "2025-03-09", "service": "Umzug", "stars": 5, "text": "nette Menschen und alles wie abgemacht", "excerpt": false, "author": "Graneta T."},
    {"date": "2025-02-12", "service": "Umzug", "stars": 5, "text": "Sie sind großartig und sehr zuverlässig. Obwohl etwa 40 Kartons mehr als vereinbart aufgetaucht sind, haben sie es ohne ...", "excerpt": true, "author": "Lora P."},
    {"date": "2025-02-05", "service": "Umzug", "stars": 5, "text": "⭐️⭐️⭐️⭐️⭐️Ein ausgezeichnetes Umzugsunternehmen! Der Service war schnell, gut organisiert und stressfrei. Das Team arbei...", "excerpt": true, "author": "Max S."},
    {"date": "2025-02-05", "service": "Umzug", "stars": 5, "text": "\"Ein hervorragendes Umzugsunternehmen! Der gesamte Prozess war reibungslos und professionell. Das Team war pünktlich, fr...", "excerpt": true, "author": null},
    {"date": "2025-01-31", "service": "Umzug", "stars": 5, "text": "🌟🌟🌟🌟🌟 Eine großartige Erfahrung mit Umzug! Alles lief reibungslos, und die Möbel wurden sorgfältig und schnell verp...", "excerpt": true, "author": "Olena B."},
    {"date": "2025-01-28", "service": "Umzug", "stars": 5, "text": "20 von 10! Anfangs war ich ehrlich gesagt etwas skeptisch, da das Angebot schnell und günstig war. Aber nach der Durchfü...", "excerpt": true, "author": null},
    {"date": "2025-01-21", "service": "Umzug", "stars": 1, "text": "Zunächst war ich froh, der anfängliche Kontakt war höflich und immer schnell. Der Chef machte einen freundlichen und hil...", "excerpt": true, "author": null},
    {"date": "2025-01-15", "service": "Umzug", "stars": 5, "text": "Alles perfekt. Danke!", "excerpt": false, "author": "Sascha R."},
    {"date": "2025-01-13", "service": "Umzug", "stars": 5, "text": "Alles wunderbar, pünktlicher und schneller Umzug. Vielen Dank!", "excerpt": false, "author": null},
    {"date": "2025-01-07", "service": "Umzug", "stars": 5, "text": "100 % zufrieden, sehr freundlicher Umgang, mit viel Vorsicht und Umsicht den Umzug schnell erledigt. Der Aufbau der Möb...", "excerpt": true, "author": "Martina S."},
    {"date": "2025-01-03", "service": "Umzug", "stars": 5, "text": "Top", "excerpt": false, "author": "Benjamin L."},
    {"date": "2024-12-18", "service": "Umzug", "stars": 5, "text": "YESS, das gibt ein 11 von 10. Mega gut gemacht, super fair und total vorsichtig mit meinen geliebten Möbeln umgegangen. ...", "excerpt": true, "author": "Pascal B."},
    {"date": "2024-12-18", "service": "Umzug", "stars": 5, "text": "Sehr professioneller, freundlicher Kontakt.", "excerpt": false, "author": null},
    {"date": "2024-12-17", "service": "Umzug", "stars": 5, "text": "Super Service und extrem schnell. Klare Empfehlung", "excerpt": false, "author": "Björn W."},
    {"date": "2024-12-16", "service": "Umzug", "stars": 5, "text": "Absolut empfehlenswert! Super nette und professionelle Mitarbeiter, die alles zuverlässig und genau nach Plan durchgefüh...", "excerpt": true, "author": "Vanessa O."},
    {"date": "2024-12-13", "service": "Umzug", "stars": 5, "text": "Sehr freundlicher Kontakt", "excerpt": false, "author": null},
    {"date": "2024-12-11", "service": "Umzug", "stars": 5, "text": "Schneller Termin, hervorragende Kosten, großartiger Service. 👍", "excerpt": false, "author": "Amit V."},
    {"date": "2024-12-07", "service": "Möbeltransport", "stars": 5, "text": "Alles Bestens, gerne wieder", "excerpt": false, "author": "Katharina Z."},
    {"date": "2024-12-07", "service": "Umzug", "stars": 5, "text": "Supper schnell 🌟🌟🌟🌟🌟 gerne wieder", "excerpt": false, "author": "Thomas B."},
    {"date": "2024-12-06", "service": "Umzug", "stars": 5, "text": "Sehr guter Umzugsservice, freundlich, professionell, preislich günstig. Jederzeit wieder!", "excerpt": false, "author": "Leonhard J."},
    {"date": "2024-12-02", "service": "Möbeltransport", "stars": 5, "text": "Unkompliziert, schnell, super freundlich und zuverlässig!! Sie haben mir direkt einen Termin zugesagt, die Kommunikation...", "excerpt": true, "author": "Isabell S."},
    {"date": "2024-12-01", "service": "Möbeltransport", "stars": 5, "text": "Fleißige,zuverlässige, sehr korrekte und super nette Jungs. Alles hat super geklappt, in einer kurzen Zeit. 10/10 Dank...", "excerpt": true, "author": "Najada M."},
    {"date": "2024-11-29", "service": "Möbeltransport", "stars": 5, "text": "Alles top! Sehr zu empfehlen! Freundlich, verlässlich und professionell. Gerne wieder.", "excerpt": false, "author": "Christina K."},
    {"date": "2024-11-27", "service": "Möbeltransport", "stars": 5, "text": "Fast, nett, perfekte tolle Kommunikation 👍", "excerpt": false, "author": "Martin R."},
    {"date": "2024-11-26", "service": "Möbeltransport", "stars": 5, "text": "Alles perfekt. Gerne wieder. Pünktlich, zuverlässig und hilfsbereit.", "excerpt": false, "author": "Lukas R."},
    {"date": "2024-11-25", "service": "Möbeltransport", "stars": 5, "text": "Aless has super geklappt gerne wieder 🌟🌟🌟🌟🌟", "excerpt": false, "author": "Florian H."},
    {"date": "2024-08-03", "service": "Umzug", "stars": 5, "text": "Sehr freundlich und zuverlässig. Guter Kontakt!", "excerpt": false, "author": "Rainer M."},
    {"date": "2024-07-22", "service": "Umzug", "stars": 5, "text": "Sehr zuverlässig. Angenehmer Kontakt und absolut faire Preise. Immer gerne wieder.", "excerpt": false, "author": "Christiane P."},
    {"date": "2024-07-18", "service": "Umzug", "stars": 5, "text": "Sehr zuvorkommender und netter Kontakt. Danke dafür :)", "excerpt": false, "author": "Angelina S."},
    {"date": "2024-07-10", "service": "Umzug", "stars": 5, "text": "\"Ich möchte meine positive Erfahrung mit der Firma Umzug teilen. Das Team war stets 🌟 freundlich und respektvoll im Umga...", "excerpt": true, "author": null},
    {"date": "2023-12-30", "service": "Umzug", "stars": 1, "text": "Sehr unfreundlich am Telefon. Mehr möchte ich dazu nicht sagen", "excerpt": false, "author": null},
    {"date": "2023-10-30", "service": "Umzug", "stars": 5, "text": "Sehr professionell, schnell, sehr freundlich! Empfehle ich weiter!", "excerpt": false, "author": "Andreas P."},
    {"date": "2023-08-14", "service": "Umzug", "stars": 5, "text": "Hat alles problemlos geklappt.", "excerpt": false, "author": null},
    {"date": "2023-08-13", "service": "Umzug", "stars": 5, "text": "A great service and very reasonably priced. They needed 3 trips to take all my things so they worked until after 22.00. ...", "excerpt": true, "author": "Toby M."},
    {"date": "2023-08-13", "service": "Umzug", "stars": 5, "text": "Das Angebot war angemessen und nicht überteuert. Kleinere Zusatzleistungen wurden fair verhandelt. Am Tag des Umzugs kam...", "excerpt": true, "author": "Regina M."},
    {"date": "2023-07-29", "service": "Umzug", "stars": 5, "text": "Mein Umzug musste innerhalb einer Woche stattfinden. Kontaktaufnahme, Detailklärung, Terminvereinbarung etc. war völlig ...", "excerpt": true, "author": "Isabel W."},
    {"date": "2023-07-14", "service": "Möbeltransport", "stars": 1, "text": "Uhrzeit wurde nicht eingehalten trotz ständigem Kontakt Sind sehr freundlich aber setzen den Service der angegeben ist ...", "excerpt": true, "author": "Patricia V."},
    {"date": "2023-07-12", "service": "Umzug", "stars": 5, "text": "Hat alles super geklappt. Schnell, unkompliziert, günstig, jederzeit wieder! Vielen Dank!", "excerpt": false, "author": "Robert S."},
    {"date": "2023-06-15", "service": "Entrümpelung", "stars": 5, "text": "Vielen Dank für das Entrümpeln eines Zimmers. Es ist alles super abgelaufen, und ich würde mich wieder melden, wenn etwa...", "excerpt": true, "author": "Manu N."},
    {"date": "2023-06-09", "service": "Möbeltransport", "stars": 5, "text": "Schon zum zweiten Mal gebucht. Sehr pünktlicher, freundlicher und ordentlicher Service. Danke sehr!", "excerpt": false, "author": "Frank P."},
    {"date": "2023-05-30", "service": "Umzug", "stars": 5, "text": "Very nice, unstressful moving. Price was fair and workers were professional, discrete and very nice to deal with. Zuhir ...", "excerpt": true, "author": "Michele C."},
    {"date": "2023-05-25", "service": "Möbeltransport", "stars": 5, "text": "Sehr freundlicher und professioneller Möbeltransport. Zu empfehlen.", "excerpt": false, "author": "Volker L."},
    {"date": "2023-05-09", "service": "Möbeltransport", "stars": 5, "text": "Top! Sehr schnell. Sehr fleißig. Sehr freundlich. Großartige und effektive Arbeit. Ich bin sehr zufrieden und kann dies...", "excerpt": true, "author": "Frank P."},
    {"date": "2023-05-01", "service": "Entrümpelung", "stars": 5, "text": "Sehr zu empfehlen! Auf die Anfrage, ob es zeitnah gehe, kam die Antwort „geht es heute?“- und das trotz Feiertag. Die He...", "excerpt": true, "author": "Angelika H."},
    {"date": "2023-05-01", "service": "Möbeltransport", "stars": 5, "text": "Alles Super!! Vielen Dank 😊", "excerpt": false, "author": "Joana L."},
    {"date": "2023-05-01", "service": "Umzug", "stars": 5, "text": "Wonderful and friendly service. Good price list. Help with moving from Start to finish. I am very grateful to you. I...", "excerpt": true, "author": "Nikalina D."},
    {"date": "2023-04-30", "service": "Möbeltransport", "stars": 5, "text": "Very good price and perfect communications // Guter Preis und gute Kommunikation", "excerpt": false, "author": "anastasia S."},
    {"date": "2023-04-30", "service": "Möbeltransport", "stars": 5, "text": "Super super services thanks a lot / Vielen Dank! 😀", "excerpt": false, "author": "Daryna V."},
    {"date": "2023-04-29", "service": "Möbeltransport", "stars": 5, "text": "Sie widmen der Arbeit die volle Aufmerksamkeit, die Genauigkeit, Schritt für Schritt die Schritte per WhatsApp zu senden...", "excerpt": true, "author": "Camillie M."},
    {"date": "2023-04-28", "service": "Entrümpelung", "stars": 5, "text": "Super service! Easy communication, replied quickly and was flexible with setting up a time that fit my schedule. Definit...", "excerpt": true, "author": "A W."},
    {"date": "2023-04-28", "service": "Möbeltransport", "stars": 5, "text": "Alles perfekt. Sehr nett. Super Kommunikation. Pünktlich. Hat sich sowohl vor Abholung als auch vor Lieferung jeweils te...", "excerpt": true, "author": "Jonna K."},
    {"date": "2023-04-27", "service": "Möbeltransport", "stars": 5, "text": "Super 👍", "excerpt": false, "author": "Isabelle D."},
    {"date": "2023-04-25", "service": "Entrümpelung", "stars": 5, "text": "Super Dienstleistung. Pünktlich und professionell, gerne wieder!", "excerpt": false, "author": null},
    {"date": "2023-04-24", "service": "Entrümpelung", "stars": 4, "text": "Hervorragend", "excerpt": false, "author": "Michael R."},
    {"date": "2023-04-20", "service": "Möbeltransport", "stars": 5, "text": "exzellent 👍", "excerpt": false, "author": "Sophie M."},
    {"date": "2023-04-19", "service": "Möbeltransport", "stars": 5, "text": "Super gemacht 😀", "excerpt": false, "author": "Marie D."},
    {"date": "2023-04-19", "service": "Möbeltransport", "stars": 5, "text": "Die Arbeiter waren sehr nett, und pünktlich.", "excerpt": false, "author": "Lucie L."},
    {"date": "2023-04-15", "service": "Möbeltransport", "stars": 5, "text": "Sehr guter Preis, schnelle Lieferung, danke sehr.", "excerpt": false, "author": "Li Ming W."},
    {"date": "2023-04-14", "service": "Möbeltransport", "stars": 5, "text": "Mehr als ausgezeichnet 😀⭐️⭐️⭐️⭐️⭐️", "excerpt": false, "author": "xiao L."},
    {"date": "2023-04-10", "service": "Möbeltransport", "stars": 5, "text": "Alles hat perfekt geklappt.", "excerpt": false, "author": "Philip R."},
    {"date": "2023-04-10", "service": "Möbeltransport", "stars": 5, "text": "Wir waren sehr zufrieden mit dem Service, den wir von Flying Chair erhalten haben. Sie haben uns einen fairen Kostenvora...", "excerpt": true, "author": "Ashleigh R."},
    {"date": "2023-04-07", "service": "Möbeltransport", "stars": 5, "text": "Die anderen Angeboten war mehr als doppelt, danke für dein Angebot, weil es sehr gut ist.", "excerpt": false, "author": "Zheng L."},
    {"date": "2023-04-04", "service": "Umzug", "stars": 5, "text": "Hat alles super geklappt! Sehr fairer (Fest-) Preis, schneller und freundlicher Kontakt. Mitarbeiter waren (über-) pünkt...", "excerpt": true, "author": "Sven H."},
    {"date": "2023-04-04", "service": "Möbeltransport", "stars": 5, "text": "Perfekt und ehrlich, danke bis zum nächsten Mal.", "excerpt": false, "author": "Alexander M."},
    {"date": "2023-04-03", "service": "Möbeltransport", "stars": 5, "text": "Sehr guter Preis und vertrauenswürdige Firma. Very good price and trustable company", "excerpt": false, "author": "Sonia S."},
    {"date": "2023-04-02", "service": "Umzug", "stars": 5, "text": "Alles reibungslos und professionell erledigt, vielen Dank", "excerpt": false, "author": "Romina B."},
    {"date": "2023-04-02", "service": "Entrümpelung", "stars": 5, "text": "Super Service!!! Einfache und schnelle Kommunikation. Sehr freundlich und zuverlässig. Jederzeit wieder! Vielen Dank für...", "excerpt": true, "author": null},
    {"date": "2023-03-29", "service": "Möbeltransport", "stars": 5, "text": "Ich bin absolut zufrieden! Der Service und die Abstimmung liefen schnell, unkompliziert und zuverlässig. Sehr gerne wi...", "excerpt": true, "author": "Michael M."},
    {"date": "2023-03-28", "service": "Umzug", "stars": 5, "text": "Ich bin sehr zufrieden mit dem Umzugsservice, den ich von dieser Firma erhalten habe. Die Mitarbeiter waren sehr profess...", "excerpt": true, "author": "John S."},
    {"date": "2023-03-27", "service": "Entrümpelung", "stars": 5, "text": "Freundlich, pünktlich und professionell... kann man definitiv weiterempfehlen Vielen Dank für die schnelle Unterstüt...", "excerpt": true, "author": "Flo H."},
    {"date": "2023-03-27", "service": "Möbeltransport", "stars": 5, "text": "Sehr nette und kompetente Mitarbeiter", "excerpt": false, "author": null},
    {"date": "2023-03-27", "service": "Entrümpelung", "stars": 4, "text": "Super lieb. Schnelle Termin Findung. Netter Kontakt, alles super geklappt", "excerpt": false, "author": null},
    {"date": "2023-03-27", "service": "Möbeltransport", "stars": 5, "text": "Very good.!!!// Sehr gut!", "excerpt": false, "author": "Anastasia K."},
    {"date": "2023-03-26", "service": "Möbeltransport", "stars": 5, "text": "Die Firma hat meine Schrank mit Bravour transportiert! Ich bin äußerst zufrieden mit dem Service und der Professionalit...", "excerpt": true, "author": "Dirk H."},
    {"date": "2023-03-26", "service": "Umzug", "stars": 5, "text": "Alles gut geklappt. Danke sehr.", "excerpt": false, "author": "Andrian S."},
    {"date": "2023-03-26", "service": "Möbeltransport", "stars": 5, "text": "Das Teil ist unversehrt angekommen und der Preis ist mehr als angemessen. 😍", "excerpt": false, "author": "Ivan S."},
    {"date": "2023-03-25", "service": "Möbeltransport", "stars": 5, "text": "Alles im Ordnung", "excerpt": false, "author": "Emil B."},
    {"date": "2023-03-25", "service": "Möbeltransport", "stars": 5, "text": "More than excellent 😀 / Mehr als exzellent.", "excerpt": false, "author": "Elena K."},
    {"date": "2023-03-24", "service": "Möbeltransport", "stars": 5, "text": "Absolut verlässlich und pünktlich, top Preis und super nett!", "excerpt": false, "author": "Tom R."},
    {"date": "2023-03-24", "service": "Möbeltransport", "stars": 5, "text": "Super ⭐️⭐️⭐️⭐️⭐️", "excerpt": false, "author": "Yulia P."},
    {"date": "2023-03-22", "service": "Entrümpelung", "stars": 5, "text": "Schnell und gut. Absolut empfehlenswert!", "excerpt": false, "author": "Marcela M."},
    {"date": "2023-03-22", "service": "Möbeltransport", "stars": 5, "text": "Very good and fast / Sehr gut und schnell.", "excerpt": false, "author": "oleksandr P."},
    {"date": "2023-03-20", "service": "Entrümpelung", "stars": 5, "text": "Sehr gut danke.", "excerpt": false, "author": "Jadi D."},
    {"date": "2023-03-20", "service": "Entrümpelung", "stars": 5, "text": "Alles hat super geklappt die leute sehr nett. Danke bis zum nächsten Mal.", "excerpt": false, "author": "Antoni D."},
    {"date": "2023-03-19", "service": "Möbeltransport", "stars": 5, "text": "Das Umzugsunternehmen hat eine ausgezeichnete Arbeit geleistet, wenn es um den Umzug von Möbeln und Haushaltsgegenstände...", "excerpt": true, "author": "Max H."},
    {"date": "2023-03-19", "service": "Entrümpelung", "stars": 5, "text": "Sehr schnell und alles ok.", "excerpt": false, "author": "Christian K."},
    {"date": "2023-03-18", "service": "Umzug", "stars": 5, "text": "Ich war zunächst besorgt wegen des niedrigen Preises, aber der Umzug wurde professionell durchgeführt und die Möbel wurd...", "excerpt": true, "author": "Julian H."},
    {"date": "2023-03-18", "service": "Möbeltransport", "stars": 5, "text": "Der Transport verlief reibungslos und ohne Komplikationen. Vielen Dank an alle.", "excerpt": false, "author": "Saria S."},
    {"date": "2023-03-17", "service": "Möbeltransport", "stars": 5, "text": "⭐️⭐️⭐️⭐️⭐️👍", "excerpt": false, "author": "Antoni K."},
    {"date": "2023-03-17", "service": "Möbeltransport", "stars": 5, "text": "Very good and fast thank you very much. // Sehr gut und schnell vielen Dank 👌", "excerpt": false, "author": "Andrii K."},
    {"date": "2023-03-16", "service": "Entrümpelung", "stars": 5, "text": "Vielen Dank für Ihre Bemühungen. Ich kann nichts kritisieren. Ich werde Ihre Nummer in Kürze kontaktieren. Nochmals vie...", "excerpt": true, "author": "Fardoos K."},
    {"date": "2023-03-14", "service": "Entrümpelung", "stars": 5, "text": "Super geklappt 👍", "excerpt": false, "author": "John S."},
    {"date": "2023-03-14", "service": "Möbeltransport", "stars": 5, "text": "Zum zweiten Mal habe ich das beste Angebot von der Firma Flying chair Umzugsservice gefunden. Vielen Dank noch einmal.", "excerpt": false, "author": "Daniela K."},
    {"date": "2023-03-14", "service": "Entrümpelung", "stars": 5, "text": "Super professionell: günstiger als die Konkurrenz, pünktlich, nett Gerne jederzeit wieder.", "excerpt": false, "author": null},
    {"date": "2023-03-13", "service": "Entrümpelung", "stars": 5, "text": "Das wurde erfolgreich und einfach erledigt. Danke", "excerpt": false, "author": "Janer D."},
    {"date": "2023-03-13", "service": "Entrümpelung", "stars": 5, "text": "Super fairen Preis⭐️⭐️⭐️⭐️⭐️👍", "excerpt": false, "author": "Suhail A."},
    {"date": "2023-03-13", "service": "Entrümpelung", "stars": 5, "text": "Super Entrümpelungsunternehmen, freundlich, pünktlich und zuverlässig. Haben strukturiert gearbeitet, inkl. Abbauarbeit...", "excerpt": true, "author": "Philipp H."},
    {"date": "2023-03-11", "service": "Entrümpelung", "stars": 5, "text": "Perfekt danke für alles 👍", "excerpt": false, "author": "Ralf W."},
    {"date": "2023-03-10", "service": "Entrümpelung", "stars": 5, "text": "Sehr schnell, flexibel und freundlich.", "excerpt": false, "author": null},
    {"date": "2023-03-07", "service": "Entrümpelung", "stars": 5, "text": "👍😀", "excerpt": false, "author": "Edward K."},
    {"date": "2023-03-05", "service": "Möbeltransport", "stars": 5, "text": "Alles war perfekt, danke sehr.", "excerpt": false, "author": "Alena B."},
    {"date": "2023-03-04", "service": "Umzug", "stars": 5, "text": "Der Umzug verlief reibungslos und professionell. Danke sehr", "excerpt": false, "author": "Hadi S."},
    {"date": "2023-03-04", "service": "Möbeltransport", "stars": 5, "text": "Alles perfekte und pünktlich danke", "excerpt": false, "author": "Philip W."},
    {"date": "2023-03-03", "service": "Umzug", "stars": 5, "text": "Gegenwärtig verläuft der Transportprozess äußerst zügig und reibungslos. 🌟🌟🌟🌟🌟💫 Zwei Mitarbeiter sind damit beschä...", "excerpt": true, "author": "Jolia S."},
    {"date": "2023-03-03", "service": "Möbeltransport", "stars": 5, "text": "\"Ich hätte nicht erwartet, dass der Transporttermin so schnell festgelegt und der Vorgang so reibungslos verlaufen würde...", "excerpt": true, "author": "Anna B."},
    {"date": "2023-03-02", "service": "Umzug", "stars": 5, "text": "Ich empfehle das Umzugsunternehmen aufgrund seiner hervorragenden Leistungen und Professionalität. Die Mitarbeiter sind ...", "excerpt": true, "author": "Marlinde M."},
    {"date": "2023-03-02", "service": "Umzug", "stars": 5, "text": "Der Umzug verlief großartig! Anfangs war ich zwar ein wenig besorgt, doch als die Arbeiter dann zu Werke gingen, beruhig...", "excerpt": true, "author": "Sara F."},
    {"date": "2023-03-01", "service": "Möbeltransport", "stars": 5, "text": "Der Transport verlief schnell und zuverlässig, das Team war sehr freundlich und umsichtig. Ich kann die Firma mit bestem...", "excerpt": true, "author": "Valentin J."},
    {"date": "2023-02-27", "service": "Entrümpelung", "stars": 5, "text": "Super schnell, unkompliziert und freundlich!!! Klare Empfehlung.", "excerpt": false, "author": "daniel R."},
    {"date": "2023-02-27", "service": "Entrümpelung", "stars": 5, "text": "Super pünktlich einfach👍😀", "excerpt": false, "author": "Joid H."},
    {"date": "2023-02-27", "service": "Möbeltransport", "stars": 5, "text": "alles schnell uns super", "excerpt": false, "author": null},
    {"date": "2023-02-27", "service": "Entrümpelung", "stars": 5, "text": "Schnell, zuverlässig und unkompliziert. sehr zufrieden.", "excerpt": false, "author": "Franziska F."},
    {"date": "2023-02-25", "service": "Möbeltransport", "stars": 5, "text": "Der Transport verlief reibungslos und präzise, und die Arbeiter waren höflich. Ich habe nichts Negatives zu sagen. 🌟🌟🌟 ...", "excerpt": true, "author": "Daniela K."},
    {"date": "2023-02-22", "service": "Entrümpelung", "stars": 5, "text": "Es lief alles super reibungslos ab. Wurde einen Tag vorher nochmal an den Termin erinnert. Waren sehr pünktlich, nett ...", "excerpt": true, "author": "Rebecca B."},
    {"date": "2023-02-21", "service": "Möbeltransport", "stars": 5, "text": "Ich möchte mich bei den Angestellten bedanken, sie waren sehr freundlich und haben extra viel für die Reinigung getan, b...", "excerpt": true, "author": "Alex W."},
    {"date": "2023-02-14", "service": null, "stars": 5, "text": "Der Umzug war top! Die drei Umzugshelfer waren pünktlich und gut organisiert. Einer fing direkt an, die Möbel abzubauen,...", "excerpt": true, "author": "Julian H."},
    {"date": "2023-02-14", "service": null, "stars": 5, "text": "Sehr freundlich und bester Service. Jeder Transport war zu meiner vollsten Zufriedenheit und bis jetzt hat dies jeder, d...", "excerpt": true, "author": "Ralf W."},
    {"date": "2023-02-14", "service": null, "stars": 5, "text": "Ich habe die Dienste von Flying Chair zweimal in Anspruch genommen und war jedes Mal sehr zufrieden: Der Service war zuv...", "excerpt": true, "author": "Marie A."},
    {"date": "2023-02-13", "service": null, "stars": 5, "text": "Die Firma kann ich absolut empfehlen. Das Team, das bei mir war, war sehr freundlich, pünktlich und insgesamt auch sehr ...", "excerpt": true, "author": "Jonas J."},
    {"date": "2023-02-13", "service": null, "stars": 5, "text": "Die beste Umzugsfirma in Berlin, pünktlich, sauber, professionell, kompetent, freundlich, sehr netter Mitarbeiter, faire...", "excerpt": true, "author": "Julian H."}
  ];
  const labels = {
    de: {
      title: 'Bewertungen aus einem externen Umzugsportal',
      period: 'Alle Leistungen · 13.02.2023 – 01.11.2025',
      open: 'Alle 139 Bewertungen ansehen',
      average: '4,9 / 5', count: '139 Bewertungen', recommend: '99 % Weiterempfehlung',
      latest: 'Die drei neuesten vollständigen Kommentare',
      about: 'Woher stammen die Bewertungen und wie werden sie geprüft?',
      source: 'Die Angaben stammen aus unserem Profil auf einem externen Vergleichsportal für Umzug und Transport. Das Portal kennzeichnet 134 Bewertungen als verifiziert und 5 als extern. Auch ein Kontakt ohne Auftrag kann bewertet werden. Wir haben nicht selbst geprüft, ob die Bewertenden unsere Leistungen genutzt haben. 58 Texte sind Auszüge. Eine Auslassung ist mit […] gekennzeichnet. Die hier direkt abgegebenen Bewertungen zählen separat.',
      local: 'Direkt auf dieser Website abgegebene Bewertungen',
      close: 'Schließen', service: 'Nach Leistung filtern', stars: 'Nach Sternen filtern',
      all: 'Alle Leistungen', any: 'Alle Sterne', excerpt: 'Auszug', external: 'Externe Bewertung',
      Umzug: 'Umzug', Möbeltransport: 'Möbeltransport', Entrümpelung: 'Entrümpelung',
      rating: n => n === 1 ? '1 Stern' : n + ' Sterne',
      showing: n => n + ' von ' + reviews.length + ' Bewertungen · Neueste zuerst',
      empty: 'Für diese Auswahl gibt es keine Bewertungen.', reset: 'Alle anzeigen'
    },
    en: {
      title: 'Reviews from an external moving platform',
      period: 'All services · 13 Feb 2023 – 1 Nov 2025',
      open: 'View all 139 reviews',
      average: '4.9 / 5', count: '139 reviews', recommend: '99% recommend us',
      latest: 'The three most recent full comments',
      about: 'Where do these reviews come from and how are they checked?',
      source: 'These figures and comments come from our profile on an external moving and transport comparison platform. It marks 134 reviews as verified and 5 as external. An enquiry without a booking can also be reviewed. We have not independently checked whether each reviewer used our services. 58 comments are excerpts. One omission is marked with […]. Reviews submitted on this website are counted separately.',
      local: 'Reviews submitted directly on this website',
      close: 'Close', service: 'Filter by service', stars: 'Filter by star rating',
      all: 'All services', any: 'All ratings', excerpt: 'Excerpt', external: 'External review',
      Umzug: 'Moving', Möbeltransport: 'Furniture transport', Entrümpelung: 'Clearance',
      rating: n => n === 1 ? '1 star' : n + ' stars',
      showing: n => n + ' of ' + reviews.length + ' reviews · Newest first',
      empty: 'No reviews match these filters.', reset: 'Show all'
    }
  };

  const find = selector => root.querySelector(selector);
  const dialog = find('dialog');
  const results = find('.portal-results');
  const service = find('#portal-service');
  const stars = find('#portal-stars');
  const opener = find('.portal-open');
  const close = find('.portal-close');
  const services = [...new Set(reviews.map(item => item.service || 'external'))];
  const ratings = [...new Set(reviews.map(item => item.stars))].sort((a, b) => b - a);
  let t, dates;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function reviewCard(review) {
    const card = element('article', undefined, 'portal-review');
    const line = element('div', undefined, 'portal-meta');
    const starsText = element('span', '★'.repeat(review.stars), 'portal-gold');
    starsText.append(element('span', '☆'.repeat(5 - review.stars), 'muted'));
    starsText.setAttribute('role', 'img');
    starsText.setAttribute('aria-label', t.rating(review.stars));
    const time = element('time', dates.format(new Date(review.date)));
    time.dateTime = review.date;
    line.append(starsText, time);
    const author = element('strong', review.author || (t === labels.de ? 'Anonym' : 'Anonymous'), 'portal-author');
    const category = element('div', t[review.service || 'external'], 'portal-service');
    if (review.excerpt) category.append(element('span', ' · ' + t.excerpt, 'muted'));
    const comment = element('blockquote', review.text);
    comment.dir = 'auto';
    card.append(author, line, category, comment);
    return card;
  }

  function renderResults() {
    const matches = reviews.filter(item =>
      (!service.value || service.value === (item.service || 'external')) &&
      (!stars.value || Number(stars.value) === item.stars));
    find('.portal-summary').textContent = t.showing(matches.length);
    results.replaceChildren(...matches.map(reviewCard));
    if (!matches.length) {
      const reset = element('button', t.reset, 'btn');
      reset.type = 'button';
      reset.addEventListener('click', () => {
        service.value = stars.value = '';
        renderResults();
        service.focus();
      });
      results.append(element('p', t.empty), reset);
    }
    results.scrollTop = 0;
  }

  function translate() {
    const en = document.documentElement.lang === 'en';
    t = en ? labels.en : labels.de;
    dates = new Intl.DateTimeFormat(en ? 'en-GB' : 'de-DE',
      {day: '2-digit', month: en ? 'short' : '2-digit', year: 'numeric', timeZone: 'UTC'});
    root.querySelectorAll('[data-portal]').forEach(node => { node.textContent = t[node.dataset.portal]; });
    close.setAttribute('aria-label', t.close);
    service.setAttribute('aria-label', t.service);
    stars.setAttribute('aria-label', t.stars);
    service.replaceChildren(new Option(t.all, ''), ...services.map(key => new Option(t[key], key)));
    stars.replaceChildren(new Option(t.any, ''), ...ratings.map(n => new Option(t.rating(n), String(n))));
    const latest = reviews.filter(r => !r.excerpt).slice(0, 3);
    find('.portal-preview').replaceChildren(...latest.map(reviewCard));
    if (dialog.open) renderResults();
  }

  opener.addEventListener('click', () => {
    service.value = stars.value = '';
    renderResults();
    dialog.showModal();
  });
  service.addEventListener('change', renderResults);
  stars.addEventListener('change', renderResults);
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => results.replaceChildren());
  translate();
  new MutationObserver(translate).observe(document.documentElement, {attributeFilter: ['lang']});
  if (typeof dialog.showModal === 'function') root.hidden = false;
})();
